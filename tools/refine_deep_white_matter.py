"""Refine the bilateral deep white matter field on the atlas 3D T1."""
import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

from refine_frontal_boundaries import load_json, load_rgba, spans

EXCLUSIONS = (
    "basal-cit168", "diencephalon-fields", "mesial-fields", "callosum-fields",
    "caudate-parts", "ventricular-fields", "capsule-fields",
)


def generate(root):
    corrections = {}
    for series in load_json(root / "brain-data.json")["series"]:
        plane = series["id"]
        if plane not in ("ax", "cor", "sag"):
            continue
        masks = []
        for frame in series["frames"]:
            name = frame["annotation"]
            white = root / "deep-white-matter" / f"{name}.png"
            masks.append(load_rgba(white)[0] >= 12 if white.is_file() else None)
        for index, (frame, mask) in enumerate(zip(series["frames"], masks)):
            if mask is None:
                continue
            name = frame["annotation"]
            signal = np.asarray(Image.open(root / frame["src"]).convert("L"))
            excluded = np.zeros_like(mask)
            for region in EXCLUSIONS:
                source = root / region / f"{name}.png"
                if source.is_file():
                    excluded |= load_rgba(source)[0] >= 12
            keep_clear = ndimage.binary_dilation(excluded, iterations=1)
            tissue = ndimage.median_filter(signal, size=3)
            yy, xx = np.ogrid[:mask.shape[0], :mask.shape[1]]
            mid = frame["width"] / 2
            sides = (np.ones_like(mask),)
            if plane != "sag":
                lateral = xx if plane == "ax" else .918378 * xx + .001784 * yy + .039949 * index + 15.4395
                right = np.broadcast_to(lateral < mid, mask.shape)
                sides = (right, ~right)
            added = np.zeros_like(mask)
            for side in sides:
                seed = mask & side & ~excluded
                if seed.sum() < 45:
                    continue
                # Add contiguous voxels only in a narrow neighborhood of the
                # existing field, using T1 signal from the same hemisphere.
                floor = max(145, float(np.percentile(tissue[seed], 30)))
                neighborhood = ndimage.binary_dilation(seed, iterations=8)
                candidate = side & neighborhood & ~keep_clear & (signal >= floor) & (tissue >= floor)
                added |= ndimage.binary_propagation(seed, mask=seed | candidate) & ~mask
            # Keep even antialiased capsule and nuclear edges free of the broad field.
            flags = added.astype(np.uint8) + 2 * (mask & excluded).astype(np.uint8)
            if flags.any():
                corrections[name] = spans(flags)
    return json.dumps(corrections, indent=2) + "\n"


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--assets", type=Path, default=root / "build" / "runtime-assets")
    parser.add_argument("--output", type=Path, default=root / "runtime-overrides" / "380" / "deep-white-matter-boundaries.json")
    args = parser.parse_args()
    args.output.write_text(generate(args.assets))
