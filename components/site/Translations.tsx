'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { Locale } from '@/lib/i18n';
import { translator, type Messages } from '@/lib/translate';

const Context = createContext<Messages>({});

export default function Translations({ messages, children }: { messages: Messages; children: ReactNode }) {
  const parent = useContext(Context);
  const value = useMemo(() => ({ ...parent, ...messages }), [parent, messages]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useTranslations(locale: Locale) {
  const messages = useContext(Context);
  return useMemo(() => ({ ...translator(locale, messages), messages }), [locale, messages]);
}
