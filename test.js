const { stress, rosette } = require('./calc.js');
let bad = 0;
function check(name, got, want) {
  console.log(name);
  for (const k in want) {
    const ok = Math.abs(got[k] - want[k]) < 0.002;
    if (!ok) bad++;
    console.log(`  ${k}: expected ${want[k]}, computed ${got[k].toFixed(3)} ${ok ? 'PASS' : 'FAIL'}`);
  }
}
check('S1', stress(80, 20, 40, 30), { s1: 100, s2: 0, p1: 26.565, R: 50, ts: -18.435, sn: 99.641, tnt: -5.981, sn90: 0.359 });
check('S2', stress(-60, 40, -30, -20), { s1: 48.310, s2: -68.310, p1: -74.518, R: 58.310, ts: 60.482, sn: -29.019, tnt: -55.121, sn90: 9.019 });
check('R1 rectangular', rosette('rect', 600, 500, -200, 200, 0.3), { ex: 600, ey: -200, gxy: 600, e1: 700, e2: -300, p1: 18.435, s1: 134.066, s2: -19.780 });
check('R2 delta', rosette('delta', 400, -100, 200, 70, 0.33), { ex: 400, ey: -66.667, gxy: -346.410, e1: 457.260, e2: -123.927, p1: -18.293, s1: 32.707, s2: 2.119 });
console.log(bad ? `${bad} FAILED` : 'All passed');
process.exit(bad ? 1 : 0);
