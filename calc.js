// Pure equations. Angles in degrees, counter-clockwise (CCW) positive from +x.
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
const wrap = a => { a = ((a % 180) + 180) % 180; return a > 90 ? a - 180 : a; }; // (-90, 90]

function stress(sx, sy, txy, theta) {
  const c = (sx + sy) / 2, d = (sx - sy) / 2, R = Math.hypot(d, txy);
  const s1 = c + R, s2 = c - R, t2 = 2 * rad(theta);
  const iso = R <= 1e-9 * Math.max(1, Math.abs(c)); // every direction is principal
  const p1 = iso ? null : deg(Math.atan2(txy, d)) / 2;
  return {
    c, R, s1, s2, p1,
    p2: iso ? null : wrap(p1 + 90),
    ts: iso ? null : wrap(p1 - 45),             // plane where shear = +R
    absMax: Math.max(s1 - s2, Math.abs(s1), Math.abs(s2)) / 2, // third principal stress = 0
    sn: c + d * Math.cos(t2) + txy * Math.sin(t2),
    sn90: c - d * Math.cos(t2) - txy * Math.sin(t2),
    tnt: -d * Math.sin(t2) + txy * Math.cos(t2)
  };
}

// Strains in microstrain, E in GPa, stresses in MPa.
function rosette(type, a, b, c, E, nu) {
  const ex = a;
  const ey = type === 'rect' ? c : (2 * b + 2 * c - a) / 3;
  const gxy = type === 'rect' ? 2 * b - a - c : 2 * (b - c) / Math.sqrt(3);
  const m = stress(ex, ey, gxy / 2, 0);          // same transformation, using gamma/2
  const k = E / (1 - nu * nu) / 1000, G = E / (2 * (1 + nu)) / 1000;
  return {
    ex, ey, gxy, e1: m.s1, e2: m.s2, p1: m.p1, p2: m.p2, gmax: 2 * m.R,
    e3: -nu / (1 - nu) * (ex + ey),
    s1: k * (m.s1 + nu * m.s2), s2: k * (m.s2 + nu * m.s1),
    sx: k * (ex + nu * ey), sy: k * (ey + nu * ex), txy: G * gxy
  };
}
if (typeof module !== 'undefined') module.exports = { stress, rosette, wrap };
