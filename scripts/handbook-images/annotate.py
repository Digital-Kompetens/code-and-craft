"""
Makes the screenshots in handbooks/images/ look the same: cropped, marked
with numbered frames and saved as small PNG files.

Every picture is described in images.json next to this file: which
screenshot it comes from, what to crop and what to mark. To retake a
picture when GitHub or VS Code changes, take a new screenshot, change its
entry if the layout moved, and run the script again.

Needs Python 3 and Pillow:

    pip install pillow
    python scripts/handbook-images/annotate.py <folder with screenshots>
    python scripts/handbook-images/annotate.py <folder> fork-copy-main-only.png

The first form makes every picture, the second only the ones named.

Coordinates in images.json are in pixels of a preview that is `view` px
wide, so they can be read off a scaled-down copy of the screenshot. They
are scaled to the real size. A box is [left, top, right, bottom].

The frames are dark red (#b00020, 7.2:1 against white) with a white edge
and a number in a circle, so they do not rely on colour alone. Numbers
are for steps taken in that order. A picture that names parts, with no
order, gives letters instead: "labels": ["A", "B", "C"]. A picture with
one mark gets a frame without a number. The handbook has a line under
every picture that says what each mark is.
"""

import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = Path(__file__).resolve().parent
OUT = HERE.parent.parent / "handbooks" / "images"

FRAME = (176, 0, 32)
EDGE = (255, 255, 255)
FONTS = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "C:/Windows/Fonts/segoeuib.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/Library/Fonts/Arial Bold.ttf",
]


def font(size):
    for path in FONTS:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default(size)


def make(entry, sources):
    image = Image.open(sources / entry["source"]).convert("RGB")
    view = entry.get("view", image.width)
    k = image.width / view

    def real(box):
        return tuple(round(v * k) for v in box)

    # Blur details that should not be published, such as a folder path.
    for box in entry.get("blur", []):
        b = real(box)
        image.paste(image.crop(b).filter(ImageFilter.GaussianBlur(10)), b[:2])

    crop = real(entry.get("crop", [0, 0, view, image.height / k]))
    image = image.crop(crop)

    width = entry.get("width", 1100)
    scale = entry.get("scale") or min(1, width / image.width)
    if scale != 1:
        image = image.resize((round(image.width * scale), round(image.height * scale)), Image.LANCZOS)

    draw = ImageDraw.Draw(image)
    number_font = font(20)
    # One mark needs no number: the frame says it all. More marks are
    # numbered, or lettered when the picture names parts with no order.
    marks = entry.get("marks", [])
    labels = entry.get("labels") or ([""] if len(marks) == 1 else [str(n) for n in range(1, len(marks) + 1)])
    for label, box in zip(labels, entry.get("marks", [])):
        x0, y0, x1, y1 = [(v - o) * scale for v, o in zip(real(box), crop[:2] * 2)]
        x0, y0, x1, y1 = x0 - 5, y0 - 5, x1 + 5, y1 + 5
        draw.rounded_rectangle((x0, y0, x1, y1), radius=6, outline=EDGE, width=7)
        draw.rounded_rectangle((x0, y0, x1, y1), radius=6, outline=FRAME, width=4)
        if not label:
            continue
        r = 15
        cx, cy = max(r + 2, x0 - 4), max(r + 2, y0 - 4)
        draw.ellipse((cx - r - 2, cy - r - 2, cx + r + 2, cy + r + 2), fill=EDGE)
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=FRAME)
        draw.text((cx, cy), label, font=number_font, fill=EDGE, anchor="mm")

    # 256 colours is plenty for a screenshot and keeps the file small.
    image = image.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    target = OUT / entry["module"] / entry["out"]
    target.parent.mkdir(parents=True, exist_ok=True)
    image.save(target, optimize=True)
    return target, image.size


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    sources = Path(sys.argv[1])
    wanted = set(sys.argv[2:])
    entries = json.loads((HERE / "images.json").read_text(encoding="utf-8"))["images"]
    for entry in entries:
        if wanted and entry["out"] not in wanted:
            continue
        if not (sources / entry["source"]).exists():
            print(f"Hoppar över {entry['out']}: {entry['source']} finns inte i {sources}.")
            continue
        target, size = make(entry, sources)
        print(f"{target.relative_to(OUT.parent.parent)}  {size[0]}x{size[1]}")


if __name__ == "__main__":
    main()
