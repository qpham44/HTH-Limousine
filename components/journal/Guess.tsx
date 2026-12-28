'use client';

import { useState } from 'react';
import { track } from '@/lib/analytics';
import styles from './reading.module.css';

/** One question the guide answers. The reader picks, then sees the figure and where it comes from. */
export default function Guess({ question, options, answer, explain }: {
  question: string; options: string[]; answer: number; explain: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    track('quiz_answered', { correct: i === answer, page: window.location.pathname });
  };
  return (
    <section className={styles.guess} aria-label="Đoán thử">
      <p className={styles.guessQuestion}>{question}</p>
      <div className={styles.guessOptions}>
        {options.map((option, i) => (
          <button
            key={option}
            type="button"
            onClick={() => pick(i)}
            aria-disabled={picked !== null}
            className={[
              styles.guessOption,
              picked !== null && i === answer ? styles.isRight : '',
              picked === i && i !== answer ? styles.isWrong : '',
            ].join(' ')}
          >
            {option}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {picked !== null ? (
          <p className={styles.guessAnswer}>
            <strong>{picked === answer ? 'Đúng rồi.' : `Chưa đúng, đáp án là ${options[answer]}.`}</strong> {explain}
          </p>
        ) : null}
      </div>
    </section>
  );
}
