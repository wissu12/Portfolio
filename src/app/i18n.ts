import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';

export type Lang = 'fr' | 'en';

/** A piece of text in both languages. */
export type L = Record<Lang, string>;

const STORAGE_KEY = 'portfolio.lang';

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    /* storage unavailable: fall through */
  }
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'fr';
}

@Injectable({ providedIn: 'root' })
export class LangService {
  private readonly doc = inject(DOCUMENT);
  readonly lang = signal<Lang>(initialLang());

  constructor() {
    effect(() => {
      const lang = this.lang();
      this.doc.documentElement.lang = lang;
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        /* ignore */
      }
    });
  }

  set(lang: Lang): void {
    this.lang.set(lang);
  }

  /** Returns the text for the current language; plain strings are returned as-is. */
  t(value: L | string): string {
    return typeof value === 'string' ? value : value[this.lang()];
  }
}
