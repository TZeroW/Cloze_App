/**
 * Barra superior: título, XP, combo, tema y estado de guardado.
 */
import { combo } from '../core/progress.js';
import { sync } from '../core/storage.js';
import { shownXP } from './fx.js';
import { I } from './icons.js';
import { PRESETS, getBgColors } from './bg-palette.js';

export function syncPill() {
  if (sync === 'ok')
    return `<span class="pill sync" id="sync" title="Tu progreso se guarda en tu cuenta">${I.cloud} Sincronizado</span>`;
  const off = 'serviceWorker' in navigator && navigator.serviceWorker.controller;
  return `<span class="pill sync" id="sync" title="${off ? 'Ya puedes abrirla sin internet' : 'Ábrela una vez con internet para guardarla en el dispositivo'}" style="${off ? 'color:var(--good)' : ''}">${I.device} ${off ? 'Lista sin internet' : 'Falta guardarla'}</span>`;
}
function paletteBtn() {
  const cur = getBgColors() || PRESETS[0].colors;
  const sw = cur
    .map((c) => `<span style="background:${c}"></span>`)
    .join('');
  return `<div class="palwrap"><button class="iconbtn" data-act="palette" aria-label="Colores del fondo" title="Colores del fondo"><span class="paldots">${sw}</span></button><div class="palpop" id="bgPopover" hidden><div class="palhead"><span>Fondo (2–3 colores)</span><button class="palreset" data-act="bgReset">Restaurar</button></div><div class="palpresets">${PRESETS.map((p) => `<button class="palpreset" data-act="bgPreset" data-id="${p.id}">${p.name}</button>`).join('')}</div><div class="palpickers">${[0, 1, 2].map((i) => `<label class="palpick"><span>${i + 1}</span><input type="color" data-act="bgColor" data-idx="${i}" value="${cur[i] || '#a855f7'}" ${i === 2 && cur.length < 3 ? 'disabled' : ''}/></label>`).join('')}<button class="palcount" data-act="bgCount" title="Alternar 2 o 3 colores">${cur.length === 3 ? '3 col.' : '2 col.'}</button></div></div></div>`;
}
function themeBtn() {
  const dark = isDark();
  return `<button class="iconbtn" data-act="theme" aria-label="Cambiar tema">${dark ? I.sun : I.moon}</button>`;
}
export function isDark() {
  const t = document.documentElement.getAttribute('data-theme');
  if (t) return t === 'dark';
  return matchMedia('(prefers-color-scheme: dark)').matches;
}
export function topBar(title) {
  if (!title)
    return `<header class="top"><div class="brand">Word<span class="spark" aria-hidden="true"></span>Forge</div><span class="spacer"></span>${syncPill()}${paletteBtn()}${themeBtn()}</header>`;
  return `<header class="top"><button class="iconbtn" data-act="home" aria-label="Volver al inicio">${I.back}</button><div class="viewtitle">${title}</div><span class="spacer"></span><span class="pill xp" id="xpPill">${shownXP} XP</span><span class="pill${combo >= 5 ? ' fire' : ''}" id="comboPill"${combo > 1 ? '' : ' hidden'}>Combo x${combo}</span><div class="combobar${comboPrev >= 5 ? ' fire' : ''}" id="comboBar" aria-hidden="true"><i style="width:${Math.min(comboPrev, 5) * 20}%"></i></div></header>`;
}
export let comboPrev = 0;
export function setComboPrev(v) {
  return (comboPrev = v);
}
export function updateTopPills() {
  const c = document.getElementById('comboPill');
  if (c) {
    c.hidden = combo < 2;
    c.textContent = 'Combo x' + combo;
    c.classList.toggle('fire', combo >= 5);
  }
}
export function paintComboBar() {
  const b = document.getElementById('comboBar');
  comboPrev = combo;
  if (!b) return;
  requestAnimationFrame(() => {
    b.firstChild.style.width = Math.min(combo, 5) * 20 + '%';
    b.classList.toggle('fire', combo >= 5);
  });
}
