import { formatVnd, type NamedVehicle } from '@/lib/quote';
import type { RateColumn } from '@/data/rates';
import fleetPhotos from '@/data/fleetPhotos.json';

/**
 * Fleet data. Every claim here is either visible in the photograph or was
 * confirmed by HTH. No model years, no invented on-board equipment —
 * per the interview of 2 Sep 2026, specifications stay out until HTH supplies them.
 */

export interface Vehicle {
  slug: string;
  /** bus29 has no tariff in the quote tool yet, so it is not offered in the booking form. */
  key: NamedVehicle;
  name: string;
  nameEn: string;
  category: string;
  categoryEn: string;
  seats: string;
  seatsEn: string;
  luggage: string;
  luggageEn: string;
  /** One honest sentence about what the car is for. */
  blurb: string;
  blurbEn: string;
  intro: string;
  introEn: string;
  hero: string;
  heroAlt: string;
  gallery: { src: string; alt: string; altEn: string }[];
  /** Anchored to the published reference table. Absent = price on request (no verified price yet). */
  from?: { label: string; labelEn: string; amount: number };
  /** Column in the published rate table, when the survey covers this class. */
  rateColumn?: RateColumn;
  /** Longer copy under the prices. Paragraphs may hold [text](/path) links. */
  guide?: { heading: string; paragraphs: string[] }[];
  guideEn?: { heading: string; paragraphs: string[] }[];
  /** Services this vehicle is actually the right answer for. */
  services: string[];
}

const baseFleet: Vehicle[] = [
  {
    slug: 'hyundai-solati-dcar-limousine',
    key: 'solati',
    name: 'Hyundai Solati D’Car',
    nameEn: 'Hyundai Solati D’Car',
    category: 'Limousine D’Car · 9–12 chỗ',
    categoryEn: 'D’Car limousine · 9–12 seats',
    seats: '9 – 12 khách',
    seatsEn: '9 – 12 passengers',
    luggage: 'Khoang sau để được 5 vali lớn và túi xách.',
    luggageEn: 'A separate rear hold that takes five large cases and soft bags',
    blurb: 'Trần cao, có thể đứng thẳng trong khoang. Dòng xe được khách hàng đặt nhiều nhất.',
    blurbEn: 'A high roof you can stand up in. The car our customers ask for most.',
    intro:
      'Trên đường đi Đà Lạt, bạn có thể ngả ghế da để nghỉ hoặc dùng bàn gỗ giữa hai hàng ghế. Vali được xếp ở khoang riêng phía sau, để lối đi trong xe thông thoáng.',
    introEn:
      'Deep-reclining leather seats, a wood table between the rows, and a separate luggage hold at the back. It handles a city morning and a Saigon–Đà Lạt run equally well.',
    hero: '/img/photos/v1/solati/hero.webp',
    heroAlt: 'Hyundai Solati D’Car bên hồ lúc hoàng hôn',
    gallery: [],
    from: { label: 'Đón/tiễn sân bay', labelEn: 'Airport transfer', amount: 1_300_000 },
    rateColumn: 'solati',
    services: ['dua-don-san-bay-tan-son-nhat', 'thue-xe-theo-ngay', 'tour-du-lich'],
  },
  {
    slug: 'ford-transit-dcar-limousine',
    key: 'transitdcar',
    name: 'Ford Transit D’Car',
    nameEn: 'Ford Transit D’Car',
    category: 'Limousine D’Car · 9–11 chỗ',
    categoryEn: 'D’Car limousine · 9–11 seats',
    seats: '9 – 11 khách',
    seatsEn: '9 – 11 passengers',
    luggage: 'Cốp sau sâu, xếp vừa bốn bộ gậy golf',
    luggageEn: 'A deep rear hold. Four golf bags fit standing',
    blurb: 'Ghế da ngả, bàn gấp và rèm che riêng cho từng khoang.',
    blurbEn: 'Reclining leather, folding tables, a curtain for each bay.',
    intro:
      'Từ những chuyến đón đoàn ở sân bay đến buổi đi chơi golf lúc sáng sớm, Ford Transit D’Car có đủ không gian để khách ngả ghế nghỉ trong khi hành lý được xếp riêng ở phía sau.',
    introEn:
      'The D’Car conversion on a Ford Transit: a wide cabin, and business-class seats the moment the sliding door opens. A familiar choice for foreign delegations and early tee times.',
    hero: '/img/photos/v1/transitdcar/hero.webp',
    heroAlt: 'Ford Transit D’Car mở cửa trượt, thấy ghế da bên trong',
    gallery: [],
    from: { label: 'Đón/tiễn sân bay', labelEn: 'Airport transfer', amount: 1_200_000 },
    rateColumn: 'transitdcar',
    services: ['dua-don-san-bay-tan-son-nhat', 'thue-xe-theo-gio', 'tour-du-lich'],
  },
  {
    slug: 'bmw-520i',
    key: 'bmw',
    name: 'BMW 5 Series',
    nameEn: 'BMW 5 Series',
    category: 'Sedan doanh nhân · 4 chỗ',
    categoryEn: 'Executive sedan · 4 seats',
    seats: '3 khách',
    seatsEn: '3 passengers',
    luggage: '2 vali lớn',
    luggageEn: 'Two large cases',
    blurb: 'Khoang xe yên tĩnh, hợp với những buổi cần chỉn chu và kín đáo.',
    blurbEn: 'A quiet cabin, for arrivals that call for composure.',
    intro:
      'BMW 5 Series phù hợp khi cần đón đối tác tại khách sạn hoặc đưa khách đến cuộc họp. Khoang xe riêng tư để khách nghỉ ngơi hay xem lại tài liệu trên đường.',
    introEn:
      'Meeting a partner under a hotel portico, taking the board to a meeting, following a diplomatic party. The chauffeur knows when to speak and when not to.',
    hero: '/img/photos/v1/bmw/hero.webp',
    heroAlt: 'BMW 5 Series màu xanh đậm đỗ bên bờ sông Sài Gòn',
    gallery: [],
    from: { label: 'Đón/tiễn sân bay', labelEn: 'Airport transfer', amount: 1_500_000 },
    rateColumn: 'bmw',
    services: ['dua-don-san-bay-tan-son-nhat', 'thue-xe-theo-gio', 'thue-xe-doanh-nghiep'],
  },
  {
    slug: 'kia-carnival',
    key: 'carnival',
    name: 'Kia Carnival',
    nameEn: 'Kia Carnival',
    category: 'MPV · 7 chỗ',
    categoryEn: 'MPV · 7 seats',
    seats: '6 khách',
    seatsEn: '6 passengers',
    luggage: '4 vali lớn',
    luggageEn: 'Four large cases',
    blurb: 'Cửa trượt điện, hàng ghế thứ hai là ghế thương gia độc lập.',
    blurbEn: 'Power sliding doors and captain seats in the second row.',
    intro:
      'Với gia đình hoặc nhóm công tác 4–5 người, Kia Carnival còn khá nhiều chỗ để hành lý. Cửa trượt điện giúp khách lên xuống dễ dàng khi xe đỗ sát lề hoặc cạnh xe khác.',
    introEn:
      'Room for a family or a working group of four or five, with the boot still free. The power sliding doors make boarding easy in tight downtown kerbside spots.',
    hero: '/img/photos/v1/carnival/hero.webp',
    heroAlt: 'Kia Carnival màu đen đỗ cạnh bờ biển',
    gallery: [],
    from: { label: 'Đón/tiễn sân bay', labelEn: 'Airport transfer', amount: 1_100_000 },
    rateColumn: 'carnival',
    services: ['dua-don-san-bay-tan-son-nhat', 'thue-xe-theo-gio', 'thue-xe-theo-ngay'],
  },
  {
    slug: 'ford-transit-16-cho',
    key: 'transit16',
    name: 'Ford Transit 16 chỗ',
    nameEn: 'Ford Transit 16-seat',
    category: 'Xe đoàn · 16 chỗ',
    categoryEn: 'Group van · 16 seats',
    seats: '16 khách',
    seatsEn: '16 passengers',
    luggage: 'Khoang sau chứa khoảng 10 vali cỡ vừa',
    luggageEn: 'Rear hold, around ten medium cases',
    blurb: 'Dòng xe đảm nhận phần lớn các chuyến hằng ngày của HTH.',
    blurbEn: 'The car that does most of HTH’s daily work.',
    intro:
      'HTH thường bố trí Ford Transit 16 chỗ cho các tuyến đưa đón nhân viên theo ca. Đây cũng là lựa chọn cho nhóm bạn đi chơi cuối tuần muốn ngồi chung một xe.',
    introEn:
      'Morning staff routes, factory shuttles, weekend tour groups. Nothing showy about it. A clean car that turns up on time, day after day.',
    hero: '/img/photos/v1/transit16/hero.webp',
    heroAlt: 'Ford Transit 16 chỗ màu bạc chạy ngang ruộng bậc thang',
    gallery: [],
    guide: [
      {
        heading: 'Xe 16 chỗ hợp với đoàn nào?',
        paragraphs: [
          'Ford Transit 16 chỗ hợp cho công ty đưa đón nhân viên theo ca, đoàn khách đi họp ở khu công nghiệp, hay nhóm bạn đi chơi cuối tuần muốn ngồi chung một xe. Khoang sau chứa được khoảng 10 vali cỡ vừa; nếu mỗi người mang theo một vali lớn, bạn nhớ gửi trước số lượng để HTH tính xem có cần thêm xe không.',
          'Còn với đoàn vừa đúng 16 người mà đi đường dài, bạn nên cân nhắc dòng xe rộng hơn để ngồi thoải mái. Bài [đoàn 16 khách nên đi xe gì](/cam-nang/doan-16-khach-nen-di-xe-gi) so sánh giữa một xe 16 chỗ và hai xe limousine.',
        ],
      },
      {
        heading: 'Xe 16 chỗ khác limousine D’Car thế nào?',
        paragraphs: [
          'Cùng là dòng Ford Transit nhưng khoang khách của hai xe lại bố trí khác nhau. Bản 16 chỗ lắp ghế thường để chở được nhiều người hơn, còn [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) chỉ giữ 9 đến 11 chỗ, bù lại có ghế da ngả, bàn gấp và rèm che cho từng khoang.',
          'HTH không có xe limousine 16 chỗ. Nhóm từ 12 người trở xuống muốn ngồi rộng rãi thì chọn [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine), còn đoàn đông hơn có thể tách thành hai xe D’Car hoặc đi một xe [Thaco 29 chỗ](/doi-xe/thaco-29-cho).',
        ],
      },
      {
        heading: 'Giá thuê xe 16 chỗ tính thế nào?',
        paragraphs: [
          'Với xe 16 chỗ, HTH báo giá riêng theo từng chuyến, dựa vào ngày đi, quãng đường, số giờ dùng xe và số đêm ở lại. Giá báo đã gồm xe, tài xế, nhiên liệu, phí cầu đường cùng bảo hiểm hành khách, nhưng chưa gồm VAT.',
          'Để ước lượng trước chi phí, bạn có thể tham khảo hai dòng xe gần nhất trong [bảng giá](/bang-gia). Nếu đi trọn ngày trong nội thành, Transit D’Car có giá 2.500.000đ và xe 29 chỗ là 2.800.000đ; còn đi Vũng Tàu trong ngày, hai dòng này lần lượt là 3.000.000đ và 4.200.000đ.',
        ],
      },
      {
        heading: 'Thuê xe 16 chỗ đưa đón nhân viên',
        paragraphs: [
          'Khi công ty cần xe chạy cố định hằng ngày, bạn chỉ cần gửi giờ vào ca, giờ tan ca và các điểm đón. HTH sẽ sắp thứ tự đón rồi báo giá theo lịch chạy thực tế. Bạn xem thêm trang [thuê xe doanh nghiệp](/thue-xe-doanh-nghiep) để nắm cách làm việc và xuất hóa đơn.',
        ],
      },
    ],
    guideEn: [
      {
        heading: 'Who is the 16-seat van for?',
        paragraphs: [
          'Companies moving staff by shift, visitors heading to a meeting at an industrial park, and friends who want to travel together for a weekend. The rear hold takes around ten medium cases. If everyone has a large one, send us the number first so we can tell you whether a second vehicle is needed.',
          'A full group of 16 on a long road may want more space. Our guide on [one van or two limousines for sixteen people](/en/guides/one-van-or-two-limousines-for-sixteen) compares the two.',
        ],
      },
      {
        heading: 'How is it different from a D’Car limousine?',
        paragraphs: [
          'Both start as a Ford Transit, but the cabins are different. The 16-seat van has standard seats, so it carries more people. The [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) keeps only 9 to 11, with reclining leather seats, folding tables and a curtain for each bay.',
          'HTH does not have a 16-seat limousine. Up to 12 people who want the wider seats can take the [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine). A larger group can split into two D’Cars or ride in one [29-seat Thaco](/en/fleet/thaco-29-cho).',
        ],
      },
      {
        heading: 'How is the price worked out?',
        paragraphs: [
          'We quote the 16-seat van trip by trip, from the date, the distance, the hours and any nights away. The quote covers the vehicle, chauffeur, fuel, tolls and passenger insurance. It excludes VAT.',
          'For a rough idea, look at the two nearest vehicles in our [price table](/en/rates). A full day in the city is 2,500,000 dong in the Transit D’Car and 2,800,000 in the 29-seat bus. A day trip to Vung Tau is 3,000,000 and 4,200,000.',
        ],
      },
    ],
    services: ['thue-xe-doanh-nghiep', 'tour-du-lich', 'thue-xe-theo-ngay'],
  },
  {
    slug: 'hyundai-universe-45-cho',
    key: 'bus45',
    name: 'Hyundai Universe 45 chỗ',
    nameEn: 'Hyundai Universe 45-seat',
    category: 'Xe khách · 45–47 chỗ',
    categoryEn: 'Coach · 45–47 seats',
    seats: '45 – 47 khách',
    seatsEn: '45 – 47 passengers',
    luggage: 'Khoang hành lý dưới sàn',
    luggageEn: 'Under-floor luggage hold',
    blurb: 'Phục vụ hội nghị, team building và đưa đón sự kiện.',
    blurbEn: 'Conferences, company trips, event shuttles.',
    intro:
      'Hyundai Universe có ghế ngả với tựa chân, khoang hành lý dưới sàn và micro cho hướng dẫn viên. Nếu đoàn cần nhiều xe, một điều phối viên của HTH sẽ phụ trách chung.',
    introEn:
      'Reclining seats with footrests, an under-floor hold, and a PA system for the guide. A movement of several hundred guests still runs through one coordinator.',
    hero: '/img/photos/v1/bus45/hero.webp',
    heroAlt: 'Xe Hyundai Universe 45 chỗ của HTH trên đường ven biển',
    gallery: [],
    from: { label: 'Nội thành trọn ngày', labelEn: 'City, full day', amount: 3_200_000 },
    rateColumn: 'bus45',
    services: ['thue-xe-doanh-nghiep', 'tour-du-lich'],
  },
  {
    slug: 'thaco-29-cho',
    key: 'bus29',
    name: 'Thaco 29 chỗ',
    nameEn: 'Thaco 29-seat',
    category: 'Xe khách · 29 chỗ',
    categoryEn: 'Coach · 29 seats',
    seats: '29 chỗ',
    seatsEn: '29 seats',
    luggage: 'Khoang hành lý dưới sàn',
    luggageEn: 'Under-floor luggage hold',
    blurb: 'Cỡ xe cho đoàn hai, ba chục người, khi xe 16 chỗ không đủ và xe 45 chỗ thì thừa.',
    blurbEn: 'For groups of twenty or so: too many for the 16-seat, too few for a 45-seat coach.',
    intro:
      'Thaco 29 chỗ phù hợp để đưa khách đi dự hội nghị hoặc tham quan trong ngày. Mỗi ô cửa có rèm che nắng. Vali được xếp trong khoang dưới sàn xe.',
    introEn:
      'A company group heading to a conference, or a short sightseeing trip. Cases go in the hold under the floor, and every window has its own curtain.',
    hero: '/img/photos/v1/bus29/hero.webp',
    heroAlt: 'Xe Thaco 29 chỗ của HTH trong khu nghỉ dưỡng ven biển',
    gallery: [],
    from: { label: 'Nội thành trọn ngày', labelEn: 'City, full day', amount: 2_800_000 },
    rateColumn: 'bus29',
    services: ['thue-xe-doanh-nghiep', 'tour-du-lich'],
  },
];

/** Price line for a card: "1.200.000₫", or "price on request" where HTH has not set one. */
export function priceText(v: Vehicle, locale: 'vi' | 'en' = 'vi'): string {
  if (v.from) return `${formatVnd(v.from.amount, locale)}₫`;
  return locale === 'en' ? 'Price on request' : 'Liên hệ báo giá';
}

/**
 * Photography comes from the folders HTH maintains (see scripts/site-photos.py):
 * the first photo is the hero, every other photo goes in the gallery, so a
 * picture added to a folder can never be left off the site.
 */
type Photo = { src: string; alt: string; altEn: string };
const photos = fleetPhotos as Record<string, Photo[]>;

/** The order the fleet is shown in everywhere (set by the owner, 30 Nov 2026). */
const ORDER = [
  'bmw-520i',
  'kia-carnival',
  'ford-transit-dcar-limousine',
  'ford-transit-16-cho',
  'hyundai-solati-dcar-limousine',
  'thaco-29-cho',
  'hyundai-universe-45-cho',
];
const rank = (slug: string) => {
  const i = ORDER.indexOf(slug);
  return i === -1 ? ORDER.length : i;
};

export const fleet: Vehicle[] = baseFleet
  .map((v) => {
    const set = photos[v.slug];
    if (!set?.length) return v;
    const [hero, ...rest] = set;
    return { ...v, hero: hero.src, heroAlt: hero.alt, gallery: rest };
  })
  .sort((a, b) => rank(a.slug) - rank(b.slug));

export const fleetBySlug = Object.fromEntries(fleet.map((v) => [v.slug, v]));
export const fleetByKey = Object.fromEntries(fleet.map((v) => [v.key, v]));
