"""
Every vehicle photo on the site, from ../EDITED PHOTOS (the finished photos HTH
keeps next to the project, Dec 2026).

Writes
  public/img/photos/v1/<car>/NN-1600.webp and NN-800.webp   galleries
  public/img/photos/v1/pages/<name>.webp                    page, route and guide pictures
  data/showroomGallery.json   the "Xem anh" photos in the showroom, by vehicle key
  data/fleetPhotos.json       hero and gallery of each vehicle page, by slug

/img is cached as immutable for a year: when a photo is replaced, bump V.

Run:  python scripts/site-photos.py [folder with the photos]      (needs Pillow)
"""
import json, os, shutil, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

V = 'v1'
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, '..', 'EDITED PHOTOS')
OUT = os.path.join(ROOT, 'public', 'img', 'photos', V)

N, O = 'NEED LOGO/', 'OLD REUSABLE PHOTOS/'
SX, SI = N + 'HYUNDAI SOLATI/EXTERIOR/ChatGPT Image Dec 23, 2026, ', N + 'HYUNDAI SOLATI/INTERIOR/ChatGPT Image Dec 23, 2026, '
T, H, C = N + 'FORD TRANSIT/', N + 'THACO 29/', N + '45/'

# key -> (slug, hero crop left/right in source px, photos).
# A photo is (file, vi, en) plus True when it also belongs on the vehicle page; the first is the hero.
# None holds the number of a photo that was taken off the site, so the others keep their file names.
# The vehicle page has four columns, so its count reads best as 1 + a multiple of 4.
CARS = {
    'bmw': ('bmw-520i', (100, 1672), [
        (N + 'bmw/BMW-1.png', 'BMW 5 Series màu xanh đậm đỗ bên bờ sông Sài Gòn', 'The dark blue BMW 5 Series by the Saigon River', True),
        (N + 'bmw/BMW.png', 'BMW 5 Series nhìn ngang dưới giàn hoa giấy', 'The BMW 5 Series in profile under bougainvillea', True),
        (N + 'bmw/bmw-3.png', 'BMW 5 Series đỗ dọc bờ biển', 'The BMW 5 Series parked along the seafront', True),
        (N + 'bmw/BMW-2.png', 'BMW 5 Series nhìn từ phía sau trên phố sau cơn mưa', 'The BMW 5 Series from behind on a street after rain', True),
        (N + 'bmw/bmw-4.png', 'BMW 5 Series dưới hàng cây trong khu biệt thự', 'The BMW 5 Series under the trees of a residential street'),
        ('Black BMW Waiting in Thu Thiem.png', 'BMW màu đen chờ khách ở Thủ Thiêm', 'A black BMW waiting in Thu Thiem', True),
        ('BMW cruising Saigon’s blue hour boulevard.png', 'BMW màu đen chạy qua trung tâm Sài Gòn lúc chập tối', 'A black BMW driving through central Saigon at dusk', True),
        (N + 'bmw/interior.png', 'Hàng ghế sau bọc da đen của BMW 5 Series', 'The black leather rear seats of the BMW 5 Series', True),
        ('Luxury BMW Rear Seat with Portfolio.png', 'Bệ tì tay hạ xuống ở hàng ghế sau BMW, trên đặt cặp tài liệu', 'The rear armrest of the BMW folded down, a document case on it', True),
        (N + 'bmw/dash.png', 'Bảng điều khiển BMW 5 Series với logo HTH trên màn hình', 'The BMW 5 Series dashboard with the HTH logo on screen', True),
    ]),
    'carnival': ('kia-carnival', (0, 1672), [
        (N + 'carnival/carnival-1.png', 'Kia Carnival màu đen đỗ cạnh bờ biển', 'The black Kia Carnival parked by the sea', True),
        (N + 'carnival/carnival.png', 'Kia Carnival mở cửa trượt, hai vali chờ sẵn bên hông xe', 'The Kia Carnival with its sliding door open and two suitcases beside it', True),
        ('01-Carnival-Thu-Thiem.png', 'Kia Carnival nhìn thẳng từ phía trước ở Thủ Thiêm', 'The Kia Carnival head-on in Thu Thiem', True),
        ('Black Kia Carnival on Ba Son Bridge.png', 'Kia Carnival chạy qua cầu Ba Son lúc hoàng hôn', 'The Kia Carnival crossing Ba Son Bridge at sunset', True),
        ('Black Kia Carnival Passing Tet Blossoms.png', 'Kia Carnival chạy ngang vườn mai vàng dịp Tết', 'The Kia Carnival passing yellow apricot blossom at Tet', True),
        ('Black Kia Carnival Through Da Lat Mist.png', 'Kia Carnival trên đường đèo rừng thông Đà Lạt trong sương', 'The Kia Carnival on a misty pine-forest road in Da Lat', True),
        ('Black Kia Carnival by Dragon Fruit Orchards.png', 'Kia Carnival chạy ngang vườn thanh long', 'The Kia Carnival passing a dragon fruit orchard'),
        ('Black Kia Carnival on Mekong Delta Road.png', 'Kia Carnival trên con đường ven kênh ở miền Tây', 'The Kia Carnival on a canal-side road in the Mekong Delta', True),
        ('Caramel captain chairs overlooking a green park.png', 'Hai ghế thương gia màu da bò trong khoang khách bảy chỗ', 'Two tan captain chairs in the seven-seat cabin', True),
        (O + 'CARNIVAL/interior1.webp', 'Hành khách ngả ghế thương gia hàng hai Kia Carnival', 'A passenger reclined in the Kia Carnival’s second-row captain seat', True),
        (O + 'CARNIVAL/cockpit.png', 'Khoang lái Kia Carnival với logo HTH trên màn hình', 'The Kia Carnival cockpit with the HTH logo on screen'),
    ]),
    'transitdcar': ('ford-transit-dcar-limousine', (30, 1672), [
        (T + 'TRANSIT-1.png', 'Ford Transit D’Car mở cửa trượt, thấy ghế da bên trong', 'The Ford Transit D’Car with its sliding door open on the leather seats', True),
        (T + 'TRANSIT-2.png', 'Ford Transit D’Car mở cửa đón khách ở sân bay, vali để cạnh xe', 'The Ford Transit D’Car at the airport, door open, suitcases beside it', True),
        (T + 'TRANSIT-6.png', 'Ford Transit D’Car cạnh đồi chè trong sương', 'The Ford Transit D’Car beside a tea hill in the mist', True),
        (T + 'transit-4.png', 'Ford Transit D’Car dừng ở điểm ngắm cảnh trên đèo', 'The Ford Transit D’Car at a viewpoint on a mountain pass', True),
        (T + 'transit-9.png', 'Ford Transit D’Car trên con đường nhiều cây xanh', 'The Ford Transit D’Car on a leafy street'),
        (T + 'transit-interior-1.png', 'Khoang khách Ford Transit D’Car nhìn dọc lối đi', 'The Ford Transit D’Car cabin along the aisle', True),
        (T + 'transit-interior-2.png', 'Ghế da đen có bệ tì tay trong Ford Transit D’Car', 'A black leather armchair in the Ford Transit D’Car', True),
        (T + 'transit-interior-3.png', 'Khoang khách Ford Transit D’Car nhìn từ cửa trượt', 'The Ford Transit D’Car cabin from the sliding door', True),
        (T + 'transit-interior-4.png', 'Đường chỉ da và ốp gỗ trên bệ tì tay ghế D’Car', 'Stitching and wood trim on a D’Car armrest'),
        (T + 'transit-interior-5.png', 'Ba túi gậy golf đứng trong cốp sau Ford Transit D’Car', 'Three golf bags standing in the Ford Transit D’Car hold', True),
        (O + 'FORD TRANSIT/day time.png', 'Khoang khách Ford Transit D’Car lúc hoàng hôn', 'The Ford Transit D’Car cabin at sunset', True),
        (O + 'FORD TRANSIT/ford1.png', 'Khoang khách Ford Transit D’Car dưới đèn trần buổi tối', 'The Ford Transit D’Car cabin at night under its ceiling lights'),
        (O + 'FORD TRANSIT/ford.png', 'Hàng ghế Ford Transit D’Car buổi tối, nhìn từ cửa trượt', 'The Ford Transit D’Car seats at night, from the sliding door'),
        (O + 'FORD TRANSIT/trunk.png', 'Bốn bộ gậy golf trong cốp sau Ford Transit D’Car buổi tối', 'Four sets of golf clubs in the Ford Transit D’Car hold at night'),
    ]),
    'transit16': ('ford-transit-16-cho', (180, 1672), [
        ('Silver van crossing Vietnam’s green terraces.png', 'Ford Transit 16 chỗ màu bạc chạy ngang ruộng bậc thang', 'The silver 16-seat Ford Transit passing green rice terraces', True),
        ('Silver Minibus Through An Giang Rice Fields.png', 'Ford Transit 16 chỗ giữa đồng lúa và hàng thốt nốt An Giang', 'The 16-seat Ford Transit among rice fields and palms in An Giang', True),
        ('After work at Binh Duong.png', 'Nhân viên lên xe Ford Transit 16 chỗ sau giờ làm ở Bình Dương', 'Staff boarding the 16-seat Ford Transit after work in Binh Duong', True),
        (T + 'transit-3.png', 'Ford Transit màu đen có rèm cửa, đỗ cạnh bờ biển', 'The black Ford Transit with window curtains, parked by the sea', True),
        (T + 'transit-5.png', 'Ford Transit màu đen dưới bóng cây bên tường vàng', 'The black Ford Transit in dappled shade by a yellow wall', True),
        (T + 'transit-8.png', 'Ford Transit màu đen đỗ trước nhà xưởng', 'The black Ford Transit outside a factory'),
    ]),
    'solati': ('hyundai-solati-dcar-limousine', (0, 1570), [
        (SX + '12_49_32 PM.png', 'Hyundai Solati D’Car bên hồ lúc hoàng hôn', 'The Hyundai Solati D’Car by a lake at sunset', True),
        (SX + '12_19_46 PM.png', 'Hyundai Solati D’Car ở làn đón khách sân bay', 'The Hyundai Solati D’Car in the airport pick-up lane', True),
        (SX + '12_38_19 PM.png', 'Tài xế đứng cạnh Hyundai Solati D’Car trên đèo ven biển', 'The driver beside the Hyundai Solati D’Car on a coastal pass', True),
        (SX + '12_44_26 PM.png', 'Hyundai Solati D’Car trước khách sạn buổi tối', 'The Hyundai Solati D’Car outside a hotel in the evening', True),
        (SX + '12_20_49 PM.png', 'Hyundai Solati D’Car đỗ cạnh bờ biển', 'The Hyundai Solati D’Car parked by the sea', True),
        (SX + '12_46_18 PM.png', 'Hyundai Solati D’Car trên đường qua đồi cát đỏ', 'The Hyundai Solati D’Car on a road past red sand dunes', True),
        (SX + '12_51_38 PM.png', 'Hyundai Solati D’Car cạnh đồng lúa', 'The Hyundai Solati D’Car beside rice fields'),
        (SX + '12_52_43 PM.png', 'Hyundai Solati D’Car ở bến phà miền Tây', 'The Hyundai Solati D’Car at a Mekong Delta ferry landing', True),
        ('Twin black Hyundai Solatis in Saigon.png', 'Hai xe Hyundai Solati của HTH trước trung tâm hội nghị', 'Two HTH Hyundai Solatis outside a conference centre'),
        ("Black chauffeur van through Saigon's tree-lined avenue.png", 'Hyundai Solati trên con đường cổ thụ ở Sài Gòn', 'A Hyundai Solati on a street of old trees in Saigon', True),
        ('Black Solati past Mui Ne’s red dunes.png', 'Hyundai Solati chạy qua đồi cát đỏ Mũi Né', 'A Hyundai Solati driving past the red dunes of Mui Ne'),
        ('Black minibus on Vung Tau coast.png', 'Hyundai Solati D’Car trên đường ven biển Vũng Tàu', 'A Hyundai Solati D’Car on the Vung Tau coast road'),
        ("Minibus Along Vung Tau's Coastal Road.png", 'Hyundai Solati D’Car chạy dọc biển Vũng Tàu, xa xa là tượng Chúa', 'A Hyundai Solati D’Car along the sea in Vung Tau, the Christ statue in the distance'),
        ('Sunrise van beside Dau Tieng Lake.png', 'Hyundai Solati chạy ven hồ Dầu Tiếng lúc bình minh', 'A Hyundai Solati beside Dau Tieng Lake at sunrise', True),
        None,
        (SI + '01_01_19 PM.png', 'Ghế da màu cam có bệ tì tay gỗ trong Solati D’Car', 'Tan leather armchairs with wood trim in the Solati D’Car', True),
        (SI + '04_40_00 PM.png', 'Tựa đầu ghế da trong Solati D’Car', 'A leather headrest in the Solati D’Car'),
        (SI + '01_02_37 PM.png', 'Bệ tì tay ốp gỗ có sạc không dây trong Solati D’Car', 'A wood-trimmed armrest with wireless charging in the Solati D’Car'),
        (SI + '04_42_35 PM.png', 'Trần đèn hoa văn trong khoang Solati D’Car', 'The patterned light ceiling of the Solati D’Car', True),
        (O + 'SOLATI/open.webp', 'Hyundai Solati D’Car mở cửa trượt trong xưởng', 'The Hyundai Solati D’Car in the workshop, door open'),
        None,
        (O + 'SOLATI/open curtian.png', 'Khoang khách Solati D’Car, rèm mở', 'The Solati D’Car cabin, curtains open', True),
        (O + 'SOLATI/closed curtain.png', 'Khoang khách Solati D’Car, rèm đóng', 'The Solati D’Car cabin, curtains closed'),
        (O + 'SOLATI/closed curtain back interior.png', 'Khoang Solati D’Car nhìn từ hàng ghế trước về phía sau', 'The Solati D’Car cabin looking back from the front row'),
        (O + 'SOLATI/big trunk.png', 'Khoang hành lý Solati D’Car xếp vali nhôm và túi xách', 'The Solati D’Car luggage hold with aluminium cases and bags', True),
    ]),
    'bus29': ('thaco-29-cho', (0, 1672), [
        ('White Thaco Coach at Tropical Resort.png', 'Xe Thaco 29 chỗ của HTH trong khu nghỉ dưỡng ven biển', 'The HTH Thaco 29-seat coach at a seaside resort', True),
        (H + '29-1.png', 'Xe Thaco 29 chỗ đón đoàn trước khách sạn trên phố', 'The Thaco 29-seat coach collecting a group outside a city hotel', True),
        (H + '29-2.png', 'Xe Thaco 29 chỗ trong bãi đỗ sân bay', 'The Thaco 29-seat coach in an airport car park', True),
        (H + '29-3.png', 'Xe Thaco 29 chỗ đỗ cạnh bãi biển', 'The Thaco 29-seat coach parked by the beach', True),
        (H + '29-INTERIOR-1.png', 'Các hàng ghế trong xe Thaco 29 chỗ', 'Rows of seats in the Thaco 29-seat coach', True),
        (H + '29-INTERIOR-2.png', 'Cặp ghế nỉ đỏ và kem trong xe Thaco 29 chỗ', 'A pair of red and cream seats in the Thaco 29-seat coach', True),
        (H + '29-INTERIOR-3.png', 'Ghế cạnh cửa sổ xe Thaco 29 chỗ, ngoài là đồng lúa', 'A window seat in the Thaco 29-seat coach, rice fields outside', True),
    ]),
    'bus45': ('hyundai-universe-45-cho', (0, 1672), [
        (C + '45-4.png', 'Xe Hyundai Universe 45 chỗ của HTH trên đường ven biển', 'The HTH Hyundai Universe 45-seat coach on a coast road', True),
        (C + '45-5.png', 'Xe Hyundai Universe 45 chỗ dưới hàng dừa', 'The Hyundai Universe 45-seat coach under coconut palms', True),
        (C + '45-1.png', 'Xe Hyundai Universe 45 chỗ đỗ bên đại lộ', 'The Hyundai Universe 45-seat coach parked on a boulevard', True),
        (C + '45-6.png', 'Xe Hyundai Universe 45 chỗ trong khu công nghiệp', 'The Hyundai Universe 45-seat coach in an industrial park', True),
        (C + '45-2.png', 'Tài xế kiểm tra lốp xe Hyundai Universe 45 chỗ trước chuyến đi', 'The driver checking a tyre on the Hyundai Universe before a trip', True),
        ('Tour Coach Beneath Ba Den Mountain.png', 'Xe Hyundai Universe 45 chỗ dưới chân núi Bà Đen', 'The Hyundai Universe 45-seat coach below Ba Den Mountain', True),
        (O + '45S/HTH Limousine Bus Lineup editted.png', 'Dàn xe Hyundai Universe của HTH trong bãi đỗ', 'A line of HTH Hyundai Universe coaches in the yard', True),
        (O + '45S/edited.png', 'Hai xe Hyundai Universe của HTH trên con đường nhiều cây', 'Two HTH Hyundai Universe coaches on a tree-lined road'),
        (O + '45S/23481.png', 'Xe Hyundai Universe của HTH nhìn từ phía trước', 'An HTH Hyundai Universe coach from the front'),
        (C + '45-interior.png', 'Khoang khách xe Hyundai Universe 45 chỗ ban ngày', 'The Hyundai Universe 45-seat cabin by day'),
        (C + '45-interior-1.png', 'Cặp ghế da đỏ và kem trong xe Hyundai Universe', 'A pair of red and cream leather seats in the Hyundai Universe', True),
        (C + '45-INTERIOR-2.png', 'Lối đi giữa hai dãy ghế xe Hyundai Universe', 'The aisle between the seats of the Hyundai Universe'),
        (O + '45S/INTERIOR1.png', 'Khoang khách Hyundai Universe với đèn trần dài', 'The Hyundai Universe cabin under its long ceiling light'),
        (O + '45S/interior.png', 'Khoang khách Hyundai Universe buổi tối', 'The Hyundai Universe cabin at night', True),
    ]),
}

# Numbers of the photos taken inside the vehicle or of its luggage hold: the showroom
# lists them under "Noi that", the rest under "Anh xe".
INSIDE = {
    'bmw': {8, 9, 10}, 'carnival': {9, 10, 11}, 'transitdcar': set(range(6, 15)),
    'solati': {16, 17, 18, 19, 22, 23, 24, 25}, 'bus29': {5, 6, 7}, 'bus45': set(range(10, 15)),
}
# Photos replaced since V: a new file name, because the old one is cached for a year.
REV = {('bus45', 7): 'b', ('bus45', 8): 'b'}

# name -> (file, centre of the crop 0..1, width/height). None keeps the whole photo.
PAGES = {
    'san-bay': (SX + '12_19_46 PM.png', .52, 4 / 3),
    'theo-gio': ('Black BMW Waiting in Thu Thiem.png', .5, 4 / 3),
    'theo-ngay': (SX + '12_38_19 PM.png', .515, 4 / 3),
    'doanh-nghiep': ('After work at Binh Duong.png', .59, 4 / 3),
    'du-lich': ('Silver Minibus Through An Giang Rice Fields.png', .58, 4 / 3),
    'bang-gia': ('BMW cruising Saigon’s blue hour boulevard.png', .44, 4 / 3),
    'cam-nang': ('Luxury Van Interior with Ivory Reclining Seats.png', .56, 4 / 3),
    'tuyen-duong': ('Sunrise van beside Dau Tieng Lake.png', .6, 4 / 3),
    'vung-tau': ("Minibus Along Vung Tau's Coastal Road.png", .62, 4 / 3),
    'ho-tram': (T + 'transit-interior-5.png', .51, 4 / 3),
    'da-lat': (T + 'transit-4.png', .515, 4 / 3),
    'phan-thiet': ('Black Solati past Mui Ne’s red dunes.png', .56, 4 / 3),
    'can-tho': ('Black Kia Carnival on Mekong Delta Road.png', .5, 4 / 3),
    'bai-doan-16-khach': ('Twin black Hyundai Solatis in Saigon.png', .5, None),
    'bai-tan-son-nhat': (T + 'TRANSIT-2.png', .5, None),
    'bai-so-vali': (N + 'carnival/carnival.png', .5, None),
    'bai-vung-tau': ('Black minibus on Vung Tau coast.png', 1, 1.6),
    'bai-da-lat-gia-dinh': ('Black Kia Carnival Through Da Lat Mist.png', .5, None),
    'bai-da-lat-giuong-nam': (T + 'TRANSIT-6.png', .5, None),
    'bai-gia-dinh-6-nguoi': ('Caramel captain chairs overlooking a green park.png', .5, None),
}
# link preview for Facebook, Zalo and the rest: 1200 x 630
SHARE = ('Twin black Hyundai Solatis in Saigon.png', .5)

# Not published: TRANSIT-7 is the same shot as transit-9, and the BMW 7 Series and
# Mercedes V-Class are not in the fleet (owner, 2026-12-24: do not post them yet).
# The golf pick-up and the Solati on black were taken off the site (owner, 2026-12-25).
SKIP = {T + 'TRANSIT-7.png', '14-BMW7-Sai-Gon.png', '08-V-Class-Da-Nang.png',
        'Misty Morning Golf Transfer in Vietnam.png', O + 'SOLATI/black-bg-hth-door-logo.png'}


def stem(key, i):
    return f'{i:02d}' + REV.get((key, i), '')


def load(f):
    im = Image.open(os.path.join(SRC, f))
    return im.convert('RGB')


def save(im, path, long_edge, q=82):
    im = im.copy()
    im.thumbnail((long_edge, long_edge), Image.LANCZOS)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, 'WEBP', quality=q, method=6)


def crop(im, centre, ratio):
    w, h = im.size
    cw = min(w, round(h * ratio))
    x = min(max(0, round(centre * w - cw / 2)), w - cw)
    return im.crop((x, 0, x + cw, h))


def job(a):
    kind, *a = a
    if kind == 'car':
        key, i, f = a
        im = load(f)
        for s in (1600, 800):
            save(im, os.path.join(OUT, key, f'{stem(key, i)}-{s}.webp'), s)
        return key, i, im.size
    if kind == 'hero':
        key, f, (x0, x1) = a
        im = load(f)
        save(im.crop((x0, 0, x1, im.height)), os.path.join(OUT, key, 'hero.webp'), 1672)
        return None
    name, f, centre, ratio = a
    im = load(f)
    save(crop(im, centre, ratio) if ratio else im, os.path.join(OUT, 'pages', f'{name}.webp'), 1672)


def main():
    used = {p[0] for _, _, ps in CARS.values() for p in ps if p} | {p[0] for p in PAGES.values()} | SKIP
    here = set()
    for d, _, fs in os.walk(SRC):
        rel = os.path.relpath(d, SRC).replace(os.sep, '/')
        if rel.startswith('NEED LOGO/photos'):          # a second copy of the same files
            continue
        here |= {(f if rel == '.' else f'{rel}/{f}') for f in fs if f.lower().endswith(('.png', '.webp', '.jpg', '.avif'))}
    if here - used or used - here:
        raise SystemExit(f'not placed: {sorted(here - used)}\nmissing: {sorted(used - here)}')
    shutil.rmtree(OUT, ignore_errors=True)
    jobs = [('car', k, i, p[0]) for k, (_, _, ps) in CARS.items() for i, p in enumerate(ps, 1) if p]
    jobs += [('hero', k, ps[0][0], c) for k, (_, c, ps) in CARS.items()]
    jobs += [('page', n, *p) for n, p in PAGES.items()]
    with ThreadPoolExecutor(8) as ex:
        size = {r[:2]: r[2] for r in ex.map(job, jobs) if r}
    im = crop(load(SHARE[0]), SHARE[1], 1200 / 630 if 1200 / 630 < 1.77 else 1.7768)
    h = round(im.width * 630 / 1200)
    im.crop((0, (im.height - h) // 2, im.width, (im.height - h) // 2 + h)).resize((1200, 630), Image.LANCZOS).save(
        os.path.join(OUT, 'share.webp'), 'WEBP', quality=84, method=6)
    show, fleet = {}, {}
    for k, (slug, _, ps) in CARS.items():
        rows = []
        for i, p in enumerate(ps, 1):
            if not p:
                continue
            f, vi, en, *page = p
            w, h = size[(k, i)]
            rows.append(({'src': f'/img/photos/{V}/{k}/{stem(k, i)}', 'alt': vi, 'altEn': en, 'width': w, 'height': h}, bool(page), i))
        show[k] = [{**r, **({'inside': True} if i in INSIDE.get(k, ()) else {})} for r, _, i in rows]
        fleet[slug] = [{**r, 'src': f'/img/photos/{V}/{k}/hero.webp' if n == 0 else r['src'] + '-1600.webp'}
                       for n, (r, page, _) in enumerate(rows) if page]
        print(f'{k}: {len(rows)} photos, {len(fleet[slug])} on the vehicle page')
    for name, data in (('showroomGallery', show), ('fleetPhotos', fleet)):
        with open(os.path.join(ROOT, 'data', name + '.json'), 'w', encoding='utf-8', newline='\n') as fh:
            json.dump(data, fh, ensure_ascii=False, indent=1)
            fh.write('\n')


if __name__ == '__main__':
    main()
