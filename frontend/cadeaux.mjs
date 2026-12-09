import { request } from './api.mjs';

const $ = selector => document.querySelector(selector);
const drawButton = $('#draw-button');
const drawStatus = $('#draw-status');
const result = $('#result');
const details = $('#possibilities');
const combinations = $('#combinations');
const previous = $('#previous');
const next = $('#next');
let draw = null;
let ready = false;
let page = 0;
let pages = 0;
let loadingPossibilities = false;

function pairList(pairs) {
  return pairs.map(({ giver, recipient }) => {
    const item = document.createElement('li');
    const from = document.createElement('span');
    const arrow = document.createElement('span');
    const to = document.createElement('strong');
    from.textContent = giver;
    arrow.textContent = '→';
    arrow.setAttribute('aria-label', 'offre un cadeau à');
    to.textContent = recipient;
    item.append(from, arrow, to);
    return item;
  });
}

function drawLabel(label) {
  drawButton.firstChild.textContent = label + ' ';
}

function showDraw(savedDraw, reveal = false) {
  draw = savedDraw;
  $('#draw-pairs').replaceChildren(...pairList(draw.pairs));
  result.hidden = false;
  drawLabel('Voir le tirage');
  drawStatus.textContent = 'Le même tirage est partagé avec toute la famille.';
  if (reveal) {
    result.classList.add('reveal');
    focusDraw();
  }
}

function focusDraw() {
  $('#result-heading').focus({ preventScroll: true });
  result.scrollIntoView({ block: 'center' });
}

async function loadGifts() {
  drawButton.disabled = true;
  drawStatus.textContent = 'Recherche du tirage…';
  try {
    const data = await request('/api/gifts');
    $('#children').replaceChildren(...data.children.map(name => {
      const item = document.createElement('li');
      item.textContent = name;
      return item;
    }));
    $('#total').textContent = data.total;
    ready = true;
    if (data.draw) {
      showDraw(data.draw);
    } else {
      drawLabel('Lancer le tirage');
      drawStatus.textContent = 'Le résultat sera enregistré pour toute la famille.';
    }
  } catch (error) {
    drawLabel('Réessayer');
    drawStatus.textContent = error.message;
  } finally {
    drawButton.disabled = false;
  }
}

drawButton.addEventListener('click', async () => {
  if (!ready) return loadGifts();
  if (draw) return focusDraw();
  drawButton.disabled = true;
  drawStatus.textContent = 'Tirage en cours…';
  try {
    const data = await request('/api/gifts/draw', { method: 'POST', body: {} });
    showDraw(data.draw, true);
  } catch (error) {
    drawStatus.textContent = error.message;
  } finally {
    drawButton.disabled = false;
  }
});

async function loadPossibilities(targetPage) {
  if (loadingPossibilities) return;
  loadingPossibilities = true;
  const status = $('#possibilities-status');
  status.textContent = 'Chargement des combinaisons…';
  previous.disabled = true;
  next.disabled = true;
  try {
    const data = await request('/api/gifts/possibilities?page=' + targetPage);
    page = data.page;
    pages = data.pages;
    combinations.replaceChildren(...data.possibilities.map((pairs, index) => {
      const card = document.createElement('li');
      const heading = document.createElement('h3');
      const list = document.createElement('ul');
      heading.textContent = 'Combinaison ' + (data.start + index + 1);
      list.replaceChildren(...pairList(pairs));
      card.append(heading, list);
      return card;
    }));
    $('#pagination').hidden = false;
    $('#page-label').textContent = `Page ${page} sur ${pages}`;
    status.textContent = '';
  } catch (error) {
    status.textContent = error.message;
    if (!page) {
      const retry = document.createElement('button');
      retry.textContent = 'Réessayer';
      retry.type = 'button';
      retry.addEventListener('click', () => loadPossibilities(1));
      status.append(' ', retry);
    }
  } finally {
    loadingPossibilities = false;
    previous.disabled = page <= 1;
    next.disabled = page >= pages;
  }
}

details.addEventListener('toggle', () => {
  if (details.open && !page) loadPossibilities(1);
});
previous.addEventListener('click', () => loadPossibilities(page - 1));
next.addEventListener('click', () => loadPossibilities(page + 1));
loadGifts();

