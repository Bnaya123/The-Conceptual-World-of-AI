import React from 'react';
import { ArrowLeft, ArrowRight, BookOpenText, CheckCircle2, Code2, FileCode2, FileText, FolderOpen, Network, Search } from 'lucide-react';
import { CHAPTERS, GLOSSARY_ITEMS, LEVELS, OPEN_SOURCE_LANGUAGES } from '../data/bookletData';
import { CHAPTER_TEXT_EN, EXTENDED_FILE_FORMATS, LEVEL_LABELS_EN } from '../data/translationsAndFormats';
import { ChapterId, LevelId } from '../types/booklet';
import { useLanguage } from '../i18n/LanguageContext';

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
  const { isEn, t } = useLanguage();
  const totalChapters = CHAPTERS.length;
  const doneCount = CHAPTERS.filter((c) => completedChapters[c.id]).length;
  const progressPct = Math.round((doneCount / totalChapters) * 100);
  const ForwardIcon = isEn ? ArrowRight : ArrowLeft;

  const startPaths: { promptHe: string; promptEn: string; linkHe: string; linkEn: string; descHe: string; descEn: string; chapterId: ChapterId }[] = [
    {
      promptHe: 'אף פעם לא ניסיתי',
      promptEn: 'Brand new to AI',
      linkHe: '[[רמה 1: מאפס]]',
      linkEn: '[[Level 1: From Zero]]',
      descHe: 'חמישה פרקים קצרים ותרגיל של 5 דקות',
      descEn: 'Five short lessons and a 5-minute exercise',
      chapterId: 'l1-what-is-ai',
    },
    {
      promptHe: 'השתמשתי בצ׳אט',
      promptEn: 'Used chat tools',
      linkHe: '[[רמה 2: מבינים]]',
      linkEn: '[[Level 2: Understand]]',
      descHe: 'איך זה עובד, פרומפטים ועיצוב',
      descEn: 'How models work, prompting, and design workflows',
      chapterId: 'l2-theory',
    },
    {
      promptHe: 'אני רוצה לבנות',
      promptEn: 'Ready to build',
      linkHe: '[[רמה 3: בונים]]',
      linkEn: '[[Level 3: Build]]',
      descHe: 'סוכנים, MCP, Git, קוד פתוח ו־Python',
      descEn: 'Agents, MCP, Git, open source, and Python',
      chapterId: 'l3-agents',
    },
    {
      promptHe: 'שפות תכנות וקוד פתוח',
      promptEn: 'Open source languages',
      linkHe: '[[שפות קוד פתוח]]',
      linkEn: '[[Open Source Langs]]',
      descHe: '14 שפות, דוגמאות קוד חיות ורישיונות',
      descEn: '14 languages, live code snippets, and licenses',
      chapterId: 'l3-open-source',
    },
    {
      promptHe: 'פורמטי מחשב ואינטרנט',
      promptEn: 'Computer & web formats',
      linkHe: '[[פורמטים וסוגי קבצים]]',
      linkEn: '[[File Formats]]',
      descHe: `${EXTENDED_FILE_FORMATS.length} פורמטים: מסמכים, אינטרנט, מדיה, GIS ו־3D`,
      descEn: `${EXTENDED_FILE_FORMATS.length} formats: docs, web, media, GIS & 3D`,
      chapterId: 'l3-file-types',
    },
    {
      promptHe: 'יש לי מבחן',
      promptEn: 'Reviewing for an exam',
      linkHe: '[[דף העזר]]',
      linkEn: '[[Cheat Sheet]]',
      descHe: 'חיפוש מהיר בכל המושגים ו־15 שאלות בדיקה',
      descEn: 'Searchable glossary and 15 self-check questions',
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
            <strong className="text-[var(--ob-text)] font-medium">{t('סוג פתק:', 'Type:')}</strong>{' '}
            {t('מפת תוכן (MOC)', 'Map of Content (MOC)')}
          </span>
          <span>
            <strong className="text-[var(--ob-text)] font-medium">{t('פרקים:', 'Chapters:')}</strong> {totalChapters}
          </span>
          <span>
            <strong className="text-[var(--ob-text)] font-medium">{t('שפות קוד פתוח:', 'Open source langs:')}</strong>{' '}
            {OPEN_SOURCE_LANGUAGES.length}
          </span>
          <span>
            <strong className="text-[var(--ob-text)] font-medium">{t('פורמטים:', 'Formats:')}</strong>{' '}
            {EXTENDED_FILE_FORMATS.length}
          </span>
          <span>
            <strong className="text-[var(--ob-text)] font-medium">{t('התקדמות:', 'Progress:')}</strong> {doneCount}/
            {totalChapters} ({progressPct}%)
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-[2.6rem] font-bold tracking-tight text-[var(--ob-text)] leading-[1.15] pt-1">
          {t('עולם המושגים של AI', 'AI Concepts Vault')}
        </h1>

        <p className="text-[15.5px] sm:text-[17px] text-[var(--ob-text-muted)] leading-relaxed max-w-2xl">
          {t(
            'כספת ידע אינטראקטיבית ללימוד בינה מלאכותית, שפות קוד פתוח ופורמטי מחשב ואינטרנט — בשלוש רמות ברורות, עם מפת קשרים, מצב קריאה כדף ודוגמאות חיות.',
            'An interactive knowledge vault for AI, open source programming languages, and computer & web file formats — across three levels with a live graph map, continuous reader mode, and hands-on simulations.'
          )}
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('l1-what-is-ai')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--ob-accent)] hover:bg-[var(--ob-accent-hover)] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            <span>{t('התחל מרמה 1', 'Start Level 1')}</span>
            <ForwardIcon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenPageMode}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--ob-green-border)] bg-[var(--ob-green-soft)] hover:bg-[var(--ob-hover)] text-[var(--ob-green)] text-sm font-medium transition-colors cursor-pointer"
          >
            <BookOpenText className="w-4 h-4" />
            <span>{t('קריאה כדף רציף', 'Page Reader')}</span>
          </button>

          <button
            type="button"
            onClick={onOpenGraph}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--ob-accent-border)] bg-[var(--ob-accent-soft)] hover:bg-[var(--ob-hover)] text-[var(--ob-accent)] text-sm font-medium transition-colors cursor-pointer"
          >
            <Network className="w-4 h-4" />
            <span>{t('מפת קשרים', 'Graph Map')}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('l3-file-types')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface)] hover:bg-[var(--ob-hover)] text-[var(--ob-text)] text-sm font-medium transition-colors cursor-pointer"
          >
            <FileCode2 className="w-4 h-4 text-[var(--ob-blue)]" />
            <span>{t('פורמטים', 'File Formats')}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('l3-open-source')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface)] hover:bg-[var(--ob-hover)] text-[var(--ob-text)] text-sm font-medium transition-colors cursor-pointer"
          >
            <Code2 className="w-4 h-4 text-[var(--ob-accent)]" />
            <span>{t('שפות קוד פתוח', 'Open Source')}</span>
          </button>

          <button
            type="button"
            onClick={onOpenQuickSwitcher}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface-alt)] hover:bg-[var(--ob-hover)] text-[var(--ob-text-muted)] hover:text-[var(--ob-text)] text-sm transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>{t('חיפוש מהיר', 'Quick search')}</span>
            <kbd
              dir="ltr"
              className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-[var(--ob-border-strong)] bg-[var(--ob-canvas)]"
            >
              Ctrl+K
            </kbd>
          </button>
        </div>
      </section>

      {/* Where to start */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[var(--ob-text)] border-b border-[var(--ob-border)] pb-2">
          {t('איפה להתחיל?', 'Where to start?')}
        </h2>
        <div className="divide-y divide-[var(--ob-border)] rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] overflow-hidden">
          {startPaths.map((p) => (
            <button
              key={p.promptEn}
              type="button"
              onClick={() => onNavigate(p.chapterId)}
              className={`w-full px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[var(--ob-hover)] transition-colors cursor-pointer group ${
                isEn ? 'text-left' : 'text-right'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5">
                <span className="font-semibold text-sm text-[var(--ob-text)] w-48 shrink-0">
                  {isEn ? p.promptEn : p.promptHe}
                </span>
                <span className="text-sm text-[var(--ob-text-muted)] group-hover:text-[var(--ob-text)]">
                  <span className="text-[var(--ob-accent)] font-medium">{isEn ? p.linkEn : p.linkHe}</span>
                  {' — '}
                  {isEn ? p.descEn : p.descHe}
                </span>
              </div>
              <ForwardIcon className="w-3.5 h-3.5 text-[var(--ob-text-faint)] group-hover:text-[var(--ob-accent)] shrink-0" />
            </button>
          ))}
        </div>
      </section>

      {/* Vault Index */}
      <section className="space-y-4">
        <h2 className="text-base font-semibold text-[var(--ob-text)] border-b border-[var(--ob-border)] pb-2">
          {t('תוכן הכספת (Vault Index)', 'Vault Index')}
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
                    <span>{isEn ? LEVEL_LABELS_EN[lvlId].title : meta.title}</span>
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
                        className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-[var(--ob-hover)] transition-colors cursor-pointer ${
                          isEn ? 'text-left' : 'text-right'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {isDone ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--ob-green)] shrink-0" />
                          ) : (
                            <FileText className="w-3.5 h-3.5 text-[var(--ob-text-faint)] shrink-0" />
                          )}
                          <span className="text-sm text-[var(--ob-text)] truncate">
                            {isEn ? CHAPTER_TEXT_EN[chap.id].shortTitleEn : chap.shortTitle}
                          </span>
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
            className={`rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] hover:bg-[var(--ob-hover)] px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
              isEn ? 'text-left' : 'text-right'
            }`}
          >
            <div>
              <p className="text-sm font-semibold text-[var(--ob-text)]">
                {t('בדקו את עצמכם ומקורות', 'Self-Check Quiz & Sources')}
              </p>
              <p className="text-xs text-[var(--ob-text-faint)] mt-0.5">
                {t('15 שאלות חזרה עם מעקב שליטה אישי', '15 review questions with mastery tracking')}
              </p>
            </div>
            <ForwardIcon className="w-4 h-4 text-[var(--ob-text-faint)] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('ref-glossary')}
            className={`rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] hover:bg-[var(--ob-hover)] px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
              isEn ? 'text-left' : 'text-right'
            }`}
          >
            <div>
              <p className="text-sm font-semibold text-[var(--ob-text)]">
                {t('דף עזר: כל המושגים בעמוד אחד', 'Cheat Sheet: All Concepts')}
              </p>
              <p className="text-xs text-[var(--ob-text-faint)] mt-0.5">
                {t(
                  `${GLOSSARY_ITEMS.length} מושגים עם חיפוש וקישורים`,
                  `${GLOSSARY_ITEMS.length} searchable terms linked to chapters`
                )}
              </p>
            </div>
            <ForwardIcon className="w-4 h-4 text-[var(--ob-text-faint)] shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};
