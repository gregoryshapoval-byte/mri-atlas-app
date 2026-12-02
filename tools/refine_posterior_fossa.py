"""Refine posterior fossa contours on the atlas 3D T1. Requires NumPy, Pillow and SciPy."""
import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

from refine_frontal_boundaries import load_json, load_rgba, spans

STEM = {4215, 4216, 4217}
LOBES = {4219, 4220, 4221}
PEDUNCLES = {4451, 4452, 4453}
RETIRED_LAYERS = {"cerebellar-fields", "cerebellar-opposite", "cerebellum-coverage", "basal-coverage"}


def generate(root):
    native = load_json(root / "brain-labels.json")
    regional = load_json(root / "brain-regional-masks.json")
    refinements = load_json(root / "brain-anatomy-refinements.json")["slices"]
    cerebellum = load_json(root / "cerebellar-lobes.json")
    ventricle = load_json(root / "ventricular-fields.json")
    r, g, b = next(field["color"] for field in ventricle["fields"] if field["id"] == 4492)
    fourth_ventricle = (r << 16) | (g << 8) | b
    palettes = {
        kind: {part["filter"]: [(r << 16) | (g << 8) | b for r, g, b in part["colors"]]
               for part in regional["maskParts"][str(kind)] if part["filter"] in STEM | LOBES | PEDUNCLES}
        for kind in (976, 4454)
    }
    corrections = {}
    counts = {}
    for series in load_json(root / "brain-data.json")["series"]:
        plane = series["id"]
        if plane not in ("ax", "cor", "sag"):
            continue
        for frame in series["frames"]:
            name = frame["annotation"]
            signal = np.asarray(Image.open(root / frame["src"]).convert("L"))
            covered = np.zeros_like(signal, dtype=bool)
            pons = np.zeros_like(covered)
            masks = [*native["slices"].get(name, {}).get("masks", []),
                     *regional["slices"].get(name, {}).get("masks", []),
                     *refinements.get(name, {}).get("masks", [])]
            if name in cerebellum:
                masks.append({"filter": 976, "src": f"cerebellar-lobes/{name}.png"})
            for mask in masks:
                kind, path = mask["filter"], mask["src"]
                if path.split("/")[0] in RETIRED_LAYERS or kind not in (*palettes, 4224):
                    continue
                alpha, rgb = load_rgba(root / path)
                visible = alpha >= 12
                if kind == 4224:
                    covered |= visible
                    continue
                for field, colors in palettes[kind].items():
                    area = visible & np.isin(rgb, colors)
                    covered |= area
                    if field == 4216:
                        pons |= area
            if not covered.any():
                continue
            fourth = np.zeros_like(covered)
            if name in ventricle["slices"]:
                alpha, rgb = load_rgba(root / "ventricular-fields" / f"{name}.png")
                fourth = (alpha >= 160) & (rgb == fourth_ventricle)
            # Require both a low signal and a dark local median on this fixed 3D T1.
            dark = (signal <= 44) & (ndimage.median_filter(signal, size=3) <= 34)
            excluded = ndimage.binary_dilation(covered, iterations=2) & (dark | fourth)
            fill = np.zeros_like(covered)
            if plane == "cor":
                # Close the narrow seam where the two pontine halves meet in
                # visible tissue. Require pontine pixels on both sides.
                central = np.abs(np.arange(signal.shape[1]) - signal.shape[1] // 2) <= 7
                joined = ndimage.binary_closing(pons, structure=np.ones((1, 5), dtype=bool))
                fill = joined & ~covered & central[None, :] & (signal >= 88) & ~fourth
            flags = excluded.astype(np.uint8) + 2 * fill.astype(np.uint8)
            if flags.any():
                corrections[name] = spans(flags)
                counts[plane] = counts.get(plane, 0) + 1
    print(counts)
    return json.dumps(corrections, indent=2) + "\n"


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--assets", type=Path, default=root / "build" / "runtime-assets")
    parser.add_argument("--output", type=Path, default=root / "runtime-overrides" / "380" / "hindbrain-boundaries.json")
    args = parser.parse_args()
    args.output.write_text(generate(args.assets))
