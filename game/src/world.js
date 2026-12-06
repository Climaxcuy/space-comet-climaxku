// world.js — keadaan dunia PEMBURU KOMET v3: Matahari, KERRA, EMBER-4, komet
// SISIR, kapal LAYANG, busur slingshot, orbit, sumber daya, dan log penemuan.
// Satu fungsi buildWorld(variant, shot) melahirkan seluruh keadaan dari seed
// tetap — tidak ada Date.now di jalur gambar, jadi screenshot deterministik.
import { SUN, KERRA, EMBER4, COMET_A, COMET_B, SLINGSHOT } from './config.js';

export const VARIANTS = { A: 'a', B: 'b' };

export function buildWorld(variant, shot) {
  const comet = variant === 'b' ? COMET_B : COMET_A;
  const world = {
    variant,
    shot,
    seed: variant === 'b' ? 20261204 + 2 : 20261204,
    timeSec: 15157, // Jam misi T+04:12:37 — formatClock menampilkannya utuh.
    fuel: 78,
    ore: 12,
    score: 12480,
    distanceKm: 1204,
    sun: { ...SUN, name: 'MATAHARI' },
    kerra: { ...KERRA, name: 'KERRA', moons: 2, ringNote: 'cincin es berpijar' },
    ember4: { ...EMBER4, name: 'EMBER-4', note: 'pos docking' },
    comet: {
      ...comet,
      name: 'SISIR',
      tailKm: variant === 'b' ? 6 : 12,
      speed: 41,
      found: true,
      scanned: false,
    },
    slingshot: { ...SLINGSHOT },
    ship: {
      name: 'LAYANG',
      // Varian A: kapal mendekati docking di sisi kiri KERRA.
      // Varian B: kapal menunggangi puncak busur slingshot.
      x: variant === 'b' ? 830 : 692,
      y: variant === 'b' ? 232 : 332,
      angle: variant === 'b' ? -0.5 : 0.62,
      thrust: shot === 'play' ? 1 : 0.6,
      docked: shot === 'log',
    },
    scan: { active: shot === 'log' || shot === 'map', radius: shot === 'log' ? 190 : 120 },
    route: [
      { x: 150, y: 140 }, { x: 420, y: 300 }, { x: 692, y: 332 }, { x: 830, y: 400 },
    ],
    discoveries: [
      { t: 'T+00:41', text: 'EMBER-4: besi 12 unit' },
      { t: 'T+01:58', text: 'KERRA: cincin es bersinyal' },
      { t: 'T+03:07', text: 'Sinyal aneh sabuk luar' },
      { t: 'T+04:02', text: 'SISIR: ekor es 12 km' },
      { t: 'T+04:12', text: 'DOCKING siap di EMBER-4' },
    ],
    log: [],
    banner: null,
  };
  if (shot === 'cover') {
    world.banner = 'KOMET SISIR DITEMUKAN — EKOR ES 12 KM';
    world.fuel = 78;
  } else if (shot === 'play') {
    world.banner = null;
    world.fuel = 64;
    world.ore = 18;
    world.score = 14820;
    world.ship.x = variant === 'b' ? 760 : 640;
    world.ship.y = variant === 'b' ? 268 : 380;
    world.ship.angle = variant === 'b' ? -0.9 : 0.35;
  } else if (shot === 'log') {
    world.banner = 'DOCKING BERHASIL — LAYANG ↔ EMBER-4';
    world.fuel = 71;
    world.ore = 24;
    world.score = 16240;
  } else if (shot === 'map') {
    world.banner = null;
    world.fuel = 82;
    world.timeSec = 14897; // T+04:08:17 — sedikit lebih awal, rute masih terbuka.
  }
  world.log = world.discoveries.slice(0, shot === 'cover' ? 4 : 5);
  return world;
}

export function formatMissionTime(totalSec) {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  return 'T+' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
}

export function formatClock(totalSec) {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return 'T+' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}
