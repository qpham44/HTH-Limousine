/**
 * 301 map from the old Joomla site to this one.
 *
 * hth.com.vn has roughly fourteen years of indexed URLs. Losing them is the
 * single largest risk in this project, so this map must be filled in and
 * deployed BEFORE the new site goes live, not after.
 *
 * Rules:
 *  - One hop only. Never point an old URL at another old URL.
 *  - `permanent: true` emits a 301. Use it for everything here.
 *  - Old URLs look like `/gioi-thieu-xe-hth-transit-dcar-limousine-7-cho.html`.
 *  - A page with no clear equivalent goes to the nearest useful page, not to `/`.
 *    Sending everything to the home page throws away most of the link equity.
 *
 * To fill this in: export the old URL list (Screaming Frog, the Joomla sitemap,
 * or Search Console's Pages report), then add one entry per URL below.
 *
 * Filled 4 Dec 2026. Old success stories (Hardwell, Greg Norman, the UK PM
 * visit, Hoa hậu Mekong) still point at the homepage clients strip: rebuilding
 * them as /cam-nang articles would keep more of their link value.
 */

export interface Redirect {
  source: string;
  destination: string;
  permanent: boolean;
}

export const legacyRedirects: Redirect[] = [
  // Built 4 Dec 2026 from the Wayback Machine index of hth.com.vn (159 HTML
  // paths) plus the live Joomla menu. Old /demo, /demox, /mf, /law, /trade
  // and *.asp debris from earlier sites is left to 404 on purpose: it carries
  // no rankings worth keeping. Unicode slugs are written percent-encoded, as
  // the browser sends them.
  { source: '/index.php', destination: '/', permanent: true },
  { source: '/index.asp', destination: '/', permanent: true },
  { source: '/site-map.html', destination: '/', permanent: true },
  { source: '/gioi-thieu.html', destination: '/ve-chung-toi', permanent: true },
  { source: '/gioi-thieu-chung.html', destination: '/ve-chung-toi', permanent: true },
  { source: '/gioithieu.asp', destination: '/ve-chung-toi', permanent: true },
  { source: '/su-mang.html', destination: '/ve-chung-toi', permanent: true },
  { source: '/cac-gia-tri-cot-loi.html', destination: '/ve-chung-toi', permanent: true },
  { source: '/chinh-sach-chat-luong.html', destination: '/ve-chung-toi', permanent: true },
  { source: '/chinh-sach-nhan-su.html', destination: '/ve-chung-toi', permanent: true },
  { source: '/he-thong-quan-ly-chat-luong-dich-vu.html', destination: '/ve-chung-toi', permanent: true },
  { source: '/hoat-dong-xa-hoi.html', destination: '/ve-chung-toi', permanent: true },
  { source: '/chinh-sach-bao-mat.html', destination: '/chinh-sach-bao-mat', permanent: true },
  { source: '/cau-chuyen-thanh-cong-hth.html', destination: '/#khach-hang', permanent: true },
  { source: '/cau-chuyen-thanh-cong-hth/:slug*', destination: '/#khach-hang', permanent: true },
  { source: '/khach-hang-hth.html', destination: '/#khach-hang', permanent: true },
  { source: '/y-kien-khach-hang-hth.html', destination: '/#khach-hang', permanent: true },
  { source: '/dich-vu.html', destination: '/', permanent: true },
  // The services index was removed (Dec 2026); the service pages remain.
  { source: '/dich-vu', destination: '/', permanent: true },
  { source: '/cho-thue-xe.html', destination: '/', permanent: true },
  { source: '/thue-xe-du-lich.html', destination: '/tour-du-lich', permanent: true },
  { source: '/van-chuyen-du-lich.html', destination: '/tour-du-lich', permanent: true },
  { source: '/thue-xe-van-phong.html', destination: '/thue-xe-doanh-nghiep', permanent: true },
  { source: '/thong-tin-duong-bo-va-du-lich-viet.html', destination: '/tuyen-duong', permanent: true },
  { source: '/hoi-dap.html', destination: '/cam-nang', permanent: true },
  { source: '/tin-tuc.html', destination: '/cam-nang', permanent: true },
  // Removed Dec 2026: HTH does not serve weddings.
  { source: '/cam-nang/thue-xe-dua-don-khach-dam-cuoi', destination: '/cam-nang/thue-xe-29-cho-hay-45-cho-tphcm', permanent: true },
  { source: '/gioi-thieu-xe-hth-dcar-limousine.html', destination: '/doi-xe/ford-transit-dcar-limousine', permanent: true },
  { source: '/gioi-thieu-xe-hth-transit-dcar-limousine-7-cho.html', destination: '/doi-xe/ford-transit-dcar-limousine', permanent: true },
  { source: '/hth-dcar-limousine-7-ch%E1%BB%97.html', destination: '/doi-xe/ford-transit-dcar-limousine', permanent: true },
  { source: '/hinh-anh-xe-hth/33-hinh-anh-xe-hth-dcar-transit-limousine-7-cho.html', destination: '/doi-xe/ford-transit-dcar-limousine', permanent: true },
  { source: '/hyundai-universe-45-ch%E1%BB%97.html', destination: '/doi-xe/hyundai-universe-45-cho', permanent: true },
  { source: '/hinh-anh-xe-hth/39-hinh-anh-xe-hth-universe-45-cho.html', destination: '/doi-xe/hyundai-universe-45-cho', permanent: true },
  { source: '/mercedes-sprinter-16.html', destination: '/doi-xe/ford-transit-16-cho', permanent: true },
  { source: '/hinh-anh-xe-hth/35-hinh-anh-xe-hth-sprinter-transit-16-cho.html', destination: '/doi-xe/ford-transit-16-cho', permanent: true },
  { source: '/hinh-anh-xe-hth.html', destination: '/doi-xe', permanent: true },
  { source: '/hinh-anh-xe-hth/:slug*', destination: '/doi-xe', permanent: true },
  { source: '/toyota-fortuner-7-ch%E1%BB%97.html', destination: '/doi-xe', permanent: true },
  { source: '/hyundai-county-29-ch%E1%BB%97.html', destination: '/doi-xe', permanent: true },
  { source: '/thaco-29-v%C3%A0-34-ch%E1%BB%97.html', destination: '/doi-xe', permanent: true },
  { source: '/kha.html', destination: '/doi-xe', permanent: true },
  { source: '/kha/:slug*', destination: '/doi-xe', permanent: true },
  { source: '/lien-he.html', destination: '/lien-he', permanent: true },
  { source: '/lien-he-chung-toi.html', destination: '/lien-he', permanent: true },
  { source: '/li%C3%AAn-h%E1%BB%87.html', destination: '/lien-he', permanent: true },
  { source: '/lienhe.asp', destination: '/lien-he', permanent: true },
  { source: '/gop-y.html', destination: '/lien-he', permanent: true },
  { source: '/download.html', destination: '/lien-he', permanent: true },
  { source: '/nop-ho-so-truc-tuyen.html', destination: '/lien-he', permanent: true },
  { source: '/tuyen-dung.html', destination: '/lien-he', permanent: true },
  { source: '/tuyen-dung/:slug*', destination: '/lien-he', permanent: true },
  { source: '/tuyen-dung-hth.html', destination: '/lien-he', permanent: true },
  { source: '/tuyen-dung-hth/:slug*', destination: '/lien-he', permanent: true },
  { source: '/thong-tin-tuyen-dung.html', destination: '/lien-he', permanent: true },
  { source: '/vi/tuyen-dung-hth.html', destination: '/lien-he', permanent: true },
  // Old addresses Search Console still reported as 404 on 24 Dec 2026.
  { source: '/khach-hang-hth/:slug*', destination: '/#khach-hang', permanent: true },
  { source: '/component/:path*', destination: '/lien-he', permanent: true },
  { source: '/tin-tuc.feed', destination: '/cam-nang', permanent: true },
  { source: '/en/news.feed', destination: '/en/guides', permanent: true },
  { source: '/media/pdf/:path*', destination: '/tuyen-duong', permanent: true },
  { source: '/en/about-us.html', destination: '/en/about', permanent: true },
  { source: '/en/brief-introduction.html', destination: '/en/about', permanent: true },
  { source: '/en/core-values.html', destination: '/en/about', permanent: true },
  { source: '/en/mission.html', destination: '/en/about', permanent: true },
  { source: '/en/cac-gia-tri-cot-loi.html', destination: '/en/about', permanent: true },
  { source: '/en/quality-policy.html', destination: '/en/about', permanent: true },
  { source: '/en/human-resource-policies.html', destination: '/en/about', permanent: true },
  { source: '/en/service-quality-manangement-system.html', destination: '/en/about', permanent: true },
  { source: '/en/social-connections.html', destination: '/en/about', permanent: true },
  { source: '/en/privacy-policy.html', destination: '/en/privacy', permanent: true },
  { source: '/en/services.html', destination: '/en', permanent: true },
  { source: '/en/services', destination: '/en', permanent: true },
  { source: '/en/car-rental-service.html', destination: '/en', permanent: true },
  { source: '/en/tourist-transportation-service.html', destination: '/en/tours-and-intercity', permanent: true },
  { source: '/en/basic-information-of-vietnam-inland-traffic-and-travel-service.html', destination: '/en/routes', permanent: true },
  { source: '/en/faq.html', destination: '/en/guides', permanent: true },
  { source: '/en/news.html', destination: '/en/guides', permanent: true },
  { source: '/en/hth-testimonials.html', destination: '/en#khach-hang', permanent: true },
  { source: '/en/hth-testimonials/:slug*', destination: '/en#khach-hang', permanent: true },
  // Old Joomla addresses with a /vi prefix. The catch-all must stay after the exact ones.
  { source: '/vi/dich-vu.html', destination: '/', permanent: true },
  { source: '/vi/cau-chuyen-thanh-cong-hth/:slug*', destination: '/#khach-hang', permanent: true },
  { source: '/vi', destination: '/', permanent: true },
  { source: '/vi/:path*', destination: '/:path*', permanent: true },
  { source: '/en/successful-story.html', destination: '/en#khach-hang', permanent: true },
  { source: '/en/successful-story/:slug*', destination: '/en#khach-hang', permanent: true },
  { source: '/en/hth-dcar-limousine-7-ch%E1%BB%97.html', destination: '/en/fleet/ford-transit-dcar-limousine', permanent: true },
  { source: '/en/introduce-hth-dcar-transit-limousine-7-seater.html', destination: '/en/fleet/ford-transit-dcar-limousine', permanent: true },
  { source: '/en/introduction-about-hth-dcar-limousine.html', destination: '/en/fleet/ford-transit-dcar-limousine', permanent: true },
  { source: '/en/hyundai-universe-45-ch%E1%BB%97.html', destination: '/en/fleet/hyundai-universe-45-cho', permanent: true },
  { source: '/en/hth-vehicle-gallery.html', destination: '/en/fleet', permanent: true },
  { source: '/en/kha.html', destination: '/en/fleet', permanent: true },
  { source: '/en/kha/:slug*', destination: '/en/fleet', permanent: true },
  { source: '/en/thaco-29-v%C3%A0-34-ch%E1%BB%97.html', destination: '/en/fleet', permanent: true },
  { source: '/en/contact-us.html', destination: '/en/contact', permanent: true },
  { source: '/en/contact.html', destination: '/en/contact', permanent: true },
  { source: '/en/li%C3%AAn-h%E1%BB%87.html', destination: '/en/contact', permanent: true },
  { source: '/en/comments.html', destination: '/en/contact', permanent: true },
  { source: '/en/download.html', destination: '/en/contact', permanent: true },
  { source: '/en/apply-online-profile.html', destination: '/en/contact', permanent: true },
  { source: '/en/recruitment.html', destination: '/en/contact', permanent: true },
  { source: '/en/employment-information.html', destination: '/en/contact', permanent: true },
  { source: '/en/hth-recruitment.html', destination: '/en/contact', permanent: true },
  { source: '/en/hth-recruitment/:slug*', destination: '/en/contact', permanent: true },
];

/** Guard against the two mistakes that quietly destroy a migration. */
export function validateRedirects(list: Redirect[]): string[] {
  const problems: string[] = [];
  const sources = new Set<string>();
  const destinations = new Set(list.map((r) => r.destination));

  for (const entry of list) {
    if (sources.has(entry.source)) problems.push(`duplicate source: ${entry.source}`);
    sources.add(entry.source);

    if (entry.source === entry.destination) problems.push(`points at itself: ${entry.source}`);

    // A destination that is also a source means a visitor takes two hops.
    if (sources.has(entry.destination) || destinations.has(entry.source)) {
      problems.push(`redirect chain via: ${entry.source}`);
    }
  }
  return problems;
}
