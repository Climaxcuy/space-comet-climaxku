// hud.js — semua panel antarmuka PEMBURU KOMET v3: bar atas, peta mini,
// panel WAKTU, dan LOG PENEMUAN. Setiap panel digambar di langit kosong yang
// sudah dipesan di config.js — panelsClearOfKerra() menjamin tidak satu pun
// menyentuh kotak KERRA (x 620..1040, y 265..535).
import {
  PANEL_MINIMAP, PANEL_TIME, PANEL_LOG, BAR_TOP, BANNER, PALETTE,
  KERRA, EMBER4, SUN, panelsClearOfKerra,
} from './config.js';
import { formatMissionTime, formatClock } from './world.js';

function panel(ctx, p, title) {
  ctx.save();
  ctx.fillStyle = PALETTE.hudBg;
  ctx.strokeStyle = PALETTE.hudBorder;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.hudGold;
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(title, p.x + 10, p.y + 18);
  ctx.restore();
}

function bar(ctx, x, y, w, frac, color) {
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(x, y, w, 8);
  ctx.fillStyle = color;
  ctx.fillRect(x, y, Math.max(2, w * frac), 8);
  ctx.restore();
}

export function drawTopBar(ctx, world) {
  const p = BAR_TOP;
  ctx.save();
  ctx.fillStyle = PALETTE.hudBg;
  ctx.strokeStyle = PALETTE.hudBorder;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.hudGold;
  ctx.fillText('PEMBURU KOMET v3', p.x + 12, p.y + 22);
  ctx.fillStyle = PALETTE.hudText;
  ctx.font = '13px monospace';
  ctx.fillText('FUEL ' + world.fuel + '%', p.x + 210, p.y + 22);
  bar(ctx, p.x + 285, p.y + 14, 90, world.fuel / 100, '#ff8c42');
  ctx.fillText('ORE ' + world.ore, p.x + 395, p.y + 22);
  ctx.fillText('SKOR ' + world.score.toLocaleString('en-US'), p.x + 480, p.y + 22);
  ctx.fillStyle = PALETTE.hudDim;
  ctx.fillText('@climaxku', p.x + 600, p.y + 22);
  ctx.restore();
  if (world.banner) {
    ctx.save();
    ctx.fillStyle = 'rgba(6, 14, 28, 0.88)';
    ctx.strokeStyle = PALETTE.hudGold;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(BANNER.x, BANNER.y, BANNER.w, BANNER.h, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.hudGold;
    ctx.font = 'bold 15px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(world.banner, BANNER.x + BANNER.w / 2, BANNER.y + 22);
    ctx.restore();
  }
}

export function drawMinimap(ctx, world) {
  const p = PANEL_MINIMAP;
  panel(ctx, p, 'PETA MINI — SISTEM KERRA');
  const mx = p.x + 10;
  const my = p.y + 30;
  const mw = p.w - 20;
  const mh = p.h - 46;
  ctx.save();
  ctx.fillStyle = 'rgba(10, 20, 44, 0.9)';
  ctx.fillRect(mx, my, mw, mh);
  ctx.strokeStyle = 'rgba(47, 212, 196, 0.5)';
  ctx.strokeRect(mx, my, mw, mh);
  const sx = (x) => mx + (x / 1280) * mw;
  const sy = (y) => my + (y / 800) * mh;
  // Orbit elips di peta mini.
  ctx.strokeStyle = 'rgba(120, 180, 255, 0.4)';
  ctx.beginPath();
  ctx.ellipse(sx(830), sy(400), 262 * (mw / 1280), 172 * (mh / 800), 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#ffb347';
  ctx.beginPath(); ctx.arc(sx(SUN.x), sy(SUN.y), 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7fe3d0';
  ctx.beginPath(); ctx.arc(sx(KERRA.x), sy(KERRA.y), 8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffd166';
  ctx.beginPath(); ctx.ellipse(sx(KERRA.x), sy(KERRA.y), 13, 4, -0.31, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#f0a56e';
  ctx.beginPath(); ctx.arc(sx(EMBER4.x), sy(EMBER4.y), 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#eafcff';
  ctx.beginPath(); ctx.arc(sx(world.comet.headX), sy(world.comet.headY), 4, 0, Math.PI * 2); ctx.fill();
  // Kapal sebagai segitiga putih + jejak rute.
  ctx.strokeStyle = 'rgba(242, 245, 255, 0.7)';
  ctx.beginPath();
  ctx.moveTo(sx(world.route[0].x), sy(world.route[0].y));
  for (let i = 1; i < world.route.length; i++) ctx.lineTo(sx(world.route[i].x), sy(world.route[i].y));
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(sx(world.ship.x), sy(world.ship.y) - 5);
  ctx.lineTo(sx(world.ship.x) - 4, sy(world.ship.y) + 4);
  ctx.lineTo(sx(world.ship.x) + 4, sy(world.ship.y) + 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.hudDim;
  ctx.font = '11px monospace';
  ctx.textAlign = 'left';
  // Label SISIR dijajarkan ke KIRI titik (textAlign kanan) supaya tidak
  // terpotong tepi kanan peta mini; KERRA di bawah titiknya.
  ctx.fillText('KERRA', sx(KERRA.x) - 14, sy(KERRA.y) + 18);
  ctx.textAlign = 'right';
  ctx.fillText('SISIR', sx(world.comet.headX) - 6, sy(world.comet.headY) - 6);
  ctx.restore();
}

export function drawTimePanel(ctx, world) {
  const p = PANEL_TIME;
  panel(ctx, p, 'WAKTU MISI');
  ctx.save();
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.hudText;
  ctx.font = 'bold 22px monospace';
  ctx.fillText(formatClock(world.timeSec), p.x + 10, p.y + 50);
  // Detail 12px + teks dipendekkan: panel hanya 197 px lebar, baris 13px
  // sebelumnya terpotong di tepi kanan ("FINAL 7 D...", "CUKUP 2 MANU...").
  ctx.font = '12px monospace';
  ctx.fillStyle = PALETTE.hudDim;
  ctx.fillText('RONDE 3/4 • FINAL 7 DES', p.x + 10, p.y + 70);
  ctx.fillStyle = PALETTE.hudText;
  ctx.fillText('WINDOW SLINGSHOT 06:12', p.x + 10, p.y + 88);
  ctx.fillText('JARAK ' + world.distanceKm.toLocaleString('en-US') + ' km', p.x + 10, p.y + 106);
  ctx.fillStyle = world.fuel < 30 ? '#ff6a5e' : '#7fe3d0';
  ctx.fillText('FUEL ' + world.fuel + '% — 2 MANUVER', p.x + 10, p.y + 124);
  ctx.restore();
}

export function drawLogPanel(ctx, world) {
  const p = PANEL_LOG;
  panel(ctx, p, 'LOG PENEMUAN');
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = '12px monospace';
  let y = p.y + 40;
  for (const entry of world.log) {
    ctx.fillStyle = PALETTE.hudGold;
    ctx.fillText(entry.t, p.x + 10, y);
    ctx.fillStyle = PALETTE.hudText;
    const words = entry.text.split(' ');
    let line = '';
    let ly = y;
    for (const w of words) {
      if (ctx.measureText(line + w).width > p.w - 66) {
        ctx.fillText(line.trim(), p.x + 66, ly);
        ly += 15;
        line = '';
      }
      line += w + ' ';
    }
    ctx.fillText(line.trim(), p.x + 66, ly);
    y = Math.max(y + 30, ly + 18);
  }
  ctx.fillStyle = PALETTE.hudDim;
  ctx.font = '11px monospace';
  ctx.fillText('WASD/panah thrust • SPASI scan', p.x + 10, p.y + p.h - 26);
  ctx.fillText('D dock • KLIK tetapkan tujuan', p.x + 10, p.y + p.h - 12);
  ctx.restore();
}

export function drawHud(ctx, world) {
  // Penjaga geometri: bila ada panel yang menyentuh KERRA, jangan gambar HUD
  // sama sekali — lebih baik tanpa panel daripada menutupi planet (v2).
  if (!panelsClearOfKerra()) return;
  drawTopBar(ctx, world);
  drawMinimap(ctx, world);
  drawTimePanel(ctx, world);
  drawLogPanel(ctx, world);
}
