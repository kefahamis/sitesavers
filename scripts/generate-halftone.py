"""Generate the radial halftone masks in public/patterns (run: python scripts/generate-halftone.py public/patterns).

Dots sit on concentric rings round the top-centre point, largest at the centre
and shrinking outwards. They are split into colour bands by distance; a second,
offset set of small "ghost" dots sits between the rings, as in the reference.
Each band is written as its own SVG, used as a CSS mask so the colour comes
from the token layer.
"""
import math
import os
import sys

W, H = 1200, 720
CX, CY = W / 2, 0
SPACING = 18
R_MAX = 760
BANDS = [('core', 0, 270), ('mid', 270, 480), ('outer', 480, R_MAX)]


def ring_dots(radius, offset=0.0):
    count = max(1, round(math.pi * radius / SPACING))
    for i in range(count + 1):
        angle = math.pi * (i + offset) / count
        x = CX + radius * math.cos(angle)
        y = CY + radius * math.sin(angle)
        if -10 <= x <= W + 10 and y <= H + 10:
            yield x, y


def main_radius(r):
    return 7.4 * (1 - r / R_MAX) ** 1.35


def ghost_radius(r):
    return 3.4 * (1 - r / (R_MAX * 1.12)) ** 0.9


def svg(circles):
    body = ''.join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rad:.1f}"/>' for x, y, rad in circles)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
            f'width="{W}" height="{H}" fill="#fff">{body}</svg>')


def build(out_dir):
    os.makedirs(out_dir, exist_ok=True)
    bands = {name: [] for name, _, _ in BANDS}
    ghost = []
    k = 1
    while k * SPACING < R_MAX:
        r = k * SPACING
        rad = main_radius(r)
        if rad >= 0.6:
            for name, lo, hi in BANDS:
                if lo <= r < hi:
                    bands[name].extend((x, y, rad) for x, y in ring_dots(r))
        gr = r + SPACING / 2
        grad = ghost_radius(gr)
        # Ghost dots only where the main dots have thinned out enough to show them.
        if grad >= 0.6 and gr > 200:
            ghost.extend((x, y, grad) for x, y in ring_dots(gr, offset=0.5))
        k += 1
    sizes = {}
    for name, circles in [*bands.items(), ('ghost', ghost)]:
        path = os.path.join(out_dir, f'halftone-{name}.svg')
        data = svg(circles)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(data)
        sizes[name] = (len(circles), round(len(data) / 1024, 1))
    return sizes


if __name__ == '__main__':
    for name, (n, kb) in build(sys.argv[1]).items():
        print(f'{name:6} {n:5} dots {kb:6} KB')
