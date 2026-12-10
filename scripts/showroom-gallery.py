"""
Showroom photo galleries, from ../UPDATED PHOTOS OF FLEET (supplied by HTH, Dec 2026).

Every photo in those folders is published, in the order below (exterior first,
then cabin, then luggage). Each is written at 1600 px and 800 px on the long
edge as WebP under public/img/gallery/v1/<car>/, and the list goes to
data/showroomGallery.json. /img is cached as immutable: if a photo is replaced,
bump the folder to v2 instead of overwriting.

Run:  python scripts/showroom-gallery.py
"""
import json, os
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC = os.path.join(ROOT, '..', 'UPDATED PHOTOS OF FLEET')
OUT = os.path.join(ROOT, 'public', 'img', 'gallery', 'v1')
DATA = os.path.join(ROOT, 'data', 'showroomGallery.json')
SIZES = (1600, 800)
BG = (253, 251, 247)

# car key -> (folder, [(file, alt vi, alt en)])
PHOTOS = {
    'bmw': ('BMW 5 Series', [
        ('MAIN.png', 'BMW 5 Series của HTH lúc hoàng hôn', 'The HTH BMW 5 Series at sunset'),
        ('front.png', 'BMW 5 Series nhìn thẳng từ phía trước', 'BMW 5 Series, front view'),
        ('side.png', 'BMW 5 Series nhìn ngang', 'BMW 5 Series, side view'),
        ('back.png', 'BMW 5 Series nhìn từ phía sau', 'BMW 5 Series, rear view'),
        ('interior.png', 'Hàng ghế sau bọc da của BMW 5 Series', 'Leather rear seats of the BMW 5 Series'),
        ('dash.png', 'Khoang lái BMW 5 Series', 'BMW 5 Series cockpit'),
    ]),
    'carnival': ('Kia Carnival', [
        ('MAIN.png', 'Kia Carnival của HTH mở cửa trượt', 'The HTH Kia Carnival with its sliding door open'),
        ('front.png', 'Kia Carnival nhìn từ phía trước', 'Kia Carnival, front view'),
        ('front.webp', 'Kia Carnival nhìn chéo phía trước', 'Kia Carnival, front three-quarter view'),
        ('side.png', 'Kia Carnival nhìn ngang', 'Kia Carnival, side view'),
        ('back.png', 'Kia Carnival nhìn từ phía sau', 'Kia Carnival, rear view'),
        ('interior1.webp', 'Ghế thương gia hàng hai của Kia Carnival', 'Captain seats in the second row of the Kia Carnival'),
        ('interior.png', 'Khoang khách Kia Carnival nhìn từ trên', 'Kia Carnival cabin seen from above'),
        ('cockpit.png', 'Khoang lái Kia Carnival', 'Kia Carnival cockpit'),
    ]),
    'transitdcar': ("Ford Limousine D'Car", [
        ('MAIN.webp', 'Ford Transit D’Car của HTH mở cửa trượt', 'The HTH Ford Transit D’Car with its sliding door open'),
        ('side.png', 'Ford Transit D’Car nhìn chéo phía trước', 'Ford Transit D’Car, front three-quarter view'),
        ('SIDE2.png', 'Ford Transit D’Car mở cửa lúc hoàng hôn', 'Ford Transit D’Car, door open at sunset'),
        ('SIDE3.png', 'Ford Transit D’Car nhìn ngang, cửa mở', 'Ford Transit D’Car from the side, door open'),
        ('day time.png', 'Khoang khách Ford Transit D’Car ban ngày', 'Ford Transit D’Car cabin by day'),
        ('ford1.png', 'Ghế thương gia trong Ford Transit D’Car', 'Business-class seats in the Ford Transit D’Car'),
        ('ford.png', 'Hàng ghế Ford Transit D’Car nhìn từ cửa', 'Ford Transit D’Car seats seen from the door'),
        ('trunk.png', 'Khoang hành lý Ford Transit D’Car chở túi golf', 'Ford Transit D’Car luggage space with golf bags'),
    ]),
    'solati': ("Solati Limousine D'Car", [
        ('MAIN.webp', 'Hyundai Solati D’Car của HTH mở cửa', 'The HTH Hyundai Solati D’Car with its door open'),
        ('front.webp', 'Hyundai Solati D’Car nhìn thẳng phía trước', 'Hyundai Solati D’Car, front view'),
        ('side.png', 'Hyundai Solati D’Car nhìn ngang', 'Hyundai Solati D’Car, side view'),
        ('limousine.png', 'Hai xe Solati D’Car của HTH', 'Two HTH Solati D’Car vans'),
        ('night time doors.png', 'Solati D’Car mở cửa buổi tối', 'Solati D’Car with doors open at night'),
        ('day time open doors.png', 'Solati D’Car mở cửa ban ngày', 'Solati D’Car with doors open by day'),
        ('day time.png', 'Khoang khách Solati D’Car', 'Solati D’Car cabin'),
        ('open curtian.png', 'Khoang khách Solati D’Car, rèm mở', 'Solati D’Car cabin, curtains open'),
        ('closed curtain.png', 'Khoang khách Solati D’Car, rèm đóng', 'Solati D’Car cabin, curtains closed'),
        ('closed curtain back interior.png', 'Hàng ghế sau Solati D’Car nhìn về phía trước', 'Solati D’Car rear seats looking forward'),
        ('big trunk.png', 'Khoang hành lý Solati D’Car với vali', 'Solati D’Car luggage hold with suitcases'),
    ]),
    'bus29': ('29s', [
        ('MAIN.png', 'Xe Thaco 29 chỗ của HTH lúc hoàng hôn', 'The HTH Thaco 29-seat coach at sunset'),
        ('interior.png', 'Lối đi và hàng ghế xe 29 chỗ', 'Aisle and seats of the 29-seat coach'),
    ]),
    'bus45': ('45s', [
        ('MAIN.png', 'Xe Hyundai Universe 45 chỗ của HTH', 'The HTH Hyundai Universe 45-seat coach'),
        ('edited.png', 'Hai xe Universe 45 chỗ trên đường', 'Two Universe 45-seat coaches on the road'),
        ('23481.png', 'Xe Universe 45 chỗ đỗ trước tòa nhà', 'A Universe 45-seat coach parked outside a building'),
        ('44.png', 'Đội xe Universe của HTH xếp hàng trước nhà ga', 'A row of HTH Universe coaches outside a terminal'),
        ('HTH Limousine Bus Lineup editted.png', 'Đội xe Universe của HTH trong thành phố', 'The HTH Universe coaches in the city'),
        ('interior.png', 'Khoang khách xe Universe 45 chỗ', 'Universe 45-seat cabin'),
        ('INTERIOR1.png', 'Hàng ghế bọc da xe Universe 45 chỗ', 'Leather seats in the Universe 45-seat coach'),
    ]),
}


def main():
    data = {}
    for key, (folder, items) in PHOTOS.items():
        src_dir = os.path.join(SRC, folder)
        listed = {f for f, _, _ in items}
        missing = set(os.listdir(src_dir)) - listed
        if missing:
            raise SystemExit(f'{folder}: photos not listed here: {sorted(missing)}')
        os.makedirs(os.path.join(OUT, key), exist_ok=True)
        photos = []
        for i, (f, alt, alt_en) in enumerate(items, 1):
            im = Image.open(os.path.join(src_dir, f))
            if im.mode != 'RGB':
                bg = Image.new('RGB', im.size, BG)
                bg.paste(im, mask=im.convert('RGBA').split()[3])
                im = bg
            for size in SIZES:
                t = im.copy()
                t.thumbnail((size, size), Image.LANCZOS)
                t.save(os.path.join(OUT, key, f'{i:02d}-{size}.webp'), quality=82, method=6)
            photos.append({'src': f'/img/gallery/v1/{key}/{i:02d}', 'alt': alt, 'altEn': alt_en,
                           'width': im.width, 'height': im.height})
        data[key] = photos
        print(f'{key}: {len(photos)} photos')
    with open(DATA, 'w', encoding='utf-8') as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
