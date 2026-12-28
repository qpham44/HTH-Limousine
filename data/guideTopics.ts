import { articles, type Article } from '@/data/journal';
import { hasGuide, type Locale } from '@/lib/i18n';

/** The shelves of the travel guides page. `id` is the anchor, e.g. /cam-nang#diem-den. */
const shelves: { id: string; vi: string; en: string; categories: string[] }[] = [
  { id: 'diem-den', vi: 'Đi đâu chơi', en: 'Places to go', categories: ['Đi đâu'] },
  { id: 'duong-di', vi: 'Đường đi và chi phí', en: 'Roads and drive times', categories: ['Tuyến đường'] },
  { id: 'san-bay', vi: 'Sân bay', en: 'Airports', categories: ['Sân bay'] },
  { id: 'chon-xe', vi: 'Chọn xe và giá thuê', en: 'Choosing a car', categories: ['Chọn xe', 'Thuê xe', 'Bảng giá', 'Golf'] },
  { id: 'doanh-nghiep', vi: 'Xe cho doanh nghiệp', en: 'Business travel', categories: ['Doanh nghiệp'] },
];

export interface GuideTopic {
  id: string;
  title: string;
  items: Article[];
}

/** Guides sorted onto shelves; a guide with an unlisted category goes under choosing a car. */
export function guideTopics(locale: Locale): GuideTopic[] {
  const readable = articles.filter((a) => hasGuide(locale, a));
  const known = new Set(shelves.flatMap((s) => s.categories));
  return shelves
    .map((s) => ({
      id: s.id,
      title: s[locale === 'vi' ? 'vi' : 'en'],
      items: readable.filter((a) => s.categories.includes(a.category) || (s.id === 'chon-xe' && !known.has(a.category))),
    }))
    .filter((topic) => topic.items.length > 0);
}
