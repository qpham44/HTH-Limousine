import { server, copyForLocale } from '@/lib/translations.server';
import { rateColumns, type RateColumn, type RateRow } from '@/data/rates';
import { formatVnd } from '@/lib/quote';
import { type Locale } from '@/lib/i18n';
import styles from './RateTable.module.css';

interface Props {
  rows: RateRow[];
  /** Restrict to one or more vehicles' columns; omit to show every class. */
  only?: RateColumn | RateColumn[];
  note?: string;
  caption?: string;
  locale?: Locale;
}

export default function RateTable({ rows, only, note, caption, locale = 'vi' }: Props) {
  if (rows.length === 0) return null;
  const copy = copyForLocale(locale);
  const columns = only ? rateColumns.filter((column) => [only].flat().includes(column.key)) : rateColumns;

  return (
    <>
      <div className={styles.wrap}>
        <table className={`${styles.table} ${only ? styles.narrow : styles.wide}`}>
          {caption ? (
            <caption
              style={{
                captionSide: 'bottom',
                textAlign: 'left',
                padding: '13px 18px',
                fontSize: 13,
                color: 'var(--ink-3)',
              }}
            >
              {caption}
            </caption>
          ) : null}
          <thead>
            <tr>
              <th scope="col" style={{ textAlign: 'left' }}>{copy.rates.route}</th>
              {columns.map((column) => (
                <th key={column.key} scope="col">{server(locale).text(column.short)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.route}-${row.duration}`}>
                <th scope="row" className={styles.route}>
                  {locale !== 'vi' ? server(locale).data(row.routeEn) : row.route}
                  <div className={styles.duration}>
                    {locale !== 'vi' ? server(locale).data(row.durationEn) : row.duration}
                  </div>
                </th>
                {columns.map((column) => {
                  const value = row.prices[column.key];
                  return (
                    <td key={column.key} className={value === null ? styles.onRequest : styles.amount}>
                      {value === null ? copy.rates.onRequest : `${formatVnd(value, locale)}₫`}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note ? <p className={styles.note}>{note}</p> : null}
    </>
  );
}
