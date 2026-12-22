import React from 'react';
import { ArrowLeft, BookOpenText, CheckCircle2, Code2, FileText, FolderOpen, Network, Search } from 'lucide-react';
import { CHAPTERS, GLOSSARY_ITEMS, LEVELS, OPEN_SOURCE_LANGUAGES } from '../data/bookletData';
import { ChapterId, LevelId } from '../types/booklet';

interface HomeViewProps {
  completedChapters: Record<string, boolean>;
  onNavigate: (id: ChapterId) => void;
  onOpenGraph: () => void;
  onOpenPageMode: () => void;
  onOpenQuickSwitcher: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  completedChapters,
  onNavigate,
  onOpenGraph,
  onOpenPageMode,
  onOpenQuickSwitcher,
}) => {
  const totalChapters = CHAPTERS.length;
  const doneCount = CHAPTERS.filter((c) => completedChapters[c.id]).length;
  const progressPct = Math.round((doneCount / totalChapters) * 100);

  const startPaths: { prompt: string; target: string; chapterId: ChapterId }[] = [
    {
      prompt: 'אף פעם לא ניסיתי',
      target: '[[רמה 1: מאפס]] — חמישה פרקים קצרים ותרגיל של 5 דקות',
      chapterId: 'l1-what-is-ai',
    },
    {
      prompt: 'השתמשתי בצ׳אט',
      target: '[[רמה 2: מבינים]] — איך זה עובד, פרומפטים ועיצוב',
      chapterId: 'l2-theory',
    },
    {
      prompt: 'אני רוצה לבנות',
      target: '[[רמה 3: בונים]] — סוכנים, MCP, Git, קוד פתוח ו־Python',
      chapterId: 'l3-agents',
    },
    {
      prompt: 'שפות תכנות וקוד פתוח',
      target: '[[שפות קוד פתוח]] — 14 שפות, דוגמאות קוד חיות ורישיונות',
      chapterId: 'l3-open-source',
    },
    {
      prompt: 'יש לי מבחן',
      target: '[[דף העזר]] — חיפוש מהיר בכל המושגים ו־15 שאלות בדיקה',
      chapterId: 'ref-glossary',
    },
  ];

  const mainLevels: Exclude<LevelId, 'overview' | 'ref'>[] = ['lvl1', 'lvl2', 'lvl3'];

  return (
    <div className="space-y-10 pb-8">
      {/* Obsidian-style Frontmatter / Note Header */}
      <section className="space-y-4">
        <div className="rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface-alt)] px-4 py-3 text-xs text-[var(--ob-text-muted)] flex flex-wrap items-center gap-x-5 gap-y-1.5 tabular-nums">
          <span>
            <strong className="text-[var(--ob-text)] font-medium">סוג פתק:</strong> מפת תוכן (MOC)
          </span>
          <span>
            <strong className="text-[var(--ob-text)] font-medium">פרקים:</strong> {totalChapters}
          </span>
          <span>
            <strong className="text-[var(--ob-text)] font-medium">שפות קוד פתוח:</strong> {OPEN_SOURCE_LANGUAGES.length}
          </span>
          <span>
            <strong className="text-[var(--ob-text)] font-medium">מושגים במילון:</strong> {GLOSSARY_ITEMS.length}
          </span>
          <span>
            <strong className="text-[var(--ob-text)] font-medium">התקדמות:</strong> {doneCount}/{totalChapters} ({progressPct}%)
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-[2.6rem] font-bold tracking-tight text-[var(--ob-text)] leading-[1.15] pt-1">
          עולם המושגים של AI
        </h1>

        <p className="text-[15.5px] sm:text-[17px] text-[var(--ob-text-muted)] leading-relaxed max-w-2xl">
          כספת ידע אינטראקטיבית ללימוד בינה מלאכותית ושפות קוד פתוח — בשלוש רמות ברורות, עם הדמיות חיות, דוגמאות קוד
          ואיתור מהיר של כל מושג.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('l1-what-is-ai')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--ob-accent)] hover:bg-[var(--ob-accent-hover)] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            <span>התחל מרמה 1</span>
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenPageMode}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--ob-green-border)] bg-[var(--ob-green-soft)] hover:bg-[var(--ob-hover)] text-[var(--ob-green)] text-sm font-medium transition-colors cursor-pointer"
          >
            <BookOpenText className="w-4 h-4" />
            <span>קריאה כדף רציף</span>
          </button>

          <button
            type="button"
            onClick={onOpenGraph}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--ob-accent-border)] bg-[var(--ob-accent-soft)] hover:bg-[var(--ob-hover)] text-[var(--ob-accent)] text-sm font-medium transition-colors cursor-pointer"
          >
            <Network className="w-4 h-4" />
            <span>מפת קשרים</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('l3-open-source')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface)] hover:bg-[var(--ob-hover)] text-[var(--ob-text)] text-sm font-medium transition-colors cursor-pointer"
          >
            <Code2 className="w-4 h-4 text-[var(--ob-accent)]" />
            <span>שפות קוד פתוח</span>
          </button>

          <button
            type="button"
            onClick={onOpenQuickSwitcher}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface-alt)] hover:bg-[var(--ob-hover)] text-[var(--ob-text-muted)] hover:text-[var(--ob-text)] text-sm transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>חיפוש מהיר</span>
            <kbd dir="ltr" className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-[var(--ob-border-strong)] bg-[var(--ob-canvas)]">
              Ctrl+K
            </kbd>
          </button>
        </div>
      </section>

      {/* Where to start — clean wiki-link list */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[var(--ob-text)] border-b border-[var(--ob-border)] pb-2">
          איפה להתחיל?
        </h2>
        <div className="divide-y divide-[var(--ob-border)] rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] overflow-hidden">
          {startPaths.map((p) => (
            <button
              key={p.prompt}
              type="button"
              onClick={() => onNavigate(p.chapterId)}
              className="w-full text-right px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[var(--ob-hover)] transition-colors cursor-pointer group"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                <span className="font-semibold text-sm text-[var(--ob-text)] w-44 shrink-0">{p.prompt}</span>
                <span className="text-sm text-[var(--ob-text-muted)] group-hover:text-[var(--ob-text)]">
                  {p.target.split('—')[0].includes('[[') ? (
                    <>
                      <span className="text-[var(--ob-accent)] font-medium">{p.target.split('—')[0].trim()}</span>
                      {p.target.includes('—') ? ` — ${p.target.split('—')[1].trim()}` : ''}
                    </>
                  ) : (
                    p.target
                  )}
                </span>
              </div>
              <ArrowLeft className="w-3.5 h-3.5 text-[var(--ob-text-faint)] group-hover:text-[var(--ob-accent)] shrink-0 transition-transform group-hover:-translate-x-0.5" />
            </button>
          ))}
        </div>
      </section>

      {/* Clean Folder-style Vault Index */}
      <section className="space-y-4">
        <h2 className="text-base font-semibold text-[var(--ob-text)] border-b border-[var(--ob-border)] pb-2">
          תוכן הכספת (Vault Index)
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
          {mainLevels.map((lvlId) => {
            const meta = LEVELS.find((l) => l.id === lvlId)!;
            const lvlChapters = CHAPTERS.filter((c) => c.level === lvlId);
            const lvlDone = lvlChapters.filter((c) => completedChapters[c.id]).length;

            return (
              <div
                key={lvlId}
                className="rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] overflow-hidden"
              >
                <div className="px-4 py-3 bg-[var(--ob-surface-alt)] border-b border-[var(--ob-border)] flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-semibold text-[var(--ob-text)]">
                    <FolderOpen className="w-4 h-4 text-[var(--ob-accent)] shrink-0" />
                    <span>{meta.title}</span>
                  </span>
                  <span className="text-xs font-mono text-[var(--ob-text-faint)] tabular-nums">
                    {lvlDone}/{lvlChapters.length}
                  </span>
                </div>

                <div className="divide-y divide-[var(--ob-border)]">
                  {lvlChapters.map((chap) => {
                    const isDone = !!completedChapters[chap.id];
                    return (
                      <button
                        key={chap.id}
                        type="button"
                        onClick={() => onNavigate(chap.id)}
                        className="w-full px-4 py-2.5 text-right flex items-center justify-between gap-3 hover:bg-[var(--ob-hover)] transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {isDone ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--ob-green)] shrink-0" />
                          ) : (
                            <FileText className="w-3.5 h-3.5 text-[var(--ob-text-faint)] shrink-0" />
                          )}
                          <span className="text-sm text-[var(--ob-text)] truncate">{chap.shortTitle}</span>
                        </span>
                        <span className="text-[11px] font-mono text-[var(--ob-text-faint)] tabular-nums shrink-0">
                          {chap.pageNumber}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Reference Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('ref-quiz')}
            className="rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] hover:bg-[var(--ob-hover)] px-4 py-3.5 text-right flex items-center justify-between gap-3 cursor-pointer transition-colors"
          >
            <div>
              <p className="text-sm font-semibold text-[var(--ob-text)]">בדקו את עצמכם ומקורות</p>
              <p className="text-xs text-[var(--ob-text-faint)] mt-0.5">15 שאלות חזרה עם מעקב שליטה אישי</p>
            </div>
            <ArrowLeft className="w-4 h-4 text-[var(--ob-text-faint)] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('ref-glossary')}
            className="rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] hover:bg-[var(--ob-hover)] px-4 py-3.5 text-right flex items-center justify-between gap-3 cursor-pointer transition-colors"
          >
            <div>
              <p className="text-sm font-semibold text-[var(--ob-text)]">דף עזר: כל המושגים בעמוד אחד</p>
              <p className="text-xs text-[var(--ob-text-faint)] mt-0.5">{GLOSSARY_ITEMS.length} מושגים עם חיפוש וקישורים</p>
            </div>
            <ArrowLeft className="w-4 h-4 text-[var(--ob-text-faint)] shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};
