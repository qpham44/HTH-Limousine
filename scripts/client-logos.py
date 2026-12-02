"""
Business-client logos for the About band, cut from the single sheet HTH
supplied (../khách hàng tiêu biểu/khachhang_hth.jpg, 12 logos on white).

Each logo is found by its own gap in the white, then recoloured to the same
ivory as scripts/partner-logos.py so the strip reads as one set. AmCham and
Asian Trails are on the sheet too but already come from partner-logos.py.

Run:  python scripts/client-logos.py      (needs numpy and Pillow)
"""

import os

import numpy as np
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC = os.path.join(ROOT, '..', 'khách hàng tiêu biểu', 'khachhang_hth.jpg')
OUT = os.path.join(ROOT, 'public', 'img', 'partners')

IVORY = (238, 234, 213)

# Sheet order: left to right, top to bottom. None = skip (already in the strip).
IDS = [
    'thegrand', 'thebluffs', 'intercontinental', None,
    'senvang', 'pullman', 'hongkongstag', 'hgtravel',
    None, 'exotravel', 'auroratravel', 'vidotour',
]


def runs(profile, min_gap):
    """[start, end) spans where profile is set, joining gaps shorter than min_gap."""
    spans, start, gap = [], None, 0
    for i, on in enumerate(profile):
        if on:
            if start is None:
                start = i
            gap = 0
        elif start is not None:
            gap += 1
            if gap >= min_gap:
                spans.append((start, i - gap + 1))
                start, gap = None, 0
    if start is not None:
        spans.append((start, len(profile) - gap))
    return spans


def main():
    rgb = np.asarray(Image.open(SRC).convert('RGB'), dtype=np.float32)
    dist = np.sqrt(((rgb - 255) ** 2).sum(axis=2))
    alpha = np.clip((dist - 40) / 70, 0, 1)
    ink = dist > 60

    cells = []
    for top, bottom in runs(ink.any(axis=1), 12):
        for left, right in runs(ink[top:bottom].any(axis=0), 30):
            cells.append((left, top, right, bottom))
    if len(cells) != len(IDS):
        raise SystemExit(f'expected {len(IDS)} logos, found {len(cells)}: {cells}')

    os.makedirs(OUT, exist_ok=True)
    for oid, (l, t, r, b) in zip(IDS, cells):
        if oid is None:
            continue
        out = np.zeros((b - t, r - l, 4), dtype=np.uint8)
        out[:, :, 0], out[:, :, 1], out[:, :, 2] = IVORY
        out[:, :, 3] = (alpha[t:b, l:r] * 255).astype(np.uint8)
        img = Image.fromarray(out, 'RGBA')
        img = img.crop(img.getbbox())
        img.thumbnail((520, 140), Image.LANCZOS)
        img.save(os.path.join(OUT, f'{oid}.png'), optimize=True)
        print(oid, img.size)


if __name__ == '__main__':
    main()
