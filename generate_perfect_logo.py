from PIL import Image, ImageDraw, ImageFont
import numpy as np

# Canvas dimensions
W, H = 260, 370

svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="100%" height="100%">
  <defs>
    <!-- Authentic Official Palette -->
    <linearGradient id="redPillar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#EA1D18" />
      <stop offset="100%" stop-color="#D01511" />
    </linearGradient>
    <linearGradient id="blueFlame" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0052CC" />
      <stop offset="100%" stop-color="#003D99" />
    </linearGradient>
    <!-- Soft Ambient Drop Shadow for 3D/Luxury feel -->
    <filter id="subtleShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity="0.15" />
    </filter>
  </defs>

  <!-- Arched Blue Inner Frame Line -->
  <!-- Starts above the chevron, goes vertically up, curves 90 degrees, and runs horizontally to the right -->
  <path d="M 38 236 L 38 65 Q 38 48 55 48 L 228 48" stroke="#0052CC" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />

  <!-- Outer Text: SHREE NARAYAN along left vertical -->
  <text x="-230" y="24" transform="rotate(-90)" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="12.5" font-weight="800" fill="#EA1D18" letter-spacing="1.8">SHREE NARAYAN</text>

  <!-- Outer Text: VIDHYALAY along top horizontal -->
  <text x="58" y="34" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="12.5" font-weight="800" fill="#EA1D18" letter-spacing="2.2">VIDHYALAY</text>

  <!-- ─── CENTRAL MONOGRAM: N, V & S ─── -->

  <!-- Left Red Vertical Pillar of N -->
  <rect x="95" y="87" width="16" height="149" fill="url(#redPillar)" />

  <!-- Right Red Vertical Pillar of N -->
  <rect x="218" y="87" width="17" height="149" fill="url(#redPillar)" />

  <!-- Bottom Red Chevron (V) -->
  <polygon points="28,236 128,318 228,236 198,236 128,294 58,236" fill="url(#redPillar)" />

  <!-- Central Soaring Blue Flame (S) — Smooth Continuous Cubic Béziers -->
  <!-- Starts at pointed top tip (113, 72), sweeps out to right, tapers down to bottom tip (210, 233), then curves back up -->
  <path d="M 113 72 
           C 122 98, 152 124, 187 145 
           C 222 166, 224 208, 210 233 
           C 192 205, 146 175, 117 145 
           C 102 125, 104 95, 113 72 Z" 
        fill="url(#blueFlame)" />

  <!-- Bottom Red Rule Line -->
  <line x1="28" y1="328" x2="228" y2="328" stroke="#EA1D18" stroke-width="1.4" />

  <!-- Bottom Blue Text: VADODARA -->
  <text x="128" y="352" text-anchor="middle" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="17" font-weight="900" fill="#0052CC" letter-spacing="4">VADODARA</text>
</svg>'''

with open('snv-site/public/snv_logo.svg', 'w', encoding='utf-8') as f:
    f.write(svg_content.strip())

print('Saved snv-site/public/snv_logo.svg with smooth Bezier flame and exact proportions.')
