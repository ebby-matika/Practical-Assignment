# 2D stress and strain rosette analyser
Static web app (HTML, SVG, JavaScript; no dependencies). Open `index.html`, or run tests with `node test.js`.

**Live app:** _ https://ebby-matika.github.io/Practical-Assignment/_

## Sign conventions and units
- Tension and extension positive. Positive τxy acts in +y on the +x face.
- Angles in degrees, counter-clockwise from +x. Directions are reported in (−90°, 90°].
- Stress in MPa, strain in µε, E in GPa. γ is engineering shear strain (γ = 2εxy).
- Mohr's circle plots shear **positive downward**, so a CCW plane rotation θ appears as a CCW rotation 2θ.

## Equations
Stress, with c = (σx+σy)/2, d = (σx−σy)/2, R = √(d²+τxy²):
- σ1,2 = c ± R; θp1 = ½ atan2(τxy, d); θp2 = θp1 + 90°
- τmax (in-plane) = R on the plane θp1 − 45°, where σ = c
- Absolute max shear = max(σ1−σ2, |σ1|, |σ2|)/2
- σn = c + d cos2θ + τxy sin2θ; τnt = −d sin2θ + τxy cos2θ

Rosette, from εθ = εx cos²θ + εy sin²θ + γxy sinθ cosθ:

| | Rectangular | Delta |
|---|---|---|
| εx | εa | εa |
| εy | εc | (2εb + 2εc − εa)/3 |
| γxy | 2εb − εa − εc | 2(εb − εc)/√3 |

- ε1,2 = (εx+εy)/2 ± √[((εx−εy)/2)² + (γxy/2)²]; θp1 = ½ atan2(γxy, εx−εy)
- σ1 = E(ε1+νε2)/(1−ν²); σ2 = E(ε2+νε1)/(1−ν²); τxy = Gγxy, G = E/[2(1+ν)]
- εz = −ν(εx+εy)/(1−ν)

## Assumptions
Homogeneous, isotropic, linear elastic material; small strains; plane stress (σz = τxz = τyz = 0); uniform strain over the rosette; no transverse sensitivity or temperature correction. If R = 0, every direction is principal.

## Validation
Expected values come from the hand working below. Computed values come from `node test.js` (same `calc.js` as the app); tolerance 0.002.

### S1: σx = 80, σy = 20, τxy = 40, θ = 30°
c = 50, d = 30, R = √(30²+40²) = 50; θp1 = ½ atan(40/30) = 26.565°
σn = 50 + 30(0.5) + 40(0.86603) = 99.641; τnt = −30(0.86603) + 40(0.5) = −5.981

| Quantity | Expected | Computed |
|---|---|---|
| σ1, σ2 | 100, 0 | 100.000, 0.000 |
| θp1, θs | 26.565°, −18.435° | 26.565°, −18.435° |
| τmax | 50 | 50.000 |
| σn, τnt | 99.641, −5.981 | 99.641, −5.981 |

### S2: σx = −60, σy = 40, τxy = −30, θ = −20°
c = −10, d = −50, R = √3400 = 58.310; 2θp1 = atan2(−30, −50) = −149.036°
σn = −10 − 50(0.76604) − 30(−0.64279) = −29.019; τnt = 50(−0.64279) − 30(0.76604) = −55.121

| Quantity | Expected | Computed |
|---|---|---|
| σ1, σ2 | 48.310, −68.310 | 48.310, −68.310 |
| θp1, θs | −74.518°, 60.482° | −74.518°, 60.482° |
| τmax | 58.310 | 58.310 |
| σn, τnt | −29.019, −55.121 | −29.019, −55.121 |

### R1 rectangular: εa, εb, εc = 600, 500, −200; E = 200; ν = 0.3
εx = 600, εy = −200, γxy = 600; ε1,2 = 200 ± √(400²+300²); θp1 = ½ atan(600/800)
σ1 = 200(700 − 90)/0.91/1000; σ2 = 200(−300 + 210)/0.91/1000

| Quantity | Expected | Computed |
|---|---|---|
| ε1, ε2 | 700, −300 | 700.000, −300.000 |
| θp1 | 18.435° | 18.435° |
| σ1, σ2 | 134.066, −19.780 | 134.066, −19.780 |

### R2 delta: εa, εb, εc = 400, −100, 200; E = 70; ν = 0.33
εx = 400, εy = (−200+400−400)/3 = −66.667, γxy = 2(−300)/√3 = −346.410
ε1,2 = 166.667 ± √(233.333²+173.205²) = 166.667 ± 290.593; θp1 = ½ atan2(−346.410, 466.667)
σ1 = 70(457.260 − 40.896)/0.8911/1000; σ2 = 70(−123.927 + 150.896)/0.8911/1000

| Quantity | Expected | Computed |
|---|---|---|
| ε1, ε2 | 457.260, −123.927 | 457.260, −123.927 |
| θp1 | −18.293° | −18.293° |
| σ1, σ2 | 32.707, 2.119 | 32.707, 2.119 |

## Deploy on GitHub Pages
Upload these files to the root of a public repository, then Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
