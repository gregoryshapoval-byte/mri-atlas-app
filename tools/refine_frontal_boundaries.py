"""Derive cortical mask corrections for the atlas 3D T1. Requires NumPy, Pillow and SciPy."""
import base64
import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

def load_json(path):
    return json.loads(path.read_text())


REGIONS = {"basal-cit168", "diencephalon-fields", "capsule-fields", "callosum-fields",
           "caudate-parts", "mesial-fields"}
# Lobe filter, adjacent lobes, strongest exclusion landmark, T1 limits.
LOBES = {
    "frontal": (4202, {4203, 4204, 4206, 4207}, 4657, (54, 44)),
    "parietal": (4203, {4202, 4204, 4205, 4206}, 4601, (54, 44)),
    "temporal": (4204, {4202, 4203, 4205, 4206}, 4629, (47, 37)),
    "occipital": (4205, {4202, 4203, 4204, 4206}, 4689, (50, 40)),
}


def load_rgba(path):
    image = np.asarray(Image.open(path).convert("RGBA"))
    rgb = image[:, :, 0].astype("uint32") * 65536 + image[:, :, 1].astype("uint32") * 256 + image[:, :, 2]
    return image[:, :, 3], rgb


def erode(bits, n):
    return ndimage.binary_erosion(bits, iterations=n)


def varint(value):
    while value >= 128:
        yield (value & 127) | 128
        value >>= 7
    yield value


def spans(flags):
    # Unsigned varint pairs: gap from previous run, then length × 4 plus layer flags.
    data = flags.ravel()
    offsets = np.flatnonzero(data != np.r_[0, data[:-1]])
    stops = np.r_[offsets[1:], data.size]
    previous_end = 0
    encoded = bytearray()
    for start, end in zip(offsets, stops):
        flag = int(data[start])
        if flag:
            encoded.extend(varint(int(start) - previous_end))
            encoded.extend(varint((int(end - start) << 2) | flag))
            previous_end = int(end)
    return base64.b64encode(encoded).decode("ascii")


def generate(root, region):
    lobe, neighbors, cortical_boundary, (signal_limit, median_limit) = LOBES[region]
    temporal = region == "temporal"
    occipital = region == "occipital"
    deep_regions = REGIONS - {"mesial-fields"} if temporal else REGIONS
    native = load_json(root / "brain-labels.json")
    regional = load_json(root / "brain-regional-masks.json")
    filters = {f["id"]: f for f in regional["filters"]}
    palettes = {int(kind): {
        part["filter"]: [r * 65536 + g * 256 + b for r, g, b in part["colors"]]
        for part in regional["maskParts"][kind]
    } for kind in ("976", "4500")}
    if occipital:
        palettes[4500][4755] = palettes[4500].pop(4655)
    gyri = [i for i in palettes[4500] if filters[i].get("parent") == lobe]
    adjacent = [i for i in palettes[4500] if filters[i].get("parent") in neighbors and i not in (4617, 4669)]
    adjacent_colors = [color for i in neighbors for color in palettes[976][i]]
    corrections = {}
    for series in load_json(root / "brain-data.json")["series"]:
        if series["id"] not in ("ax", "cor", "sag"):
            continue
        for frame in series["frames"]:
            name = frame["annotation"]
            signal = np.asarray(Image.open(root / frame["src"]).convert("L"))
            broad = np.zeros_like(signal, dtype=bool)
            nearby = np.zeros_like(broad)
            deep = np.zeros_like(broad)
            occipital_territory = np.zeros_like(broad)
            native_temporal = np.zeros_like(broad)
            labels = np.zeros_like(signal, dtype=np.uint16)
            masks = native["slices"].get(name, {}).get("masks", []) + regional["slices"].get(name, {}).get("masks", [])
            for mask in masks:
                kind, path = mask["filter"], mask["src"]
                deep_region = path.split("/")[0] in deep_regions
                if not deep_region and kind not in palettes:
                    continue
                alpha, rgb = load_rgba(root / path)
                if deep_region:
                    deep |= alpha >= 65
                solid = alpha >= 12
                if kind == 976:
                    territory = solid & np.isin(rgb, palettes[976][lobe])
                    broad |= territory
                    if temporal:
                        occipital_territory |= solid & np.isin(rgb, palettes[976][4205])
                    if (temporal or occipital) and path.startswith("brain-masks/"):
                        native_temporal |= solid & np.isin(rgb, palettes[976][4204])
                    nearby |= solid & np.isin(rgb, adjacent_colors)
                elif kind == 4500:
                    for part, colors in palettes[kind].items():
                        labels[solid & np.isin(rgb, colors)] = part
            detail = np.isin(labels, gyri)
            if not (broad | detail).any():
                continue
            ventricle = root / "ventricular-fields" / f"{name}.png"
            if ventricle.exists():
                vent, _ = load_rgba(ventricle)
                vent = vent >= 160
            else:
                vent = False
            # The fixed JPEG series uses one T1 display window. Require both a dark
            # pixel and a dark local median to keep isolated low-signal cortex.
            dark = (signal <= signal_limit) & (ndimage.median_filter(signal, size=3) <= median_limit)
            forbidden = dark | vent | erode(deep, 2)
            # Clip confirmed neighboring cortex. Leave the uncertain fringe
            # where the atlases disagree.
            boundary = erode(np.isin(labels, adjacent), 3) & (erode(nearby, 2) | erode(labels == cortical_boundary, 5))
            # Include a two-pixel fringe for the viewer's antialiased palette matches.
            trim_lobe = ndimage.binary_dilation(broad, iterations=2) & (forbidden | boundary)
            trim_gyri = ndimage.binary_dilation(detail, iterations=2) & (forbidden | erode(nearby & ~broad, 5))
            if temporal and (labels == 4655).any():
                # This atlas label has temporal and occipital variants.
                trim_gyri |= ndimage.binary_dilation(labels == 4655, iterations=1) & erode(occipital_territory & ~native_temporal, 3)
            if occipital and (labels == 4755).any():
                trim_gyri |= ndimage.binary_dilation(labels == 4755, iterations=1) & erode(native_temporal & ~broad, 3)
            flags = trim_lobe.astype(np.uint8) + 2 * trim_gyri.astype(np.uint8)
            if flags.any():
                corrections[name] = spans(flags)
    return json.dumps(corrections, indent=2) + "\n"


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--assets", type=Path, default=root / "build" / "runtime-assets")
    parser.add_argument("--lobe", choices=LOBES, default="frontal")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    output = args.output or root / "runtime-overrides" / "380" / f"{args.lobe}-boundaries.json"
    output.write_text(generate(args.assets, args.lobe))
