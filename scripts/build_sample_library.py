from __future__ import annotations

import colorsys
import hashlib
import io
import json
import random
import sys
import zipfile
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime
from pathlib import Path

from PIL import Image, ImageOps, ImageStat
from pillow_heif import register_heif_opener


if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parents[1]
SOURCE_ROOT = Path(
    r"C:\Users\Molly\xwechat_files\wxid_b3gnonr2l45a22_2418\temp\RWTemp"
    r"\2026-12\76d99318e4f0e7186ce49c278fb12746"
)
OUTPUT_ROOT = ROOT / "photo-library"
IMAGE_ROOT = OUTPUT_ROOT / "images"
MANIFEST_PATH = OUTPUT_ROOT / "manifest.js"

CATEGORY_SOURCES = [
    ("进宝", "category-0", "jingbao"),
    ("猪猪", "category-1", "zhuzhu"),
    ("美食", "category-2", "meishi"),
    ("天空", "category-3", "tiankong"),
    ("暖暖", "category-5", "nuanuan"),
]

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"}
MAX_EDGE = 720
UNCLASSIFIED_PER_CATEGORY = 10

register_heif_opener()
Image.MAX_IMAGE_PIXELS = None


def classify_color(rgb: tuple[int, int, int]) -> str:
    red, green, blue = (channel / 255 for channel in rgb)
    maximum = max(red, green, blue)
    minimum = min(red, green, blue)
    delta = maximum - minimum
    lightness = (maximum + minimum) / 2
    saturation = (
        0
        if delta == 0
        else delta / max(0.0001, 1 - abs(2 * lightness - 1))
    )
    if saturation < 0.07 or delta < 0.045:
        return "gray"

    hue, _, _ = colorsys.rgb_to_hsv(red, green, blue)
    degrees = hue * 360
    if degrees < 43 or degrees >= 326:
        return "warm"
    if degrees < 168:
        return "green"
    if degrees < 231:
        return "blue"
    if degrees < 292:
        return "purple"
    return "pink"


def dominant_color_family(image: Image.Image) -> str:
    sample = image.convert("RGB").copy()
    sample.thumbnail((36, 36), Image.Resampling.BILINEAR)
    pixels = list(sample.getdata())
    buckets: dict[str, float] = {
        key: 0.0
        for key in ("warm", "green", "blue", "purple", "pink", "gray")
    }
    for red, green, blue in pixels:
        maximum = max(red, green, blue)
        if maximum < 20 or maximum > 248:
            continue
        key = classify_color((red, green, blue))
        buckets[key] += 1 + (maximum - min(red, green, blue)) / 180
    return max(buckets, key=buckets.get)


def image_date(entry: zipfile.ZipInfo) -> str:
    year, month, day, hour, minute, second = entry.date_time
    return datetime(year, month, day, hour, minute, second).isoformat()


def normalized_image(raw: bytes) -> Image.Image:
    image = Image.open(io.BytesIO(raw))
    image = ImageOps.exif_transpose(image)
    image.thumbnail((MAX_EDGE, MAX_EDGE), Image.Resampling.LANCZOS)
    if image.mode in {"RGBA", "LA"}:
        background = Image.new("RGB", image.size, (244, 242, 238))
        alpha = image.getchannel("A")
        background.paste(image.convert("RGB"), mask=alpha)
        return background
    return image.convert("RGB")


def process_archive(source: tuple[str, str, str]) -> list[dict]:
    label, category_id, slug = source
    zip_path = SOURCE_ROOT / f"{label}.zip"
    destination = IMAGE_ROOT / slug
    destination.mkdir(parents=True, exist_ok=True)
    records: list[dict] = []

    with zipfile.ZipFile(zip_path) as archive:
        entries = sorted(
            (
                entry
                for entry in archive.infolist()
                if not entry.is_dir()
                and Path(entry.filename).suffix.lower() in IMAGE_EXTENSIONS
            ),
            key=lambda entry: entry.filename.lower(),
        )
        total = len(entries)
        print(f"[{label}] converting {total} images", flush=True)
        for index, entry in enumerate(entries, start=1):
            try:
                raw = archive.read(entry)
                image = normalized_image(raw)
                orientation = (
                    "landscape"
                    if image.width > image.height
                    else "portrait"
                    if image.width < image.height
                    else "square"
                )
                color_family = dominant_color_family(image)
                digest = hashlib.sha1(entry.filename.encode("utf-8")).hexdigest()[:10]
                filename = f"{index:04d}-{digest}.webp"
                output_path = destination / filename
                image.save(
                    output_path,
                    "WEBP",
                    quality=72,
                    method=5,
                    optimize=True,
                )
                records.append(
                    {
                        "id": f"library-{slug}-{index:04d}",
                        "src": f"photo-library/images/{slug}/{filename}",
                        "name": f"{label} · {index:03d}",
                        "date": image_date(entry),
                        "categoryId": category_id,
                        "sourceCategory": label,
                        "colorFamily": color_family,
                        "orientation": orientation,
                        "isSample": True,
                    }
                )
                if index % 25 == 0 or index == total:
                    print(f"[{label}] {index}/{total}", flush=True)
            except Exception as error:
                print(f"[{label}] skipped {entry.filename}: {error}", flush=True)

    return records


def main() -> int:
    IMAGE_ROOT.mkdir(parents=True, exist_ok=True)
    records: list[dict] = []
    with ThreadPoolExecutor(max_workers=3) as pool:
        futures = [pool.submit(process_archive, source) for source in CATEGORY_SOURCES]
        for future in as_completed(futures):
            records.extend(future.result())

    records.sort(key=lambda item: (item["sourceCategory"], item["id"]))
    rng = random.Random(20261203)
    for label, category_id, slug in CATEGORY_SOURCES:
        candidates = [
            record for record in records if record["sourceCategory"] == label
        ]
        selected = rng.sample(
            candidates,
            min(UNCLASSIFIED_PER_CATEGORY, len(candidates)),
        )
        for record in selected:
            record["categoryId"] = None
            record["unclassifiedSample"] = True

    manifest = "window.CATCHLIGHT_PHOTOS = "
    manifest += json.dumps(records, ensure_ascii=False, separators=(",", ":"))
    manifest += ";\n"
    MANIFEST_PATH.write_text(manifest, encoding="utf-8")

    print(
        json.dumps(
            {
                "photos": len(records),
                "unclassified": sum(
                    1 for record in records if record["categoryId"] is None
                ),
                "manifest": str(MANIFEST_PATH),
            },
            ensure_ascii=False,
        ),
        flush=True,
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
