/**
 * Personalización de 2 o 3 colores de fondo manteniendo el contraste glassmorphism.
 */
import { LS } from '../core/storage.js';

const key = () => LS + '-bg-colors';

export const PRESETS = [
  { id: 'chrome', name: 'Cromo Neón', colors: ['#00d4ff', '#2563eb', '#a855f7'] },
  { id: 'sunset', name: 'Ámbar', colors: ['#f97316', '#e11d48', '#7c3aed'] },
  { id: 'aurora', name: 'Aurora', colors: ['#10b981', '#06b6d4', '#6366f1'] },
];

function hexToRgba(hex, alpha) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, '$1$1') : h, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function getBgColors() {
  try {
    const raw = localStorage.getItem(key());
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length >= 2 && parsed.length <= 3) {
        return parsed;
      }
    }
  } catch (e) {}
  return null;
}

export function applyBgColors(colors, isDark) {
  const root = document.documentElement;
  if (!colors || colors.length < 2) {
    ['--bg-glow-1', '--bg-glow-2', '--bg-glow-3', '--bg-glow-4'].forEach((v) =>
      root.style.removeProperty(v)
    );
    return;
  }
  const a1 = isDark ? 0.36 : 0.32;
  const a2 = isDark ? 0.40 : 0.28;
  const a3 = isDark ? 0.34 : 0.24;
  root.style.setProperty('--bg-glow-1', hexToRgba(colors[0], a1));
  root.style.setProperty('--bg-glow-2', hexToRgba(colors[1], a2));
  if (colors[2]) {
    root.style.setProperty('--bg-glow-3', hexToRgba(colors[2], a3));
    root.style.setProperty('--bg-glow-4', hexToRgba(colors[0], isDark ? 0.2 : 0.16));
  } else {
    root.style.setProperty('--bg-glow-3', hexToRgba(colors[0], isDark ? 0.24 : 0.18));
    root.style.setProperty('--bg-glow-4', hexToRgba(colors[1], isDark ? 0.2 : 0.16));
  }
}

export function saveBgColors(colors, isDark) {
  try {
    if (!colors) localStorage.removeItem(key());
    else localStorage.setItem(key(), JSON.stringify(colors));
  } catch (e) {}
  applyBgColors(colors, isDark);
}
