from __future__ import annotations

import json
import math
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
MANIFEST_PATH = ROOT / "photo-library" / "manifest.js"

CITY_CENTERS = {
    "广州": (23.1291, 113.2644),
    "深圳": (22.5431, 114.0579),
    "佛山": (23.0218, 113.1219),
    "东莞": (23.0207, 113.7518),
    "珠海": (22.2707, 113.5767),
    "中山": (22.5176, 113.3928),
    "江门": (22.5789, 113.0819),
    "肇庆": (23.0469, 112.4653),
    "惠州": (23.1115, 114.4162),
    "韶关": (24.8104, 113.5972),
    "衡阳": (26.8932, 112.5719),
    "长沙": (28.2282, 112.9388),
    "青岛": (36.0671, 120.3826),
    "北京": (39.9042, 116.4074),
    "上海": (31.2304, 121.4737),
    "杭州": (30.2741, 120.1551),
    "南京": (32.0603, 118.7969),
    "成都": (30.5728, 104.0668),
    "重庆": (29.563, 106.5516),
    "武汉": (30.5928, 114.3055),
    "西安": (34.3416, 108.9398),
    "厦门": (24.4798, 118.0894),
    "福州": (26.0745, 119.2965),
    "南昌": (28.6829, 115.8582),
    "合肥": (31.8206, 117.2272),
    "郑州": (34.7466, 113.6254),
    "济南": (36.6512, 117.1201),
    "沈阳": (41.8057, 123.4315),
    "大连": (38.914, 121.6147),
    "哈尔滨": (45.8038, 126.535),
    "昆明": (25.0389, 102.7183),
    "桂林": (25.2742, 110.2991),
    "三亚": (18.2528, 109.5119),
    "澳门": (22.1987, 113.5439),
    "香港": (22.3193, 114.1694),
    "台北": (25.033, 121.5654),
}


def distance_km(a, b):
    lat1, lon1 = map(math.radians, a)
    lat2, lon2 = map(math.radians, b)
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    value = (
        math.sin(dlat / 2) ** 2
        + math.cos(lat1) * math.cos(lat2) * math.sin(dlon / 2) ** 2
    )
    return 6371 * 2 * math.atan2(math.sqrt(value), math.sqrt(1 - value))


def load_manifest():
    content = MANIFEST_PATH.read_text(encoding="utf-8").strip()
    prefix = "window.CATCHLIGHT_PHOTOS = "
    if not content.startswith(prefix) or not content.endswith(";"):
        raise ValueError("Unexpected manifest format")
    return json.loads(content[len(prefix) : -1])


def save_manifest(records):
    MANIFEST_PATH.write_text(
        "window.CATCHLIGHT_PHOTOS = "
        + json.dumps(records, ensure_ascii=False, separators=(",", ":"))
        + ";\n",
        encoding="utf-8",
    )


def main():
    records = load_manifest()
    city_photo_counts = {}
    for record in records:
        latitude = record.pop("latitude", None)
        longitude = record.pop("longitude", None)
        if latitude is None or longitude is None:
            continue
        if abs(latitude) < 0.01 and abs(longitude) < 0.01:
            continue
        nearest = min(
            CITY_CENTERS.items(),
            key=lambda item: distance_km(
                (latitude, longitude),
                item[1],
            ),
        )
        city, center = nearest
        if distance_km((latitude, longitude), center) <= 220:
            record["city"] = city
            city_photo_counts[city] = city_photo_counts.get(city, 0) + 1

    save_manifest(records)
    print(
        json.dumps(
            {
                "photos": len(records),
                "locatedPhotos": sum(city_photo_counts.values()),
                "cities": city_photo_counts,
            },
            ensure_ascii=False,
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
