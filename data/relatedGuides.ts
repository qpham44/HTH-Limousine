import { articles, articleBySlug } from '@/data/journal';
import { hasGuide, localised, paths, type Locale } from '@/lib/i18n';

/**
 * Guides shown on route, vehicle, service and rate pages.
 *
 * The slugs listed here come first. After them, any guide that already points
 * at the page through its own `routes` or `vehicles` field fills the list, so a
 * new guide gets a link back without an edit here.
 */
const first: Record<string, string[]> = {
  // Routes
  'sai-gon-di-vung-tau': ['du-lich-vung-tau', 'thue-xe-di-vung-tau-1-chieu-hay-khu-hoi', 'di-vung-tau-trong-ngay-lich-trinh-mau'],
  'sai-gon-di-ho-tram': ['du-lich-ho-tram', 'the-bluffs-ho-tram-tinh-gio-don-theo-gio-tee-off'],
  'sai-gon-di-da-lat': ['du-lich-da-lat', 'sai-gon-da-lat-xe-rieng-hay-xe-giuong-nam', 'di-da-lat-cung-ong-ba-va-tre-nho'],
  'sai-gon-di-phan-thiet': ['du-lich-phan-thiet-mui-ne'],
  'sai-gon-di-can-tho': ['du-lich-can-tho-mien-tay', 'thue-xe-di-mien-tay-tu-tphcm'],
  // Vehicles
  'bmw-520i': ['thue-xe-4-cho-co-tai-xe-tphcm', 'don-doi-tac-nuoc-ngoai-can-chuan-bi'],
  'kia-carnival': ['thue-xe-7-cho-co-tai-xe-tphcm', 'gia-dinh-6-nguoi-carnival-hay-solati'],
  'ford-transit-dcar-limousine': ['gia-thue-xe-limousine-9-cho-tphcm', 'solati-dcar-hay-transit-dcar', 'xe-limousine-dcar-la-gi'],
  'ford-transit-16-cho': ['thue-xe-16-cho-co-tai-xe-tphcm', 'doan-16-khach-nen-di-xe-gi'],
  'hyundai-solati-dcar-limousine': ['xe-limousine-dcar-la-gi', 'solati-dcar-hay-transit-dcar', 'gia-thue-xe-limousine-9-cho-tphcm'],
  'thaco-29-cho': ['thue-xe-29-cho-hay-45-cho-tphcm', 'thue-xe-cho-hoi-nghi-su-kien'],
  'hyundai-universe-45-cho': ['thue-xe-29-cho-hay-45-cho-tphcm', 'thue-xe-cho-hoi-nghi-su-kien'],
  // Services
  'thue-xe-limousine-tphcm': ['gia-thue-xe-limousine-9-cho-tphcm', 'solati-dcar-hay-transit-dcar', 'xe-limousine-dcar-la-gi', 'sai-gon-da-lat-xe-rieng-hay-xe-giuong-nam', 'doan-16-khach-nen-di-xe-gi', 'chon-xe-theo-so-vali'],
  'dua-don-san-bay-tan-son-nhat': ['don-khach-san-bay-tan-son-nhat', 'gia-gui-xe-san-bay-tan-son-nhat', 'san-bay-long-thanh-khi-nao-khai-thac', 'tan-son-nhat-ve-trung-tam-mat-bao-lau', 'chon-xe-theo-so-vali', 'don-doi-tac-nuoc-ngoai-can-chuan-bi'],
  'thue-xe-theo-gio': ['thue-xe-theo-gio-theo-ngay-hay-theo-tuyen', 'don-doi-tac-nuoc-ngoai-can-chuan-bi', 'thue-xe-4-cho-co-tai-xe-tphcm', 'bao-gia-thue-xe-gom-nhung-gi', 'thue-xe-co-tai-xe-tphcm-can-biet-gi', 'tan-son-nhat-ve-trung-tam-mat-bao-lau'],
  'thue-xe-theo-ngay': ['di-nui-ba-den-tu-tphcm-trong-ngay', 'thue-xe-theo-gio-theo-ngay-hay-theo-tuyen', 'thue-xe-co-tai-xe-tphcm-can-biet-gi', 'thue-xe-tu-lai-hay-co-tai-xe', 'thue-xe-7-cho-co-tai-xe-tphcm', 'thue-xe-du-xuan-tet-2027-tu-tphcm', 'chon-xe-theo-so-vali'],
  'thue-xe-doanh-nghiep': ['thue-xe-theo-thang-cho-doanh-nghiep', 'thue-xe-cho-hoi-nghi-su-kien', 'don-doi-tac-nuoc-ngoai-can-chuan-bi', 'bao-gia-thue-xe-gom-nhung-gi', 'doan-16-khach-nen-di-xe-gi', 'tan-son-nhat-ve-trung-tam-mat-bao-lau'],
  'tour-du-lich': ['cuoi-tuan-tu-tphcm-di-dau-bang-xe-rieng', 'khoang-cach-tu-tphcm-den-cac-noi', 'sai-gon-di-nha-trang-bao-nhieu-km-may-tieng', 'di-nui-ba-den-tu-tphcm-trong-ngay', 'du-lich-vung-tau', 'du-lich-phan-thiet-mui-ne', 'du-lich-da-lat', 'du-lich-ho-tram', 'du-lich-can-tho-mien-tay', 'thue-xe-du-xuan-tet-2027-tu-tphcm'],
  // Home page: the guides that answer the most searched questions
  'trang-chu': ['du-lich-vung-tau', 'thue-xe-co-tai-xe-tphcm-can-biet-gi', 'san-bay-long-thanh-khi-nao-khai-thac', 'thue-xe-du-xuan-tet-2027-tu-tphcm', 'du-lich-can-tho-mien-tay', 'du-lich-da-lat', 'du-lich-phan-thiet-mui-ne', 'chon-xe-theo-so-vali'],
  // Rates
  'bang-gia': ['bao-gia-thue-xe-gom-nhung-gi', 'gia-thue-xe-limousine-9-cho-tphcm', 'thue-xe-di-vung-tau-1-chieu-hay-khu-hoi', 'thue-xe-7-cho-co-tai-xe-tphcm', 'thue-xe-16-cho-co-tai-xe-tphcm', 'thue-xe-29-cho-hay-45-cho-tphcm', 'thue-xe-co-tai-xe-tphcm-can-biet-gi', 'khoang-cach-tu-tphcm-den-cac-noi', 'du-lich-vung-tau'],
};

/** Links to the guides for one page, by the page's Vietnamese slug. */
export function guideLinks(page: string, locale: Locale, limit = 6): { href: string; label: string }[] {
  const slugs = new Set([
    ...(first[page] ?? []),
    ...articles.filter((a) => a.routes?.includes(page) || a.vehicles?.includes(page)).map((a) => a.slug),
  ]);
  return [...slugs]
    .map((slug) => articleBySlug[slug])
    .filter((a) => a && hasGuide(locale, a))
    .slice(0, Math.max(limit, first[page]?.length ?? 0))
    .map((a) => {
      const copy = localised(a, locale);
      return { href: paths.article(locale, copy.slug), label: copy.title };
    });
}
