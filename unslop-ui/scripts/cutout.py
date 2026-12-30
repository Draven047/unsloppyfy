#!/usr/bin/env python3
"""
cutout.py — build a subject cutout for the "giant word behind the subject" hero effect.

The page stacks three layers with identical size and object-fit:
    1. the photo  2. the giant word  3. this cutout (subject only, sky transparent)
so the subject (temple spire, mountain, building) appears in front of the word.

How it works: within a column range, find each column's first "subject" pixel from the top
(subject = clearly brighter or darker than the sky), fill everything below it, smooth the
top contour, and always keep the ground band. Only the top silhouette matters for the effect,
so holes inside the subject don't matter.

Works best when subject and sky contrast strongly: a lit building at night (--mode bright),
or a dark silhouette against a bright sky (--mode dark). Pastel sunsets with pale stone
usually fail; preview before committing.

Usage:
  python3 cutout.py photo.jpg out.webp --mode bright --threshold 48 --x0 288 --x1 925 --ground 600
  python3 cutout.py photo.jpg out.webp --mode bright --preview preview.jpg --word VRINDAVAN --word-y 0.22

Options (pixel values are in source-image coordinates):
  --mode bright|dark   subject brighter (night shots) or darker (silhouettes) than the sky
  --threshold N        luminance cut-off (0-255); bright: subject > N, dark: subject < N
  --x0/--x1            column range containing the subject (default: whole width)
  --ymin/--ymax        rows searched for the top contour (default 0 .. 85% of height)
  --ground Y           everything below this row is kept (forecourt, people); default ymax
  --smooth K           median window over columns for the contour (default 9)
  --preview FILE       also write a preview with a word placed behind the subject
  --word TEXT --word-y FRACTION --word-size FRACTION-of-width
Requires Pillow (pip install pillow).
"""
import argparse
import sys

try:
    from PIL import Image, ImageDraw, ImageFilter, ImageFont
except ImportError:  # pragma: no cover
    sys.exit("cutout.py needs Pillow: pip install pillow")


def main():
    ap = argparse.ArgumentParser(description="Subject cutout for word-behind-subject heroes")
    ap.add_argument("src"); ap.add_argument("out")
    ap.add_argument("--mode", choices=["bright", "dark"], default="bright")
    ap.add_argument("--threshold", type=int, default=48)
    ap.add_argument("--x0", type=int); ap.add_argument("--x1", type=int)
    ap.add_argument("--ymin", type=int, default=0); ap.add_argument("--ymax", type=int)
    ap.add_argument("--ground", type=int)
    ap.add_argument("--smooth", type=int, default=9)
    ap.add_argument("--preview"); ap.add_argument("--word", default="WORD")
    ap.add_argument("--word-y", type=float, default=0.22); ap.add_argument("--word-size", type=float, default=0.2)
    a = ap.parse_args()

    im = Image.open(a.src).convert("RGB"); w, h = im.size
    g = im.convert("L").load()
    x0 = a.x0 if a.x0 is not None else 0
    x1 = a.x1 if a.x1 is not None else w - 1
    ymax = a.ymax if a.ymax is not None else int(h * 0.85)
    ground = a.ground if a.ground is not None else ymax
    is_subject = (lambda v: v > a.threshold) if a.mode == "bright" else (lambda v: v < a.threshold)
    near = (lambda v: v > a.threshold * 0.6) if a.mode == "bright" else (lambda v: v < a.threshold * 1.4)

    tops = []
    for x in range(w):
        top = h
        if x0 <= x <= x1:
            for y in range(a.ymin, ymax):
                if is_subject(g[x, y]) and all(near(g[x, min(h - 1, y + k)]) for k in (2, 4, 6)):
                    top = y
                    break
        tops.append(top)
    k = max(1, a.smooth // 2)
    smooth = []
    for x in range(w):
        win = sorted(tops[max(0, x - k): x + k + 1]); smooth.append(win[len(win) // 2])

    mask = Image.new("L", (w, h), 0); d = ImageDraw.Draw(mask)
    for x in range(w):
        if smooth[x] < h:
            d.line([(x, smooth[x]), (x, h)], fill=255)
    d.rectangle([0, ground, w, h], fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(1.2))
    cut = im.copy(); cut.putalpha(mask)
    if a.out.lower().endswith(".webp"):
        cut.save(a.out, "WEBP", quality=86, method=6)
    else:
        cut.save(a.out, optimize=True)
    covered = sum(1 for t in smooth if t < h)
    print(f"cutout: {a.out} ({w}x{h}); subject columns {covered}; contour top {min(smooth)}px")

    if a.preview:
        base = im.convert("RGBA")
        txt = Image.new("RGBA", (w, h), (0, 0, 0, 0)); dt = ImageDraw.Draw(txt)
        size = max(12, int(w * a.word_size))
        font = None
        for path in ("/System/Library/Fonts/Supplemental/Impact.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
            try:
                font = ImageFont.truetype(path, size); break
            except OSError:
                continue
        font = font or ImageFont.load_default()
        dt.text((w // 2, int(h * a.word_y)), a.word, font=font, anchor="mm", fill=(255, 220, 180, 235))
        comp = Image.alpha_composite(Image.alpha_composite(base, txt), cut)
        comp.convert("RGB").save(a.preview, quality=85)
        print(f"preview: {a.preview}")


if __name__ == "__main__":
    main()
