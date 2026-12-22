import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Printer, Minus, Plus, CheckCircle2 } from 'lucide-react';
import { CHAPTERS, LEVELS, getLevelMeta } from '../data/bookletData';
import { CHAPTER_TEXT_EN, LEVEL_LABELS_EN } from '../data/translationsAndFormats';
import { ChapterId, LevelId } from '../types/booklet';
import { useLanguage } from '../i18n/LanguageContext';
import { useStoredState } from './SharedUI';

interface PageReaderViewProps {
  completedChapters: Record<string, boolean>;
  onToggleComplete: (id: ChapterId) => void;
  onOpenNote: (id: ChapterId) => void;
  renderLesson: (id: ChapterId) => React.ReactNode;
}

type ReaderScope = 'all' | Exclude<LevelId, 'overview'>;

export const PageReaderView: React.FC<PageReaderViewProps> = ({
  completedChapters,
  onToggleComplete,
  onOpenNote,
  renderLesson,
}) => {
  const { isEn, t } = useLanguage();
  const [scope, setScope] = useState<ReaderScope>('lvl1');
  const [fontScale, setFontScale] = useStoredState<number>('ai_reader_font_scale_v1', 100);

  const visibleChapters = useMemo(() => {
    if (scope === 'all') return CHAPTERS;
    return CHAPTERS.filter((c) => c.level === scope);
  }, [scope]);

  const scopeOptions: Array<{ id: ReaderScope; label: string }> = [
    { id: 'lvl1', label: t('רמה 1', 'Level 1') },
    { id: 'lvl2', label: t('רמה 2', 'Level 2') },
    { id: 'lvl3', label: t('רמה 3', 'Level 3') },
    { id: 'ref', label: t('בדיקה ומילון', 'Quiz & Glossary') },
    { id: 'all', label: t(`הכול (${CHAPTERS.length})`, `All (${CHAPTERS.length})`) },
  ];

  const scrollToSection = (id: ChapterId) => {
    const el = document.getElementById(`page-sec-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-6">
      {/* Top Reader Toolbar (hidden when printing) */}
      <div className="print:hidden rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface)] p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {scopeOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setScope(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  scope === opt.id
                    ? 'bg-[var(--ob-accent)] text-white border-[var(--ob-accent)]'
                    : 'bg-[var(--ob-surface-alt)] text-[var(--ob-text-muted)] border-[var(--ob-border)] hover:text-[var(--ob-text)] hover:bg-[var(--ob-hover)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Font size controls */}
          <div className="inline-flex items-center rounded-md border border-[var(--ob-border)] bg-[var(--ob-surface-alt)]">
            <button
              type="button"
              onClick={() => setFontScale((s) => Math.max(85, s - 10))}
              className="px-2 py-1.5 text-[var(--ob-text-muted)] hover:text-[var(--ob-text)] hover:bg-[var(--ob-hover)] cursor-pointer"
              aria-label={t('הקטן כתב', 'Decrease text size')}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-xs font-mono tabular-nums text-[var(--ob-text)] border-x border-[var(--ob-border)]">
              {fontScale}%
            </span>
            <button
              type="button"
              onClick={() => setFontScale((s) => Math.min(130, s + 10))}
              className="px-2 py-1.5 text-[var(--ob-text-muted)] hover:text-[var(--ob-text)] hover:bg-[var(--ob-hover)] cursor-pointer"
              aria-label={t('הגדל כתב', 'Increase text size')}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--ob-border)] bg-[var(--ob-surface-alt)] hover:bg-[var(--ob-hover)] text-xs font-medium text-[var(--ob-text)] cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{t('הדפס / PDF', 'Print / PDF')}</span>
          </button>
        </div>
      </div>

      {/* Centered Paper-like Continuous Reading Document */}
      <div
        className="mx-auto max-w-[840px] rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] px-5 sm:px-10 py-8 sm:py-12 print:border-0 print:px-0 print:py-0 print:max-w-none print:bg-white print:text-black"
        style={{ fontSize: `${fontScale}%` }}
      >
        {/* Document Header */}
        <header className="pb-6 mb-8 border-b border-[var(--ob-border-strong)]">
          <p className="text-xs font-medium text-[var(--ob-text-faint)] mb-2 tabular-nums">
            {t('תצוגת דף רציפה', 'Continuous Page View')} ·{' '}
            {scope === 'all'
              ? t('כל החוברת', 'Full Booklet')
              : isEn
              ? LEVEL_LABELS_EN[scope].title
              : LEVELS.find((l) => l.id === scope)?.title}{' '}
            · {visibleChapters.length} {t('פרקים', 'chapters')}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ob-text)] leading-tight">
            {t('עולם המושגים של AI', 'AI Concepts Vault')}
          </h1>
          <p className="text-sm text-[var(--ob-text-muted)] mt-2 leading-relaxed">
            {t(
              'קריאה רציפה ונוחה של כל החומר, התיאוריה והדוגמאות ברצף אחד. ניתן לקפוץ לכל עמוד דרך תוכן הדף למטה.',
              'Read all study material, theory, and interactive guides continuously like a booklet. Jump directly to any section below.'
            )}
          </p>

          {/* Compact Inline Jump Index */}
          <nav
            aria-label={t('תוכן עניינים לדף זה', 'On this page')}
            className="print:hidden mt-5 pt-4 border-t border-[var(--ob-border)] flex flex-wrap gap-x-4 gap-y-2 text-xs"
          >
            {visibleChapters.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => scrollToSection(c.id)}
                className="text-[var(--ob-accent)] hover:underline cursor-pointer tabular-nums"
              >
                <span className={`font-mono text-[var(--ob-text-faint)] ${isEn ? 'mr-1' : 'ml-1'}`}>{c.pageNumber}.</span>
                {isEn ? CHAPTER_TEXT_EN[c.id].shortTitleEn : c.shortTitle}
              </button>
            ))}
          </nav>
        </header>

        {/* Continuous Chapter Pages */}
        <div className="space-y-16">
          {visibleChapters.map((chap, idx) => {
            const lvl = getLevelMeta(chap.level);
            const isDone = !!completedChapters[chap.id];

            return (
              <section
                key={chap.id}
                id={`page-sec-${chap.id}`}
                className={`scroll-mt-20 ${idx > 0 ? 'pt-12 border-t border-[var(--ob-border-strong)]' : ''} break-inside-auto`}
              >
                {/* Page Section Header */}
                <div className="mb-6 pb-4 border-b border-[var(--ob-border)] flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[var(--ob-text-faint)] mb-1 tabular-nums">
                      <span className="font-medium text-[var(--ob-accent)]">
                        {chap.level !== 'overview' && isEn ? LEVEL_LABELS_EN[chap.level].title : lvl?.title}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{t(`עמוד ${chap.pageNumber}`, `Page ${chap.pageNumber}`)}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[var(--ob-text)] leading-snug">
                      {isEn ? CHAPTER_TEXT_EN[chap.id].titleEn : chap.title}
                    </h2>
                    <p className="text-sm text-[var(--ob-text-muted)] mt-1">
                      {isEn ? CHAPTER_TEXT_EN[chap.id].subtitleEn : chap.subtitle}
                    </p>
                  </div>

                  <div className="print:hidden flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(chap.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-xs cursor-pointer transition-colors ${
                        isDone
                          ? 'bg-[var(--ob-green-soft)] border-[var(--ob-green-border)] text-[var(--ob-green)]'
                          : 'border-[var(--ob-border)] text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isDone ? t('נלמד', 'Done') : t('סמן', 'Mark')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenNote(chap.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[var(--ob-border)] text-xs text-[var(--ob-text-muted)] hover:text-[var(--ob-text)] hover:bg-[var(--ob-hover)] cursor-pointer"
                    >
                      <span>{t('כפתק', 'Open note')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Full Chapter Theory & Content */}
                <div className="reader-chapter-body">{renderLesson(chap.id)}</div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
