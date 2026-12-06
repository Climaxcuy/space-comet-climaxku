// main.js — boot PEMBURU KOMET v3: rakit dunia, gambar satu frame (mode shot)
// atau jalankan loop permainan (mode main). Semua gambar deterministik dari
// seed tetap; mode shot mematikan loop supaya screenshot stabil.
import { CANVAS_W, CANVAS_H } from './config.js';
import { buildWorld, formatMissionTime } from './world.js';
import { drawBackground, drawSunOrbit, drawSun, drawEmber4, drawKerra, drawComet, drawSlingshot, drawShip } from './render.js';
import { drawHud } from './hud.js';
import { createInput, bindCanvasClick, stepShip } from './input.js';
import { worldForShot, shotCaption } from './shots.js';
import { createAudio } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

export function renderFrame(world) {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  drawBackground(ctx, world);
  drawSunOrbit(ctx, world);
  drawSun(ctx, world);
  drawEmber4(ctx, world);
  drawSlingshot(ctx, world);
  drawKerra(ctx, world);
  drawComet(ctx, world);
  drawShip(ctx, world);
  drawHud(ctx, world);
}

function announce(world) {
  status.textContent = 'PEMBURU KOMET v3. ' + shotCaption(world)
    + '. Fuel ' + world.fuel + ' persen, ore ' + world.ore
    + ', waktu misi ' + formatMissionTime(world.timeSec) + '.';
}

function runShotMode() {
  const world = worldForShot(window.location.search);
  renderFrame(world);
  announce(world);
  document.title = 'PEMBURU KOMET v3 — ' + shotCaption(world);
}

function runPlayMode() {
  const world = buildWorld('a', 'cover');
  world.banner = null;
  const input = createInput();
  const audio = createAudio();
  bindCanvasClick(canvas, input);
  input.onScan = () => { world.scan.active = true; audio.scan(); announce(world); };
  input.onDock = () => {
    const d = Math.hypot(world.ship.x - world.ember4.x, world.ship.y - world.ember4.y);
    if (d < 220) {
      world.ship.docked = true;
      world.banner = 'DOCKING BERHASIL — LAYANG ↔ EMBER-4';
      world.ore += 6;
      audio.dock();
    }
  };
  let last = performance.now();
  let elapsed = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;
    world.timeSec = 15157 + Math.floor(elapsed); // Jam misi jalan dari T+04:12:37.
    const thrusting = stepShip(world.ship, input, world.fuel, dt);
    if (thrusting) {
      world.fuel = Math.max(0, world.fuel - dt * 1.5);
      if (Math.random() < 0.06) audio.thrust();
    }
    const cd = Math.hypot(world.ship.x - world.comet.headX, world.ship.y - world.comet.headY);
    if (cd < 120 && !world.comet.scanned) {
      world.comet.scanned = true;
      world.banner = 'KOMET SISIR DITEMUKAN — EKOR ES 12 KM';
      world.score += 2500;
      audio.discovery();
    }
    renderFrame(world);
    requestAnimationFrame(frame);
  }
  announce(world);
  requestAnimationFrame(frame);
}

if (new URLSearchParams(window.location.search).has('shot')) runShotMode();
else runPlayMode();
