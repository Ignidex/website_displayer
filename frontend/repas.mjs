import { GUESTS, MENU } from './menu.mjs';
import { request } from './api.mjs';

let claims = {};
let loaded = false;
let saving = false;
let refreshVersion = 0;
const $ = selector => document.querySelector(selector);
const esc = value => String(value).replace(/[&<>"]/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"
}[character]));

function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove("show"),2500); }
const me = () => $("#me").value;
const list = id => Object.values(claims[id] || {}).sort((a,b)=>(a.t||0)-(b.t||0));

function render(){
  const who = me();
  $("#sections").innerHTML = MENU.map(sec => `
    <section><h2>${sec.title}</h2><p class="sub">${sec.sub}</p>
    ${sec.items.map(it => {
      const people = list(it.id);
      const mine = who && claims[it.id]?.[who];
      const total = people.reduce((sum, person) => sum + (it.bottles ? person.quantity : 1), 0);
      const full = it.max && total >= it.max;
      const cap = it.max ? `<span class="cap ${full?"full":""}">${total}/${it.max}${it.bottles ? " bouteilles" : ""}</span>`
                         : (people.length ? `<span class="cap">${people.length}</span>` : "");
      const btn = it.bottles ? `<div class="quantity-controls" aria-label="Bouteilles de ${it.label}">
          <button type="button" class="off" data-act="decrease" data-id="${it.id}" aria-label="Retirer une bouteille de ${it.label}" ${!loaded || saving || !who || !mine ? "disabled" : ""}>−</button>
          <span aria-label="Ta quantité">${mine?.quantity || 0}</span>
          <button type="button" data-act="increase" data-id="${it.id}" aria-label="Ajouter une bouteille de ${it.label}" ${!loaded || saving || !who || full ? "disabled" : ""}>+</button>
        </div>`
        : !loaded || saving ? `<button disabled>Patiente…</button>`
        : !who ? `<button disabled>Choisis ton prénom</button>`
        : mine ? `<button class="off" data-act="del" data-id="${it.id}">Je retire</button>`
        : full ? `<button disabled>Complet</button>`
        : `<button data-act="add" data-id="${it.id}">Je prends</button>`;
      const chips = people.map(p => `<span class="chip ${p.name===who?"me":""}">${esc(p.name)}${it.bottles ? ` <em>(${p.quantity} bouteille${p.quantity > 1 ? "s" : ""})</em>` : ""}${p.note?` <em>(${esc(p.note)})</em>`:""}</span>`).join("");
      return `<div class="item"><div class="lbl">${it.label}${cap}</div>${btn}<div class="names">${chips}</div></div>`;
    }).join("")}
    </section>`).join("");

  // recap
  const byPerson = Object.create(null);
  for(const sec of MENU) for(const it of sec.items) for(const p of list(it.id)){
    (byPerson[p.name] = byPerson[p.name] || []).push((it.bottles ? p.quantity + " bouteille" + (p.quantity > 1 ? "s" : "") + " – " : "") + it.label + (p.note?` (${p.note})`:"") + (sec.id==="mange"?" – à manger":""));
  }
  const names = [...new Set([...GUESTS, ...Object.keys(byPerson)])];
  $("#recap").innerHTML = names.map(n => `<tr><td>${esc(n)}</td><td>${byPerson[n] ? byPerson[n].map(esc).join(" · ") : '<span class="none">rien pour l\'instant</span>'}</td></tr>`).join("");
}


async function refresh() {
  const version = ++refreshVersion;
  try {
    const records = await request('/api/claims');
    if (version !== refreshVersion) return;
    claims = {};
    for (const { item, ...claim } of records) {
      (claims[item] ??= Object.create(null))[claim.name] = claim;
    }
    loaded = true;
    $("#status").textContent = "Synchronisé à " + new Date().toLocaleTimeString("fr-BE");
  } catch (error) {
    if (version !== refreshVersion) return;
    loaded = false;
    $("#status").textContent = "Inscriptions indisponibles. Nouvelle tentative automatique.";
  }
  render();
}

$("#sections").addEventListener("click", async event => {
  const button = event.target.closest("button[data-act]");
  if (!button || saving) return;
  const name = me();
  const id = button.dataset.id;
  const item = MENU.flatMap(section => section.items).find(option => option.id === id);
  const action = button.dataset.act;
  const currentQuantity = claims[id]?.[name]?.quantity || 0;
  const removing = action === "del" || (action === "decrease" && currentQuantity === 1);
  let note = "";
  const quantity = item.bottles ? currentQuantity + (action === "increase" ? 1 : -1) : 1;
  if (!removing && item.note) {
    note = (prompt(item.note) || "").trim();
    if (!note) return;
  }
  if (!removing && item.mixte && confirm("Ton plat est-il mixte ?")) note = "mixte";
  saving = true;
  render();
  try {
    await request("/api/claims/" + id, {
      method: removing ? "DELETE" : "PUT",
      body: { name, note, quantity }
    });
    toast((removing ? "Retiré : " : "Noté : ") + item.label);
  } catch (error) {
    toast(error.message);
  } finally {
    await refresh();
    saving = false;
    render();
  }
});

const sel = $("#me");
sel.innerHTML += GUESTS.map(g=>`<option>${esc(g)}</option>`).join("") + `<option value="__other">Autre…</option>`;
const saved = localStorage.getItem("noel-me");
if(saved){ if(!GUESTS.includes(saved)) sel.insertAdjacentHTML("beforeend", `<option>${esc(saved)}</option>`); sel.value = saved; }
sel.addEventListener("change", () => {
  if(sel.value === "__other"){
    const n = (prompt("Ton prénom :") || "").trim();
    if(n && n !== "__other"){ sel.insertAdjacentHTML("beforeend", `<option>${esc(n)}</option>`); sel.value = n; } else sel.value = "";
  }
  localStorage.setItem("noel-me", sel.value);
  render();
});


render();
refresh();
setInterval(() => { if (!document.hidden && !saving) refresh(); }, 20000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && !saving) refresh();
});
