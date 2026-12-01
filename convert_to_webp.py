"""
Converts every .png in public/assets/structures (recursively) to lossless .webp.

Run from the ClashZone root:
    pip install Pillow
    python convert_to_webp.py            # keeps the original PNGs
    python convert_to_webp.py --delete   # deletes each PNG after converting
"""

import sys
from pathlib import Path
from PIL import Image

TARGET_DIR = Path("public") / "assets" / "structures"
DELETE_ORIGINALS = "--delete" in sys.argv


def main():
    if not TARGET_DIR.is_dir():
        sys.exit(f"Folder not found: {TARGET_DIR.resolve()} (run this from the ClashZone root)")

    converted = failed = 0

    for png in sorted(TARGET_DIR.rglob("*")):
        if png.suffix.lower() != ".png":
            continue
        out = png.with_suffix(".webp")
        try:
            with Image.open(png) as img:
                # lossless=True keeps pixels identical; alpha is preserved
                img.save(out, "WEBP", lossless=True, quality=100, method=6)
            if DELETE_ORIGINALS:
                png.unlink()
            converted += 1
            print(f"OK   {png} -> {out.name}")
        except Exception as e:
            failed += 1
            print(f"FAIL {png}: {e}")

    print(f"\nDone. Converted: {converted}, failed: {failed}.")


if __name__ == "__main__":
    main()