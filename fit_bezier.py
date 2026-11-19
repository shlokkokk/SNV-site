import numpy as np
from PIL import Image
from scipy.interpolate import UnivariateSpline
from scipy.optimize import minimize

# 1. Extract flame boundary from high-res image
im = Image.open('snv-site/public/snv_logo_official_highres.png').convert('RGB')
arr = np.array(im)
blue_mask = (arr[:, :, 2] > 160) & (arr[:, :, 0] < 90) & (arr[:, :, 1] < 130) & (np.arange(arr.shape[0])[:, None] < 240)

ys, x_lefts, x_rights = [], [], []
for y in range(72, 234):
    xs = np.where(blue_mask[y, :])[0]
    if len(xs) > 0:
        ys.append(y)
        x_lefts.append(xs.min())
        x_rights.append(xs.max())

spl_left = UnivariateSpline(ys, x_lefts, s=len(ys)*1.8)
spl_right = UnivariateSpline(ys, x_rights, s=len(ys)*1.8)

# Sample 50 points on outer curve and 50 on inner curve
y_eval = np.linspace(72, 233, 50)
outer_pts = np.column_stack([spl_right(y_eval), y_eval])
inner_pts = np.column_stack([spl_left(y_eval), y_eval])

# Fit 2 cubic Béziers to outer curve
# Segment 1: from (114.3, 72.0) to mid point (189.5, 148.3)
# Segment 2: from (189.5, 148.3) to (208.4, 233.0)

def fit_single_bezier(pts):
    p0 = pts[0]
    p3 = pts[-1]
    n = len(pts)
    t = np.linspace(0, 1, n)[:, None]
    
    def loss(params):
        p1 = params[:2]
        p2 = params[2:]
        b = (1-t)**3 * p0 + 3*(1-t)**2 * t * p1 + 3*(1-t) * t**2 * p2 + t**3 * p3
        return np.sum((b - pts)**2)
    
    # Initial guess
    init_p1 = p0 + (p3 - p0) * 0.33
    init_p2 = p0 + (p3 - p0) * 0.66
    res = minimize(loss, np.concatenate([init_p1, init_p2]), method='L-BFGS-B')
    return p0, res.x[:2], res.x[2:], p3

# Split outer curve into 2 halves
outer_half1 = outer_pts[:26]
outer_half2 = outer_pts[25:]
o_p0, o_p1, o_p2, o_p3 = fit_single_bezier(outer_half1)
o2_p0, o2_p1, o2_p2, o2_p3 = fit_single_bezier(outer_half2)

# Split inner curve into 2 halves (from bottom to top)
inner_reversed = inner_pts[::-1]
inner_half1 = inner_reversed[:26]
inner_half2 = inner_reversed[25:]
i_p0, i_p1, i_p2, i_p3 = fit_single_bezier(inner_half1)
i2_p0, i2_p1, i2_p2, i2_p3 = fit_single_bezier(inner_half2)

print(f"Outer 1: C {o_p1[0]:.2f} {o_p1[1]:.2f}, {o_p2[0]:.2f} {o_p2[1]:.2f}, {o_p3[0]:.2f} {o_p3[1]:.2f}")
print(f"Outer 2: C {o2_p1[0]:.2f} {o2_p1[1]:.2f}, {o2_p2[0]:.2f} {o2_p2[1]:.2f}, {o2_p3[0]:.2f} {o2_p3[1]:.2f}")
print(f"Inner 1: C {i_p1[0]:.2f} {i_p1[1]:.2f}, {i_p2[0]:.2f} {i_p2[1]:.2f}, {i_p3[0]:.2f} {i_p3[1]:.2f}")
print(f"Inner 2: C {i2_p1[0]:.2f} {i2_p1[1]:.2f}, {i2_p2[0]:.2f} {i2_p2[1]:.2f}, {i2_p3[0]:.2f} {i2_p3[1]:.2f}")

# Now write the ultimate SVG
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 375" width="100%" height="100%">
  <defs>
    <linearGradient id="redPillar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#E5261F" />
      <stop offset="100%" stop-color="#C71812" />
    </linearGradient>
    <linearGradient id="blueFlame" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0050E6" />
      <stop offset="100%" stop-color="#0035A8" />
    </linearGradient>
  </defs>

  <!-- Blue Curved Inner Border Frame -->
  <path d="M 38 236 L 38 65 Q 38 48 55 48 L 235 48" stroke="#0050E6" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />

  <!-- Outer Text: SHREE NARAYAN (vertical left) -->
  <text x="-230" y="24" transform="rotate(-90)" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="12.5" font-weight="800" fill="#E5261F" letter-spacing="1.5" textLength="168" lengthAdjust="spacingAndGlyphs">SHREE NARAYAN</text>

  <!-- Outer Text: VIDHYALAY (horizontal top) -->
  <text x="60" y="35" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="12.5" font-weight="800" fill="#E5261F" letter-spacing="1.8" textLength="168" lengthAdjust="spacingAndGlyphs">VIDHYALAY</text>

  <!-- Left Red Pillar of N -->
  <rect x="95" y="87" width="17" height="149" fill="url(#redPillar)" />

  <!-- Right Red Pillar of N -->
  <rect x="218" y="87" width="17" height="149" fill="url(#redPillar)" />

  <!-- Bottom Red Chevron (V) -->
  <polygon points="28,236 128,318 228,236 196,236 128,292 60,236" fill="url(#redPillar)" />

  <!-- Soaring Blue Flame (S) — Exact 4-Segment Cubic Bézier Spline -->
  <path d="M {o_p0[0]:.2f} {o_p0[1]:.2f}
           C {o_p1[0]:.2f} {o_p1[1]:.2f}, {o_p2[0]:.2f} {o_p2[1]:.2f}, {o_p3[0]:.2f} {o_p3[1]:.2f}
           C {o2_p1[0]:.2f} {o2_p1[1]:.2f}, {o2_p2[0]:.2f} {o2_p2[1]:.2f}, {o2_p3[0]:.2f} {o2_p3[1]:.2f}
           C {i_p1[0]:.2f} {i_p1[1]:.2f}, {i_p2[0]:.2f} {i_p2[1]:.2f}, {i_p3[0]:.2f} {i_p3[1]:.2f}
           C {i2_p1[0]:.2f} {i2_p1[1]:.2f}, {i2_p2[0]:.2f} {i2_p2[1]:.2f}, {i2_p3[0]:.2f} {i2_p3[1]:.2f} Z"
        fill="url(#blueFlame)" />

  <!-- Bottom Red Rule Line -->
  <line x1="28" y1="328" x2="228" y2="328" stroke="#E5261F" stroke-width="1.4" />

  <!-- Bottom Text: VADODARA -->
  <text x="128" y="354" text-anchor="middle" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="18" font-weight="900" fill="#0050E6" letter-spacing="4.5" textLength="160" lengthAdjust="spacingAndGlyphs">VADODARA</text>
</svg>'''

with open('snv-site/public/snv_logo.svg', 'w', encoding='utf-8') as f:
    f.write(svg.strip())

print("Successfully written snv-site/public/snv_logo.svg with cubic Bezier paths!")
