import React, { useState } from 'react';
import { Check, AlertTriangle, ArrowLeft } from 'lucide-react';
import { Callout, CodeBlock, CopyButton, useStoredState } from '../SharedUI';
import { GitBranchSimulator, McpConnectionDiagram, PythonTreeSimulator, RhinoAgentSimulator } from '../Simulations';
import { FILE_FORMATS } from '../../data/bookletData';

/* ── Page 15: סוכנים ── */
export const LessonAgents: React.FC = () => {
  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed max-w-2xl">
        צ׳אט עונה תשובה אחת. סוכן מקבל מטרה, ועובד בסיבובים עד שהיא מושגת — ובכל סיבוב אפשר לעצור, לאשר או לתקן את הכיוון.
      </p>

      {/* Loop Diagram */}
      <div className="rounded-2xl border border-[#DCD8CE] bg-white p-5">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-sm font-semibold">
          <div className="px-4 py-2.5 rounded-xl bg-[#F7F6F2] border border-[#DCD8CE] text-[#1F2421]">מטרה</div>
          <ArrowLeft className="w-4 h-4 text-[#8B928E]" />
          <div className="px-4 py-2.5 rounded-xl bg-[#2F5D46] text-white">תכנון</div>
          <ArrowLeft className="w-4 h-4 text-[#8B928E]" />
          <div className="px-4 py-2.5 rounded-xl bg-[#2F5D46] text-white">פעולה (כלי)</div>
          <ArrowLeft className="w-4 h-4 text-[#8B928E]" />
          <div className="px-4 py-2.5 rounded-xl bg-[#2B4660] text-white">בדיקה</div>
          <ArrowLeft className="w-4 h-4 text-[#8B928E]" />
          <div className="px-4 py-2.5 rounded-xl bg-[#F8EFE9] border border-[#E6CEBE] text-[#6B3212]">תוצאה</div>
        </div>
        <p className="text-center text-xs text-[#525B56] mt-3">
          אם המטרה עוד לא הושגה — חוזרים מהבדיקה אל תכנון לסיבוב נוסף.
        </p>
      </div>

      <RhinoAgentSimulator />

      <div className="overflow-x-auto rounded-2xl border border-[#DCD8CE] bg-white">
        <table className="w-full text-right border-collapse text-sm">
          <tbody className="divide-y divide-[#ECE9E1]">
            {[
              { k: 'סוכן (Agent)', v: 'מודל שפועל בלולאה: מתכנן, מפעיל כלי ובודק את התוצאה' },
              { k: 'שימוש בכלים', v: 'המודל רק מבקש פעולה. התוכנה שמסביבו מבצעת אותה ומחזירה תוצאה' },
              { k: 'הרשאות', v: 'מה הסוכן רשאי לעשות לבד, ומה דורש אישור שלכם' },
              { k: 'זיכרון', v: 'קובץ או מאגר שנשמר בין שיחות. בלעדיו כל שיחה מתחילה מאפס' },
              { k: 'Vibe coding', v: 'בניית תוכנה בשיחה. מהיר לאב־טיפוס, אבל צריך לבדוק את מה שנוצר' },
            ].map((row) => (
              <tr key={row.k}>
                <td className="py-3.5 px-5 font-bold text-[#1F2421] whitespace-nowrap w-40">{row.k}</td>
                <td className="py-3.5 px-5 text-[#4A524D] leading-relaxed">{row.v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ── Page 16: MCP ── */
export const LessonMCP: React.FC = () => {
  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed max-w-2xl">
        MCP הוא תקן פתוח. הוא קובע איך אפליקציית AI ותוכנה חיצונית מדברות זו עם זו.
      </p>

      {/* Architecture Layers */}
      <div className="rounded-2xl border border-[#DCD8CE] bg-white p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[#1F2421] mb-4">איך זה בנוי: מארח, לקוח, שרת</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch text-sm">
          <div className="rounded-xl bg-[#F7F6F2] border border-[#DCD8CE] p-4 flex flex-col justify-center text-center">
            <p className="font-bold text-[#1F2421]">אתם</p>
            <p className="text-xs text-[#525B56] mt-1">בקשה במילים</p>
          </div>
          <div className="rounded-xl bg-[#EDF3F0] border border-[#C9D8CE] p-4">
            <p className="font-bold text-[#224735] mb-1">1. מארח (Host) ולקוח (Client)</p>
            <p className="text-xs text-[#2C4739] leading-relaxed">
              האפליקציה (למשל Claude) מנהלת את השיחה וההרשאות. כל לקוח בתוכה מדבר עם שרת אחד.
            </p>
          </div>
          <div className="rounded-xl bg-[#EDF2F6] border border-[#C6D4E0] p-4">
            <p className="font-bold text-[#1B2F42] mb-1">2. שרת MCP (Server)</p>
            <p className="text-xs text-[#2B4660] leading-relaxed">
              תוכנה קטנה שמציגה למודל מה אפשר לעשות ומציעה כלים, משאבים ותבניות.
            </p>
          </div>
          <div className="rounded-xl bg-[#F8EFE9] border border-[#E6CEBE] p-4">
            <p className="font-bold text-[#6B3212] mb-1">3. התוכנה עצמה</p>
            <p className="text-xs text-[#87431A] leading-relaxed">Rhino, Blender, GitHub או כל מערכת אחרת.</p>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#ECE9E1] grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="font-mono font-bold text-[#2B4660]">Tools</p>
            <p className="text-[#4A524D]">פעולות: צור עקומה, שמור קובץ</p>
          </div>
          <div>
            <p className="font-mono font-bold text-[#2B4660]">Resources</p>
            <p className="text-[#4A524D]">מידע לקריאה: רשימת שכבות, מסמך</p>
          </div>
          <div>
            <p className="font-mono font-bold text-[#2B4660]">Prompts</p>
            <p className="text-[#4A524D]">תבניות מוכנות לבקשות נפוצות</p>
          </div>
        </div>
      </div>

      <McpConnectionDiagram />

      <Callout tone="lvl3" title="API לעומת MCP">
        API הוא הדלת של תוכנה אחת. MCP הוא צורה אחידה לפתוח דלתות, ולרוב שרת MCP משתמש ב־API מאחורי הקלעים.
      </Callout>
    </div>
  );
};

/* ── Page 17: סקילים ── */
export const LessonSkills: React.FC = () => {
  const [part, setPart] = useState<'name' | 'description' | 'instructions' | 'files'>('description');

  const partNotes: Record<typeof part, string> = {
    name: 'שם קצר, באנגלית ועם מקפים (כמו plant-check).',
    description: 'החלק החשוב ביותר. לפיו Claude מחליט מתי להשתמש בסקיל, ולכן כותבים בו מתי ולא רק מה.',
    instructions: 'שלבים ברורים, כללים ודוגמה לתוצאה הרצויה.',
    files: 'סקריפטים, תבניות ומסמכי עזר — נטענים רק כשצריך אותם, וכך חלון ההקשר לא מתמלא.',
  };

  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed max-w-2xl">
        סקיל (Skill) הוא תיקייה עם הוראות לסוג עבודה מסוים. כותבים פעם אחת, ו־Claude משתמש בה בכל פעם שהיא מתאימה.
      </p>

      {/* Progressive Loading 4 Steps */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { num: 1, title: 'בקשה', desc: '״בדוק לי צמחייה״' },
          { num: 2, title: 'סריקה', desc: 'שמות ותיאורים בלבד' },
          { num: 3, title: 'טעינה', desc: 'קורא SKILL.md' },
          { num: 4, title: 'ביצוע', desc: 'לפי ההוראות + קבצי עזר' },
        ].map((s, idx) => (
          <div
            key={s.num}
            className={`rounded-xl border p-4 text-center ${
              idx === 2 ? 'bg-[#2F5D46] border-[#2F5D46] text-white' : 'bg-white border-[#DCD8CE] text-[#1F2421]'
            }`}
          >
            <p className="text-sm font-bold">
              {s.num}. {s.title}
            </p>
            <p className={`text-xs mt-1 ${idx === 2 ? 'text-white/85' : 'text-[#525B56]'}`}>{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Annotated SKILL.md */}
      <section className="rounded-2xl border border-[#DCD8CE] bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 bg-[#F2F0EA] border-b border-[#DCD8CE]">
          <span className="text-xs font-mono font-semibold text-[#1F2421]">דוגמה לקובץ SKILL.md</span>
          <div className="flex items-center gap-1 p-1 bg-[#E5E1D8] rounded-lg">
            {[
              { id: 'name', label: 'name' },
              { id: 'description', label: 'description' },
              { id: 'instructions', label: 'ההוראות' },
              { id: 'files', label: 'קבצים נוספים' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setPart(b.id as typeof part)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                  part === b.id ? 'bg-white text-[#1F2421] shadow-sm' : 'text-[#525B56] hover:text-[#1F2421]'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 font-mono text-[13px] leading-7 space-y-1 bg-[#FAF9F6]">
          <div className="text-[#8B928E]">---</div>
          <div
            dir="ltr"
            onClick={() => setPart('name')}
            className={`px-2 py-0.5 rounded text-left cursor-pointer ${part === 'name' ? 'bg-[#EDF3F0] ring-1 ring-[#2F5D46]' : ''}`}
          >
            name: plant-check
          </div>
          <div
            onClick={() => setPart('description')}
            className={`px-2 py-0.5 rounded cursor-pointer ${part === 'description' ? 'bg-[#F8EFE9] ring-1 ring-[#A45322]' : ''}`}
          >
            <span dir="ltr" className="font-semibold">description:</span>{' '}
            בדיקת רשימת צמחים לפני הגשה. להפעיל כשמבקשים לבדוק צמחייה.
          </div>
          <div className="text-[#8B928E]">---</div>
          <ol
            onClick={() => setPart('instructions')}
            className={`list-decimal list-inside mt-2 px-2 py-2 rounded font-sans text-sm space-y-1 cursor-pointer ${
              part === 'instructions' ? 'bg-[#EDF2F6] ring-1 ring-[#2B4660]' : ''
            }`}
          >
            <li>קרא את הטבלה וודא שיש שם מדעי לכל צמח.</li>
            <li>בדוק כל צמח מול מקור ישראלי: מים, גודל בוגר, רעילות.</li>
            <li>סמן באדום מין פולש או נתון בלי מקור.</li>
            <li>החזר טבלה: צמח, בעיה, מקור, הצעה לתיקון.</li>
          </ol>
        </div>

        <div className="px-5 py-4 bg-[#EDF3F0] border-t border-[#C9D8CE] text-sm text-[#1D3529]">
          <strong className="ml-1.5">הסבר:</strong>
          {partNotes[part]}
        </div>
      </section>

      <Callout tone="lvl3" title="מתי כדאי לכתוב סקיל?">
        כשהסברתם ל־AI את אותו תהליך בפעם השלישית.
      </Callout>
    </div>
  );
};

/* ── Page 18: איך הכול עובד יחד ── */
export const LessonTogether: React.FC = () => {
  const concepts = [
    { name: 'פרומפט', what: 'הוראה לשיחה אחת', when: 'בקשה חד־פעמית' },
    { name: 'סקיל', what: 'הוראות קבועות לסוג עבודה', when: 'תהליך שחוזר על עצמו' },
    { name: 'MCP', what: 'חיבור לתוכנה או למידע', when: 'כשצריך לפעול מחוץ לשיחה' },
    { name: 'CLAUDE.md', what: 'קובץ הנחיות של פרויקט אחד, ב־Claude Code', when: 'כללים שנכונים לכל הפרויקט' },
    { name: 'Hook', what: 'פעולה שרצה אוטומטית באירוע קבוע', when: 'בדיקה אחרי כל שינוי בקובץ' },
    { name: 'Plugin', what: 'חבילה של סקילים, חיבורים ועוד', when: 'התקנה ושיתוף בבת אחת' },
    { name: 'תת־סוכן', what: 'סוכן נוסף עם הקשר משלו', when: 'משימה גדולה שמתחלקת לחלקים' },
  ];

  return (
    <div className="space-y-8">
      {/* Chain */}
      <div className="rounded-2xl border border-[#DCD8CE] bg-white p-5">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center text-sm">
          {[
            { t: 'אתם', s: 'מטרה ואישור', cls: 'bg-[#F8EFE9] border-[#E6CEBE] text-[#6B3212]' },
            { t: 'סוכן', s: 'מחליט ופועל', cls: 'bg-[#2F5D46] border-[#2F5D46] text-white' },
            { t: 'סקיל', s: 'איך לעשות', cls: 'bg-[#EDF3F0] border-[#C9D8CE] text-[#224735]' },
            { t: 'MCP', s: 'במה לגעת', cls: 'bg-[#EDF2F6] border-[#C6D4E0] text-[#1B2F42]' },
            { t: 'Rhino', s: 'שם זה קורה', cls: 'bg-[#F7F6F2] border-[#DCD8CE] text-[#1F2421]' },
          ].map((node) => (
            <div key={node.t} className={`rounded-xl border p-3.5 ${node.cls}`}>
              <p className="font-bold">{node.t}</p>
              <p className="text-xs mt-0.5 opacity-85">{node.s}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-[#525B56] mt-3">
          התוצאה חוזרת לסוכן, והוא בודק אותה לפני שממשיך.
        </p>
      </div>

      <Callout tone="lvl3">
        <strong>סקיל</strong> הוא הידע, <strong>MCP</strong> הוא הגישה, ו<strong>הסוכן</strong> הוא מי שמחליט ומבצע.
        סקיל בלי MCP יודע איך אבל לא יכול לגעת בתוכנה. MCP בלי סקיל יכול לגעת, אבל לא מכיר את דרך העבודה שלכם.
      </Callout>

      <div className="overflow-x-auto rounded-2xl border border-[#DCD8CE] bg-white">
        <table className="w-full text-right border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#E3E0D8] bg-[#F7F6F2] text-xs font-semibold text-[#525B56]">
              <th className="py-3 px-5">מושג</th>
              <th className="py-3 px-5">מה זה</th>
              <th className="py-3 px-5">מתי משתמשים</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECE9E1]">
            {concepts.map((c) => (
              <tr key={c.name}>
                <td className="py-3.5 px-5 font-bold text-[#1F2421] whitespace-nowrap">{c.name}</td>
                <td className="py-3.5 px-5 text-[#4A524D]">{c.what}</td>
                <td className="py-3.5 px-5 text-[#2B4660]">{c.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Parallel sub-agents */}
      <section className="rounded-2xl border border-[#DCD8CE] bg-white p-6">
        <h2 className="text-lg font-bold text-[#1F2421] mb-4">כמה סוכנים במקביל</h2>
        <div className="max-w-xl mx-auto space-y-3 text-center text-sm">
          <div className="inline-block px-6 py-2.5 rounded-xl bg-[#2F5D46] text-white font-bold">
            סוכן ראשי — מחלק את העבודה
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { t: 'סוכן מחקר', s: 'אוסף מקורות' },
              { t: 'סוכן בנייה', s: 'כותב ובונה' },
              { t: 'סוכן ביקורת', s: 'מחפש טעויות' },
            ].map((sub) => (
              <div key={sub.t} className="rounded-xl bg-[#F7F6F2] border border-[#DCD8CE] p-3">
                <p className="font-bold text-[#1F2421]">{sub.t}</p>
                <p className="text-xs text-[#525B56] mt-0.5">{sub.s}</p>
              </div>
            ))}
          </div>
          <div className="inline-block px-6 py-2 rounded-xl bg-[#F8EFE9] border border-[#E6CEBE] text-[#6B3212] font-semibold">
            תוצאה אחת, מאוחדת
          </div>
        </div>
        <p className="text-sm text-[#4A524D] mt-4 leading-relaxed">
          <strong>היתרון:</strong> כל סוכן מתמקד בחלק אחד, והמבקר לא בודק את עצמו. <strong>החיסרון:</strong> זה צורך יותר
          טוקנים, ולכן במשימה קטנה עדיף סוכן אחד.
        </p>
      </section>
    </div>
  );
};

/* ── Page 19: התקנה והיכרות ── */
export const LessonSetup: React.FC = () => {
  const [done, setDone] = useStoredState<Record<number, boolean>>('ai_booklet_setup_v1', {});
  const steps = [
    { num: 1, title: 'טרמינל', time: '5 דקות', what: 'חלון שבו כותבים פקודות במקום ללחוץ. ב־Windows: תפריט התחל, וכותבים PowerShell. ב־Mac: מחפשים Terminal.', verify: 'נפתח חלון עם סמן מהבהב' },
    { num: 2, title: 'עורך קוד', time: '10 דקות', what: 'מתקינים את Visual Studio Code מהאתר code.visualstudio.com. זה כמו Word, אבל לקוד.', verify: 'התוכנה נפתחת' },
    { num: 3, title: 'Git', time: '10 דקות', what: 'מורידים מהאתר git-scm.com ומתקינים עם ברירות המחדל. סוגרים ופותחים מחדש את הטרמינל.', verify: 'הפקודה הראשונה למטה מציגה מספר גרסה' },
    { num: 4, title: 'חשבון GitHub', time: '5 דקות', what: 'נרשמים באתר github.com. שומרים את הסיסמה במנהל סיסמאות.', verify: 'אפשר להיכנס לאתר' },
  ];

  const firstCommands = `git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"`;

  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed">
        את הדף הזה עושים פעם אחת. הזמנים הם הערכה — בסך הכול כחצי שעה.
      </p>

      <div className="space-y-3">
        {steps.map((s) => {
          const isDone = !!done[s.num];
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setDone((p) => ({ ...p, [s.num]: !p[s.num] }))}
              className={`w-full text-right rounded-2xl border p-5 flex items-start gap-4 transition-colors cursor-pointer ${
                isDone ? 'bg-[#EDF3F0]/60 border-[#C9D8CE]' : 'bg-white border-[#DCD8CE] hover:bg-[#FAF9F6]'
              }`}
            >
              <span
                className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                  isDone ? 'bg-[#2F5D46] border-[#2F5D46] text-white' : 'border-[#C6C1B5] bg-white'
                }`}
              >
                {isDone && <Check className="w-3.5 h-3.5" />}
              </span>
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-base font-bold text-[#1F2421]">
                    {s.num}. {s.title}
                  </span>
                  <span className="text-xs font-medium text-[#2B4660] tabular-nums">{s.time}</span>
                </div>
                <p className="text-sm text-[#4A524D] leading-relaxed">{s.what}</p>
                <p className="text-xs text-[#2F5D46] pt-1">איך יודעים שהצליח: {s.verify}</p>
              </div>
            </button>
          );
        })}
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#1F2421]">הפקודות הראשונות</h2>
        <CodeBlock code={firstCommands} title="Terminal / PowerShell" />
        <p className="text-sm text-[#4A524D] leading-relaxed">
          כותבים שורה אחת, לוחצים Enter ומחכים. שתי השורות האחרונות רושמות מי שמר כל גרסה. הכתובת תופיע בהיסטוריה של
          הפרויקט, ולכן בפרויקט פומבי עדיף להשתמש בכתובת הפרטית ש־GitHub מציע בהגדרות.
        </p>
      </section>

      <Callout tone="lvl3" title="איך נכנסים לתיקייה של הפרויקט">
        כותבים <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#C6D4E0]">cd</code> ורווח, גוררים
        את התיקייה לחלון ולוחצים Enter. מכאן כל פקודה פועלת על התיקייה הזו.
      </Callout>

      <Callout tone="lvl1" title="שלושה דברים שמרגיעים">
        <ul className="space-y-1.5 list-disc list-inside">
          <li>אם לא מופיע כלום אחרי פקודה, לרוב זה סימן שהיא הצליחה.</li>
          <li>הודעת שגיאה לא שוברת את המחשב. מעתיקים אותה ל־AI ושואלים מה היא אומרת.</li>
          <li>לא מריצים פקודה שלא מבינים. קודם מבקשים מה־AI להסביר מה היא עושה ואם היא מוחקת משהו.</li>
        </ul>
      </Callout>
    </div>
  );
};

/* ── Page 20: Git ו־GitHub ── */
export const LessonGitGitHub: React.FC = () => {
  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed max-w-2xl">
        במקום לשמור עוד ועוד עותקים של אותו קובץ, יש תיקייה אחת ש־Git זוכר את הגרסאות שנשמרו בה. הוא עובד על המחשב, גם
        בלי אינטרנט.
      </p>

      <GitBranchSimulator />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-[#DCD8CE] bg-white overflow-hidden">
          <div className="px-5 py-3 bg-[#F7F6F2] border-b border-[#E3E0D8] font-bold text-[#1F2421]">
            Git: במחשב שלכם
          </div>
          <div className="divide-y divide-[#ECE9E1] text-sm">
            {[
              { k: 'Repository', v: 'תיקיית פרויקט ש־Git עוקב אחריה (בקיצור: repo)' },
              { k: 'Commit', v: 'נקודת שמירה עם הסבר קצר' },
              { k: 'Branch', v: 'ענף לניסויים, בלי לסכן את הגרסה הטובה' },
              { k: 'Merge', v: 'מיזוג הענף בחזרה' },
              { k: 'git status', v: 'מה השתנה?' },
              { k: 'git add .', v: 'בחירת כל השינויים לשמירה' },
              { k: 'git commit -m "..."', v: 'שמירת נקודה, עם הסבר בין המירכאות' },
            ].map((r) => (
              <div key={r.k} className="px-5 py-3 flex items-center justify-between gap-4">
                <code dir="ltr" className="font-mono font-semibold text-[#2B4660] text-xs shrink-0">
                  {r.k}
                </code>
                <span className="text-[#4A524D] text-left">{r.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#DCD8CE] bg-white overflow-hidden">
          <div className="px-5 py-3 bg-[#F7F6F2] border-b border-[#E3E0D8] font-bold text-[#1F2421]">
            GitHub: הבית של הפרויקט ברשת
          </div>
          <div className="divide-y divide-[#ECE9E1] text-sm">
            {[
              { k: 'Clone', v: 'הורדת הפרויקט למחשב בפעם הראשונה' },
              { k: 'Push', v: 'העלאת נקודות השמירה שלכם' },
              { k: 'Pull', v: 'משיכת עדכונים' },
              { k: 'Pull Request', v: 'בקשה לבדוק ולמזג שינוי' },
              { k: 'README', v: 'דף ההסבר של הפרויקט' },
            ].map((r) => (
              <div key={r.k} className="px-5 py-3 flex items-center justify-between gap-4">
                <code dir="ltr" className="font-mono font-semibold text-[#A45322] text-xs shrink-0">
                  {r.k}
                </code>
                <span className="text-[#4A524D] text-left">{r.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Callout tone="warning" title="חשוב מאוד: מפתחות וסיסמאות">
        לא מעלים סיסמאות או מפתחות API. גם אחרי מחיקה הם נשארים בהיסטוריה, ולכן מפתח שנחשף צריך לבטל ולהחליף.
      </Callout>
    </div>
  );
};

/* ── Page 21: Linux ושפות ── */
export const LessonLinuxLanguages: React.FC = () => {
  const commands = [
    { cmd: 'pwd', desc: 'איפה אני?', danger: false },
    { cmd: 'ls', desc: 'מה יש כאן?', danger: false },
    { cmd: 'cd project', desc: 'כניסה לתיקייה', danger: false },
    { cmd: 'mkdir maps', desc: 'יצירת תיקייה', danger: false },
    { cmd: 'cp a.py b.py', desc: 'העתקת קובץ', danger: false },
    { cmd: 'rm a.py', desc: 'מחיקת קובץ. אין סל מיחזור, המחיקה סופית', danger: true },
  ];

  const langs = [
    { name: 'Python', role: 'סקריפטים, AI ונתונים, וגם Rhino, Blender ו־QGIS' },
    { name: 'JavaScript', role: 'אתרים אינטראקטיביים' },
    { name: 'HTML ו־CSS', role: 'מבנה ועיצוב של דף. אלה שפות תיאור, לא שפות תכנות' },
    { name: 'SQL', role: 'שאילתות למסדי נתונים' },
    { name: 'Bash', role: 'פקודות ואוטומציה בטרמינל' },
    { name: 'C#', role: 'תוספים ל־Rhino ול־Grasshopper' },
  ];

  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed max-w-2xl">
        Linux היא מערכת הפעלה חינמית בקוד פתוח, כמו Windows או macOS. רוב השרתים באינטרנט רצים עליה, וב־Windows אפשר להריץ
        אותה דרך WSL בלי להחליף מערכת.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {commands.map((c) => (
          <div
            key={c.cmd}
            className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
              c.danger ? 'bg-[#FDF4ED] border-[#E9CBB5]' : 'bg-white border-[#DCD8CE]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <code dir="ltr" className={`font-mono font-bold text-sm ${c.danger ? 'text-[#87431A]' : 'text-[#2B4660]'}`}>
                {c.cmd}
              </code>
              <CopyButton text={c.cmd} label="העתק" />
            </div>
            <p className={`text-sm ${c.danger ? 'text-[#6B3212] font-medium' : 'text-[#4A524D]'}`}>
              {c.danger && <AlertTriangle className="inline w-3.5 h-3.5 ml-1" />}
              {c.desc}
            </p>
          </div>
        ))}
      </div>

      <section>
        <h2 className="text-xl font-bold text-[#1F2421] mb-4">שפות: לכל אחת תפקיד</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#DCD8CE] bg-white">
          <table className="w-full text-right border-collapse text-sm">
            <tbody className="divide-y divide-[#ECE9E1]">
              {langs.map((l) => (
                <tr key={l.name}>
                  <td className="py-3 px-5 font-mono font-bold text-[#1F2421] whitespace-nowrap w-36">{l.name}</td>
                  <td className="py-3 px-5 text-[#4A524D]">{l.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4A524D] mt-3">
          <strong>במה להתמקד?</strong> ב־Python, כי היא מכסה את רוב הכלים בתחום הנוף. משתנה, תנאי, לולאה ופונקציה חוזרים
          כמעט בכל שפה.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DCD8CE] bg-white p-5">
        <h2 className="text-base font-bold text-[#1F2421] mb-3">המסלול המלא לאוויר</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center text-sm">
          {[
            { t: 'המחשב', s: 'כותבים קוד' },
            { t: 'Git', s: 'Commit' },
            { t: 'GitHub', s: 'Push' },
            { t: 'Vercel', s: 'Deploy' },
            { t: 'האתר', s: 'באוויר' },
          ].map((s, idx) => (
            <div
              key={s.t}
              className={`rounded-xl border p-3 ${
                idx === 3 ? 'bg-[#2F5D46] border-[#2F5D46] text-white' : 'bg-[#F7F6F2] border-[#DCD8CE] text-[#1F2421]'
              }`}
            >
              <p className="font-bold">{s.t}</p>
              <p className={`text-xs mt-0.5 ${idx === 3 ? 'text-white/85' : 'text-[#525B56]'}`}>{s.s}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#525B56] text-center mt-3">את האתר מריץ בסוף שרת, לרוב Linux.</p>
      </section>
    </div>
  );
};

/* ── Page 22: יסודות Python דרך סקריפט אחד ── */
export const LessonPython: React.FC = () => {
  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed max-w-2xl">
        הסקריפט מציב עיגולי עצים לאורך קו נטיעה שבוחרים ב־Rhino. מריצים אותו בעורך הסקריפטים, בפקודה{' '}
        <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#DCD8CE] text-sm">ScriptEditor</code>{' '}
        ב־Rhino 8 או <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#DCD8CE] text-sm">EditPythonScript</code> בגרסאות קודמות.
      </p>

      <PythonTreeSimulator />

      <section className="rounded-2xl border border-[#DCD8CE] bg-white p-6">
        <h2 className="text-lg font-bold text-[#1F2421] mb-3">נסו לשנות</h2>
        <ol className="space-y-2 list-decimal list-inside text-sm text-[#4A524D] leading-relaxed">
          <li>שנו את המרווח ל־8 והריצו שוב למעלה.</li>
          <li>שנו את טווח הרדיוסים, כדי לקבל עצים גדולים יותר.</li>
          <li>בקשו מ־Claude שכל העיגולים ייכנסו לשכבה בשם <code className="font-mono">Trees</code>, וקראו מה השתנה בקוד.</li>
        </ol>
      </section>

      <Callout tone="lvl3" title="כשיש שגיאה">
        קוראים קודם את השורה האחרונה בהודעה. מעתיקים ל־AI את כל ההודעה יחד עם הקוד, ולא רק ״זה לא עובד״.
      </Callout>
    </div>
  );
};

/* ── Page 23: תרגיל מסכם ── */
export const LessonCapstone: React.FC = () => {
  const [done, setDone] = useStoredState<Record<number, boolean>>('ai_booklet_capstone_v1', {});
  const steps = [
    { num: 1, title: 'PRD', time: '20 דקות', what: 'כותבים עמוד אחד: מטרה, קהל, חלקי הדף, סגנון ומגבלות', verify: 'אדם אחר מבין מה בונים' },
    { num: 2, title: 'חומרים', time: '15 דקות', what: 'אוספים 3 עד 5 תמונות וטקסט קצר, ומקטינים קבצים גדולים', verify: 'הכול בתיקייה אחת' },
    { num: 3, title: 'בנייה', time: '30 דקות', what: 'נותנים ל־AI את ה־PRD ומבקשים דף HTML אחד, בעברית ומימין לשמאל', verify: 'הדף נפתח בדפדפן' },
    { num: 4, title: 'תיקונים', time: '20 דקות', what: 'מתקנים דבר אחד בכל פעם ובודקים גם ברוחב של טלפון', verify: 'אין גלישה ואין תמונה שבורה' },
    { num: 5, title: 'Git', time: '10 דקות', what: 'מריצים את שלוש הפקודות הראשונות שלמטה', verify: 'הפקודה git status מדווחת שאין שינויים' },
    { num: 6, title: 'GitHub', time: '10 דקות', what: 'יוצרים repo ריק באתר ומריצים את שתי הפקודות האחרונות', verify: 'הקבצים מופיעים באתר' },
    { num: 7, title: 'Vercel', time: '10 דקות', what: 'מתחברים עם GitHub, מייבאים את ה־repo ולוחצים Deploy', verify: 'הקישור נפתח גם בטלפון' },
  ];

  const publishCommands = `git init -b main
git add .
git commit -m "First version"
git remote add origin REPO_URL
git push -u origin main`;

  const completedCount = Object.values(done).filter(Boolean).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-lg text-[#2C332F] leading-relaxed">
          בונים דף אחד שמציג פרויקט נוף. בסך הכול כשעתיים למי שעושה זאת בפעם הראשונה.
        </p>
        <span className="text-sm font-mono font-semibold text-[#2B4660] tabular-nums">
          {completedCount} / 7 שלבים הושלמו
        </span>
      </div>

      <div className="space-y-2.5">
        {steps.map((s) => {
          const isDone = !!done[s.num];
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setDone((p) => ({ ...p, [s.num]: !p[s.num] }))}
              className={`w-full text-right rounded-xl border p-4 flex items-start gap-4 transition-colors cursor-pointer ${
                isDone ? 'bg-[#EDF3F0]/60 border-[#C9D8CE]' : 'bg-white border-[#DCD8CE] hover:bg-[#FAF9F6]'
              }`}
            >
              <span
                className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                  isDone ? 'bg-[#2F5D46] border-[#2F5D46] text-white' : 'border-[#C6C1B5] bg-white'
                }`}
              >
                {isDone && <Check className="w-3.5 h-3.5" />}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[15px] font-bold text-[#1F2421]">
                    {s.num}. {s.title}
                  </span>
                  <span className="text-xs text-[#525B56] tabular-nums">{s.time}</span>
                </div>
                <p className="text-sm text-[#4A524D] mt-0.5">{s.what}</p>
                <p className="text-xs text-[#2F5D46] mt-1">איך יודעים שהצליח: {s.verify}</p>
              </div>
            </button>
          );
        })}
      </div>

      <CodeBlock code={publishCommands} title="פקודות העלאה ל־GitHub" />

      <p className="text-sm text-[#4A524D] leading-relaxed">
        את <code className="font-mono">REPO_URL</code> מחליפים בכתובת שמופיעה בדף ה־repo. קובץ הדף צריך להיקרא{' '}
        <code className="font-mono">index.html</code>. מכאן והלאה, כל Push מעדכן את האתר אוטומטית.
      </p>

      <Callout tone="warning" title="לפני הפרסום">
        האתר פומבי. בודקים שאין בו כתובת פרטית, טלפון, מפתח API או תמונה שאין לכם רשות לפרסם.
      </Callout>
    </div>
  );
};

/* ── Page 24: סוגי קבצים ── */
export const LessonFileTypes: React.FC = () => {
  const categories = ['הכל', 'טבלאות ונתונים', 'GIS ומיפוי', 'תלת־ממד ו־CAD', 'רשת ותמונות'];
  const [cat, setCat] = useState('הכל');

  const filtered = cat === 'הכל' ? FILE_FORMATS : FILE_FORMATS.filter((f) => f.category === cat);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#ECE9E1] border border-[#DCD8CE] rounded-xl w-fit">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              cat === c ? 'bg-white text-[#1F2421] shadow-sm' : 'text-[#525B56] hover:text-[#1F2421]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#DCD8CE] bg-white">
        <table className="w-full text-right border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#E3E0D8] bg-[#F7F6F2] text-xs font-semibold text-[#525B56]">
              <th className="py-3 px-5">סוג</th>
              <th className="py-3 px-5">מה זה</th>
              <th className="py-3 px-5">מתי משתמשים</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECE9E1]">
            {filtered.map((f) => (
              <tr key={f.ext}>
                <td className="py-3.5 px-5 font-mono font-bold text-[#2B4660] whitespace-nowrap">{f.ext}</td>
                <td className="py-3.5 px-5 text-[#1F2421]">{f.what}</td>
                <td className="py-3.5 px-5 text-[#4A524D]">{f.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Callout tone="lvl3" title="שלושה כללים שחשוב לזכור">
        <ul className="space-y-1.5 list-disc list-inside">
          <li><strong>מדויק לעומת רשת:</strong> מ־3DM ל־OBJ המשטח הופך למשולשים. הדרך חזרה לא משחזרת את הדיוק, ולכן שומרים תמיד את המקור.</li>
          <li><strong>יחידות:</strong> OBJ ו־STL לא שומרים יחידות באופן אמין. אחרי ייבוא מודדים אורך אחד ידוע.</li>
          <li><strong>מיקום:</strong> אם שכבה נופלת במקום הלא נכון, בודקים קודם את מערכת הקואורדינטות.</li>
        </ul>
      </Callout>
    </div>
  );
};
