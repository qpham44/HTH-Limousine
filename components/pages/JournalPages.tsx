import { photoAlt, server, displayItem, copyForLocale, seoOverride } from '@/lib/translations.server';
import { isTranslated } from '@/lib/translate';
import { intlLocale } from '@/lib/translate';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Fragment, type ReactNode } from 'react';
import { articles, articleBySlug } from '@/data/journal';
import { fleetBySlug } from '@/data/fleet';
import { routeBySlug } from '@/data/routes';
import { site } from '@/lib/site';
import { calendarLocale, hasGuide, localised, paths, type Locale } from '@/lib/i18n';
import { alternates } from '@/lib/routeMap';
import { pageOpenGraph } from '@/lib/seo';
import { guideTopics } from '@/data/guideTopics';
import JsonLd, { breadcrumbLd } from '@/components/site/JsonLd';
import { Breadcrumbs, CtaBand, PageHero, pageStyles } from '@/components/site/PageParts';
import BarChart from '@/components/journal/BarChart';
import Guess from '@/components/journal/Guess';
import ReadingBar from '@/components/journal/ReadingBar';
import reading from '@/components/journal/reading.module.css';
import { readerExtras } from '@/data/readerExtras';
import type { Section } from '@/data/journal';
import { tableChart } from '@/lib/tableChart';
import styles from '@/app/(vi)/cam-nang/journal.module.css';

/** Turns [text](/path) in guide copy into links. */
export function rich(text: string): ReactNode {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return link ? <Link key={i} href={link[2]} className={styles.inlineLink}>{link[1]}</Link> : part;
  });
}

const copyFor = (locale: Locale) => ({
  vi: {
    indexTitle: 'Cẩm nang du lịch và thuê xe từ TP.HCM',
    topicsLabel: 'Chủ đề cẩm nang',
    indexDescription:
      'Cẩm nang du lịch từ TP.HCM: lịch đi Đà Lạt, Vũng Tàu, miền Tây, đường và phí cao tốc, đón sân bay, cách chọn xe theo số khách và hành lý.',
    indexH1: 'Cẩm nang du lịch từ TP.HCM',
    indexLead:
      'HTH tổng hợp những câu hỏi khách thường đặt ra trước khi thuê xe và chia sẻ kinh nghiệm từ các chuyến đi thực tế.',
    ctaTitle: 'Vẫn chưa chắc chọn xe nào?',
    ctaBody: 'Cho HTH biết số khách, số vali và các điểm cần đến để được tư vấn chọn xe.',
    readTime: (m: number) => `${m} phút đọc`,
    updated: (d: string) => `HTH Limousine, cập nhật ${d.split('-').reverse().join('/')}`,
    next: 'Đọc tiếp',
    seeAlso: 'Xem thêm',
    footNote: 'Bạn cần tư vấn cho chuyến đi của mình? Gọi HTH theo số',
    footNoteEnd: '.',
  },
  en: {
    indexTitle: 'Guides',
    topicsLabel: 'Guide topics',
    indexDescription:
      'How to choose a car by luggage rather than seats, a 16-seat van against two D’Cars for a big group, and real drive times from Tan Son Nhat into the city.',
    indexH1: 'The questions people ask us on the phone',
    indexLead:
      'Written up so you can read them before you call. Every figure here is our own measurement, not an estimate.',
    ctaTitle: 'Still not sure which car?',
    ctaBody: 'Give us the passengers, the cases and the plan. The coordinator suggests a class and quotes one price.',
    readTime: (m: number) => server(locale).text('{m} min read', { m }),
    updated: (d: string) =>
      server(locale).text('HTH Limousine, updated {date}', { date: new Date(d + 'T00:00:00Z').toLocaleDateString(locale === 'en' ? 'en-GB' : calendarLocale(locale), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) }),
    next: 'Read next',
    seeAlso: 'See also',
    footNote: 'If your question is not here, call',
    footNoteEnd: '. A coordinator can answer straight away.',
  },
} as const);

/* Index -------------------------------------------------------------------- */

export function journalIndexMetadata(locale: Locale): Metadata {
  const c = server(locale).data(copyFor(locale)[locale === 'vi' ? 'vi' : 'en']);
  return {
    title: locale !== 'vi' ? server(locale).text('Guides to hiring a car with a driver') : c.indexTitle,
    description: c.indexDescription,
    alternates: { canonical: paths.journal(locale), languages: alternates('/cam-nang') },
    openGraph: pageOpenGraph({
      locale,
      title: c.indexTitle,
      description: c.indexDescription,
      path: paths.journal(locale),
    }),
  };
}

export function JournalIndexPage({ locale = 'vi' }: { locale?: Locale }) {
  const copy = copyForLocale(locale);
  const c = server(locale).data(copyFor(locale)[locale === 'vi' ? 'vi' : 'en']);
  const trail = [{ name: copy.nav.journal, href: paths.journal(locale) }];
  const topics = guideTopics(locale);

  return (
    <>
      <JsonLd locale={locale} data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} locale={locale} />

      <PageHero
        eyebrow={copy.eyebrow.journal}
        title={seoOverride(locale, trail[0].href).h1 ?? c.indexH1}
        lead={c.indexLead}
        image="/img/photos/v1/pages/cam-nang.webp"
        imageAlt={isTranslated(locale) ? server(locale).text('Two cream leather seats in a limousine overlooking the street') : 'Hai ghế da màu kem trong khoang xe limousine, ngoài cửa sổ là phố'}
        actions={false}
        locale={locale}
      />

      <section className="section--tight">
        <div className="wrap">
          <nav className={styles.topics} aria-label={c.topicsLabel}>
            {topics.map((topic) => (
              <a key={topic.id} href={`#${topic.id}`}>
                {server(locale).text(topic.title)} <span>{topic.items.length}</span>
              </a>
            ))}
          </nav>
          {topics.map((topic) => (
            <section key={topic.id} id={topic.id} className={styles.shelf}>
              <h2 className={styles.shelfTitle}>{server(locale).text(topic.title)}</h2>
              <div className={styles.list}>
                {topic.items.map((base) => {
                  const article = displayItem(base, locale);
                  return (
                    <article key={base.slug} className={`${styles.item} reveal`}>
                      <Link href={paths.article(locale, article.slug)} className={styles.media}>
                        <Image
                          src={base.image}
                          alt={photoAlt(article.imageAlt ?? base.imageAlt, locale)}
                          width={1200}
                          height={750}
                          sizes="(max-width: 600px) 100vw, 33vw"
                        />
                      </Link>
                      <div className={styles.meta}>
                        {c.readTime(base.minutes)}
                      </div>
                      <h3 className={styles.itemTitle}>
                        <Link href={paths.article(locale, article.slug)}>{article.title}</Link>
                      </h3>
                      <p className={styles.itemLead}>{base.en ? article.lead : article.description}</p>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <CtaBand title={c.ctaTitle} body={c.ctaBody} locale={locale} />
        </div>
      </section>
    </>
  );
}

/* Article ------------------------------------------------------------------- */

export function articleMetadata(slug: string, locale: Locale): Metadata {
  const base = articleBySlug[slug];
  if (!base || !hasGuide(locale, base)) return {};
  const article = displayItem(base, locale);
  return {
    // The brand suffix is dropped when it would push the title past what Google shows.
    title: `${article.metaTitle} | ${site.name}`.length > 60 ? { absolute: article.metaTitle } : article.metaTitle,
    description: article.description,
    alternates: {
      canonical: paths.article(locale, article.slug),
      languages: alternates(`/cam-nang/${base.slug}`),
    },
    openGraph: {
      ...pageOpenGraph({
        locale,
        title: article.title,
        description: article.description,
        path: paths.article(locale, article.slug),
        image: { url: base.image, alt: photoAlt(article.imageAlt ?? base.imageAlt, locale) },
      }),
      type: 'article',
    },
  };
}

interface Group { id: string; title?: string; sections: Section[]; questions: Section[] }

/** One group per level 2 heading. Questions under a FAQ heading are kept apart so they can fold. */
function groupSections(sections: Section[]): Group[] {
  const groups: Group[] = [];
  for (const section of sections) {
    const opens = section.heading && section.level !== 3;
    if (opens || groups.length === 0) {
      groups.push({ id: `phan-${groups.length + 1}`, title: opens ? section.heading : undefined, sections: [section], questions: [] });
      continue;
    }
    const group = groups[groups.length - 1];
    const faq = /câu hỏi|hỏi đáp|questions/i.test(group.title ?? '');
    // Text without its own heading belongs to the question above it, unless it closes the guide.
    if (faq && section.level === 3) group.questions.push(section);
    else group.sections.push(section);
  }
  return groups;
}

function SectionView({ section: raw, locale }: { section: Section; locale: Locale }) {
  const section = server(locale).data(raw);
  const List = section.ordered ? 'ol' : 'ul';
  const chart = raw.table ? server(locale).data(tableChart(raw.table)) : null;
  // Two columns without links say nothing the bars do not already print.
  const barsOnly = chart && section.table?.head.length === 2 && !section.table.rows.flat().some((c) => c.includes(']('));
  return (
    <>
      {section.heading && section.level === 3 ? (
        <h3 className={styles.subHeading}>{section.heading}</h3>
      ) : section.heading ? (
        <h2 className={styles.sectionHeading}>{section.heading}</h2>
      ) : null}
      {section.image ? (
        <div className={styles.figure}>
          <Image src={section.image.src} alt={section.image.alt} width={1600} height={900} sizes="(max-width: 680px) 100vw, 640px" />
        </div>
      ) : null}
      {section.paragraphs?.map((paragraph, i) => <p key={i}>{rich(paragraph)}</p>)}
      {chart ? <BarChart chart={chart} /> : null}
      {section.table && !barsOnly ? (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>{section.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row">{rich(cell)}</th>
                    ) : (
                      <td key={i} data-label={section.table?.head[i]}>{rich(cell)}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {section.list ? (
        <List>{section.list.map((item) => <li key={item}>{rich(item)}</li>)}</List>
      ) : null}
    </>
  );
}

export function ArticlePage({ slug, locale = 'vi' }: { slug: string; locale?: Locale }) {
  const base = articleBySlug[slug];
  if (!base || !hasGuide(locale, base)) notFound();

  const article = displayItem(base, locale);
  const copy = copyForLocale(locale);
  const c = server(locale).data(copyFor(locale)[locale === 'vi' ? 'vi' : 'en']);

  const trail = [
    { name: copy.nav.journal, href: paths.journal(locale) },
    { name: article.title, href: paths.article(locale, article.slug) },
  ];

  const groups = groupSections(localised(base, locale).sections);
  const offset = groups[0]?.title ? 0 : 1;
  const parts = groups.filter((g) => g.title).map((g) => ({ id: g.id, title: server(locale).text(g.title as string) }));
  const extra = locale === 'vi' ? readerExtras[base.slug] : undefined;

  const related = base.related
    .map((s) => articleBySlug[s])
    .filter((a) => a && hasGuide(locale, a));
  const seeAlso = [
    ...(base.routes ?? [])
      .map((s) => routeBySlug[s])
      .filter(Boolean)
      .map((r) => {
        const lr = displayItem(r, locale);
        return { href: paths.route(locale, lr.slug), label: lr.nav };
      }),
    ...(base.vehicles ?? [])
      .map((s) => fleetBySlug[s])
      .filter(Boolean)
      .map((v) => ({ href: paths.vehicle(locale, v.slug), label: isTranslated(locale) ? server(locale).text(v.nameEn) : v.name })),
  ];

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: `${site.url}${base.image}`,
    inLanguage: intlLocale(locale),
    author: { '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.name, url: site.url },
    publisher: {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      logo: { '@type': 'ImageObject', url: `${site.url}/img/logo.png` },
    },
    ...(base.published ? { datePublished: base.published, dateModified: base.published } : {}),
    mainEntityOfPage: `${site.url}${paths.article(locale, article.slug)}`,
  };

  return (
    <>
      <JsonLd locale={locale} data={breadcrumbLd(trail)} />
      <JsonLd locale={locale} data={articleLd} />
      <Breadcrumbs trail={trail} locale={locale} />
      {parts.length > 2 ? <ReadingBar parts={parts} minutes={base.minutes} target="noi-dung" locale={locale} /> : null}

      <article className="section--tight">
        <div className="wrap">
          <div className={styles.article}>
            <header className={styles.articleHead}>
              <div className={styles.meta}>
                {article.category} · {c.readTime(base.minutes)}
                {base.published && (
                  <>
                    {' · '}
                    <time dateTime={base.published}>{c.updated(base.published)}</time>
                  </>
                )}
              </div>
              <h1>{seoOverride(locale, trail[1].href).h1 ?? article.title}</h1>
              <p className={styles.articleLead}>{rich(article.lead)}</p>
            </header>
          </div>

          <div className={styles.hero}>
            <Image src={base.image} alt={photoAlt(article.imageAlt ?? base.imageAlt, locale)} width={1600} height={900} priority fetchPriority="high" sizes="100vw" />
          </div>

          <div className={styles.article}>
            {extra?.facts ? (
              <dl className={reading.facts}>
                {extra.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <div className={styles.body} id="noi-dung">
              {groups.map((group, g) => (
                <Fragment key={group.id}>
                  <div id={group.id} className={`${styles.section} ${reading.anchor}`}>
                    {group.sections.map((section, i) => <SectionView locale={locale} key={i} section={section} />)}
                    {group.questions.length > 0 ? (
                      <div className={reading.questions}>
                        {group.questions.map((q) => (
                          <details key={q.heading} className={reading.question}>
                            <summary>
                              <h3>{server(locale).data(q.heading)}</h3>
                              <span className={reading.chevron} aria-hidden="true" />
                            </summary>
                            <div><SectionView locale={locale} section={{ ...q, heading: undefined }} /></div>
                          </details>
                        ))}
                      </div>
                    ) : null}
                    {extra?.photos?.filter((p) => p.after === g - offset).map((p) => (
                      <figure key={p.src} className={reading.photo}>
                        <Image src={p.src} alt={p.alt} width={1600} height={900} sizes="(max-width: 680px) 100vw, 640px" />
                        <figcaption>
                          {p.caption}
                          {p.credit ? (
                            <span className={reading.credit}>
                              Ảnh: <a href={p.credit.source} target="_blank" rel="noopener nofollow">{p.credit.by}</a>,{' '}
                              {p.credit.licenceUrl ? (
                                <a href={p.credit.licenceUrl} target="_blank" rel="noopener nofollow license">{p.credit.licence}</a>
                              ) : p.credit.licence}, đã cắt khung
                            </span>
                          ) : null}
                        </figcaption>
                      </figure>
                    ))}
                    {extra?.teaser?.after === g - offset ? <p className={reading.teaser}>{extra.teaser.text}</p> : null}
                  </div>
                  {g === offset && extra?.guess ? <Guess {...extra.guess} /> : null}
                </Fragment>
              ))}
            </div>

            {seeAlso.length > 0 ? (
              <nav className={styles.section} aria-label={c.seeAlso}>
                <h2 className={styles.sectionHeading}>{c.seeAlso}</h2>
                <ul>
                  {seeAlso.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="tlink">{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            <div className={styles.footNote}>
              <p className="u-quiet" style={{ fontSize: 14.5 }}>
                {isTranslated(locale) ? server(locale).text('If your question is not here, call {phone}. A coordinator can answer straight away.').split('{phone}').map((part, i) => (
                  <Fragment key={i}>{i > 0 && <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>}{part}</Fragment>
                )) : <>{c.footNote}{' '}
                <a href={`tel:${site.phone.tel}`} style={{ color: 'var(--gold-deep)' }}>
                  {site.phone.display}
                </a>
                {c.footNoteEnd}</>}
              </p>
            </div>
          </div>
        </div>
      </article>

      <section className="section--tight">
        <div className="wrap">
          <CtaBand locale={locale} />
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section">
          <div className="wrap">
            <div className="head">
              <div className="head-title">
                <h2>{c.next}</h2>
              </div>
              <p className="u-lead">
                <Link href={paths.journal(locale)} className="tlink">{copy.cta.seeAll}</Link>
              </p>
            </div>
            <div className={pageStyles.cards}>
              {related.map((other) => {
                const o = displayItem(other, locale);
                return (
                  <Link key={other.slug} href={paths.article(locale, o.slug)} className={pageStyles.card}>
                    <div className={pageStyles.cardMedia}>
                      <Image
                        src={other.image}
                        alt={photoAlt(other.imageAlt, locale)}
                        width={1200}
                        height={900}
                        sizes="(max-width: 620px) 100vw, 33vw"
                      />
                    </div>
                    <span className="label">{o.category}</span>
                    <h3 className={pageStyles.cardName}>{o.title}</h3>
                    <p className={pageStyles.cardMeta}>{other.en ? o.lead : o.description}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
