"""Convert and optimise the source article images into WebP assets.

Usage (from the animephiliac project root):
    python scripts/convert-riemann-images.py

The source files live in ../new_data/article_image1..12. They may be PNG,
JPEG or WebP regardless of extension; Pillow detects the actual format and
writes clean, metadata-free WebP files into
public/images/articles/riemann-hypothesis/.
"""

from pathlib import Path

from PIL import Image

PROJECT_ROOT = Path(__file__).resolve().parent.parent
SOURCE_DIR = PROJECT_ROOT.parent / "new_data"
OUTPUT_DIR = PROJECT_ROOT / "public" / "images" / "articles" / "riemann-hypothesis"

TARGETS = {
    1: "riemann-euler-equation.webp",
    2: "riemann-lecture-hall.webp",
    3: "riemann-portrait.webp",
    4: "sound-of-primes.webp",
    5: "critical-line-game.webp",
    6: "museum-interactive.webp",
    7: "critical-line-symphony.webp",
    8: "riemann-enigma.webp",
    9: "prime-galaxy.webp",
    10: "explicit-formula-diagram.webp",
    11: "zeta-surface.webp",
    12: "riemann-notebook.webp",
}

MAX_WIDTH = 1280
WEBP_QUALITY = 82


def convert(source: Path, target: Path) -> tuple[tuple[int, int], int]:
    with Image.open(source) as image:
        image.load()
        if image.mode not in ("RGB", "RGBA"):
            image = image.convert("RGB")
        if image.width > MAX_WIDTH:
            ratio = MAX_WIDTH / image.width
            image = image.resize(
                (MAX_WIDTH, round(image.height * ratio)),
                Image.Resampling.LANCZOS,
            )
        target.parent.mkdir(parents=True, exist_ok=True)
        # Saving without EXIF/XMP strips AI-generator metadata and keeps files small.
        image.save(target, format="WEBP", quality=WEBP_QUALITY, method=6)
        return image.size, target.stat().st_size


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for index, name in TARGETS.items():
        source = SOURCE_DIR / f"article_image{index}"
        if not source.exists():
            print(f"skip  {source.name}: not found")
            continue
        size, bytes_written = convert(source, OUTPUT_DIR / name)
        print(f"ok    {name:<34} {size[0]}x{size[1]}  {bytes_written / 1024:.0f} KB")


if __name__ == "__main__":
    main()
