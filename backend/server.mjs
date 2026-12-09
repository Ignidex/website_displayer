import { randomInt } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import express from 'express';
import pg from 'pg';
import { MENU } from '../frontend/menu.mjs';
import { children, possibilities } from './draw.mjs';

if (!process.env.DATABASE_URL) {
  console.error('Ajoute DATABASE_URL pour connecter le service à PostgreSQL.');
  process.exit(1);
}

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000
});
pool.on('error', error => console.error('Connexion PostgreSQL interrompue', error.code ?? ''));

try {
  await pool.query(await readFile(new URL('./schema.sql', import.meta.url), 'utf8'));
} catch (error) {
  console.error('Impossible d’initialiser PostgreSQL', error.code ?? '');
  await pool.end();
  process.exit(1);
}

const app = express();
const frontend = fileURLToPath(new URL('../frontend/', import.meta.url));
const mealItems = new Map(MENU.flatMap(section => section.items.map(item => [item.id, item])));
const pageSize = 12;

app.disable('x-powered-by');
app.use('/api', (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  if (['PUT', 'POST', 'DELETE'].includes(req.method) && !req.is('application/json')) {
    return res.status(415).json({ error: 'Cette requête doit être envoyée au format JSON.' });
  }
  next();
});
app.use('/api', express.json({ limit: '4kb' }));

app.get('/api/health', async (_req, res) => {
  await pool.query('SELECT 1');
  res.json({ ok: true });
});

app.get('/api/claims', async (_req, res) => {
  const { rows } = await pool.query(`
    SELECT item_id AS item, guest_name AS name, note, created_at AS t
    FROM meal_claims
    ORDER BY created_at, guest_name
  `);
  res.json(rows.map(row => ({ ...row, t: row.t.getTime() })));
});

app.put('/api/claims/:item', async (req, res) => {
  const item = mealItems.get(req.params.item);
  if (!item) return res.status(404).json({ error: 'Ce plat est introuvable.' });

  const name = guestName(req.body?.name);
  const note = typeof req.body?.note === 'string' ? req.body.note.trim() : '';
  if (!name || note.length > 200 || note.includes('\0') || (item.note && !note)) {
    return res.status(400).json({ error: 'Vérifie le prénom et la précision (200 caractères maximum).' });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock(1, hashtext($1))', [item.id]);
    const { rows: [claim] } = await client.query(`
      SELECT COUNT(*)::int AS total, COALESCE(bool_or(guest_name = $2), false) AS existing
      FROM meal_claims WHERE item_id = $1
    `, [item.id, name]);
    if (item.max && claim.total >= item.max && !claim.existing) {
      await client.query('ROLLBACK');
      return res.status(409).json({ error: 'Ce plat est complet.' });
    }
    await client.query(`
      INSERT INTO meal_claims (item_id, guest_name, note) VALUES ($1, $2, $3)
      ON CONFLICT (item_id, guest_name) DO NOTHING
    `, [item.id, name, note]);
    await client.query('COMMIT');
    res.status(204).end();
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
});

app.delete('/api/claims/:item', async (req, res) => {
  if (!mealItems.has(req.params.item)) return res.status(404).json({ error: 'Ce plat est introuvable.' });
  const name = guestName(req.body?.name);
  if (!name) return res.status(400).json({ error: 'Choisis un prénom valide.' });
  await pool.query('DELETE FROM meal_claims WHERE item_id = $1 AND guest_name = $2', [req.params.item, name]);
  res.status(204).end();
});

function guestName(value) {
  const name = typeof value === 'string' ? value.trim() : '';
  return name.length <= 60 && !name.includes('\0') && name !== '__other' ? name : '';
}

async function getDraw() {
  const { rows } = await pool.query('SELECT pairs, created_at AS "createdAt" FROM gift_draw WHERE id = 1');
  return rows[0] ?? null;
}

app.get('/api/gifts', async (_req, res) => {
  res.json({ children, total: possibilities.length, draw: await getDraw() });
});

app.post('/api/gifts/draw', async (_req, res) => {
  const pairs = possibilities[randomInt(possibilities.length)];
  const { rows } = await pool.query(`
    INSERT INTO gift_draw (id, pairs) VALUES (1, $1)
    ON CONFLICT (id) DO NOTHING
    RETURNING pairs, created_at AS "createdAt"
  `, [JSON.stringify(pairs)]);
  res.status(rows.length ? 201 : 200).json({ draw: rows[0] ?? await getDraw() });
});

app.get('/api/gifts/possibilities', (req, res) => {
  const page = Number(req.query.page ?? 1);
  const pages = Math.ceil(possibilities.length / pageSize);
  if (!Number.isSafeInteger(page) || page < 1 || page > pages) {
    return res.status(400).json({ error: 'Cette page de combinaisons est introuvable.' });
  }
  const start = (page - 1) * pageSize;
  res.json({ page, pages, start, possibilities: possibilities.slice(start, start + pageSize) });
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'Cette ressource est introuvable.' }));
app.get('/cadeaux', (_req, res) => res.sendFile('cadeaux.html', { root: frontend }));
app.use(express.static(frontend));

app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.status === 400 || error.status === 413) {
    return res.status(error.status).json({ error: 'La requête est invalide ou trop volumineuse.' });
  }
  res.status(503).json({ error: 'Le service est momentanément indisponible. Réessaie dans un instant.' });
});

const server = app.listen(Number(process.env.PORT ?? 3000), '0.0.0.0');
process.once('SIGTERM', () => server.close(() => pool.end()));

