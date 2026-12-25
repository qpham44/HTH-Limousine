import { rateColumns, type RateColumn, type RateRow } from '@/data/rates';
import { formatVnd } from '@/lib/quote';
import type { Locale } from '@/lib/i18n';

/**
 * "How much does it cost?" answers, written from the rate table so they always
 * match the prices shown on the same page.
 */
const amount = (n: number, locale: Locale) => (locale === 'en' ? `${formatVnd(n, locale)} VND` : `${formatVnd(n, locale)}đ`);
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
/** "Trọn ngày · 8–10 giờ" reads as "trọn ngày (8–10 giờ)" inside a sentence. */
const duration = (s: string) => lower(s).replace(/ · (.+)$/, ' ($1)');
const carName = (label: string, locale: Locale) => (locale === 'en' ? label.replace(/ (\d+) chỗ$/, ' $1-seat').replace(/ chỗ$/, '-seat') : label);

export function routePriceFaq(name: string, rows: RateRow[], locale: Locale): { q: string; a: string } {
  const en = locale === 'en';
  const several = new Set(rows.map((r) => r.route)).size > 1;
  const parts = rows.map((row) => {
    const priced = rateColumns
      .map((c) => ({ label: carName(c.label, locale), price: row.prices[c.key] }))
      .filter((p): p is { label: string; price: number } => p.price !== null)
      .sort((a, b) => a.price - b.price);
    const [low, high] = [priced[0], priced[priced.length - 1]];
    const what = [several ? (en ? row.routeEn : row.route).replace(' ⇄ ', ' - ') : '', duration(en ? row.durationEn : row.duration)]
      .filter(Boolean)
      .join(', ');
    return en
      ? `${what} from ${amount(low.price, locale)} (${low.label}) to ${amount(high.price, locale)} (${high.label})`
      : `${what} từ ${amount(low.price, locale)} (${low.label}) đến ${amount(high.price, locale)} (${high.label})`;
  });
  return en
    ? { q: `How much is a private car, ${name}?`, a: `Price for the whole vehicle with a chauffeur: ${parts.join('; ')}. Fuel, tolls and passenger insurance are included.` }
    : { q: `Thuê xe ${name} giá bao nhiêu?`, a: `Giá cho cả xe, có tài xế: ${parts.join('; ')}. Giá đã gồm nhiên liệu, phí cầu đường và bảo hiểm hành khách.` };
}

export function vehicleFaq(
  v: { name: string; seats: string; luggage: string; column?: RateColumn },
  rows: RateRow[],
  locale: Locale,
): { q: string; a: string }[] {
  const en = locale === 'en';
  const pick = (test: (r: RateRow) => boolean) => rows.find(test);
  const samples = [
    pick((r) => r.route.includes('Tân Sơn Nhất')),
    pick((r) => r.route.includes('Nội thành') && r.duration.startsWith('Trọn ngày')),
    pick((r) => r.route.includes('Vũng Tàu') && r.duration.startsWith('1 ngày')),
    pick((r) => r.route.includes('Đà Lạt')),
  ].filter((r): r is RateRow => Boolean(r));
  const column = v.column;
  const list = column
    ? samples
        .map((r) => `${(en ? r.routeEn : r.route).replace(' ⇄ ', ' - ')}, ${duration(en ? r.durationEn : r.duration)}: ${amount(r.prices[column]!, locale)}`)
        .join('; ')
    : '';
  const luggage = lower(v.luggage).replace(/\.$/, '');

  return [
    en
      ? {
          q: `How much does it cost to hire a ${v.name}?`,
          a: list
            ? `${list}. The price covers the car, chauffeur, fuel, tolls and passenger insurance.`
            : 'It is quoted on the route, the days and the hours. Send the plan and HTH replies with one price for the trip.',
        }
      : {
          q: `Thuê ${v.name} giá bao nhiêu?`,
          a: list
            ? `${list}. Giá đã gồm xe, tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách.`
            : 'Giá phụ thuộc vào tuyến đường, số ngày và giờ thuê. Bạn gửi lịch trình, HTH sẽ báo một mức giá cho cả chuyến.',
        },
    en
      ? { q: `How many passengers and bags does the ${v.name} take?`, a: `Capacity: ${v.seats}. Luggage: ${luggage}.` }
      : { q: `${v.name} chở được mấy khách và bao nhiêu vali?`, a: `Sức chứa: ${v.seats}. Hành lý: ${luggage}.` },
    en
      ? { q: `Can I hire the ${v.name} without a driver?`, a: 'No. Every HTH vehicle comes with a chauffeur, and self-drive hire is not offered.' }
      : { q: `HTH có cho thuê ${v.name} tự lái không?`, a: 'Không. HTH chỉ cho thuê xe kèm tài xế, không cho thuê xe tự lái.' },
  ];
}
