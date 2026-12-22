import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Printer, Minus, Plus, CheckCircle2 } from 'lucide-react';
import { CHAPTERS, LEVELS, getLevelMeta } from '../data/bookletData';
import { ChapterId, LevelId } from '../types/booklet';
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
  const [scope, setScope] = useState<ReaderScope>('lvl1');
  const [fontScale, setFontScale] = useStoredState<number>('ai_reader_font_scale_v1', 100);

  const visibleChapters = useMemo(() => {
    if (scope === 'all') return CHAPTERS;
    return CHAPTERS.filter((c) => c.level === scope);
  }, [scope]);

  const scopeOptions: Array<{ id: ReaderScope; label: string }> = [
    { id: 'lvl1', label: 'רמה 1' },
    { id: 'lvl2', label: 'רמה 2' },
    { id: 'lvl3', label: 'רמה 3' },
    { id: 'ref', label: 'בדיקה ומילון' },
    { id: 'all', label: `הכול (${CHAPTERS.length})` },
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
              className="px-2 py-1.5 text-[var(--ob-text-muted)] hover:text-[var(--ob-text)] hover:bg-[var(--ob-hover)] cursor-pointer rounded-r-md"
              aria-label="הקטן כתב"
              title="הקטן כתב"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-xs font-mono tabular-nums text-[var(--ob-text)] border-x border-[var(--ob-border)]">
              {fontScale}%
            </span>
            <button
              type="button"
              onClick={() => setFontScale((s) => Math.min(130, s + 10))}
              className="px-2 py-1.5 text-[var(--ob-text-muted)] hover:text-[var(--ob-text)] hover:bg-[var(--ob-hover)] cursor-pointer rounded-l-md"
              aria-label="הגדל כתב"
              title="הגדל כתב"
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
            <span>הדפס / PDF</span>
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
            תצוגת דף רציפה · {scope === 'all' ? 'כל החוברת' : LEVELS.find((l) => l.id === scope)?.title} ·{' '}
            {visibleChapters.length} פרקים
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ob-text)] leading-tight">
            עולם המושגים של AI
          </h1>
          <p className="text-sm text-[var(--ob-text-muted)] mt-2 leading-relaxed">
            קריאה רציפה ונוחה של כל החומר, התיאוריה והדוגמאות ברצף אחד. ניתן לקפוץ לכל עמוד דרך תוכן הדף למטה.
          </p>

          {/* Compact Inline Jump Index */}
          <nav
            aria-label="תוכן עניינים לדף זה"
            className="print:hidden mt-5 pt-4 border-t border-[var(--ob-border)] flex flex-wrap gap-x-4 gap-y-2 text-xs"
          >
            {visibleChapters.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => scrollToSection(c.id)}
                className="text-[var(--ob-accent)] hover:underline cursor-pointer tabular-nums"
              >
                <span className="font-mono text-[var(--ob-text-faint)] ml-1">{c.pageNumber}.</span>
                {c.shortTitle}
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
                      <span className="font-medium text-[var(--ob-accent)]">{lvl?.title}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">עמוד {chap.pageNumber}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[var(--ob-text)] leading-snug">
                      {chap.title}
                    </h2>
                    <p className="text-sm text-[var(--ob-text-muted)] mt-1">{chap.subtitle}</p>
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
                      <span>{isDone ? 'נלמד' : 'סמן'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenNote(chap.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[var(--ob-border)] text-xs text-[var(--ob-text-muted)] hover:text-[var(--ob-text)] hover:bg-[var(--ob-hover)] cursor-pointer"
                      title="פתח פרק זה בנפרד"
                    >
                      <span>כפתק</span>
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
