from __future__ import annotations

import glob
import hashlib
import io
import json
import os
import sys
import zipfile
from pathlib import Path

from PIL import Image
from pillow_heif import register_heif_opener

from assign_photo_cities import CITY_CENTERS, distance_km


if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parents[1]
SOURCE_ROOT = Path(
    r"C:\Users\Molly\xwechat_files\wxid_b3gnonr2l45a22_2418\msg\file\2026-12"
)
MANIFEST_PATH = ROOT / "photo-library" / "manifest.js"

ARCHIVE_SIZES = {
    264133626: ("进宝", "jingbao"),
    48110775: ("猪猪", "zhuzhu"),
    284392213: ("美食", "meishi"),
    124250202: ("天空", "tiankong"),
    677344678: ("暖暖", "nuanuan"),
}

register_heif_opener()
Image.MAX_IMAGE_PIXELS = None


def gps_coordinate(values, reference):
    if not values or len(values) != 3:
        return None
    degrees, minutes, seconds = (float(value) for value in values)
    value = degrees + minutes / 60 + seconds / 3600
    if reference in {"S", "W"}:
        value = -value
    return value


def extract_gps(image):
    try:
        gps = image.getexif().get_ifd(34853)
    except Exception:
        return None
    if not gps:
        return None
    latitude = gps_coordinate(gps.get(2), gps.get(1))
    longitude = gps_coordinate(gps.get(4), gps.get(3))
    if latitude is None or longitude is None:
        return None
    return round(latitude, 6), round(longitude, 6)


def nearest_city(coordinates):
    for city, center in CITY_CENTERS.items():
        if distance_km(coordinates, center) <= 220:
            return city
    return None


def load_manifest():
    content = MANIFEST_PATH.read_text(encoding="utf-8").strip()
    prefix = "window.CATCHLIGHT_PHOTOS = "
    if not content.startswith(prefix) or not content.endswith(";"):
        raise ValueError("Unexpected manifest format")
    return json.loads(content[len(prefix) : -1])


def main():
    records = load_manifest()
    by_digest = {
        Path(record["src"]).stem.split("-")[-1]: record for record in records
    }
    found = 0
    located = 0
    archives = [
        path
        for path in glob.glob(str(SOURCE_ROOT / "*.zip"))
        if Path(path).stat().st_size in ARCHIVE_SIZES
    ]

    for archive_path in archives:
        label, _ = ARCHIVE_SIZES[Path(archive_path).stat().st_size]
        with zipfile.ZipFile(archive_path) as archive:
            for entry in archive.infolist():
                extension = Path(entry.filename).suffix.lower()
                if (
                    entry.is_dir()
                    or "__MACOSX" in entry.filename
                    or extension not in {".jpg", ".jpeg", ".png", ".heic", ".heif"}
                ):
                    continue
                digest = hashlib.sha1(entry.filename.encode("utf-8")).hexdigest()[:10]
                record = by_digest.get(digest)
                if not record:
                    continue
                try:
                    image = Image.open(io.BytesIO(archive.read(entry)))
                    coordinates = extract_gps(image)
                    if coordinates:
                        record.pop("latitude", None)
                        record.pop("longitude", None)
                        city = nearest_city(coordinates)
                        if city:
                            record["city"] = city
                            located += 1
                        found += 1
                except Exception:
                    continue
        print(f"[{label}] GPS records so far: {found}", flush=True)

    MANIFEST_PATH.write_text(
        "window.CATCHLIGHT_PHOTOS = "
        + json.dumps(records, ensure_ascii=False, separators=(",", ":"))
        + ";\n",
        encoding="utf-8",
    )
    print(
        json.dumps(
            {
                "photos": len(records),
                "withGps": found,
                "cityAssigned": located,
            },
            ensure_ascii=False,
        ),
        flush=True,
    )


if __name__ == "__main__":
    main()
