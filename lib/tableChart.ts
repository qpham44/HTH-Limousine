/**
 * Decides whether a guide table can also be drawn as bars.
 *
 * A column qualifies only when every row holds a number, or a range of two
 * numbers, in the same unit. Anything mixed stays a plain table, so a chart
 * can never show a figure the text does not state.
 */
export interface Bar { label: string; text: string; low: number; high: number }
export interface TableChart { column: number; heading: string; bars: Bar[]; max: number }

type Parsed = { low: number; high: number; unit: string } | null;

const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
const APPROX = /^(khoảng|gần|hơn|từ|about|around|from)\s+/i;
const NUM = String.raw`\d{1,3}(?:\.\d{3})+|\d+(?:,\d+)?`;

function toNumber(s: string): number {
  return Number(s.replace(/\.(?=\d{3})/g, '').replace(',', '.'));
}

function clock(s: string): number | null {
  const m = /^(?:(\d+(?:,\d+)?) giờ)?(?: ?(\d+)(?: phút)?)?$/.exec(s.trim());
  if (!m || !/giờ|phút/.test(s)) return null;
  return (m[1] ? toNumber(m[1]) * 60 : 0) + (m[2] ? Number(m[2]) : 0);
}

function parse(raw: string): Parsed {
  const s = plain(raw).replace(APPROX, '');
  if (/giờ|phút/.test(s)) {
    const parts = s.split(/ đến /);
    if (parts.length > 2) return null;
    const last = parts[parts.length - 1];
    const unit = /phút/.test(last) && !/giờ/.test(last) ? ' phút' : ' giờ';
    const first = /giờ|phút/.test(parts[0]) ? parts[0] : parts[0] + unit;
    const a = clock(first);
    const b = clock(last);
    return a === null || b === null || b < a ? null : { low: a, high: b, unit: 'time' };
  }
  const m = new RegExp(`^(${NUM})(?: ?(?:đến|to|-) ?(${NUM}))? ?(km|đồng|đ|₫|VND|chỗ|khách|người|vali|kg|lít)?$`).exec(s);
  if (!m) return null;
  const low = toNumber(m[1]);
  const high = m[2] ? toNumber(m[2]) : low;
  if (high < low) return null;
  return { low, high, unit: (m[3] ?? '').replace(/^(đ|₫|đồng|VND)$/, 'đ') };
}

export function tableChart(table: { head: string[]; rows: string[][] }): TableChart | null {
  const { head, rows } = table;
  if (rows.length < 3 || rows.length > 12) return null;
  for (let column = 1; column < head.length; column += 1) {
    const cells = rows.map((row) => parse(row[column]));
    if (cells.some((c) => c === null)) continue;
    const parsed = cells as NonNullable<Parsed>[];
    const unit = parsed[0].unit;
    // A bare number is only comparable when the column heading names its unit.
    if (parsed.some((c) => c.unit !== unit) || (!unit && !/km|giá|phí|đồng|số khách/i.test(head[column]))) continue;
    const max = Math.max(...parsed.map((c) => c.high));
    const min = Math.min(...parsed.map((c) => c.high));
    if (max <= 0 || max / Math.max(min, 1) < 1.15) continue;
    let labels = rows.map((row) => plain(row[0]));
    // The same route listed once per package needs the package in its label.
    if (new Set(labels).size < labels.length && column > 1) labels = rows.map((row) => `${plain(row[0])}, ${plain(row[1])}`);
    if (new Set(labels).size < labels.length) continue;
    const name = head[column];
    return {
      column,
      heading: unit === 'đ' && !/giá|phí|phạt|tổng|xăng|tiền/i.test(name) ? (/^\d|chiều/.test(name) ? `Giá gói ${name}` : `Giá: ${name}`) : name,
      max,
      bars: parsed.map((c, i) => ({ label: labels[i], text: plain(rows[i][column]), low: c.low, high: c.high })),
    };
  }
  return null;
}
