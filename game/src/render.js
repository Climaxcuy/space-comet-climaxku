// render.js — menggambar dunia PEMBURU KOMET v3 di canvas: latar bintang,
// Matahari, KERRA bercincin, EMBER-4, komet SISIR, busur slingshot, dan kapal
// LAYANG. Urutan gambar: langit dulu, planet, komet, kapal paling akhir —
// panel HUD digambar terpisah oleh hud.js dan tidak pernah menutupi KERRA.
import { CANVAS_W, CANVAS_H, PALETTE, ORBIT_SUN } from './config.js';
import { makeStarfield, makeNebulae } from './random.js';

export function drawBackground(ctx, world) {
  const g = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
  g.addColorStop(0, PALETTE.bgTop);
  g.addColorStop(1, PALETTE.bgBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  const nebulae = makeNebulae(world.seed, 5, CANVAS_W, CANVAS_H);
  for (const n of nebulae) {
    const rg = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
    rg.addColorStop(0, n.color);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = rg;
    ctx.fillRect(n.x - n.r, n.y - n.r, n.r * 2, n.r * 2);
  }
  ctx.globalAlpha = 1;
  const stars = makeStarfield(world.seed, 230, CANVAS_W, CANVAS_H);
  for (const s of stars) {
    ctx.globalAlpha = 0.45 + 0.55 * Math.abs(Math.sin(s.tw));
    ctx.fillStyle = s.warm ? '#ffe9c4' : PALETTE.star;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawSunOrbit(ctx, world) {
  ctx.save();
  ctx.strokeStyle = 'rgba(120, 180, 255, 0.28)';
  ctx.setLineDash([6, 10]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(ORBIT_SUN.cx, ORBIT_SUN.cy, ORBIT_SUN.rx, ORBIT_SUN.ry, 0.12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawSun(ctx, world) {
  const s = world.sun;
  const glow = ctx.createRadialGradient(s.x, s.y, s.r * 0.4, s.x, s.y, s.r * 2.1);
  glow.addColorStop(0, 'rgba(255, 170, 60, 0.55)');
  glow.addColorStop(1, 'rgba(255, 106, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(s.x - s.r * 2.2, s.y - s.r * 2.2, s.r * 4.4, s.r * 4.4);
  const disc = ctx.createRadialGradient(s.x - 22, s.y - 22, 8, s.x, s.y, s.r);
  disc.addColorStop(0, PALETTE.sunCore);
  disc.addColorStop(0.55, PALETTE.sunMid);
  disc.addColorStop(1, PALETTE.sunEdge);
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 240, 180, 0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(s.x, s.y, s.r + 2, 0, Math.PI * 2);
  ctx.stroke();
  label(ctx, s.name, s.x, s.y + s.r + 22, '#ffd166');
}

export function drawEmber4(ctx, world) {
  const e = world.ember4;
  const g = ctx.createRadialGradient(e.x - 14, e.y - 14, 4, e.x, e.y, e.r);
  g.addColorStop(0, '#f0a56e');
  g.addColorStop(0.6, PALETTE.ember);
  g.addColorStop(1, '#5e2f16');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
  ctx.fill();
  // Kawah-kawah kecil memberi permukaan yang terbaca sebagai tempat.
  ctx.fillStyle = 'rgba(60, 25, 10, 0.55)';
  const craters = [[-16, -8, 9], [10, 12, 12], [18, -16, 7], [-6, 20, 6]];
  for (const [dx, dy, r] of craters) {
    ctx.beginPath();
    ctx.arc(e.x + dx, e.y + dy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255, 190, 130, 0.8)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(e.x, e.y, e.r + 1, 0, Math.PI * 2);
  ctx.stroke();
  // Mercusuar docking di atas permukaan.
  ctx.fillStyle = '#7fe3d0';
  ctx.fillRect(e.x - 2, e.y - e.r - 14, 4, 12);
  ctx.beginPath();
  ctx.arc(e.x, e.y - e.r - 16, 4, 0, Math.PI * 2);
  ctx.fill();
  label(ctx, e.name + ' — POS DOCKING', e.x, e.y + e.r + 20, '#f0a56e');
}

export function drawKerra(ctx, world) {
  const k = world.kerra;
  // Cincin belakang dulu, lalu cakram, lalu cincin depan: planet tampak menembus cincin.
  ctx.save();
  ctx.translate(k.x, k.y);
  ctx.rotate(k.tilt);
  ctx.strokeStyle = 'rgba(255, 209, 102, 0.55)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.ellipse(0, 0, k.ringRx, k.ringRy, 0, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  const glow = ctx.createRadialGradient(k.x, k.y, k.r * 0.6, k.x, k.y, k.r * 1.5);
  glow.addColorStop(0, 'rgba(127, 227, 208, 0.30)');
  glow.addColorStop(1, 'rgba(127, 227, 208, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(k.x - k.r * 1.6, k.y - k.r * 1.6, k.r * 3.2, k.r * 3.2);
  const disc = ctx.createRadialGradient(k.x - 40, k.y - 45, 12, k.x, k.y, k.r);
  disc.addColorStop(0, PALETTE.kerraLight);
  disc.addColorStop(0.45, PALETTE.kerraMid);
  disc.addColorStop(1, PALETTE.kerraDeep);
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(k.x, k.y, k.r, 0, Math.PI * 2);
  ctx.fill();
  // Pita awan melengkung + badai pusaran: permukaan yang terbaca sebagai tempat.
  ctx.save();
  ctx.beginPath();
  ctx.arc(k.x, k.y, k.r, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(k.x - 10, k.y - 55, 95, 0.15, Math.PI - 0.4); ctx.stroke();
  ctx.strokeStyle = 'rgba(8, 40, 70, 0.35)';
  ctx.lineWidth = 13;
  ctx.beginPath(); ctx.arc(k.x, k.y + 8, 110, 0.3, Math.PI - 0.2); ctx.stroke();
  ctx.strokeStyle = 'rgba(127, 227, 208, 0.35)';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(k.x, k.y + 62, 100, 0.5, Math.PI - 0.6); ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(k.x + 52, k.y - 18, 16, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(k.x + 52, k.y - 18, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(160, 240, 225, 0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(k.x, k.y, k.r + 1, 0, Math.PI * 2);
  ctx.stroke();
  ctx.save();
  ctx.translate(k.x, k.y);
  ctx.rotate(k.tilt);
  const ringFront = ctx.createLinearGradient(-k.ringRx, 0, k.ringRx, 0);
  ringFront.addColorStop(0, 'rgba(255, 209, 102, 0.25)');
  ringFront.addColorStop(0.5, PALETTE.kerraRing);
  ringFront.addColorStop(1, 'rgba(255, 209, 102, 0.25)');
  ctx.strokeStyle = ringFront;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.ellipse(0, 0, k.ringRx, k.ringRy, 0, 0, Math.PI);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, k.ringRx + 8, k.ringRy + 5, 0, 0.1, Math.PI - 0.1);
  ctx.stroke();
  ctx.restore();
  // Dua bulan kecil mengorbit KERRA.
  ctx.fillStyle = '#cdd8ea';
  ctx.beginPath(); ctx.arc(k.x - 168, k.y - 96, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(k.x + 188, k.y + 84, 5, 0, Math.PI * 2); ctx.fill();
  label(ctx, 'KERRA — PLANET BERCINCIN', k.x, k.y + k.r + 24, '#7fe3d0');
}

export function drawComet(ctx, world) {
  const c = world.comet;
  const dx = c.tailX - c.headX;
  const dy = c.tailY - c.headY;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  // Ekor: pita gradien + butir es yang memudar — seluruhnya di dalam frame.
  ctx.save();
  ctx.translate(c.headX, c.headY);
  ctx.rotate(Math.atan2(dy, dx));
  const tail = ctx.createLinearGradient(0, 0, len, 0);
  tail.addColorStop(0, 'rgba(234, 252, 255, 0.95)');
  tail.addColorStop(0.4, 'rgba(127, 216, 255, 0.55)');
  tail.addColorStop(1, 'rgba(127, 216, 255, 0)');
  ctx.fillStyle = tail;
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.lineTo(len, -26);
  ctx.lineTo(len, 26);
  ctx.lineTo(0, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  const rand = (i) => ((i * 2654435761) % 1000) / 1000;
  for (let i = 1; i <= 14; i++) {
    const t = i / 15;
    const px = c.headX + dx * t + (rand(i) - 0.5) * 44 * t;
    const py = c.headY + dy * t + (rand(i + 40) - 0.5) * 44 * t;
    ctx.globalAlpha = 0.75 * (1 - t);
    ctx.fillStyle = '#bfefff';
    ctx.beginPath();
    ctx.arc(px, py, 2.5 + 2.5 * (1 - t), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Koma + kepala: inti es terang dengan pijar.
  const coma = ctx.createRadialGradient(c.headX, c.headY, 0, c.headX, c.headY, 30);
  coma.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  coma.addColorStop(0.35, 'rgba(180, 235, 255, 0.55)');
  coma.addColorStop(1, 'rgba(180, 235, 255, 0)');
  ctx.fillStyle = coma;
  ctx.beginPath();
  ctx.arc(c.headX, c.headY, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.cometHead;
  ctx.beginPath();
  ctx.arc(c.headX, c.headY, 8, 0, Math.PI * 2);
  ctx.fill();
  // Label di BAWAH kepala komet: di atas tidak ada ruang (peta mini di
  // pojok kanan atas menutupi label yang menjorok ke kanan — cacat v3 awal).
  label(ctx, 'KOMET SISIR — EKOR ' + c.tailKm + ' KM', c.headX - 60, c.headY + 55, '#bfefff');
}

export function drawSlingshot(ctx, world) {
  const s = world.slingshot;
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 209, 102, 0.75)';
  ctx.setLineDash([12, 9]);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(s.cx, s.cy, s.rx, s.ry, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = PALETTE.hudGold;
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('BUSUR SLINGSHOT', s.cx - s.rx + 8, s.cy - s.ry - 10);
  // Rute putus-putus dari Matahari menuju KERRA.
  ctx.strokeStyle = 'rgba(127, 227, 208, 0.5)';
  ctx.setLineDash([3, 7]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(world.route[0].x, world.route[0].y);
  for (let i = 1; i < world.route.length; i++) ctx.lineTo(world.route[i].x, world.route[i].y);
  ctx.stroke();
  ctx.restore();
  if (world.scan.active) {
    ctx.save();
    ctx.strokeStyle = 'rgba(127, 227, 208, 0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(world.ship.x, world.ship.y, world.scan.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(127, 227, 208, 0.3)';
    ctx.beginPath();
    ctx.arc(world.ship.x, world.ship.y, world.scan.radius * 0.6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

export function drawShip(ctx, world) {
  const sh = world.ship;
  ctx.save();
  ctx.translate(sh.x, sh.y);
  ctx.rotate(sh.angle);
  // Api pendorong: lidah api memanjang dengan thrust, padam saat drift.
  if (sh.thrust > 0) {
    const fl = ctx.createLinearGradient(-14, 0, -14 - 34 * sh.thrust, 0);
    fl.addColorStop(0, 'rgba(255, 200, 90, 0.95)');
    fl.addColorStop(1, 'rgba(255, 106, 0, 0)');
    ctx.fillStyle = fl;
    ctx.beginPath();
    ctx.moveTo(-14, -6);
    ctx.lineTo(-14 - 34 * sh.thrust, 0);
    ctx.lineTo(-14, 6);
    ctx.closePath();
    ctx.fill();
  }
  // Siluet LAYANG: badan runcing, sayap sapu, kokpit kaca, aksen oranye.
  ctx.fillStyle = PALETTE.shipHull;
  ctx.beginPath();
  ctx.moveTo(26, 0);
  ctx.lineTo(-6, -8);
  ctx.lineTo(-18, -20);
  ctx.lineTo(-12, -4);
  ctx.lineTo(-18, 0);
  ctx.lineTo(-12, 4);
  ctx.lineTo(-18, 20);
  ctx.lineTo(-6, 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.shipAccent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(26, 0);
  ctx.lineTo(-6, -8);
  ctx.lineTo(-18, -20);
  ctx.moveTo(26, 0);
  ctx.lineTo(-6, 8);
  ctx.lineTo(-18, 20);
  ctx.stroke();
  ctx.fillStyle = '#0b3d5c';
  ctx.beginPath();
  ctx.ellipse(10, 0, 7, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#9fe8ff';
  ctx.beginPath();
  ctx.ellipse(11, 0, 4, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  label(ctx, 'KAPAL LAYANG', sh.x, sh.y - 34, '#f2f5ff');
  if (world.ship.docked) {
    ctx.save();
    ctx.strokeStyle = '#7fe3d0';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(sh.x, sh.y);
    ctx.lineTo(world.ember4.x, world.ember4.y - world.ember4.r);
    ctx.stroke();
    ctx.restore();
  }
}

function label(ctx, text, x, y, color) {
  ctx.save();
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(3, 8, 18, 0.72)';
  const w = ctx.measureText(text).width + 12;
  ctx.fillRect(x - w / 2, y - 11, w, 17);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y + 2);
  ctx.restore();
}
