import type { Locale } from '@/lib/i18n';
import { intlLocale, isTranslated, type Translate } from '@/lib/translate';
/**
 * Quote engine — ported from the approved prototype, with the placeholder
 * tariff replaced by HTH's published price list (data/rates.ts, 2027).
 *
 * The estimate is deliberately a range. A coordinator confirms the real price.
 */

import { rateColumns, rateRows, type RateColumn } from '@/data/rates';

export type VehicleKey =
  | 'auto'
  | 'bmw'
  | 'carnival'
  | 'transit16'
  | 'transitdcar'
  | 'solati'
  | 'bus29'
  | 'bus45';

/** A vehicle the customer or HTH has settled on, as opposed to "you choose". */
export type NamedVehicle = Exclude<VehicleKey, 'auto'>;

export interface Place {
  id: string;
  vi: string;
  en: string;
  lat: number;
  lng: number;
  /** Unaccented search keys. */
  kw: string[];
  /** Resolved by the geocoder from free text, not from HTH's own list. */
  approx?: boolean;
}

/* -------------------------------------------------------------------------- */
/* Places                                                                      */
/* Former district names are kept as search keys: customers still use them,   */
/* whatever the 2025 ward reorganisation says. Coordinates are area centroids, */
/* close enough for an indicative price; the coordinator confirms the address. */
/* -------------------------------------------------------------------------- */

export const places: Place[] = [
  { id: 'q1', vi: 'Quận 1, TP.HCM', en: 'District 1, Ho Chi Minh City', lat: 10.7769, lng: 106.7009, kw: ['quan 1', 'district 1', 'ben thanh', 'nguyen hue', 'dong khoi', 'trung tam sai gon', 'sai gon', 'tphcm', 'ho chi minh', 'saigon', 'pham ngu lao', 'bui vien', 'nha tho duc ba', 'dinh doc lap', 'nha hat thanh pho', 'bitexco', 'thao cam vien', 'rex', 'caravelle', 'park hyatt', 'sheraton', 'continental', 'majestic', 'reverie', 'intercontinental', 'new world', 'lotte legend', 'le meridien', 'renaissance riverside', 'liberty central'] },
  { id: 'tsn', vi: 'Sân bay Tân Sơn Nhất', en: 'Tan Son Nhat Airport', lat: 10.8188, lng: 106.652, kw: ['san bay tan son nhat', 'tan son nhat', 'san bay', 'airport', 'sgn', 'tsn', 'ga quoc te', 'ga quoc noi', 'nha ga t3'] },
  { id: 'q3', vi: 'Quận 3', en: 'District 3', lat: 10.7838, lng: 106.687, kw: ['quan 3', 'district 3', 'vo van tan', 'ho con rua'] },
  { id: 'q4', vi: 'Quận 4 – Khánh Hội', en: 'District 4 – Khanh Hoi', lat: 10.759, lng: 106.704, kw: ['quan 4', 'district 4', 'khanh hoi', 'ben van don', 'millennium', 'vinh khanh'] },
  { id: 'q5', vi: 'Quận 5 – Chợ Lớn', en: 'District 5 – Cho Lon', lat: 10.754, lng: 106.6634, kw: ['quan 5', 'district 5', 'cho lon', 'chinatown', 'windsor plaza'] },
  { id: 'q6', vi: 'Quận 6', en: 'District 6', lat: 10.748, lng: 106.635, kw: ['quan 6', 'district 6', 'cho binh tay'] },
  { id: 'q7', vi: 'Quận 7 – Phú Mỹ Hưng', en: 'District 7 – Phu My Hung', lat: 10.7295, lng: 106.7215, kw: ['quan 7', 'district 7', 'phu my hung', 'crescent mall', 'secc', 'saigon south'] },
  { id: 'q8', vi: 'Quận 8', en: 'District 8', lat: 10.724, lng: 106.6286, kw: ['quan 8', 'district 8'] },
  { id: 'q10', vi: 'Quận 10', en: 'District 10', lat: 10.773, lng: 106.668, kw: ['quan 10', 'district 10', 'van hanh mall'] },
  { id: 'q11', vi: 'Quận 11', en: 'District 11', lat: 10.763, lng: 106.65, kw: ['quan 11', 'district 11', 'dam sen'] },
  { id: 'q12', vi: 'Quận 12', en: 'District 12', lat: 10.8671, lng: 106.6413, kw: ['quan 12', 'district 12'] },
  { id: 'q2', vi: 'Thảo Điền – Quận 2', en: 'Thao Dien – District 2', lat: 10.803, lng: 106.736, kw: ['quan 2', 'district 2', 'thao dien', 'an phu', 'masteri thao dien'] },
  { id: 'thuthiem', vi: 'Thủ Thiêm', en: 'Thu Thiem', lat: 10.773, lng: 106.718, kw: ['thu thiem', 'sala', 'empire city', 'the metropole'] },
  { id: 'binhthanh', vi: 'Bình Thạnh – Landmark 81', en: 'Binh Thanh – Landmark 81', lat: 10.7951, lng: 106.7218, kw: ['binh thanh', 'landmark 81', 'landmark', 'vinhomes central park'] },
  { id: 'phunhuan', vi: 'Phú Nhuận', en: 'Phu Nhuan', lat: 10.7995, lng: 106.68, kw: ['phu nhuan'] },
  { id: 'tanbinh', vi: 'Tân Bình', en: 'Tan Binh', lat: 10.7972, lng: 106.644, kw: ['tan binh', 'etown', 'cong hoa'] },
  { id: 'tanphu', vi: 'Tân Phú', en: 'Tan Phu', lat: 10.7918, lng: 106.6278, kw: ['tan phu', 'aeon tan phu'] },
  { id: 'govap', vi: 'Gò Vấp', en: 'Go Vap', lat: 10.8387, lng: 106.6653, kw: ['go vap'] },
  { id: 'binhtan', vi: 'Bình Tân', en: 'Binh Tan', lat: 10.7652, lng: 106.6039, kw: ['binh tan', 'aeon binh tan'] },
  { id: 'thuduc', vi: 'Thủ Đức', en: 'Thu Duc', lat: 10.85, lng: 106.7717, kw: ['thu duc', 'quan 9', 'district 9', 'vinhomes grand park', 'lang dai hoc'] },
  { id: 'nhabe', vi: 'Nhà Bè', en: 'Nha Be', lat: 10.695, lng: 106.704, kw: ['nha be'] },
  { id: 'binhchanh', vi: 'Bình Chánh', en: 'Binh Chanh', lat: 10.6874, lng: 106.5938, kw: ['binh chanh'] },
  { id: 'hocmon', vi: 'Hóc Môn', en: 'Hoc Mon', lat: 10.886, lng: 106.592, kw: ['hoc mon'] },
  { id: 'cuchi', vi: 'Củ Chi', en: 'Cu Chi', lat: 10.974, lng: 106.494, kw: ['cu chi', 'dia dao cu chi'] },
  { id: 'cangio', vi: 'Cần Giờ', en: 'Can Gio', lat: 10.411, lng: 106.955, kw: ['can gio'] },
  { id: 'thudaumot', vi: 'Bình Dương – Thủ Dầu Một', en: 'Binh Duong – Thu Dau Mot', lat: 10.98, lng: 106.65, kw: ['binh duong', 'thu dau mot', 'vsip', 'dai nam'] },
  { id: 'bienhoa', vi: 'Biên Hòa – Đồng Nai', en: 'Bien Hoa – Dong Nai', lat: 10.945, lng: 106.818, kw: ['bien hoa', 'dong nai', 'amata', 'long binh'] },
  { id: 'nhontrach', vi: 'Nhơn Trạch – Đồng Nai', en: 'Nhon Trach – Dong Nai', lat: 10.716, lng: 106.914, kw: ['nhon trach'] },
  { id: 'longthanh', vi: 'Sân bay Long Thành', en: 'Long Thanh Airport', lat: 10.776, lng: 107.011, kw: ['long thanh', 'san bay long thanh', 'san golf long thanh'] },
  { id: 'longan', vi: 'Tân An – Long An', en: 'Tan An – Long An', lat: 10.5359, lng: 106.4137, kw: ['long an', 'tan an'] },
  { id: 'baria', vi: 'Bà Rịa', en: 'Ba Ria', lat: 10.4963, lng: 107.1685, kw: ['ba ria'] },
  { id: 'vungtau', vi: 'Vũng Tàu', en: 'Vung Tau', lat: 10.346, lng: 107.0843, kw: ['vung tau', 'bai sau', 'bai truoc'] },
  { id: 'longhai', vi: 'Long Hải', en: 'Long Hai', lat: 10.386, lng: 107.21, kw: ['long hai'] },
  { id: 'hotram', vi: 'Hồ Tràm', en: 'Ho Tram', lat: 10.464, lng: 107.33, kw: ['ho tram', 'the grand ho tram', 'melia ho tram', 'the bluffs'] },
  { id: 'binhchau', vi: 'Bình Châu', en: 'Binh Chau', lat: 10.545, lng: 107.46, kw: ['binh chau'] },
  { id: 'phanthiet', vi: 'Phan Thiết', en: 'Phan Thiet', lat: 10.933, lng: 108.1, kw: ['phan thiet', 'binh thuan'] },
  { id: 'muine', vi: 'Mũi Né', en: 'Mui Ne', lat: 10.954, lng: 108.287, kw: ['mui ne'] },
  { id: 'baoloc', vi: 'Bảo Lộc', en: 'Bao Loc', lat: 11.548, lng: 107.807, kw: ['bao loc'] },
  { id: 'dalat', vi: 'Đà Lạt', en: 'Da Lat', lat: 11.9404, lng: 108.4583, kw: ['da lat', 'lam dong'] },
  { id: 'lienkhuong', vi: 'Sân bay Liên Khương', en: 'Lien Khuong Airport', lat: 11.75, lng: 108.367, kw: ['lien khuong', 'san bay lien khuong', 'san bay da lat', 'dli'] },
  { id: 'phanrang', vi: 'Phan Rang – Ninh Thuận', en: 'Phan Rang – Ninh Thuan', lat: 11.565, lng: 108.988, kw: ['phan rang', 'ninh thuan', 'thap cham'] },
  { id: 'nhatrang', vi: 'Nha Trang', en: 'Nha Trang', lat: 12.2388, lng: 109.1967, kw: ['nha trang', 'khanh hoa'] },
  { id: 'camranh', vi: 'Sân bay Cam Ranh', en: 'Cam Ranh Airport', lat: 11.9982, lng: 109.2194, kw: ['cam ranh', 'san bay cam ranh', 'cxr'] },
  { id: 'tayninh', vi: 'Tây Ninh – Núi Bà Đen', en: 'Tay Ninh – Ba Den Mountain', lat: 11.366, lng: 106.1, kw: ['tay ninh', 'nui ba den', 'ba den'] },
  { id: 'mytho', vi: 'Mỹ Tho – Tiền Giang', en: 'My Tho – Tien Giang', lat: 10.36, lng: 106.36, kw: ['my tho', 'tien giang'] },
  { id: 'bentre', vi: 'Bến Tre', en: 'Ben Tre', lat: 10.2415, lng: 106.3759, kw: ['ben tre'] },
  { id: 'vinhlong', vi: 'Vĩnh Long', en: 'Vinh Long', lat: 10.2537, lng: 105.9722, kw: ['vinh long'] },
  { id: 'cantho', vi: 'Cần Thơ', en: 'Can Tho', lat: 10.0452, lng: 105.7469, kw: ['can tho', 'mien tay', 'mekong'] },
  { id: 'chaudoc', vi: 'Châu Đốc – An Giang', en: 'Chau Doc – An Giang', lat: 10.7065, lng: 105.1166, kw: ['chau doc', 'an giang', 'nui sam'] },
  { id: 'rachgia', vi: 'Rạch Giá – Kiên Giang', en: 'Rach Gia – Kien Giang', lat: 10.0124, lng: 105.0809, kw: ['rach gia', 'kien giang'] },
  { id: 'camau', vi: 'Cà Mau', en: 'Ca Mau', lat: 9.1768, lng: 105.1524, kw: ['ca mau', 'dat mui', 'mui ca mau'] },
  /* Further afield: the Highlands, the far Mekong, the centre and the north. */
  { id: 'dongxoai', vi: 'Đồng Xoài', en: 'Dong Xoai', lat: 11.535, lng: 106.883, kw: ['dong xoai', 'binh phuoc'] },
  { id: 'duyenhai', vi: 'Duyên Hải', en: 'Duyen Hai', lat: 9.632, lng: 106.493, kw: ['duyen hai', 'ba dong', 'bien ba dong'] },
  { id: 'baclieu', vi: 'Bạc Liêu', en: 'Bac Lieu', lat: 9.294, lng: 105.727, kw: ['bac lieu', 'nha cong tu bac lieu'] },
  { id: 'buonmathuot', vi: 'Buôn Ma Thuột', en: 'Buon Ma Thuot', lat: 12.667, lng: 108.038, kw: ['buon ma thuot', 'buon me thuot', 'dak lak', 'daklak', 'bmt'] },
  { id: 'tuyhoa', vi: 'Tuy Hòa', en: 'Tuy Hoa', lat: 13.096, lng: 109.301, kw: ['tuy hoa', 'phu yen', 'ganh da dia'] },
  { id: 'quynhon', vi: 'Quy Nhơn', en: 'Quy Nhon', lat: 13.776, lng: 109.224, kw: ['quy nhon', 'qui nhon', 'binh dinh', 'ky co', 'eo gio'] },
  { id: 'quangngai', vi: 'Quảng Ngãi', en: 'Quang Ngai', lat: 15.12, lng: 108.792, kw: ['quang ngai', 'ly son', 'sa ky'] },
  { id: 'hoian', vi: 'Hội An', en: 'Hoi An', lat: 15.877, lng: 108.3266, kw: ['hoi an', 'pho co hoi an', 'my son'] },
  { id: 'danang', vi: 'Đà Nẵng', en: 'Da Nang', lat: 16.068, lng: 108.224, kw: ['da nang', 'danang', 'ba na', 'son tra', 'ngu hanh son'] },
  { id: 'langco', vi: 'Lăng Cô', en: 'Lang Co', lat: 16.256, lng: 108.07, kw: ['lang co', 'deo hai van', 'hai van'] },
  { id: 'hue', vi: 'Huế', en: 'Hue', lat: 16.464, lng: 107.586, kw: ['hue', 'thua thien hue', 'dai noi hue'] },
  { id: 'quangtri', vi: 'Quảng Trị', en: 'Quang Tri', lat: 16.75, lng: 107.19, kw: ['quang tri', 'thanh co quang tri', 'dong ha'] },
  { id: 'donghoi', vi: 'Đồng Hới', en: 'Dong Hoi', lat: 17.468, lng: 106.622, kw: ['dong hoi', 'quang binh', 'phong nha'] },
  { id: 'kyanh', vi: 'Kỳ Anh', en: 'Ky Anh', lat: 18.068, lng: 106.296, kw: ['ky anh', 'vung ang', 'formosa'] },
  { id: 'hatinh', vi: 'Hà Tĩnh', en: 'Ha Tinh', lat: 18.343, lng: 105.906, kw: ['ha tinh'] },
  { id: 'thanhhoa', vi: 'Thanh Hóa', en: 'Thanh Hoa', lat: 19.807, lng: 105.776, kw: ['thanh hoa', 'sam son'] },
  { id: 'ninhbinh', vi: 'Ninh Bình', en: 'Ninh Binh', lat: 20.251, lng: 105.975, kw: ['ninh binh', 'trang an', 'tam coc', 'hoa lu'] },
  { id: 'namdinh', vi: 'Nam Định', en: 'Nam Dinh', lat: 20.42, lng: 106.168, kw: ['nam dinh'] },
  { id: 'hanoi', vi: 'Hà Nội', en: 'Hanoi', lat: 21.0285, lng: 105.8542, kw: ['ha noi', 'hanoi', 'ho hoan kiem'] },
  { id: 'haiphong', vi: 'Hải Phòng', en: 'Hai Phong', lat: 20.845, lng: 106.688, kw: ['hai phong', 'haiphong', 'cat ba', 'do son'] },
  { id: 'halong', vi: 'Hạ Long', en: 'Ha Long', lat: 20.955, lng: 107.045, kw: ['ha long', 'halong', 'vinh ha long', 'bai chay', 'quang ninh'] },
  { id: 'sonla', vi: 'Sơn La', en: 'Son La', lat: 21.327, lng: 103.914, kw: ['son la', 'moc chau', 'ta xua'] },
  { id: 'sapa', vi: 'Sa Pa', en: 'Sapa', lat: 22.336, lng: 103.844, kw: ['sa pa', 'sapa', 'fansipan'] },
];

/* -------------------------------------------------------------------------- */
/* Road distances — measured pairs beat the great-circle estimate              */
/* -------------------------------------------------------------------------- */

const legs: Record<string, [km: number, minutes: number]> = {
  'q1|vungtau': [125, 135], 'tsn|vungtau': [130, 140], 'q1|hotram': [130, 150], 'tsn|hotram': [135, 155],
  'dalat|q1': [305, 420], 'dalat|tsn': [310, 425], 'muine|q1': [220, 255], 'phanthiet|q1': [205, 240],
  'nhatrang|q1': [435, 510], 'cantho|q1': [170, 195], 'mytho|q1': [72, 90], 'bentre|q1': [85, 105],
  'q1|tayninh': [100, 130], 'cangio|q1': [60, 95], 'q1|tsn': [8, 25], 'q7|tsn': [14, 35],
  'q2|tsn': [12, 30], 'thuduc|tsn': [18, 42], 'bienhoa|tsn': [35, 62], 'thudaumot|tsn': [30, 55],
  'cuchi|tsn': [40, 65], 'longthanh|q1': [45, 60], 'longthanh|tsn': [48, 65], 'q1|q7': [9, 26],
  'binhthanh|tsn': [10, 28], 'q1|thuduc': [15, 38], 'longhai|q1': [110, 125], 'hotram|vungtau': [45, 60],
};

/* -------------------------------------------------------------------------- */
/* Tariff: everything below is read from the published table (data/rates.ts)   */
/* -------------------------------------------------------------------------- */

/** The table column for each vehicle; null means HTH has not published a price. */
const columnOf: Record<NamedVehicle, RateColumn | null> = {
  bmw: 'bmw', carnival: 'carnival', transitdcar: 'transitdcar', solati: 'solati',
  bus29: 'bus29', bus45: 'bus45', transit16: null,
};

/** The car HTH would suggest for a group, used while the customer has not picked one. */
export function vehicleForGroup(passengers: number): NamedVehicle {
  if (passengers <= 6) return 'carnival';
  if (passengers <= 12) return 'solati';
  if (passengers <= 16) return 'transit16';
  return passengers <= 28 ? 'bus29' : 'bus45';
}

/**
 * The first 25 km sit inside the base. Beyond that the rate tapers, because on
 * a long run the driver's day costs more than the extra fuel does.
 */
const TAPER = { freeKm: 25, nearKm: 50, midKm: 200, mid: 0.8, far: 0.62 } as const;

/** Chargeable kilometres after the taper. */
function chargeableKm(km: number): number {
  const near = Math.max(0, Math.min(km, TAPER.nearKm) - TAPER.freeKm);
  const mid = Math.max(0, Math.min(km, TAPER.midKm) - TAPER.nearKm);
  const far = Math.max(0, km - TAPER.midKm);
  return near + mid * TAPER.mid + far * TAPER.far;
}

interface Curve {
  /** [chargeable km, price], ascending in both. */
  points: [number, number][];
  /** Rate per chargeable kilometre past the last point. */
  beyond: number;
}

/** Straight lines between published prices, so an unlisted place sits between its listed neighbours. */
function along({ points, beyond }: Curve, km: number): number {
  const x = chargeableKm(km);
  let [x0, y0] = points[0];
  for (const [x1, y1] of points) {
    if (x <= x1) return x1 === x0 ? y1 : y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
    [x0, y0] = [x1, y1];
  }
  return y0 + (x - x0) * beyond;
}

/** Past the table a return costs less than two one-ways: the car is already there. */
const ROUND_TRIP = 1.75;

/** Published as a band, never a single number. */
const BAND = 0.08;

function tariffFor(column: RateColumn) {
  const at = (route: string, duration: string) =>
    rateRows.find((r) => r.route.includes(route) && r.duration.startsWith(duration))!.prices[column]!;

  const transfer = at('Tân Sơn Nhất', '1 chiều');
  const halfDay = at('Nội thành', 'Nửa ngày');
  const fullDay = at('Nội thành', 'Trọn ngày');

  const daLat = at('Đà Lạt', '1 chiều');
  const far = chargeableKm(305);
  const oneWay: Curve = {
    points: [[0, transfer], [chargeableKm(125), at('Vũng Tàu', '1 chiều')], [far, daLat]],
    beyond: (daLat - transfer) / far,
  };

  // There and back. Never cheaper than a shorter trip, even where the table dips.
  let highest = 0;
  const back: Curve = {
    points: ([
      [0, halfDay],
      [50, at('sân golf Long Thành', '8 giờ')],
      [72, at('Mỹ Tho', '1 ngày')],
      [125, at('Vũng Tàu', '1 ngày')],
      [170, at('Cần Thơ', '1 ngày')],
      [205, at('Phan Thiết', '1 ngày')],
      [305, at('Đà Lạt', '2 ngày')],
      [435, at('Nha Trang', '3 ngày')],
    ] as [number, number][]).map(([km, price]) => [chargeableKm(km), (highest = Math.max(highest, price))]),
    beyond: oneWay.beyond * ROUND_TRIP,
  };

  return { transfer, halfDay, fullDay, oneWay, back };
}

const tariffs = Object.fromEntries(
  rateColumns.map((c) => [c.key, tariffFor(c.key)]),
) as Record<RateColumn, ReturnType<typeof tariffFor>>;

/** Places in the published table, by the name the table uses. */
const listed: Record<string, string> = {
  cuchi: 'Củ Chi', thudaumot: 'Bình Dương', bienhoa: 'Biên Hòa', cangio: 'Cần Giờ',
  mytho: 'Mỹ Tho', bentre: 'Bến Tre', tayninh: 'Tây Ninh', vungtau: 'Vũng Tàu',
  hotram: 'Hồ Tràm', cantho: 'Cần Thơ', phanthiet: 'Phan Thiết', muine: 'Mũi Né',
  dalat: 'Đà Lạt', nhatrang: 'Nha Trang',
};

/** Areas the table calls "TP.HCM". */
const city = new Set([
  'q1', 'tsn', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q10', 'q11', 'q12', 'thuthiem', 'binhthanh',
  'phunhuan', 'tanbinh', 'tanphu', 'govap', 'binhtan', 'thuduc', 'nhabe', 'binhchanh', 'hocmon',
]);

/* -------------------------------------------------------------------------- */
/* Matching                                                                    */
/* -------------------------------------------------------------------------- */

export function normalise(input: string): string {
  return (input || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Keys match on whole words, so "quan 10" never resolves to "quan 1" and
 * "rex" inside "rexbury" does not count. A partial key is accepted only as a
 * word-start prefix, which covers someone still typing "tan son".
 */
export function matchPlace(input: string): Place | null {
  const q = normalise(input);
  if (q.length < 2) return null;
  const hay = ` ${q} `;

  let best: Place | null = null;
  let bestScore = 0;

  for (const place of places) {
    const keys = [...place.kw, normalise(place.vi), normalise(place.en)];
    let score = 0;
    for (const key of keys) {
      if (!key) continue;
      let s = 0;
      if (q === key) s = 100 + key.length;
      else if (key.length >= 3 && hay.includes(` ${key} `)) s = 60 + key.length;
      else if (q.length >= 4 && ` ${key}`.includes(` ${q}`)) s = 40 + q.length;
      if (s > score) score = s;
    }
    if (score > bestScore) { bestScore = score; best = place; }
  }
  return best;
}

/**
 * `measured` marks the pairs HTH actually drives and has timed. Those beat any
 * routing service: the public OSRM demo returns 102 km for Tân Sơn Nhất to
 * Vũng Tàu, which is not the road anyone takes.
 */
export function legFor(a: Place, b: Place): { km: number; minutes: number; measured: boolean } {
  const fixed = legs[`${a.id}|${b.id}`] ?? legs[`${b.id}|${a.id}`];
  if (fixed) return { km: fixed[0], minutes: fixed[1], measured: true };

  const straight = straightKm(a, b);

  // City streets wander more than highways do.
  const km = Math.round(straight * (straight < 30 ? 1.45 : 1.28));
  return { km, minutes: typicalMinutes(km), measured: false };
}

/**
 * Door-to-door time at typical Saigon traffic. OSRM's free-flow durations are
 * far too short in the city (it quotes 12 km in 15 minutes), so a live route is
 * never allowed to come in under this.
 */
export function typicalMinutes(km: number): number {
  return Math.round(km < 30 ? (km / 22) * 60 + 6 : (km / 52) * 60 + 12);
}

function straightKm(a: Place, b: Place): number {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** A hotel found by the geocoder is priced as the town it stands in. */
function areaOf(place: Place): string {
  if (!place.approx) return place.id;
  let nearest = place.id;
  let best = 12;
  for (const p of places) {
    const km = straightKm(place, p);
    if (km < best) { best = km; nearest = p.id; }
  }
  return nearest;
}

export interface Trip {
  from: Place;
  to: Place;
  /** One-way road distance. */
  km: number;
  vehicle: NamedVehicle;
  roundTrip: boolean;
  /** Pickup and return days both count: 2 to 4 December is 3. */
  days?: number;
  /** The booking form's service tab; only changes prices inside the city. */
  service?: string;
}

/**
 * The estimate for a trip, or null when HTH has no published price for the
 * vehicle. A trip that is a row in the table shows that row's price. Each day
 * past the longest listed package adds one full city day. A short trip never
 * costs more than a longer listed one to the same place, and leaving the city
 * for a day never costs less than a full day inside it.
 */
export function quote({ from, to, km, vehicle, roundTrip, days = 1, service }: Trip) {
  const column = columnOf[vehicle];
  if (!column) return null;
  const tariff = tariffs[column];
  const n = Math.max(1, Math.round(days));
  const [a, b] = [areaOf(from), areaOf(to)];

  if (a === b || (city.has(a) && city.has(b))) {
    if (!roundTrip) return band(tariff.transfer);
    if (service === 'airport') return band(tariff.transfer * 2);
    return band((service === 'hourly' ? tariff.halfDay : tariff.fullDay) * n);
  }

  const name = city.has(a) ? listed[b] : city.has(b) ? listed[a] : undefined;
  // The route itself, not a stop on it such as "Hồ Tràm, sân golf The Bluffs".
  const rows = name ? rateRows.filter((r) => r.route.includes(name) && !r.route.includes('golf')) : [];
  const priceOf = (duration: string) => rows.find((r) => r.duration.startsWith(duration))?.prices[column] ?? null;

  const packages = [1, 2, 3].flatMap((d) => {
    const price = priceOf(`${d} ngày`);
    return price === null ? [] : [{ d, price }];
  });
  if (!roundTrip) {
    const total = priceOf('1 chiều') ?? along(tariff.oneWay, km);
    return band(packages.length ? Math.min(total, packages[0].price) : total);
  }

  const shorter = packages.filter((p) => p.d <= n).pop();
  const longer = packages.find((p) => p.d > n);
  const total = shorter
    ? shorter.price + (n - shorter.d) * tariff.fullDay
    : Math.max(along(tariff.back, km), tariff.fullDay) + (n - 1) * tariff.fullDay;
  return band(longer ? Math.min(total, longer.price) : total);
}

function band(total: number) {
  const to50k = (value: number) => Math.round(value / 50_000) * 50_000;
  return { low: to50k(total * (1 - BAND)), high: to50k(total * (1 + BAND)) };
}

export function formatVnd(value: number, locale: Locale = 'vi'): string {
  return value.toLocaleString(intlLocale(locale));
}

export function formatDuration(minutes: number, locale: Locale = 'vi', text?: Translate): string {
  const hours = Math.floor(minutes / 60);
  const rest = Math.round((minutes % 60) / 5) * 5;
  if (isTranslated(locale) && text) {
    const values = { hours, minutes: rest || 15 };
    return text(!hours ? '{minutes} min' : rest ? '{hours} h {minutes} min' : '{hours} h', values);
  }
  if (!hours) return locale !== 'vi' ? `${rest || 15} min` : `${rest || 15} phút`;
  if (locale !== 'vi') return `${hours} h${rest ? ` ${rest} min` : ''}`;
  return `${hours} giờ${rest ? ` ${rest} phút` : ''}`;
}
