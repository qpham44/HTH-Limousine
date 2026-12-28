import type { TableChart } from '@/lib/tableChart';
import styles from './reading.module.css';

/** Horizontal bars from zero. A lighter end shows the upper part of a range. */
export default function BarChart({ chart }: { chart: TableChart }) {
  return (
    <figure className={`${styles.chart} reveal`}>
      <figcaption>{chart.heading}</figcaption>
      <ul className={styles.bars}>
        {chart.bars.map((bar, i) => (
          <li key={`${bar.label}-${i}`}>
            <span className={styles.barLabel}>{bar.label}</span>
            <span className={styles.barValue}>{bar.text}</span>
            <span className={styles.barLine} aria-hidden="true">
              <span className={styles.barHigh} style={{ width: `${(bar.high / chart.max) * 100}%` }} />
              <span className={styles.barLow} style={{ width: `${(bar.low / chart.max) * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
