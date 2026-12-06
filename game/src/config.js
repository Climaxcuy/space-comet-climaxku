// config.js — satu-satunya sumber kebenaran untuk geometri layar PEMBURU KOMET v3.
// Aturan keras v3 (perbaikan atas v2): panel peta mini dan panel WAKTU TIDAK BOLEH
// menutupi bagian mana pun dari planet KERRA. KERRA berpusat di (830, 400) dengan
// jari-jari cakram 135 dan cincin terluar rx 210 — jadi KERRA menempati x 620..1040,
// y 265..535. Kedua panel diparkir di langit kosong: peta mini di pojok kanan atas
// (x mulai 1075, di luar 1040) dan panel WAKTU di pojok kanan bawah (y mulai 652,
// di bawah 535). Panel LOG di kiri (x 8..252) jauh dari KERRA. Komet SISIR selalu
// digambar utuh di dalam frame: kepala dan ujung ekor punya margin >= 20 px dari
// semua tepi — tidak ada komet yang terpotong tepi bawah.
export const CANVAS_W = 1280;
export const CANVAS_H = 800;

export const SUN = { x: 150, y: 140, r: 95 };
export const KERRA = { x: 830, y: 400, r: 135, ringRx: 210, ringRy: 52, tilt: -0.31 };
// KERRA bounding box (cakram + cincin): dipakai HUD untuk membuktikan panel tidak menutupinya.
export const KERRA_BOX = { x0: 620, y0: 265, x1: 1040, y1: 535 };
export const EMBER4 = { x: 330, y: 610, r: 48 };

export const PANEL_MINIMAP = { x: 1075, y: 10, w: 197, h: 140 };
export const PANEL_TIME = { x: 1075, y: 652, w: 197, h: 140 };
export const PANEL_LOG = { x: 8, y: 300, w: 244, h: 250 };
export const BAR_TOP = { x: 300, y: 6, w: 700, h: 34 };
export const BANNER = { x: 380, y: 64, w: 520, h: 34 };

// Komet SISIR varian A (hero): kepala di langit atas, ekor menjuntai ke kiri-bawah
// dan berhenti di y 260 — di atas puncak cincin KERRA (y 265) — jadi ekor tidak
// pernah menutupi planet. Ujung ekor punya margin 20 px dari tepi kiri/atas.
export const COMET_A = { headX: 1050, headY: 150, tailX: 700, tailY: 260, tailLen: 360 };
// Komet SISIR varian B (pendukung): kecil di kanan bawah, kepala (1080, 560),
// ekor ke (900, 640) — di atas panel WAKTU (y 652) dan di dalam frame.
export const COMET_B = { headX: 1080, headY: 560, tailX: 900, tailY: 640, tailLen: 190 };

// Busur slingshot: elips putus-putus mengelilingi KERRA, kapal LAYANG menungganginya.
export const SLINGSHOT = { cx: 830, cy: 400, rx: 262, ry: 172 };
export const ORBIT_SUN = { cx: 150, cy: 140, rx: 430, ry: 265 };

export const PALETTE = {
  bgTop: '#050818',
  bgBottom: '#0a1030',
  star: '#dfe8ff',
  sunCore: '#fff3b0',
  sunMid: '#ffb347',
  sunEdge: '#ff6a00',
  kerraDeep: '#0b3d5c',
  kerraMid: '#1b7f8e',
  kerraLight: '#7fe3d0',
  kerraRing: '#ffd166',
  ember: '#c96f3b',
  cometHead: '#eafcff',
  cometTail: '#7fd8ff',
  shipHull: '#f2f5ff',
  shipAccent: '#ff8c42',
  hudBg: 'rgba(6, 14, 28, 0.82)',
  hudBorder: '#2fd4c4',
  hudText: '#cfe9ff',
  hudDim: '#7fa8c9',
  hudGold: '#ffd166',
};

export const WORLD_W = 4000;
export const WORLD_H = 2600;
// Margin minimum komet dari tepi frame (px): kepala maupun ujung ekor.
export const COMET_MARGIN = 20;

// Pemeriksaan geometri: benar bila tidak satu pun panel menyentuh kotak KERRA.
export function panelsClearOfKerra() {
  const panels = [PANEL_MINIMAP, PANEL_TIME, PANEL_LOG, BAR_TOP, BANNER];
  return panels.every((p) => p.x + p.w <= KERRA_BOX.x0 || p.x >= KERRA_BOX.x1
    || p.y + p.h <= KERRA_BOX.y0 || p.y >= KERRA_BOX.y1);
}
