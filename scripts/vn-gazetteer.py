"""
Builds data/vnGazetteer.json: every province, city and town in Vietnam that a
customer might type as a pickup or destination, for /api/geocode to answer
before it asks Photon (which, for "Quảng Bình" or "Đà Nẵng", can return a
pagoda or a street of that name instead of the place).

Two sources:
  1. CURATED below: the 63 provinces as people still name them (each mapped
     to its provincial seat), their seats, airports and the places HTH is
     asked to drive to. Coordinates are town centres, good to a few km, which
     is all an indicative fare needs.
  2. OpenStreetMap place=city|town nodes in Vietnam via Overpass, for the long
     tail of district towns. Since the 2025 reorganisation OSM names some
     cities after their new wards ("Hạc Thành" for Thanh Hóa), which is why
     the curated list comes first and wins on a tie.

Run:  python scripts/vn-gazetteer.py [towns.json]
      (without an argument it fetches from Overpass)
"""

import json
import sys
import unicodedata
import urllib.parse
import urllib.request
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / 'data' / 'vnGazetteer.json'

OVERPASS = [
    'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
    'https://overpass-api.de/api/interpreter',
]
QUERY = '[out:json][timeout:150];area["ISO3166-1"="VN"][admin_level=2]->.vn;(node["place"~"^(city|town)$"](area.vn););out body;'

# vi name, en name, lat, lng, aliases (also typed by customers)
CURATED = [
    # Provinces (pre-2025 names, still what people type) -> provincial seat
    ('An Giang', 'An Giang', 10.386, 105.435, ['long xuyen']),
    ('Bà Rịa', 'Ba Ria', 10.496, 107.169, ['ba ria vung tau', 'brvt']),
    ('Bạc Liêu', 'Bac Lieu', 9.294, 105.727, []),
    ('Bắc Giang', 'Bac Giang', 21.273, 106.194, []),
    ('Bắc Kạn', 'Bac Kan', 22.147, 105.835, ['bac can']),
    ('Bắc Ninh', 'Bac Ninh', 21.186, 106.076, []),
    ('Bến Tre', 'Ben Tre', 10.241, 106.376, []),
    ('Thủ Dầu Một', 'Thu Dau Mot', 10.980, 106.652, ['binh duong']),
    ('Quy Nhơn', 'Quy Nhon', 13.776, 109.224, ['binh dinh', 'qui nhon']),
    ('Đồng Xoài', 'Dong Xoai', 11.535, 106.883, ['binh phuoc']),
    ('Phan Thiết', 'Phan Thiet', 10.928, 108.102, ['binh thuan']),
    ('Cà Mau', 'Ca Mau', 9.177, 105.150, []),
    ('Cao Bằng', 'Cao Bang', 22.666, 106.258, []),
    ('Cần Thơ', 'Can Tho', 10.034, 105.788, []),
    ('Đà Nẵng', 'Da Nang', 16.068, 108.224, ['danang']),
    ('Buôn Ma Thuột', 'Buon Ma Thuot', 12.667, 108.038, ['dak lak', 'daklak', 'buon me thuot', 'bmt']),
    ('Gia Nghĩa', 'Gia Nghia', 12.004, 107.690, ['dak nong', 'daknong']),
    ('Điện Biên Phủ', 'Dien Bien Phu', 21.386, 103.023, ['dien bien']),
    ('Biên Hòa', 'Bien Hoa', 10.945, 106.824, ['dong nai']),
    ('Cao Lãnh', 'Cao Lanh', 10.460, 105.633, ['dong thap']),
    ('Pleiku', 'Pleiku', 13.983, 108.000, ['gia lai', 'play cu']),
    ('Hà Giang', 'Ha Giang', 22.823, 104.984, []),
    ('Phủ Lý', 'Phu Ly', 20.541, 105.914, ['ha nam']),
    ('Hà Nội', 'Hanoi', 21.028, 105.854, ['ha noi', 'hanoi', 'thu do']),
    ('Hà Tĩnh', 'Ha Tinh', 18.343, 105.906, []),
    ('Hải Dương', 'Hai Duong', 20.940, 106.330, []),
    ('Hải Phòng', 'Hai Phong', 20.845, 106.688, ['haiphong']),
    ('Vị Thanh', 'Vi Thanh', 9.784, 105.470, ['hau giang']),
    ('Hòa Bình', 'Hoa Binh', 20.817, 105.338, []),
    ('Hưng Yên', 'Hung Yen', 20.646, 106.051, []),
    ('Nha Trang', 'Nha Trang', 12.239, 109.197, ['khanh hoa']),
    ('Rạch Giá', 'Rach Gia', 10.012, 105.081, ['kien giang']),
    ('Kon Tum', 'Kon Tum', 14.350, 108.000, ['kontum']),
    ('Lai Châu', 'Lai Chau', 22.396, 103.458, []),
    ('Đà Lạt', 'Da Lat', 11.940, 108.458, ['lam dong', 'dalat']),
    ('Lạng Sơn', 'Lang Son', 21.853, 106.761, []),
    ('Lào Cai', 'Lao Cai', 22.486, 103.970, []),
    ('Tân An', 'Tan An', 10.535, 106.413, ['long an']),
    ('Nam Định', 'Nam Dinh', 20.420, 106.168, []),
    ('Vinh', 'Vinh', 18.679, 105.681, ['nghe an', 'tp vinh']),
    ('Ninh Bình', 'Ninh Binh', 20.251, 105.975, ['hoa lu']),
    ('Phan Rang – Tháp Chàm', 'Phan Rang', 11.565, 108.988, ['ninh thuan', 'phan rang', 'thap cham']),
    ('Việt Trì', 'Viet Tri', 21.322, 105.402, ['phu tho']),
    ('Tuy Hòa', 'Tuy Hoa', 13.096, 109.301, ['phu yen']),
    ('Đồng Hới', 'Dong Hoi', 17.468, 106.622, ['quang binh']),
    ('Tam Kỳ', 'Tam Ky', 15.573, 108.474, ['quang nam']),
    ('Quảng Ngãi', 'Quang Ngai', 15.120, 108.792, []),
    ('Hạ Long', 'Ha Long', 20.951, 107.080, ['quang ninh', 'halong', 'vinh ha long', 'ha long bay']),
    ('Đông Hà', 'Dong Ha', 16.816, 107.100, []),
    ('Quảng Trị', 'Quang Tri', 16.750, 107.190, ['thanh co quang tri']),
    ('Sóc Trăng', 'Soc Trang', 9.603, 105.973, []),
    ('Sơn La', 'Son La', 21.327, 103.914, []),
    ('Tây Ninh', 'Tay Ninh', 11.310, 106.098, []),
    ('Thái Bình', 'Thai Binh', 20.447, 106.336, []),
    ('Thái Nguyên', 'Thai Nguyen', 21.594, 105.848, []),
    ('Thanh Hóa', 'Thanh Hoa', 19.807, 105.776, ['thanh hoa']),
    ('Huế', 'Hue', 16.464, 107.586, ['thua thien hue', 'tp hue', 'co do hue']),
    ('Mỹ Tho', 'My Tho', 10.360, 106.360, ['tien giang']),
    ('Trà Vinh', 'Tra Vinh', 9.935, 106.345, []),
    ('Tuyên Quang', 'Tuyen Quang', 21.823, 105.214, []),
    ('Vĩnh Long', 'Vinh Long', 10.254, 105.972, []),
    ('Vĩnh Yên', 'Vinh Yen', 21.310, 105.597, ['vinh phuc']),
    ('Yên Bái', 'Yen Bai', 21.705, 104.875, []),
    # Places HTH is asked to drive to
    ('Sa Pa', 'Sapa', 22.336, 103.844, ['sapa']),
    ('Hội An', 'Hoi An', 15.880, 108.335, ['pho co hoi an', 'hoian']),
    ('Lăng Cô', 'Lang Co', 16.256, 108.070, ['vinh lang co']),
    ('Kỳ Anh', 'Ky Anh', 18.068, 106.296, ['vung ang']),
    ('Duyên Hải', 'Duyen Hai', 9.632, 106.493, []),
    ('Bãi Cháy', 'Bai Chay', 20.955, 107.045, []),
    ('Phong Nha', 'Phong Nha', 17.590, 106.283, ['phong nha ke bang']),
    ('Tràng An', 'Trang An', 20.256, 105.894, []),
    ('Tam Cốc', 'Tam Coc', 20.215, 105.937, ['tam coc bich dong']),
    ('Cát Bà', 'Cat Ba', 20.727, 107.048, []),
    ('Mộc Châu', 'Moc Chau', 20.849, 104.637, []),
    ('Mai Châu', 'Mai Chau', 20.660, 105.083, []),
    ('Cửa Lò', 'Cua Lo', 18.820, 105.720, []),
    ('Sầm Sơn', 'Sam Son', 19.743, 105.903, []),
    ('Đồ Sơn', 'Do Son', 20.710, 106.790, []),
    ('Mỹ Sơn', 'My Son', 15.764, 108.124, ['thanh dia my son']),
    ('Bà Nà', 'Ba Na Hills', 15.995, 107.996, ['ba na hills', 'ba na']),
    ('Cam Ranh', 'Cam Ranh', 11.921, 109.159, []),
    ('Măng Đen', 'Mang Den', 14.618, 108.290, []),
    ('Mù Cang Chải', 'Mu Cang Chai', 21.853, 104.090, []),
    ('Đồng Văn', 'Dong Van', 23.278, 105.363, []),
    ('Phú Quốc', 'Phu Quoc', 10.227, 103.964, ['dao phu quoc']),
    ('Hà Tiên', 'Ha Tien', 10.383, 104.488, []),
    ('Châu Đốc', 'Chau Doc', 10.705, 105.117, []),
    ('Cần Giờ', 'Can Gio', 10.411, 106.955, []),
    ('Bảo Lộc', 'Bao Loc', 11.548, 107.807, []),
    ('Móng Cái', 'Mong Cai', 21.524, 107.966, []),
    ('Ninh Chữ', 'Ninh Chu', 11.587, 109.037, []),
    ('Vĩnh Hy', 'Vinh Hy', 11.724, 109.200, []),
    ('Quy Hòa', 'Quy Hoa', 13.730, 109.215, []),
    # Airports outside the south (the south is in lib/quote.ts)
    ('Sân bay Nội Bài', 'Noi Bai Airport', 21.221, 105.807, ['noi bai', 'san bay noi bai', 'han']),
    ('Sân bay Đà Nẵng', 'Da Nang Airport', 16.044, 108.199, ['san bay da nang', 'dad']),
    ('Sân bay Cam Ranh', 'Cam Ranh Airport', 11.998, 109.219, ['san bay cam ranh', 'cxr']),
    ('Sân bay Phú Bài', 'Phu Bai Airport', 16.401, 107.703, ['san bay phu bai', 'san bay hue', 'hui']),
    ('Sân bay Cát Bi', 'Cat Bi Airport', 20.819, 106.725, ['san bay cat bi', 'hph']),
    ('Sân bay Liên Khương', 'Lien Khuong Airport', 11.750, 108.367, ['san bay lien khuong', 'san bay da lat', 'dli']),
    ('Sân bay Phù Cát', 'Phu Cat Airport', 13.955, 109.042, ['san bay phu cat', 'san bay quy nhon', 'uih']),
    ('Sân bay Buôn Ma Thuột', 'Buon Ma Thuot Airport', 12.668, 108.120, ['san bay buon ma thuot', 'bmv']),
    ('Sân bay Vân Đồn', 'Van Don Airport', 21.118, 107.415, ['san bay van don', 'vdo']),
    ('Sân bay Đồng Hới', 'Dong Hoi Airport', 17.515, 106.591, ['san bay dong hoi', 'vdh']),
    ('Sân bay Vinh', 'Vinh Airport', 18.737, 105.671, ['san bay vinh', 'vii']),
    ('Sân bay Thọ Xuân', 'Tho Xuan Airport', 19.902, 105.468, ['san bay tho xuan', 'san bay thanh hoa', 'thd']),
    ('Sân bay Phú Quốc', 'Phu Quoc Airport', 10.170, 103.993, ['san bay phu quoc', 'pqc']),
    ('Sân bay Cần Thơ', 'Can Tho Airport', 10.085, 105.712, ['san bay can tho', 'vca']),
    ('Sân bay Chu Lai', 'Chu Lai Airport', 15.406, 108.706, ['san bay chu lai', 'vcl']),
    ('Sân bay Pleiku', 'Pleiku Airport', 14.004, 108.017, ['san bay pleiku', 'pxu']),
    ('Sân bay Tuy Hòa', 'Tuy Hoa Airport', 13.050, 109.334, ['san bay tuy hoa', 'tbb']),
]


def norm(s: str) -> str:
    s = unicodedata.normalize('NFD', s.lower()).replace('đ', 'd')
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    s = ''.join(c if c.isalnum() else ' ' for c in s)
    return ' '.join(s.split())


def fetch_towns() -> dict:
    body = urllib.parse.urlencode({'data': QUERY}).encode()
    for url in OVERPASS:
        try:
            req = urllib.request.Request(url, data=body, headers={'User-Agent': 'hth-limousine-build/1.0'})
            with urllib.request.urlopen(req, timeout=200) as r:
                return json.loads(r.read().decode('utf-8'))
        except Exception as error:  # try the next mirror
            print('overpass failed', url, error, file=sys.stderr)
    raise SystemExit('no Overpass mirror answered')


def main() -> None:
    towns = json.load(open(sys.argv[1], encoding='utf-8')) if len(sys.argv) > 1 else fetch_towns()

    # [vi, en, lat, lng, rank, keys...]; rank 0 curated, 1 OSM city, 2 OSM town.
    rows: list[list] = []
    taken: set[str] = set()
    for vi, en, lat, lng, aliases in CURATED:
        keys = sorted({norm(vi), norm(en), *(norm(a) for a in aliases)} - {''})
        rows.append([vi, en, lat, lng, 0, *keys])
        taken.update(keys)

    osm = sorted(towns['elements'], key=lambda e: (e['tags'].get('place') != 'city', e['tags'].get('name', '')))
    for e in osm:
        tags = e['tags']
        vi = tags.get('name:vi') or tags.get('name')
        if not vi:
            continue
        en = tags.get('name:en') or vi
        keys = sorted({norm(vi), norm(en), *(norm(tags[k]) for k in ('old_name', 'official_name') if k in tags)} - {''})
        # A name already answered by a better source keeps that answer.
        keys = [k for k in keys if k not in taken]
        if not keys:
            continue
        taken.update(keys)
        rank = 1 if tags.get('place') == 'city' else 2
        rows.append([vi, en, round(e['lat'], 4), round(e['lon'], 4), rank, *keys])

    OUT.write_text(json.dumps(rows, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'{len(rows)} places -> {OUT}')


if __name__ == '__main__':
    main()
