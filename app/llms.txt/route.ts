import { addedLocales, nativeNames } from '@/lib/i18n';
import { site } from '@/lib/site';
import { fleet } from '@/data/fleet';
import { services } from '@/data/services';
import { routes } from '@/data/routes';
import { articles } from '@/data/journal';
import { rateColumns, rateRows, ratesUpdated } from '@/data/rates';

/**
 * A plain-text summary of HTH for AI assistants (llmstxt.org).
 * Built from the same data as the pages, so prices cannot drift apart.
 */
export const dynamic = 'force-static';

const link = (label: string, path: string, note?: string) =>
  `- [${label}](${site.url}${path})${note ? `: ${note}` : ''}`;
const vnd = (n: number | null) => (n === null ? 'Liên hệ' : `${String(n).replace(/\B(?=(\d{3})+$)/g, '.')}đ`);

export function GET() {
  const { address, phone } = site;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.name} cho thuê xe có tài xế tại TP.HCM từ năm ${site.foundedYear}: đưa đón sân bay Tân Sơn Nhất, thuê theo giờ, theo ngày, xe doanh nghiệp và đi tỉnh. HTH không cho thuê xe tự lái.`,
    '',
    `> In English: chauffeured car, limousine van and coach hire in Ho Chi Minh City, Vietnam, since ${site.foundedYear}. English site: ${site.url}/en`,
    '',
    '## Liên hệ',
    '',
    `- Tên pháp lý: ${site.legalName}`,
    `- Hotline và Zalo (24/7): ${phone.display} (${phone.displayIntl})`,
    `- Email: ${site.email}`,
    `- Địa chỉ: ${address.line}, ${address.ward}, ${address.city}`,
    '',
    '## Dòng xe',
    '',
    ...fleet.map((v) => link(v.name, `/doi-xe/${v.slug}`, `${v.category}. ${v.seats}. Hành lý: ${v.luggage}`)),
    '',
    '## Dịch vụ',
    '',
    ...services.map((s) => link(s.nav, `/${s.slug}`, s.description)),
    '',
    '## Tuyến đi tỉnh',
    '',
    ...routes.map((r) => link(r.nav, `/tuyen-duong/${r.slug}`, `khoảng ${r.km} km một chiều`)),
    '',
    '## Bảng giá',
    '',
    `Giá tính cho cả xe, cập nhật ${ratesUpdated.split('-').reverse().join('/')}. Đã gồm xe, tài xế, nhiên liệu theo lịch trình, phí cầu đường và bảo hiểm hành khách. Giá ngày lễ, thuế và chi phí ăn nghỉ của tài xế trong chuyến nhiều ngày được xác nhận trong báo giá.`,
    '',
    `| Tuyến | Thời gian | ${rateColumns.map((c) => c.label).join(' | ')} |`,
    `|${'---|'.repeat(rateColumns.length + 2)}`,
    ...rateRows.map((r) => `| ${r.route} | ${r.duration} | ${rateColumns.map((c) => vnd(r.prices[c.key])).join(' | ')} |`),
    '',
    link('Bảng giá đầy đủ', '/bang-gia'),
    link('Đặt xe', '/dat-xe'),
    '',
    '## Cẩm nang',
    '',
    ...articles.map((a) => link(a.title, `/cam-nang/${a.slug}`, a.description)),
    '',
    '## English pages',
    '',
    link('Rates by vehicle and route', '/en/rates', 'price of the whole vehicle in VND, VAT not included'),
    link('Book a car with a driver', '/en/book'),
    link('About HTH Limousine', '/en/about'),
    ...routes.map((r) => link(r.en.nav, `/en/routes/${r.en.slug}`, `about ${r.km} km one way`)),
    ...articles.flatMap((a) => (a.en ? [link(a.en.title, `/en/guides/${a.en.slug}`, a.en.description)] : [])),
    '',
    ...addedLocales.flatMap((l) => [
      '## ' + nativeNames[l],
      '',
      ...['', 'fleet', 'routes', 'rates', 'guides', 'book', 'about', 'contact', 'privacy', ...services.map((s) => s.en.slug)]
        .map((path) => link(path || nativeNames[l], '/' + l + (path ? '/' + path : ''))),
      '',
    ]),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
