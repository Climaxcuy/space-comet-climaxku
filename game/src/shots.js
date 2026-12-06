// shots.js — preset screenshot deterministik untuk PEMBURU KOMET v3.
// ?shot=cover|play|log|map & ?variant=a|b memilih keadaan dunia yang digambar
// SATU frame tetap (tanpa loop animasi), jadi screenshot bisa diulang byte
// demi byte. Nama file mengikuti shots.json starter: 1-cover, 2-play, 3-log,
// 4-map — file pertama menurut nama adalah cover.
import { buildWorld } from './world.js';

export const SHOT_NAMES = ['cover', 'play', 'log', 'map'];

// Nama file screenshot yang dipakai repo ini (pertama menurut nama = cover).
export const SHOT_FILES = {
  cover: '1-cover.jpg',
  play: '2-play.jpg',
  log: '3-log.jpg',
  map: '4-map.jpg',
};

export function shotFromQuery(search) {
  const q = new URLSearchParams(search);
  const shot = SHOT_NAMES.includes(q.get('shot')) ? q.get('shot') : 'cover';
  const variant = q.get('variant') === 'b' ? 'b' : 'a';
  return { shot, variant };
}

export function worldForShot(search) {
  const { shot, variant } = shotFromQuery(search);
  return buildWorld(variant, shot);
}

// Keadaan tiap shot, dipakai main.js untuk status aksesibilitas + judul tab.
export function shotCaption(world) {
  const v = world.variant === 'b' ? 'Varian B — slingshot' : 'Varian A — komet';
  const names = {
    cover: 'Cover: komet SISIR melintas, KERRA bercincin, kapal LAYANG docking',
    play: 'Bermain: LAYANG thrust di busur slingshot KERRA',
    log: 'Log: docking berhasil, scan menjawab, 5 penemuan tercatat',
    map: 'Peta: peta mini sistem KERRA dan panel WAKTU di langit kosong',
  };
  return v + ' — ' + (names[world.shot] || names.cover);
}
