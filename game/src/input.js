// input.js — kendali kapal LAYANG: keyboard (WASD / panah = thrust, Spasi =
// scan, D = dock) dan mouse (klik menetapkan tujuan). Fisika: thrust menambah
// kecepatan, drift meluruh pelan, fuel terkuras tiap manuver — rute jadi
// keputusan, bukan jalan lurus gratis.
export function createInput() {
  const keys = new Set();
  const state = {
    keys,
    target: null,
    onScan: null,
    onDock: null,
    onThrust: null,
  };
  function keyName(e) {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    return k;
  }
  window.addEventListener('keydown', (e) => {
    const k = keyName(e);
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    if (k === ' ' && !keys.has(' ')) state.onScan && state.onScan();
    if (k === 'd' && !keys.has('d')) state.onDock && state.onDock();
    keys.add(k);
  });
  window.addEventListener('keyup', (e) => keys.delete(keyName(e)));
  window.addEventListener('blur', () => keys.clear());
  return state;
}

export function bindCanvasClick(canvas, input, toWorld) {
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 1280;
    const y = ((e.clientY - rect.top) / rect.height) * 800;
    input.target = toWorld ? toWorld(x, y) : { x, y };
  });
}

// Satu langkah fisika kapal: dt detik, thrust dari tombol yang ditekan.
export function stepShip(ship, input, fuel, dt) {
  ship.vx ??= 0;
  ship.vy ??= 0;
  const ax = (input.keys.has('d') || input.keys.has('arrowright') ? 1 : 0)
    - (input.keys.has('a') || input.keys.has('arrowleft') ? 1 : 0);
  const ay = (input.keys.has('s') || input.keys.has('arrowdown') ? 1 : 0)
    - (input.keys.has('w') || input.keys.has('arrowup') ? 1 : 0);
  const thrusting = (ax !== 0 || ay !== 0) && fuel > 0;
  if (thrusting) {
    ship.vx = (ship.vx ?? 0) + ax * 140 * dt;
    ship.vy = (ship.vy ?? 0) + ay * 140 * dt;
    ship.angle = Math.atan2(ship.vy, ship.vx);
    ship.thrust = 1;
  } else {
    ship.thrust = 0;
  }
  // Drift: kecepatan meluruh sangat pelan — kapal terasa melayang.
  ship.vx = (ship.vx ?? 0) * (1 - 0.12 * dt);
  ship.vy = (ship.vy ?? 0) * (1 - 0.12 * dt);
  ship.x += (ship.vx ?? 0) * dt;
  ship.y += (ship.vy ?? 0) * dt;
  // Tujuan klik: belok pelan menuju titik, berhenti di radius 12 px.
  if (input.target) {
    const dx = input.target.x - ship.x;
    const dy = input.target.y - ship.y;
    const d = Math.hypot(dx, dy);
    if (d < 12) {
      input.target = null;
    } else if (fuel > 0) {
      ship.vx = (ship.vx ?? 0) + (dx / d) * 60 * dt;
      ship.vy = (ship.vy ?? 0) + (dy / d) * 60 * dt;
      ship.angle = Math.atan2(ship.vy, ship.vx);
      ship.thrust = 0.7;
    }
  }
  ship.x = Math.max(24, Math.min(1256, ship.x));
  ship.y = Math.max(24, Math.min(776, ship.y));
  return thrusting;
}
