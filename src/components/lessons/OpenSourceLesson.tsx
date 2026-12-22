import React, { useMemo, useState } from 'react';
import { Search, Copy, Check, Code2, Sparkles, Compass, Scale } from 'lucide-react';
import { OPEN_SOURCE_LANGUAGES, OPEN_SOURCE_LICENSES, OPEN_SOURCE_TOOLS } from '../../data/bookletData';
import { OpenSourceLanguage } from '../../types/booklet';
import { Callout } from '../SharedUI';

const CATEGORIES: Array<'הכל' | OpenSourceLanguage['category']> = [
  'הכל',
  'AI ונתונים',
  'רשת ושרת',
  'תלת־ממד ו־GIS',
  'מערכות וביצועים',
  'אוטומציה',
];

const GOALS = [
  {
    id: 'design',
    label: 'סקריפטים ל־Rhino, Blender ו־QGIS',
    recommend: 'Python (וגם C# לתוספי Grasshopper)',
    reason: 'Python מוטמעת כמעט בכל כלי תכנון ומיפוי פתוח, ויש לה המון דוגמאות מוכנות.',
    filterCat: 'תלת־ממד ו־GIS' as const,
  },
  {
    id: 'web',
    label: 'אתר או אפליקציה אינטראקטיבית',
    recommend: 'JavaScript / TypeScript (או Dart ל־Flutter)',
    reason: 'JavaScript ו־TypeScript רצות בכל דפדפן, ומעולות לבניית תיק עבודות, מפות אינטרנט וכלים.',
    filterCat: 'רשת ושרת' as const,
  },
  {
    id: 'ai',
    label: 'עבודה עם AI, נתונים ומחקר',
    recommend: 'Python, SQL ו־R',
    reason: 'Python מובילה ב־AI, R מצוינת לסטטיסטיקה אקולוגית, ו־SQL מסננת מאגרי נתונים גדולים.',
    filterCat: 'AI ונתונים' as const,
  },
  {
    id: 'perf',
    label: 'כלים מהירים במיוחד ותשתיות',
    recommend: 'Rust, Go או C++',
    reason: 'כשהקוד צריך לרוץ מהר מאוד על מיליוני אובייקטים או לשרת אלפי משתמשים בו־זמנית.',
    filterCat: 'מערכות וביצועים' as const,
  },
  {
    id: 'auto',
    label: 'אוטומציה של תיקיות וקבצים',
    recommend: 'Bash ו־Lua',
    reason: 'פקודות קצרות שמחליפות עבודת ידני של שעות ומסדרות קבצים במכה אחת.',
    filterCat: 'אוטומציה' as const,
  },
];

export const LessonOpenSource: React.FC = () => {
  const [category, setCategory] = useState<'הכל' | OpenSourceLanguage['category']>('הכל');
  const [query, setQuery] = useState('');
  const [selectedLangId, setSelectedLangId] = useState<string>('python');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedGoal, setSelectedGoal] = useState<string>('design');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OPEN_SOURCE_LANGUAGES.filter((lang) => {
      const catOk = category === 'הכל' || lang.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        lang.name.toLowerCase().includes(q) ||
        lang.tagline.toLowerCase().includes(q) ||
        lang.usedFor.toLowerCase().includes(q) ||
        lang.ecosystem.some((e) => e.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const activeLang =
    OPEN_SOURCE_LANGUAGES.find((l) => l.id === selectedLangId) || filtered[0] || OPEN_SOURCE_LANGUAGES[0];

  const activeGoal = GOALS.find((g) => g.id === selectedGoal) || GOALS[0];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="space-y-9">
      <p className="text-[16px] leading-relaxed text-[var(--ob-text)] max-w-2xl">
        <strong>קוד פתוח (Open Source)</strong> אומר שקוד המקור של השפה או התוכנה פתוח לעיון, ללמידה, לשינוי ולשיתוף.
        בזכותו תוכנות כמו Linux, Python, Git, Blender ו־QGIS חינמיות, שקופות ונשענות על קהילה עולמית — וגם כלי AI מכירים
        אותן לעומק.
      </p>

      {/* Interactive Goal Picker */}
      <section className="rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] p-5 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ob-text)]">
          <Compass className="w-4 h-4 text-[var(--ob-accent)]" />
          <span>איזו שפת קוד פתוח מתאימה למטרה שלי?</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {GOALS.map((g) => {
            const active = selectedGoal === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setSelectedGoal(g.id);
                  setCategory(g.filterCat);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--ob-accent-soft)] border-[var(--ob-accent-border)] text-[var(--ob-accent)]'
                    : 'bg-[var(--ob-surface-alt)] border-[var(--ob-border)] text-[var(--ob-text-muted)] hover:text-[var(--ob-text)] hover:bg-[var(--ob-hover)]'
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-lg bg-[var(--ob-surface-alt)] border border-[var(--ob-border)] px-4 py-3 text-sm">
          <p className="font-semibold text-[var(--ob-text)]">
            המלצה: <span className="text-[var(--ob-accent)]">{activeGoal.recommend}</span>
          </p>
          <p className="text-[var(--ob-text-muted)] mt-1 leading-relaxed">{activeGoal.reason}</p>
        </div>
      </section>

      {/* Filter & Search Bar for 14 Open Source Languages */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[var(--ob-accent)]" />
            <h2 className="text-lg font-bold text-[var(--ob-text)]">
              ספריית שפות קוד פתוח ({filtered.length})
            </h2>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[var(--ob-text-faint)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="חפשו שפה או כלי (למשל Rust, QGIS)..."
              className="w-full rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface-alt)] pr-9 pl-3 py-1.5 text-xs text-[var(--ob-text)] placeholder:text-[var(--ob-text-faint)] focus:border-[var(--ob-accent)]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                category === c
                  ? 'bg-[var(--ob-text)] text-[var(--ob-canvas)] border-[var(--ob-text)]'
                  : 'bg-transparent border-[var(--ob-border)] text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Obsidian Master-Detail Split: Language Notes List + Focused Note Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)] gap-4 items-start">
          {/* Languages List */}
          <div className="rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] divide-y divide-[var(--ob-border)] overflow-hidden max-h-[520px] overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="p-6 text-center text-xs text-[var(--ob-text-faint)]">
                לא נמצאו שפות מתאימות לחיפוש.
              </div>
            ) : (
              filtered.map((lang) => {
                const isSelected = activeLang.id === lang.id;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => setSelectedLangId(lang.id)}
                    className={`w-full text-right px-4 py-3 transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-[var(--ob-accent-soft)] text-[var(--ob-text)]'
                        : 'hover:bg-[var(--ob-hover)] text-[var(--ob-text)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        dir="ltr"
                        className={`block font-mono font-semibold text-sm ${
                          isSelected ? 'text-[var(--ob-accent)]' : 'text-[var(--ob-text)]'
                        }`}
                      >
                        {lang.name}
                      </span>
                      <span className="block text-xs text-[var(--ob-text-faint)] truncate mt-0.5">
                        {lang.category} · {lang.difficulty}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Selected Language Detail Note */}
          {activeLang && (
            <div className="rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] p-5 sm:p-6 space-y-5">
              <div className="border-b border-[var(--ob-border)] pb-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ob-text-faint)] mb-1.5">
                  <span>{activeLang.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>רמת כניסה: {activeLang.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  <span dir="ltr">{activeLang.license}</span>
                </div>
                <h3 dir="ltr" className="text-2xl font-mono font-bold text-[var(--ob-text)] text-right">
                  {activeLang.name}
                </h3>
                <p className="text-sm text-[var(--ob-text-muted)] mt-1">{activeLang.tagline}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs font-semibold text-[var(--ob-accent)] mb-1">למה משמשת</p>
                  <p className="text-[var(--ob-text)] leading-relaxed">{activeLang.usedFor}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--ob-green)] mb-1">למה כדאי להכיר</p>
                  <p className="text-[var(--ob-text-muted)] leading-relaxed">{activeLang.whyLearn}</p>
                </div>
              </div>

              {/* Code Preview */}
              <div className="rounded-lg border border-[var(--ob-border)] bg-[var(--ob-code-bg)] overflow-hidden">
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-[var(--ob-border)] text-xs">
                  <span dir="ltr" className="font-mono text-[var(--ob-text-muted)]">
                    {activeLang.sampleTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeLang.id, activeLang.sampleCode)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[var(--ob-border)] bg-[var(--ob-surface)] text-[var(--ob-text)] hover:bg-[var(--ob-hover)] transition-colors cursor-pointer"
                  >
                    {copiedId === activeLang.id ? (
                      <>
                        <Check className="w-3 h-3 text-[var(--ob-green)]" />
                        <span>הועתק</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>העתק</span>
                      </>
                    )}
                  </button>
                </div>
                <pre
                  dir="ltr"
                  className="p-4 text-[13px] leading-relaxed font-mono text-[var(--ob-text)] overflow-x-auto text-left whitespace-pre"
                >
                  {activeLang.sampleCode}
                </pre>
              </div>

              {/* Ecosystem quiet inline list */}
              <div className="pt-1 text-xs text-[var(--ob-text-muted)]">
                <span className="font-semibold text-[var(--ob-text)] ml-2">ספריות וכלים בולטים:</span>
                <span dir="ltr">{activeLang.ecosystem.join('  ·  ')}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Open Source Licenses Table */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-[var(--ob-accent)]" />
          <h2 className="text-lg font-bold text-[var(--ob-text)]">רישיונות קוד פתוח שכדאי להכיר</h2>
        </div>
        <div className="overflow-x-auto rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)]">
          <table className="w-full text-right border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--ob-border)] bg-[var(--ob-surface-alt)] text-xs font-semibold text-[var(--ob-text-muted)]">
                <th className="py-3 px-4">רישיון</th>
                <th className="py-3 px-4">אופי</th>
                <th className="py-3 px-4">שימוש מסחרי</th>
                <th className="py-3 px-4">חובה לשתף שינויים?</th>
                <th className="py-3 px-4">הערה</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ob-border)]">
              {OPEN_SOURCE_LICENSES.map((lic) => (
                <tr key={lic.name}>
                  <td dir="ltr" className="py-3 px-4 font-mono font-bold text-[var(--ob-accent)] whitespace-nowrap text-right">
                    {lic.name}
                  </td>
                  <td className="py-3 px-4 text-[var(--ob-text)]">{lic.summary}</td>
                  <td className="py-3 px-4 text-[var(--ob-green)] font-medium">{lic.canUseCommercial}</td>
                  <td className="py-3 px-4 text-[var(--ob-text-muted)]">{lic.mustShareChanges}</td>
                  <td className="py-3 px-4 text-xs text-[var(--ob-text-muted)]">{lic.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Open Source Tools Ecosystem */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[var(--ob-accent)]" />
          <h2 className="text-lg font-bold text-[var(--ob-text)]">אקוסיסטם כלים חופשיים לעיצוב, נוף ופיתוח</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {OPEN_SOURCE_TOOLS.map((tool) => (
            <div
              key={tool.name}
              className="rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] p-4"
            >
              <p dir="ltr" className="font-mono font-bold text-sm text-[var(--ob-text)] text-right">
                {tool.name}
              </p>
              <p className="text-xs font-medium text-[var(--ob-accent)] mt-0.5">{tool.role}</p>
              <p className="text-xs text-[var(--ob-text-muted)] mt-1.5 leading-relaxed">{tool.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Callout tone="lvl3" title="איך מתחילים בלי ללכת לאיבוד?">
        אין צורך ללמוד 14 שפות. מתחילים בשפה אחת (לרוב Python או JavaScript), לומדים לזהות משתנה, תנאי, לולאה ופונקציה —
        ואת השאר מתרגמים בקלות בעזרת AI כשפרויקט דורש שפה אחרת.
      </Callout>
    </div>
  );
};
