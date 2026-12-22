import React, { useMemo, useState } from 'react';
import { Check, Eye, EyeOff, RotateCcw, Search, ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { GLOSSARY_ITEMS, QUIZ_ITEMS, SOURCES_LIST, getChapterMeta } from '../../data/bookletData';
import { useLanguage } from '../../i18n/LanguageContext';
import { ChapterId, GlossaryItem } from '../../types/booklet';

/* ── Page 25: בדקו את עצמכם ומקורות ── */
interface QuizViewProps {
  quizStatus: Record<string, 'known' | 'review'>;
  onSetQuizStatus: (id: string, status: 'known' | 'review' | null) => void;
  onResetQuiz: () => void;
  onNavigate: (id: ChapterId) => void;
}

export const ReferenceQuizView: React.FC<QuizViewProps> = ({
  quizStatus,
  onSetQuizStatus,
  onResetQuiz,
  onNavigate,
}) => {
  const [groupFilter, setGroupFilter] = useState<'all' | 'lvl1' | 'lvl23' | 'review'>('all');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const visibleItems = useMemo(() => {
    if (groupFilter === 'review') {
      return QUIZ_ITEMS.filter((q) => quizStatus[q.id] === 'review');
    }
    if (groupFilter === 'all') return QUIZ_ITEMS;
    return QUIZ_ITEMS.filter((q) => q.levelGroup === groupFilter);
  }, [groupFilter, quizStatus]);

  const knownCount = QUIZ_ITEMS.filter((q) => quizStatus[q.id] === 'known').length;
  const reviewCount = QUIZ_ITEMS.filter((q) => quizStatus[q.id] === 'review').length;

  const revealAll = () => {
    const next: Record<string, boolean> = {};
    visibleItems.forEach((q) => (next[q.id] = true));
    setRevealed(next);
  };

  return (
    <div className="space-y-8">
      {/* Progress strip */}
      <div className="rounded-2xl border border-[#DCD8CE] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#1F2421]">
            מעקב שליטה אישי:{' '}
            <span className="font-mono text-[#2F5D46] tabular-nums">{knownCount}</span> ידעתי ·{' '}
            <span className="font-mono text-[#A45322] tabular-nums">{reviewCount}</span> לחזרה · מתוך{' '}
            <span className="font-mono tabular-nums">{QUIZ_ITEMS.length}</span> שאלות
          </p>
          <div className="w-full sm:w-80 h-2 rounded-full bg-[#ECE9E1] overflow-hidden">
            <div
              className="h-full bg-[#2F5D46] transition-all duration-300"
              style={{ width: `${(knownCount / QUIZ_ITEMS.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={revealAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD8CE] bg-white text-xs font-medium text-[#1F2421] hover:bg-[#F2EFE8] cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>חשוף הכול</span>
          </button>
          <button
            type="button"
            onClick={() => setRevealed({})}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD8CE] bg-white text-xs font-medium text-[#1F2421] hover:bg-[#F2EFE8] cursor-pointer"
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>הסתר תשובות</span>
          </button>
          {(knownCount > 0 || reviewCount > 0) && (
            <button
              type="button"
              onClick={onResetQuiz}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD8CE] bg-white text-xs font-medium text-[#6B3212] hover:bg-[#FDF4ED] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>אפס סימונים</span>
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#ECE9E1] border border-[#DCD8CE] rounded-xl w-fit">
        {[
          { id: 'all', label: `הכול (${QUIZ_ITEMS.length})` },
          { id: 'lvl1', label: 'רמה 1 (3)' },
          { id: 'lvl23', label: 'רמות 2 ו־3 (12)' },
          { id: 'review', label: `לחזרה (${reviewCount})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setGroupFilter(tab.id as typeof groupFilter)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
              groupFilter === tab.id ? 'bg-white text-[#1F2421] shadow-sm' : 'text-[#525B56] hover:text-[#1F2421]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Questions */}
      {visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-[#DCD8CE] bg-white p-10 text-center text-sm text-[#525B56]">
          אין שאלות שסומנו לחזרה. עבודה מצוינת!
        </div>
      ) : (
        <div className="space-y-3">
          {visibleItems.map((q) => {
            const isOpen = !!revealed[q.id];
            const status = quizStatus[q.id];
            const chapter = getChapterMeta(q.chapterId);
            return (
              <div
                key={q.id}
                className={`rounded-2xl border p-5 transition-colors ${
                  status === 'known'
                    ? 'bg-[#EDF3F0]/55 border-[#C4D7CA]'
                    : status === 'review'
                    ? 'bg-[#FDF4ED]/70 border-[#E6C9B2]'
                    : 'bg-white border-[#DCD8CE]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-medium text-[#6B736E] block mb-1">
                      {q.levelGroup === 'lvl1' ? 'רמה 1' : 'רמות 2 ו־3'} · שאלה {q.number}
                    </span>
                    <h3 className="text-base font-bold text-[#1F2421]">{q.question}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setRevealed((p) => ({ ...p, [q.id]: !p[q.id] }))}
                    className="px-3 py-1.5 rounded-lg border border-[#DCD8CE] bg-white text-xs font-medium text-[#1F2421] hover:bg-[#F2EFE8] cursor-pointer shrink-0"
                  >
                    {isOpen ? 'הסתר תשובה' : 'הצג תשובה'}
                  </button>
                </div>

                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-[#E3E0D8] space-y-3">
                    <p className="text-[15px] text-[#1F2421] leading-relaxed">
                      <strong className="text-[#2F5D46]">תשובה: </strong>
                      {q.answer}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSetQuizStatus(q.id, status === 'known' ? null : 'known')}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                            status === 'known'
                              ? 'bg-[#2F5D46] border-[#2F5D46] text-white'
                              : 'bg-white border-[#C9D8CE] text-[#224735] hover:bg-[#EDF3F0]'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>ידעתי</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onSetQuizStatus(q.id, status === 'review' ? null : 'review')}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                            status === 'review'
                              ? 'bg-[#A45322] border-[#A45322] text-white'
                              : 'bg-white border-[#E6CEBE] text-[#6B3212] hover:bg-[#F8EFE9]'
                          }`}
                        >
                          <span>צריך לחזור</span>
                        </button>
                      </div>

                      {chapter && (
                        <button
                          type="button"
                          onClick={() => onNavigate(chapter.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#2B4660] hover:underline cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>חזרה לפרק: {chapter.shortTitle}</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Sources */}
      <section className="rounded-2xl border border-[#DCD8CE] bg-white p-6">
        <h2 className="text-lg font-bold text-[#1F2421] mb-3">מקורות</h2>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {SOURCES_LIST.map((src) => (
            <a
              key={src.label}
              href={src.url}
              target="_blank"
              rel="noreferrer"
              className="text-[#2B4660] hover:underline"
            >
              {src.label}
            </a>
          ))}
        </div>
        <p className="text-xs text-[#6B736E] mt-3">הסברי היסוד הם ידע כללי בתחום.</p>
      </section>
    </div>
  );
};

/* ── Page 26: דף עזר — כל המושגים בעמוד אחד ── */
const GLOSSARY_CATEGORIES: Array<'הכל' | GlossaryItem['category']> = [
  'הכל',
  'מודלים',
  'תמונה ווידאו',
  'סוכנים וחיבורים',
  'תלת־ממד',
  'אתר',
  'קוד וגרסאות',
  'קוד פתוח ושפות',
  'סביבות AI',
];

const GLOSSARY_CAT_EN: Record<'הכל' | GlossaryItem['category'], string> = {
  'הכל': 'All',
  'מודלים': 'Models',
  'תמונה ווידאו': 'Image & Video',
  'סוכנים וחיבורים': 'Agents & MCP',
  'תלת־ממד': '3D & CAD',
  'אתר': 'Web',
  'קוד וגרסאות': 'Code & Git',
  'קוד פתוח ושפות': 'Open Source & Languages',
  'סביבות AI': 'AI Environments',
};

export const ReferenceGlossaryView: React.FC<{ onNavigate: (id: ChapterId) => void }> = ({ onNavigate }) => {
  const { isEn, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'הכל' | GlossaryItem['category']>('הכל');
  const JumpIcon = isEn ? ArrowRight : ArrowLeft;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((item) => {
      const catMatch = category === 'הכל' || item.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        GLOSSARY_CAT_EN[item.category].toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const grouped = useMemo(() => {
    const map = new Map<GlossaryItem['category'], GlossaryItem[]>();
    filtered.forEach((item) => {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className="space-y-6" dir={isEn ? 'ltr' : 'rtl'}>
      {/* Search + Filters */}
      <div className="rounded-2xl border border-[#DCD8CE] bg-white p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search
            className={`w-4 h-4 text-[#6B736E] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
              isEn ? 'left-3.5' : 'right-3.5'
            }`}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(
              'חפשו מושג בעברית או באנגלית (למשל: MCP, טוקן, Commit, WebP)...',
              'Search terms in Hebrew or English (e.g., MCP, PDF, WebP, Commit)...'
            )}
            className={`w-full rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] py-2.5 text-sm text-[#1F2421] placeholder:text-[#7B827E] focus:bg-white focus:border-[#2F5D46] ${
              isEn ? 'pl-10 pr-4' : 'pr-10 pl-4'
            }`}
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {GLOSSARY_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                category === c
                  ? 'bg-[#2F3431] border-[#2F3431] text-white'
                  : 'bg-[#F7F6F2] border-[#DCD8CE] text-[#4A524D] hover:bg-[#ECE9E1]'
              }`}
            >
              {isEn ? GLOSSARY_CAT_EN[c] : c}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-xs text-[#6B736E] tabular-nums">
        {t(
          `מציג ${filtered.length} מושגים מתוך ${GLOSSARY_ITEMS.length}`,
          `Showing ${filtered.length} of ${GLOSSARY_ITEMS.length} terms`
        )}
      </p>

      {/* Grouped Term Lists */}
      {grouped.length === 0 ? (
        <div className="rounded-2xl border border-[#DCD8CE] bg-white p-10 text-center text-sm text-[#525B56]">
          {t(
            `לא נמצאו מושגים התואמים לחיפוש ״${query}״.`,
            `No glossary terms match "${query}".`
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {grouped.map(([catName, items]) => (
            <div key={catName} className="rounded-2xl border border-[#DCD8CE] bg-white overflow-hidden">
              <div className="px-5 py-3 bg-[#F7F6F2] border-b border-[#E3E0D8] flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#1F2421]">
                  {isEn ? GLOSSARY_CAT_EN[catName] : catName}
                </h2>
                <span className="text-xs text-[#6B736E] tabular-nums">{items.length}</span>
              </div>
              <div className="divide-y divide-[#ECE9E1]">
                {items.map((item) => {
                  const chap = getChapterMeta(item.chapterId);
                  return (
                    <div key={item.id} className="px-5 py-3 flex items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors">
                      <div className="min-w-0" dir={isEn && !item.isLtrTerm ? 'rtl' : item.isLtrTerm ? 'ltr' : 'rtl'}>
                        <span
                          dir={item.isLtrTerm ? 'ltr' : 'rtl'}
                          className={`font-bold text-sm text-[#1F2421] inline-block ${item.isLtrTerm ? 'font-mono' : ''}`}
                        >
                          {item.term}
                        </span>
                        <span className="text-[#8B928E] mx-2">—</span>
                        <span className="text-sm text-[#4A524D]" dir="rtl">
                          {item.definition}
                        </span>
                      </div>
                      {chap && (
                        <button
                          type="button"
                          onClick={() => onNavigate(chap.id)}
                          title={t(`עבור לפרק: ${chap.shortTitle}`, `Open chapter: ${chap.shortTitle}`)}
                          className="shrink-0 inline-flex items-center gap-1 text-xs font-medium text-[#2F5D46] hover:underline cursor-pointer"
                        >
                          <span>{t(`עמ׳ ${chap.pageNumber}`, `p. ${chap.pageNumber}`)}</span>
                          <JumpIcon className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
