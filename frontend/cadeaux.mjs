import { request } from './api.mjs';

const $ = selector => document.querySelector(selector);
const drawButton = $('#draw-button');
const drawStatus = $('#draw-status');
const result = $('#result');
let draw = null;
let ready = false;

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

loadGifts();
