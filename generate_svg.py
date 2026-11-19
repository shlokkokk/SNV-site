from PIL import Image
import numpy as np

img = Image.open('snv-site/public/snv_logo_tight.png').convert('RGB')
arr = np.array(img)
h, w, _ = arr.shape

# Mask blue flame: B in [150, 255], R < 100, G < 140
# Only inside the upper region (Y < 225)
blue_mask = (arr[:, :, 2] > 150) & (arr[:, :, 0] < 100) & (arr[:, :, 1] < 140) & (np.arange(h)[:, None] < 225)

# Extract the left and right boundary for each row of the flame
flame_rows = []
for y in range(h):
    xs = np.where(blue_mask[y, :])[0]
    if len(xs) > 0:
        flame_rows.append((y, xs.min(), xs.max()))

# Build outer contour: start at top-left, go down along right edge, then come back up along left edge
top_y = flame_rows[0][0]
right_edge = [(max_x, y) for y, min_x, max_x in flame_rows]
left_edge = [(min_x, y) for y, min_x, max_x in reversed(flame_rows)]

# Sample every 3 points for smooth rendering
pts = right_edge[::2] + left_edge[::2]

path_data = "M " + " L ".join(f"{x},{y}" for x, y in pts) + " Z"

# Now generate sharp SVG
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="100%" height="100%">
  <defs>
    <linearGradient id="redPillar" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ED1C24" />
      <stop offset="100%" stop-color="#C81017" />
    </linearGradient>
    <linearGradient id="blueFlame" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0052CC" />
      <stop offset="100%" stop-color="#0747A6" />
    </linearGradient>
  </defs>

  <!-- Blue curved border guide line -->
  <path d="M 28 226 L 28 50 Q 28 35 45 35 L 225 35" stroke="#0052CC" stroke-width="1.8" fill="none" stroke-linecap="round" />

  <!-- Outer Red Text: SHREE NARAYAN along left vertical -->
  <text x="-224" y="18" transform="rotate(-90)" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#ED1C24" letter-spacing="1">SHREE NARAYAN</text>

  <!-- Outer Red Text: VIDHYALAY along top horizontal -->
  <text x="50" y="24" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="bold" fill="#ED1C24" letter-spacing="1">VIDHYALAY</text>

  <!-- Left Red Pillar of N -->
  <rect x="95" y="70" width="16" height="156" fill="url(#redPillar)" rx="0.5" />

  <!-- Right Red Pillar of N -->
  <rect x="218" y="70" width="18" height="156" fill="url(#redPillar)" rx="0.5" />

  <!-- Bottom Red Chevron (V) -->
  <polygon points="32,226 127,305 226,226 195,226 127,278 63,226" fill="url(#redPillar)" />

  <!-- Central Soaring Blue Flame (S) -->
  <path d="{path_data}" fill="url(#blueFlame)" />

  <!-- Bottom Red Rule Line -->
  <line x1="31" y1="312" x2="225" y2="312" stroke="#ED1C24" stroke-width="1.2" />

  <!-- Bottom Blue Text: VADODARA -->
  <text x="128" y="334" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="900" fill="#0052CC" letter-spacing="3.5">VADODARA</text>
</svg>'''

with open('snv-site/public/snv_logo.svg', 'w', encoding='utf-8') as f:
    f.write(svg)

print("Generated snv-site/public/snv_logo.svg with sampled flame points:", len(pts))
