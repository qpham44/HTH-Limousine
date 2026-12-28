import { htmlLang, type Locale } from '@/lib/i18n';
import { isTranslated } from '@/lib/translate';
import { site } from '@/lib/site';

/** Renders a JSON-LD block. Objects are author-controlled; no user input reaches them. */
export default function JsonLd({ data, locale = 'vi' }: { data: object; locale?: Locale }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(isTranslated(locale) ? { ...data, inLanguage: htmlLang(locale) } : data).replace(/</g, '\\u003c') }}
    />
  );
}

export function breadcrumbLd(trail: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.href}`,
    })),
  };
}

export function faqLd(faq: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}
