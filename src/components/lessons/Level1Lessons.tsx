import React, { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, AlertTriangle, RotateCcw } from 'lucide-react';
import { Callout, CopyButton, useStoredState } from '../SharedUI';
import { LEVEL1_TEN_CONCEPTS, NOA_STORY_STEPS, QUIZ_ITEMS } from '../../data/bookletData';
import { ChapterId } from '../../types/booklet';

/* ── Page 2: מה זה בכלל AI? ── */
export const LessonWhatIsAI: React.FC = () => {
  const [compareMode, setCompareMode] = useState<'both' | 'good' | 'bad'>('both');

  const rows = [
    { action: 'להסביר', good: 'נושא קשה במילים פשוטות', bad: 'נתון מדויק בלי מקור' },
    { action: 'להציע', good: 'עשרה רעיונות בדקה', bad: 'לדעת מה נכון למקום שלכם' },
    { action: 'לנסח', good: 'מכתב, סיכום, כותרת', bad: 'לדעת מה אתם באמת חושבים' },
    { action: 'לסדר', good: 'הערות מבולגנות לטבלה', bad: 'לזהות מה שכחתם לספר לו' },
  ];

  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed max-w-2xl">
        AI (בינה מלאכותית) הוא תוכנה שלמדה מהמון דוגמאות, ולכן יודעת לכתוב, לצייר ולענות. לא צריך לדעת לתכנת כדי
        להשתמש בה. כותבים לה כמו שכותבים הודעה לאדם.
      </p>

      {/* Already used it */}
      <section>
        <h2 className="text-xl font-bold text-[#1F2421] mb-4">כבר השתמשתם בזה</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { title: 'המקלדת בטלפון', desc: 'מציעה את המילה הבאה, כי ראתה הרבה משפטים' },
            { title: 'חיפוש בגלריה', desc: 'מוצא ״כלב״ או ״ים״ בלי שסימנתם את התמונות' },
            { title: 'ניווט', desc: 'מעריך מתי תגיעו לפי נסיעות קודמות' },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-[#DCD8CE] bg-white p-5">
              <h3 className="text-base font-semibold text-[#1F2421] mb-1.5">{item.title}</h3>
              <p className="text-sm text-[#4F5852] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI vs Search */}
      <section className="rounded-2xl border border-[#DCD8CE] bg-white p-6">
        <h2 className="text-xl font-bold text-[#1F2421] mb-4">מה ההבדל בין AI לחיפוש באינטרנט?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#F7F6F2] border border-[#E3E0D8] p-4">
            <p className="text-sm font-semibold text-[#1F2421] mb-1">חיפוש באינטרנט</p>
            <p className="text-sm text-[#4A524D] leading-relaxed">מוצא דף שמישהו כתב. אתם רואים מי המקור ופותחים אותו בעצמכם.</p>
          </div>
          <div className="rounded-xl bg-[#EDF3F0] border border-[#C9D8CE] p-4">
            <p className="text-sm font-semibold text-[#224735] mb-1">שיחה עם AI</p>
            <p className="text-sm text-[#2C4739] leading-relaxed">
              כותב תשובה חדשה בשבילכם. זה נוח, כי התשובה מתאימה לשאלה. זה גם מסוכן, כי לפעמים היא שגויה ונשמעת בטוחה.
            </p>
          </div>
        </div>
      </section>

      {/* Good vs Not reliable table with interactive filter */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-xl font-bold text-[#1F2421]">במה הוא טוב ובמה לא</h2>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#ECE9E1] border border-[#DCD8CE]">
            {[
              { id: 'both', label: 'הכול' },
              { id: 'good', label: 'עובד טוב' },
              { id: 'bad', label: 'לא לסמוך עליו' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCompareMode(tab.id as 'both' | 'good' | 'bad')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  compareMode === tab.id ? 'bg-white text-[#1F2421] shadow-sm' : 'text-[#525B56] hover:text-[#1F2421]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#DCD8CE] bg-white">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-[#E3E0D8] bg-[#F7F6F2] text-xs font-semibold text-[#525B56]">
                <th className="py-3 px-4 w-28">פעולה</th>
                {(compareMode === 'both' || compareMode === 'good') && (
                  <th className="py-3 px-4 text-[#2F5D46]">עובד טוב</th>
                )}
                {(compareMode === 'both' || compareMode === 'bad') && (
                  <th className="py-3 px-4 text-[#87431A]">לא לסמוך עליו</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE9E1] text-sm">
              {rows.map((r) => (
                <tr key={r.action}>
                  <td className="py-3.5 px-4 font-semibold text-[#1F2421]">{r.action}</td>
                  {(compareMode === 'both' || compareMode === 'good') && (
                    <td className="py-3.5 px-4 text-[#284737]">{r.good}</td>
                  )}
                  {(compareMode === 'both' || compareMode === 'bad') && (
                    <td className="py-3.5 px-4 text-[#6B3212]">{r.bad}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Callout tone="lvl1" title="המשפט שכדאי לזכור">
        AI הוא עוזר מהיר שקרא המון, אבל לא היה אצלכם בגינה. אתם מחליטים.
      </Callout>
    </div>
  );
};

/* ── Page 3: התרגיל הראשון: 5 דקות ── */
export const LessonFirstExercise: React.FC = () => {
  const [checked, setChecked] = useStoredState<Record<number, boolean>>('ai_booklet_ex1_v1', {});
  const [showAnatomy, setShowAnatomy] = useState(true);

  const prompt1 = 'תן לי רעיונות לגינה.';
  const prompt2 =
    'יש לי מרפסת של 6 מטרים רבועים, עם שמש רק בבוקר. אני שוכח להשקות. הצע 5 צמחים שקל לגדל, במשפט אחד לכל צמח. אם חסר לך מידע, שאל אותי לפני שאתה עונה.';

  const steps = [
    { id: 1, time: 'דקה אחת', desc: 'פותחים צ׳אט AI, למשל Claude בכתובת claude.ai. אם אין לכם חשבון, ההרשמה תוסיף כמה דקות.' },
    { id: 2, time: 'דקה אחת', desc: 'מעתיקים את הבקשה הראשונה שלמטה, ושולחים.' },
    { id: 3, time: 'דקה אחת', desc: 'קוראים. מה מועיל? מה כללי מדי?' },
    { id: 4, time: 'שתי דקות', desc: 'שולחים את הבקשה השנייה ומשווים.' },
  ];

  const followUps = [
    'תסביר את זה פשוט יותר',
    'תחליף את הצמח השלישי',
    'באיזה מהדברים שכתבת אתה הכי פחות בטוח?',
  ];

  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed">
        לא צריך להתקין כלום. צריך דפדפן ונושא שמעניין אתכם. סמנו כל שלב כשאתם מסיימים:
      </p>

      {/* Interactive 4-Step Checklist */}
      <div className="rounded-2xl border border-[#DCD8CE] bg-white divide-y divide-[#ECE9E1] overflow-hidden">
        {steps.map((s) => {
          const done = !!checked[s.id];
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setChecked((prev) => ({ ...prev, [s.id]: !prev[s.id] }))}
              className={`w-full text-right flex items-start gap-4 p-4 sm:p-5 transition-colors cursor-pointer ${
                done ? 'bg-[#EDF3F0]/60' : 'hover:bg-[#FAF9F6]'
              }`}
            >
              <span
                className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                  done ? 'bg-[#2F5D46] border-[#2F5D46] text-white' : 'border-[#C6C1B5] bg-white'
                }`}
              >
                {done && <Check className="w-3.5 h-3.5" />}
              </span>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-[#2F5D46] block mb-0.5">
                  {s.id}. {s.time}
                </span>
                <span className={`text-[15px] leading-relaxed ${done ? 'line-through text-[#6E7570]' : 'text-[#1F2421]'}`}>
                  {s.desc}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Prompt Comparison */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-[#1F2421]">השוואת בקשות</h2>
          <button
            type="button"
            onClick={() => setShowAnatomy((v) => !v)}
            className="text-xs font-medium text-[#2F5D46] underline underline-offset-4 hover:text-[#254A37] cursor-pointer"
          >
            {showAnatomy ? 'הסתר הדגשת מרכיבים' : 'הצג למה הבקשה השנייה עובדת'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          {/* Prompt 1 */}
          <div className="rounded-2xl border border-[#DCD8CE] bg-white p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-xs font-semibold text-[#525B56]">בקשה ראשונה (כללית מדי)</span>
                <CopyButton text={prompt1} />
              </div>
              <p className="text-base text-[#1F2421] bg-[#F7F6F2] rounded-xl p-4 border border-[#E3E0D8]">
                {prompt1}
              </p>
            </div>
            <p className="text-xs text-[#6B736E]">
              חסרים: גודל המקום, תנאי שמש, הרגלי השקיה, כמות ותבנית תשובה.
            </p>
          </div>

          {/* Prompt 2 */}
          <div className="rounded-2xl border border-[#C9D8CE] bg-[#EDF3F0]/55 p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-xs font-semibold text-[#2F5D46]">בקשה שנייה (פרומפט ברור)</span>
                <CopyButton text={prompt2} />
              </div>
              <p className="text-base text-[#1F2421] bg-white rounded-xl p-4 border border-[#CBDAD0] leading-relaxed">
                {showAnatomy ? (
                  <>
                    <mark className="bg-[#DCE9E1] text-[#1D3529] px-1 rounded">יש לי מרפסת של 6 מטרים רבועים, עם שמש רק בבוקר.</mark>{' '}
                    <mark className="bg-[#F8EFE9] text-[#6B3212] px-1 rounded">אני שוכח להשקות.</mark>{' '}
                    <mark className="bg-[#EDF2F6] text-[#1B2F42] px-1 rounded">הצע 5 צמחים שקל לגדל, במשפט אחד לכל צמח.</mark>{' '}
                    <mark className="bg-[#ECE9E1] text-[#1F2421] px-1 rounded">אם חסר לך מידע, שאל אותי לפני שאתה עונה.</mark>
                  </>
                ) : (
                  prompt2
                )}
              </p>
            </div>
            {showAnatomy && (
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#3F4843]">
                <span>■ מקום ותנאים</span>
                <span>■ מגבלה אישית</span>
                <span>■ כמות ופורמט</span>
                <span>■ רשות לשאול</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <Callout tone="neutral" title="מה קרה כאן?">
        השאלה כמעט אותה שאלה, אבל בפעם השנייה סיפרתם על המקום, על עצמכם ועל התשובה שאתם רוצים.{' '}
        <strong>ככל שמספרים יותר, מקבלים תשובה מתאימה יותר.</strong> לבקשה כזו קוראים פרומפט.
      </Callout>

      {/* Follow-up prompts */}
      <section>
        <h2 className="text-xl font-bold text-[#1F2421] mb-2">ממשיכים את השיחה</h2>
        <p className="text-sm text-[#525B56] mb-4">לא חייבים לקבל את התשובה הראשונה. נסו לשלוח:</p>
        <div className="space-y-2.5">
          {followUps.map((text) => (
            <div
              key={text}
              className="flex items-center justify-between gap-4 rounded-xl border border-[#DCD8CE] bg-white px-4 py-3"
            >
              <span className="text-[15px] text-[#1F2421]">״{text}״</span>
              <CopyButton text={text} />
            </div>
          ))}
        </div>
      </section>

      <Callout tone="warning" title="בדיקה בעולם האמיתי">
        לפני שקונים צמח, בודקים אותו במשתלה או באתר מקצועי. אם יש ילדים או חיות בבית, בודקים גם שהוא לא רעיל.
      </Callout>
    </div>
  );
};

/* ── Page 4: הסיפור של נועה ── */
export const LessonNoaStory: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = NOA_STORY_STEPS[activeIndex];

  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed max-w-2xl">
        נועה (דמות מומצאת) לומדת עיצוב וקיבלה תרגיל: לתכנן גינה קטנה בחצר של בית ספר. היא מעולם לא השתמשה ב־AI.
        לחצו על כל שלב כדי לעקוב אחרי הדרך שלה:
      </p>

      {/* Interactive Flow Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {NOA_STORY_STEPS.map((s, idx) => {
          const isActive = idx === activeIndex;
          const isWarn = s.isWarning;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-xl border p-3.5 text-center transition-all cursor-pointer ${
                isActive
                  ? isWarn
                    ? 'bg-[#A45322] border-[#A45322] text-white'
                    : 'bg-[#2F5D46] border-[#2F5D46] text-white'
                  : isWarn
                  ? 'bg-[#F8EFE9] border-[#E6CEBE] text-[#6B3212] hover:bg-[#F1E2D7]'
                  : 'bg-white border-[#DCD8CE] text-[#1F2421] hover:bg-[#F2EFE8]'
              }`}
            >
              <span className={`block text-[11px] font-mono tabular-nums mb-1 ${isActive ? 'text-white/80' : 'text-[#6E7570]'}`}>
                שלב {s.step}
              </span>
              <span className="block text-sm font-bold">{s.stage}</span>
              <span className={`block text-xs mt-0.5 ${isActive ? 'text-white/90' : 'text-[#525B56]'}`}>
                {s.tool}
              </span>
            </button>
          );
        })}
      </div>

      {/* Focused Stage Card */}
      <div
        className={`rounded-2xl border p-6 sm:p-8 transition-colors ${
          current.isWarning
            ? 'bg-[#FDF4ED] border-[#E9CBB5]'
            : 'bg-white border-[#DCD8CE]'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#525B56]">
            {current.isWarning && <AlertTriangle className="w-4 h-4 text-[#A45322]" />}
            <span className={current.isWarning ? 'text-[#87431A]' : 'text-[#2F5D46]'}>
              שלב {current.step} מתוך 6 · {current.stage}
            </span>
            <span aria-hidden="true">·</span>
            <span>הכלי: {current.tool}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="p-2 rounded-lg border border-[#DCD8CE] bg-white hover:bg-[#F2EFE8] disabled:opacity-35 cursor-pointer"
              aria-label="לשלב הקודם"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={activeIndex === NOA_STORY_STEPS.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(NOA_STORY_STEPS.length - 1, i + 1))}
              className="p-2 rounded-lg border border-[#DCD8CE] bg-white hover:bg-[#F2EFE8] disabled:opacity-35 cursor-pointer"
              aria-label="לשלב הבא"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        <h2 className="font-display text-2xl font-bold text-[#1F2421] mb-3">{current.action}</h2>

        <div className="mt-5 pt-5 border-t border-[#E3E0D8] grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-medium text-[#525B56] mb-1">המושג שנועה פגשה</p>
            <p className="text-base font-semibold text-[#1F2421]">{current.concept}</p>
            <p className="text-sm text-[#4A524D] mt-0.5">{current.conceptDef}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#525B56] mb-1">למה זה חשוב</p>
            <p className="text-sm text-[#4A524D] leading-relaxed">{current.note}</p>
          </div>
        </div>
      </div>

      {/* Summary table toggle */}
      <Callout tone="lvl1" title="מה נועה עשתה בעצמה?">
        בחרה את הרעיון, תפסה את הטעות, בדקה מידות והחליטה מתי זה גמור. זה החלק שהמרצה מעריך.
        <p className="mt-2 text-sm text-[#2B4A3A]">
          לא חייבים את כל השלבים. גם מי שעוצר אחרי השלב השני כבר משתמש ב־AI נכון.
        </p>
      </Callout>
    </div>
  );
};

/* ── Page 5: עשרה מושגים ── */
export const LessonTenConcepts: React.FC = () => {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const allOpen = LEVEL1_TEN_CONCEPTS.every((c) => revealed[c.term]);

  const toggleAll = () => {
    if (allOpen) {
      setRevealed({});
    } else {
      const next: Record<string, boolean> = {};
      LEVEL1_TEN_CONCEPTS.forEach((c) => (next[c.term] = true));
      setRevealed(next);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-lg text-[#2C332F] leading-relaxed">
          אלה המושגים היחידים שצריך כדי להתחיל. לחצו על כל כרטיס כדי לגלות את הדימוי מהיומיום:
        </p>
        <button
          type="button"
          onClick={toggleAll}
          className="text-xs font-medium text-[#2F5D46] underline underline-offset-4 cursor-pointer whitespace-nowrap"
        >
          {allOpen ? 'כווץ את כל הדימויים' : 'הצג את כל הדימויים'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {LEVEL1_TEN_CONCEPTS.map((item, idx) => {
          const isOpen = !!revealed[item.term];
          return (
            <button
              key={item.term}
              type="button"
              onClick={() => setRevealed((p) => ({ ...p, [item.term]: !p[item.term] }))}
              className={`text-right rounded-2xl border p-5 transition-all cursor-pointer flex flex-col justify-between ${
                isOpen
                  ? 'bg-[#EDF3F0] border-[#B8CEBF]'
                  : 'bg-white border-[#DCD8CE] hover:bg-[#FAF9F6]'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 mb-1.5">
                  <h3 className="text-lg font-bold text-[#1F2421]">{item.term}</h3>
                  <span className="text-xs font-mono text-[#6E7570] tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <p className="text-[15px] text-[#3B433E]">{item.what}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E3E0D8]/80 text-sm">
                {isOpen ? (
                  <p className="text-[#224735] leading-relaxed">
                    <strong className="font-semibold">כמו... </strong>
                    {item.like}
                  </p>
                ) : (
                  <span className="text-xs font-medium text-[#2F5D46]">לחצו לגלות דימוי פשוט</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <section className="rounded-2xl border border-[#DCD8CE] bg-white p-6">
        <h2 className="text-lg font-bold text-[#1F2421] mb-3">שמות שתשמעו</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm leading-relaxed">
          <div>
            <p className="font-semibold text-[#1F2421] mb-1">צ׳אטים</p>
            <p className="text-[#4F5852]">Claude, Gemini ו־ChatGPT הם צ׳אטים.</p>
          </div>
          <div>
            <p className="font-semibold text-[#1F2421] mb-1">סרטונים</p>
            <p className="text-[#4F5852]">Kling יוצר סרטונים מתוך טקסט או תמונה.</p>
          </div>
          <div>
            <p className="font-semibold text-[#1F2421] mb-1">תלת־ממד</p>
            <p className="text-[#4F5852]">Rhino ו־Blender הן תוכנות תלת־ממד, לא AI, אבל אפשר לחבר אליהן AI.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ── Page 6: טעויות ותקיעות + בדיקה קצרה ── */
export const LessonMistakes: React.FC<{ onNavigate: (id: ChapterId) => void }> = ({ onNavigate }) => {
  const [revealedQ, setRevealedQ] = useState<Record<string, boolean>>({});
  const lvl1Questions = QUIZ_ITEMS.filter((q) => q.levelGroup === 'lvl1');

  const mistakes = [
    { bad: 'בקשה קצרה מדי', good: 'מוסיפים: למי זה, איפה, כמה ובאיזה אורך' },
    { bad: 'מאמינים לכל תשובה', good: 'בודקים כל מספר, שם ומקור במקום נוסף' },
    { bad: 'מתחילים מהכלי', good: 'מתחילים מהבעיה: מה אני צריך שיקרה?' },
    { bad: 'מוותרים אחרי תשובה חלשה', good: 'כותבים מה לא טוב בה ומבקשים תיקון' },
    { bad: 'מדביקים מידע פרטי', good: 'לא כותבים סיסמאות, מספר זהות או פרטים של אנשים אחרים' },
    { bad: 'מגישים בלי לקרוא', good: 'קוראים הכול. אם אי אפשר להסביר את זה בעל פה, זה לא מוכן' },
  ];

  const rescueSentences = [
    'הסבר לי כאילו אני שומע על זה בפעם הראשונה.',
    'תן לי רק את הצעד הבא, וחכה שאגיד שסיימתי.',
    'זה מה שאני רואה על המסך: ... מה עושים?',
    'נראה לי שהסתבכנו. סכם מה ניסינו, והצע דרך פשוטה יותר.',
  ];

  return (
    <div className="space-y-8">
      {/* Mistakes table */}
      <div className="overflow-x-auto rounded-2xl border border-[#DCD8CE] bg-white">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="border-b border-[#E3E0D8] bg-[#F7F6F2] text-xs font-semibold text-[#525B56]">
              <th className="py-3 px-5">הטעות</th>
              <th className="py-3 px-5 text-[#2F5D46]">מה עושים במקום</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECE9E1] text-sm">
            {mistakes.map((m) => (
              <tr key={m.bad}>
                <td className="py-3.5 px-5 font-semibold text-[#6B3212]">{m.bad}</td>
                <td className="py-3.5 px-5 text-[#1F2421]">{m.good}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Rescue sentences */}
      <section>
        <h2 className="text-xl font-bold text-[#1F2421] mb-3">נתקעתם? ארבעה משפטי הצלה</h2>
        <div className="space-y-2.5">
          {rescueSentences.map((sentence) => (
            <div
              key={sentence}
              className="flex items-center justify-between gap-4 rounded-xl border border-[#C9D8CE] bg-[#EDF3F0]/60 px-4 py-3"
            >
              <span className="text-[15px] text-[#1D3529]">״{sentence}״</span>
              <CopyButton text={sentence} />
            </div>
          ))}
        </div>
      </section>

      {/* Quick Check */}
      <section className="rounded-2xl border border-[#DCD8CE] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-xl font-bold text-[#1F2421]">בדיקה קצרה לסיום רמה 1</h2>
          {Object.keys(revealedQ).length > 0 && (
            <button
              type="button"
              onClick={() => setRevealedQ({})}
              className="inline-flex items-center gap-1 text-xs text-[#525B56] hover:text-[#1F2421] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>הסתר תשובות</span>
            </button>
          )}
        </div>

        <div className="space-y-3">
          {lvl1Questions.map((q) => {
            const isOpen = !!revealedQ[q.id];
            return (
              <div key={q.id} className="rounded-xl border border-[#E3E0D8] bg-[#FAF9F6] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold text-[#1F2421] text-[15px]">
                    {q.number}. {q.question}
                  </p>
                  <button
                    type="button"
                    onClick={() => setRevealedQ((p) => ({ ...p, [q.id]: !p[q.id] }))}
                    className="text-xs font-medium text-[#2F5D46] hover:underline cursor-pointer shrink-0"
                  >
                    {isOpen ? 'הסתר תשובה' : 'בדוק תשובה'}
                  </button>
                </div>
                {isOpen && (
                  <p className="mt-2.5 pt-2.5 border-t border-[#E3E0D8] text-sm text-[#224735]">
                    <strong>תשובה: </strong>
                    {q.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl bg-[#EDF3F0] border border-[#C9D8CE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-[#1D3529]">
            עניתם על השלוש? אפשר לעבור לרמה 2. אם לא, חזרו לסיפור של נועה.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('l1-noa-story')}
            className="text-xs font-semibold text-[#2F5D46] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            חזרה לסיפור של נועה
          </button>
        </div>
      </section>
    </div>
  );
};
