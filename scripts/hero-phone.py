"""Cut the phone hero out of the arrival film.

The film is 16:9; a phone is upright. The van's strip of the film is kept at
the full width of the screen, and one still plate carries on the sky above it
and the paving below it.

    python scripts/hero-phone.py <folder of film frames as 001.png ...>

Writes public/img/hero-phone/v3/: 00.webp ... NN.webp and plate.webp.
The folder is cached for a year: write to a new version when anything changes.
"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

SRC = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent.parent / 'public/img/hero-phone/v3'
X0, X1 = 100, 1540          # the parked van, with a little air either side
W, H = 1080, 810            # 1440 x 1080 scaled: 4:3
SKY, GROUND = 1800, 720     # plate added above and below, at the same scale
PICK = [*range(1, 80, 2), *range(82, 161, 3), 172]


def cut(n):
    im = cv2.imread(str(SRC / f'{n:03d}.png'))[:, X0:X1]
    return cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA)


def save(im, name, q):
    Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGR2RGB)).save(OUT / name, quality=q, method=6)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for i, n in enumerate(PICK):
        save(cut(n), f'{i:02d}.webp', 58)

    first = cut(1).astype(np.float32)
    rng = np.random.default_rng(1)
    # Sky: the film's top row without the tower tip, deepening upwards.
    row = np.median(first[:6], axis=0)
    x = np.arange(W)
    sky = (x < 396) | (x > 564)
    row = np.stack([np.polyval(np.polyfit(x[sky], row[sky, c], 2), x) for c in range(3)], 1)
    t = np.linspace(1, 0, SKY)[:, None, None] ** 0.9
    top = row[None] * (1 - t) + row[None] * np.array([0.50, 0.42, 0.40]) * t
    # Paving: the last rows mirrored, softened and darkened away from the van.
    rows = first[-120:]
    base = cv2.GaussianBlur(rows, (0, 0), 14)
    tile = np.concatenate([rows[::-1], rows] * 3)[:GROUND]
    soft = np.concatenate([base[::-1], base] * 3)[:GROUND]
    k = np.linspace(0, 1, GROUND)[:, None, None]
    low = (tile * (1 - k) + soft * k) * (1 - 0.72 * np.minimum(1, k * 1.6))
    plate = np.concatenate([top, first, low])
    plate += rng.normal(0, 1.1, plate.shape[:2])[..., None]  # keeps the sky from banding
    save(np.clip(plate, 0, 255).astype(np.uint8), 'plate.webp', 74)
    print(len(PICK), 'frames,', sum(f.stat().st_size for f in OUT.glob('??.webp')) // 1024, 'KB; plate',
          (OUT / 'plate.webp').stat().st_size // 1024, 'KB')


main()
