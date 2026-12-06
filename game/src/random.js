// random.js — angka acak deterministik (mulberry32) untuk PEMBURU KOMET v3.
// Semua yang acak di layar — bintang, nebula, butir debu ekor komet — lahir dari
// seed tetap, jadi dua run game yang sama menggambar piksel yang sama.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeStarfield(seed, count, w, h) {
  const rand = mulberry32(seed);
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: rand() * w,
      y: rand() * h,
      r: 0.5 + rand() * 1.6,
      tw: rand() * Math.PI * 2,
      warm: rand() > 0.82,
    });
  }
  return stars;
}

export function makeNebulae(seed, count, w, h) {
  // Seed digeser +77 supaya nebula dan bintang tidak pernah berimpit pola.
  const rand = mulberry32(seed + 77);
  const hues = ['#123a6b', '#3b1d5e', '#0d4a44', '#4a2a12'];
  const blobs = [];
  for (let i = 0; i < count; i++) {
    blobs.push({
      x: rand() * w,
      y: rand() * h,
      r: 120 + rand() * 180,
      color: hues[i % hues.length],
    });
  }
  return blobs;
}
