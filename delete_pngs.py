"""
Deletes every .png in public/assets/structures (recursively).
Pure standard library, no dependencies.

Run from the ClashZone root:
    python delete_pngs.py

Safety: a PNG is only deleted if a .webp with the same name exists next to it,
so you can never lose an image that wasn't converted.
"""

from pathlib import Path

TARGET_DIR = Path("public") / "assets" / "structures"


def main():
    if not TARGET_DIR.is_dir():
        raise SystemExit(f"Folder not found: {TARGET_DIR.resolve()} (run this from the ClashZone root)")

    deleted = skipped = 0

    for png in sorted(TARGET_DIR.rglob("*")):
        if png.suffix.lower() != ".png":
            continue
        if png.with_suffix(".webp").exists():
            png.unlink()
            deleted += 1
            print(f"DELETED {png}")
        else:
            skipped += 1
            print(f"SKIPPED (no .webp found) {png}")

    print(f"\nDone. Deleted: {deleted}, skipped: {skipped}.")


if __name__ == "__main__":
    main()
