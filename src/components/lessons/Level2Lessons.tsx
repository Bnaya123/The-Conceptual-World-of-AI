import React, { useMemo, useState } from 'react';
import { Check, AlertTriangle } from 'lucide-react';
import { Callout, CopyButton, useStoredState } from '../SharedUI';
import { DiffusionSimulator, NextTokenSimulator } from '../Simulations';

/* ── Page 7: התיאוריה בשפה פשוטה ── */
export const LessonTheory: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const ideas = [
    { name: 'למידה מדוגמאות', metaphor: 'סטודנט שראה אלפי תוכניות ומזהה דפוסים בלי שלימדו אותו כלל כלל', limit: 'סטודנט מבין למה. המודל לומד בעיקר מה מופיע יחד.' },
    { name: 'ניבוי', metaphor: 'מי שממשיך קו שהתחלתם, לפי מה שסביר שיבוא', limit: 'המשך סביר אינו בהכרח נכון. מכאן ההזיות.' },
    { name: 'ייצוג במספרים', metaphor: 'לוח השראה שבו דברים דומים תלויים קרוב זה לזה. כך ״אלון״ קרוב ל״עץ״', limit: 'הקרבה נלמדת מטקסטים, ולא מהיכרות עם עץ אמיתי.' },
    { name: 'קשב', metaphor: 'מבט על תוכנית שמתמקד במה שרלוונטי לשאלה: בניקוז מסתכלים על גבהים', limit: 'זה חישוב של משקלים, לא תשומת לב אנושית.' },
    { name: 'הקשר', metaphor: 'שולחן העבודה: עובדים רק עם מה שמונח עליו', limit: 'כשהשולחן עמוס מדי, פרטים מתפספסים.' },
    { name: 'דיפוזיה', metaphor: 'פיסול: מסירים חומר עד שמופיעה צורה', limit: 'הפסל יודע לאן הוא הולך. המודל מתקדם בצעדים קטנים לפי הפרומפט.' },
  ];

  const active = ideas[selectedIdx];

  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed max-w-2xl">
        שישה רעיונות מספיקים כדי להבין כמעט כל כלי AI. לכל אחד דימוי מעולם העיצוב — והמקום שבו הדימוי נשבר.
      </p>

      {/* Interactive Idea Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {ideas.map((idea, idx) => (
          <button
            key={idea.name}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={`px-4 py-3 rounded-xl border text-right transition-colors cursor-pointer ${
              idx === selectedIdx
                ? 'bg-[#A45322] border-[#A45322] text-white'
                : 'bg-white border-[#DCD8CE] text-[#1F2421] hover:bg-[#F8EFE9]/60'
            }`}
          >
            <span className={`block text-[11px] font-mono tabular-nums mb-0.5 ${idx === selectedIdx ? 'text-white/80' : 'text-[#6E7570]'}`}>
              0{idx + 1}
            </span>
            <span className="text-sm font-bold">{idea.name}</span>
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-[#DCD8CE] bg-white p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="text-xs font-semibold text-[#2F5D46] mb-1.5">הדימוי מעולם העיצוב</p>
          <p className="text-base text-[#1F2421] leading-relaxed">{active.metaphor}</p>
        </div>
        <div className="md:border-r md:border-[#ECE9E1] md:pr-6">
          <p className="text-xs font-semibold text-[#A45322] mb-1.5">איפה הדימוי נשבר</p>
          <p className="text-base text-[#4A524D] leading-relaxed">{active.limit}</p>
        </div>
      </div>

      {/* Three types of AI */}
      <section>
        <h2 className="text-xl font-bold text-[#1F2421] mb-4">שלושה סוגי AI</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { name: 'מסווג', desc: 'מזהה מה יש: סוג צמח בתמונה, כיסוי קרקע בתצלום אוויר' },
            { name: 'מנבא', desc: 'מעריך ערך: טמפרטורה, צריכת מים, עומס בשביל' },
            { name: 'יוצר', desc: 'מייצר חדש: טקסט, קוד, תמונה, וידאו. זה הסוג שמאחורי רוב הכלים בחוברת' },
          ].map((t) => (
            <div key={t.name} className="rounded-xl border border-[#DCD8CE] bg-white p-5">
              <h3 className="text-base font-bold text-[#A45322] mb-1.5">{t.name}</h3>
              <p className="text-sm text-[#4A524D] leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Callout tone="lvl2" title="מה כדאי לזכור">
        <ul className="space-y-1.5 list-disc list-inside">
          <li>המודל טוב בדפוסים ובניסוח. הוא חלש במידות, בספירה ובמה שלא נאמר לו.</li>
          <li>הוא לא היה באתר שלכם. מה שלא סיפרתם או צירפתם, הוא משלים בניחוש.</li>
          <li>תשובה בטוחה ותשובה נכונה הן שני דברים שונים.</li>
        </ul>
      </Callout>
    </div>
  );
};

/* ── Page 8: חמש שכבות ומודלי שפה ── */
export const LessonLayersLLM: React.FC = () => {
  const [selectedLayer, setSelectedLayer] = useState(2);

  const layers = [
    { num: 1, name: 'אתם', desc: 'מנסחים מטרה: בקשה כתובה, סקיצה או תמונה' },
    { num: 2, name: 'הממשק', desc: 'המקום שבו עובדים: Claude, AI Studio, Antigravity, Kling' },
    { num: 3, name: 'המודל', desc: 'מנבא את התשובה: מודל שפה לטקסט ולקוד, מודל דיפוזיה לתמונה ולווידאו' },
    { num: 4, name: 'החיבור', desc: 'הדרך של המודל להגיע לתוכנות ולנתונים. נקראת API או MCP, ומוסברת ברמה 3' },
    { num: 5, name: 'התוצאה', desc: 'אתר ב־Vercel, מודל ב־Rhino, סצנה ב־Blender, סרטון' },
  ];

  const llmTerms = [
    { term: 'LLM', desc: 'מודל שפה גדול. רשת נוירונים שאומנה על כמויות עצומות של טקסט וקוד. דוגמאות: Claude, Gemini, GPT.' },
    { term: 'טוקן (Token)', desc: 'יחידת הטקסט שהמודל קורא וכותב: מילה או חלק ממילה. לפי טוקנים נמדדים גם אורך ומחיר.' },
    { term: 'טרנספורמר', desc: 'מבנה הרשת שמאחורי רוב המודלים. מנגנון הקשב (Attention) שלו שוקל אילו חלקים בטקסט חשובים זה לזה.' },
    { term: 'אימון והסקה', desc: 'באימון (Training) המודל לומד מנתונים ומשקליו משתנים. בהסקה (Inference) הוא רק משתמש במה שלמד — זה מה שקורה בזמן שיחה.' },
    { term: 'חלון הקשר', desc: 'כמות הטקסט שהמודל רואה בבת אחת. מה שלא נמצא שם לא קיים מבחינתו.' },
    { term: 'טמפרטורה', desc: 'מידת האקראיות. נמוכה: תשובות עקביות. גבוהה: תשובות מגוונות.' },
    { term: 'הזיה', desc: 'תשובה שנשמעת בטוחה אך שנויה במחלוקת או שגויה. המודל מנבא טקסט סביר, ולא בודק אמת מעצמו.' },
    { term: 'RAG', desc: 'שליפת מסמכים רלוונטיים והכנסתם להקשר לפני התשובה, כדי שתישען על מקור.' },
  ];

  return (
    <div className="space-y-8">
      {/* Interactive 5-layer stack */}
      <section>
        <h2 className="text-xl font-bold text-[#1F2421] mb-2">התמונה הגדולה: חמש שכבות</h2>
        <p className="text-sm text-[#525B56] mb-4">לחצו על כל שכבה כדי להבין מה תפקידה בתהליך העבודה:</p>

        <div className="space-y-2">
          {layers.map((l, idx) => {
            const active = selectedLayer === idx;
            return (
              <button
                key={l.num}
                type="button"
                onClick={() => setSelectedLayer(idx)}
                className={`w-full text-right rounded-xl border px-5 py-3.5 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                  active
                    ? 'bg-[#F8EFE9] border-[#D9B69E] text-[#1F2421]'
                    : 'bg-white border-[#DCD8CE] text-[#3F4843] hover:bg-[#FAF9F6]'
                }`}
              >
                <span className="font-bold text-[15px]">
                  <span className={`font-mono ml-2 tabular-nums ${active ? 'text-[#A45322]' : 'text-[#8B928E]'}`}>
                    {l.num}.
                  </span>
                  {l.name}
                </span>
                <span className={`text-sm ${active ? 'text-[#4C2812]' : 'text-[#525B56]'}`}>{l.desc}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* LLM Glossary Table */}
      <section>
        <h2 className="text-xl font-bold text-[#1F2421] mb-2">איך מודל שפה עובד</h2>
        <p className="text-sm text-[#525B56] mb-4">
          מודל שפה מנבא שוב ושוב מה היחידה הבאה בטקסט. מכאן באות גם היכולות שלו וגם הטעויות.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[#DCD8CE] bg-white">
          <table className="w-full text-right border-collapse">
            <tbody className="divide-y divide-[#ECE9E1] text-sm">
              {llmTerms.map((t) => (
                <tr key={t.term}>
                  <td className="py-3.5 px-5 font-bold text-[#1F2421] whitespace-nowrap align-top w-40">{t.term}</td>
                  <td className="py-3.5 px-5 text-[#4A524D] leading-relaxed">{t.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

/* ── Page 9: בחירת מילה, תמונה ווידאו ── */
export const LessonImageVideo: React.FC = () => {
  return (
    <div className="space-y-8">
      <NextTokenSimulator />
      <DiffusionSimulator />

      <div className="overflow-x-auto rounded-2xl border border-[#DCD8CE] bg-white">
        <table className="w-full text-right border-collapse text-sm">
          <tbody className="divide-y divide-[#ECE9E1]">
            {[
              { term: 'דיפוזיה', desc: 'המודל לומד להסיר רעש. ביצירה הוא מתחיל מרעש אקראי ומנקה אותו בהדרגה, לפי הפרומפט, עד שמתקבלת תמונה.' },
              { term: 'מרחב סמוי (Latent)', desc: 'ייצוג דחוס של התמונה. העבודה נעשית בו כי הוא קטן ומהיר יותר מפיקסלים. רשת VAE דוחסת ומשחזרת.' },
              { term: 'DiT', desc: 'דיפוזיה על בסיס טרנספורמר. זה המבנה של Kling, והוא בוחן יחד מרחב וזמן כדי שהתנועה תישאר רציפה.' },
              { term: 'תמונת ייחוס', desc: 'תמונה שמצורפת לפרומפט ושומרת על צורה, סגנון או דמות. שימושי להנפשת הדמיה קיימת.' },
            ].map((row) => (
              <tr key={row.term}>
                <td className="py-3.5 px-5 font-bold text-[#1F2421] whitespace-nowrap align-top w-44">{row.term}</td>
                <td className="py-3.5 px-5 text-[#4A524D] leading-relaxed">{row.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ── Page 10: כתיבת פרומפטים + בונה פרומפטים אינטראקטיבי ── */
export const LessonPrompting: React.FC = () => {
  const [fields, setFields] = useState({
    context: 'אני סטודנט לאדריכלות נוף. אני מתכנן חצר של 200 מ״ר בחיפה.',
    goal: 'הצע 8 צמחים.',
    material: 'בשמש מלאה ועם השקיה מועטה.',
    constraints: 'לפחות 3 עצים או שיחים גבוהים. סמן כל נתון שאינך בטוח בו.',
    example: '',
    format: 'הצג טבלה: שם, גובה, עונת פריחה וצריכת מים.',
  });

  const assembledPrompt = useMemo(() => {
    return [
      fields.context,
      fields.material,
      fields.goal,
      fields.constraints,
      fields.example ? `דוגמה לסגנון שאהבתי: ${fields.example}` : '',
      fields.format,
    ]
      .filter((s) => s.trim().length > 0)
      .join(' ');
  }, [fields]);

  const techniques = [
    { name: 'פירוק לשלבים', desc: 'קודם תוכנית, אחר כך ביצוע. כך מתקנים כיוון מוקדם.' },
    { name: 'שאלות קודם', desc: '״לפני שאתה מתחיל, שאל אותי מה חסר לך״.' },
    { name: 'Few shot', desc: 'נותנים שתיים או שלוש דוגמאות, והמודל ממשיך באותו דפוס.' },
    { name: 'ביקורת עצמית', desc: '״מצא שלוש חולשות בתשובה ותקן אותן״. עוזר, אבל לא מחליף בדיקה שלכם.' },
    { name: 'תיקון ממוקד', desc: '״שנה רק את הטור השלישי״ במקום לבקש הכול מחדש.' },
    { name: 'שיחה חדשה', desc: 'כשהשיחה ארוכה ומבולגנת, מתחילים מחדש עם סיכום קצר.' },
  ];

  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed">
        פרומפט טוב נותן למודל את מה שהייתם מסבירים לעוזר חדש ביום הראשון שלו. בנו כאן פרומפט משלכם והעתיקו אותו:
      </p>

      {/* Interactive Prompt Builder */}
      <div className="rounded-2xl border border-[#DCD8CE] bg-white p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { key: 'context', label: 'הקשר', hint: 'מי אתם, מה הפרויקט ולמי התוצאה מיועדת' },
            { key: 'goal', label: 'מטרה', hint: 'מה בדיוק צריך לקבל, בפועל אחד ברור: השווה, תכנן, קצר' },
            { key: 'material', label: 'חומר / נתונים', hint: 'קובץ, מידות, תנאי שמש, רשימת צמחים' },
            { key: 'constraints', label: 'מגבלות', hint: 'מה חובה, מה אסור ומה לא ידוע' },
            { key: 'example', label: 'דוגמה (לא חובה)', hint: 'תוצאה אחת שאהבתם. עוזרת יותר מתיאור ארוך' },
            { key: 'format', label: 'פורמט', hint: 'טבלה, רשימה, קוד או פסקה, ובאיזה אורך' },
          ].map((item) => (
            <label key={item.key} className="block space-y-1">
              <span className="text-sm font-semibold text-[#1F2421] block">{item.label}</span>
              <span className="text-xs text-[#6B736E] block">{item.hint}</span>
              <textarea
                rows={2}
                value={fields[item.key as keyof typeof fields]}
                onChange={(e) => setFields((p) => ({ ...p, [item.key]: e.target.value }))}
                className="w-full rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] px-3 py-2 text-sm text-[#1F2421] focus:bg-white focus:border-[#A45322] transition-colors resize-none"
              />
            </label>
          ))}
        </div>

        <div className="rounded-xl bg-[#F8EFE9] border border-[#E6CEBE] p-4">
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="text-xs font-semibold text-[#87431A]">הפרומפט המורכב (מוכן להעתקה)</span>
            <CopyButton text={assembledPrompt} label="העתק פרומפט" />
          </div>
          <p className="text-[15px] text-[#1F2421] leading-relaxed">{assembledPrompt || 'מלאו לפחות שדה אחד למעלה...'}</p>
        </div>
      </div>

      {/* Techniques */}
      <section>
        <h2 className="text-xl font-bold text-[#1F2421] mb-4">טכניקות שכדאי להכיר</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {techniques.map((t) => (
            <div key={t.name} className="rounded-xl border border-[#DCD8CE] bg-white p-4">
              <h3 className="text-sm font-bold text-[#A45322] mb-1">{t.name}</h3>
              <p className="text-sm text-[#4A524D] leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Callout tone="neutral" title="פרומפט לתמונה או לווידאו">
        מתארים לפי הסדר: <strong>נושא, מקום, צמחייה וחומרים, תאורה ושעה, זווית מצלמה, סגנון.</strong> בווידאו מוסיפים
        תנועה אחת ברורה, למשל ״המצלמה מתקדמת לאט לאורך השביל״.
      </Callout>
    </div>
  );
};

/* ── Page 11: הכלים, האתר ו־PRD ── */
export const LessonToolsPRD: React.FC = () => {
  const tools = [
    { name: 'Kling', behind: 'מודל וידאו מסוג DiT של חברת Kuaishou הסינית. הושק ב־2024', use: 'הנפשת הדמיה או סקיצה לסרטון קצר' },
    { name: 'AI Studio', behind: 'גישה למודלי Gemini של Google, עם שליטה בהגדרות', use: 'ניסוי פרומפטים ובניית אב־טיפוס' },
    { name: 'Antigravity', behind: 'סביבת סוכנים של Google. לסוכנים יש גישה לעורך, למסוף ולדפדפן. הושקה בנובמבר 2025, וגרסה 2.0 במאי 2026', use: 'בניית אתר או כלי שלם מתוך PRD' },
    { name: 'Blender', behind: 'תוכנת קוד פתוח עם ממשק Python. יש לה מחבר רשמי ל־Claude מאפריל 2026', use: 'מידול, חומרים, תאורה ורינדור' },
    { name: 'Rhino', behind: 'מידול NURBS מדויק, עם Grasshopper ו־Python. יש שרת MCP של McNeel היצרנית, וגם שרתים קהילתיים', use: 'גיאומטריה מדויקת ואוטומציה' },
    { name: 'Vercel', behind: 'אירוח שמושך קוד, לרוב מ־GitHub, בונה אותו ומפיץ אותו בשרתים ברחבי העולם', use: 'פרסום אתר או תיק עבודות' },
  ];

  const prdItems = [
    { num: 1, title: 'מטרה', desc: 'איזו בעיה פותרים, במשפט אחד.' },
    { num: 2, title: 'משתמשים', desc: 'מי ישתמש ובאיזה מצב.' },
    { num: 3, title: 'פיצ׳רים', desc: 'מה חובה עכשיו ומה נשאר לאחר כך.' },
    { num: 4, title: 'מסכים ועיצוב', desc: 'אילו דפים יש, באיזה סגנון, ודוגמאות.' },
    { num: 5, title: 'מגבלות', desc: 'שפה, מימין לשמאל, מובייל, טכנולוגיה.' },
    { num: 6, title: 'בדיקה', desc: 'איך יודעים שזה עובד.' },
  ];

  const prdTemplate = `1. מטרה: \n2. משתמשים: \n3. פיצ׳רים (חובה עכשיו / לאחר כך): \n4. מסכים ועיצוב: \n5. מגבלות (עברית RTL, מובייל): \n6. בדיקה (איך יודעים שעובד): `;

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-xl font-bold text-[#1F2421] mb-4">מה עומד מאחורי כל כלי</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tools.map((tool) => (
            <div key={tool.name} className="rounded-xl border border-[#DCD8CE] bg-white p-5">
              <div className="flex items-baseline justify-between gap-2 mb-2">
                <h3 className="text-lg font-bold text-[#1F2421] font-mono">{tool.name}</h3>
                <span className="text-xs font-medium text-[#A45322]">{tool.use}</span>
              </div>
              <p className="text-sm text-[#4A524D] leading-relaxed">{tool.behind}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[#1F2421] mb-4">מאחורי האתר</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#DCD8CE] bg-white">
          <table className="w-full text-right border-collapse text-sm">
            <tbody className="divide-y divide-[#ECE9E1]">
              {[
                { k: 'צד לקוח (Frontend)', v: 'מה שרץ בדפדפן: HTML, CSS ו־JS' },
                { k: 'צד שרת (Backend)', v: 'מה שרץ בשרת: חישובים, משתמשים ונתונים. כאן נכנסות Python או PHP' },
                { k: 'מסד נתונים', v: 'המקום שבו המידע נשמר לאורך זמן' },
                { k: 'Deploy', v: 'העלאת הגרסה לאוויר' },
                { k: 'מפתח API', v: 'סיסמה של תוכנה. לא שמים אותו בקוד של הדפדפן ולא מעלים ל־GitHub' },
              ].map((row) => (
                <tr key={row.k}>
                  <td className="py-3 px-5 font-semibold text-[#1F2421] whitespace-nowrap">{row.k}</td>
                  <td className="py-3 px-5 text-[#4A524D]">{row.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DCD8CE] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-xl font-bold text-[#1F2421]">איך כותבים PRD טוב ל־AI</h2>
          <CopyButton text={prdTemplate} label="העתק תבנית PRD" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {prdItems.map((p) => (
            <div key={p.num} className="rounded-xl bg-[#F7F6F2] border border-[#E3E0D8] p-4">
              <p className="text-sm font-bold text-[#A45322] mb-1">
                {p.num}. {p.title}
              </p>
              <p className="text-sm text-[#4A524D]">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ── Page 12: AI באדריכלות נוף ── */
export const LessonLandscapeWorkflow: React.FC = () => {
  const [checkedSteps, setCheckedSteps] = useStoredState<Record<number, boolean>>('ai_booklet_landscape_v1', {});
  const workflow = [
    { num: 1, stage: 'איסוף נתונים', tools: 'QGIS, ArcGIS', ai: 'כתיבת סקריפטים לניקוי שכבות ולחיתוך, והסבר על כלים', check: 'מערכת הקואורדינטות, תאריך הנתונים והמקור' },
    { num: 2, stage: 'ניתוח האתר', tools: 'QGIS, Claude', ai: 'ניסוח ממצאים ובניית קריטריונים לשיפוע, למפנה ולניקוז', check: 'שהמסקנות נובעות מהמפות, וביקור בשטח' },
    { num: 3, stage: 'רעיון', tools: 'Claude, מחולל תמונות', ai: 'חלופות, לוחות השראה ושאלות ביקורתיות', check: 'התאמה לאקלים, למשתמשים ולמקום' },
    { num: 4, stage: 'מודל', tools: 'Rhino, MCP', ai: 'יצירת גיאומטריה חוזרת, סידור שכבות וסקריפטים', check: 'יחידות, מידות, גבהים ומשטחים סגורים' },
    { num: 5, stage: 'צמחייה', tools: 'Claude, מאגרי צמחים', ai: 'סינון ראשוני וארגון הטבלה', check: 'כל צמח מול מקור מקומי: מים, גודל בוגר, רעילות ומין פולש' },
    { num: 6, stage: 'הדמיה', tools: 'Blender, מחולל תמונות', ai: 'חומרים, אור ואווירה', check: 'שההדמיה לא מציגה מה שאין בתוכנית' },
    { num: 7, stage: 'סרטון', tools: 'Kling', ai: 'הנפשת הדמיה קיימת', check: 'עיוותים: עצים שמשתנים, אנשים ומדרגות' },
    { num: 8, stage: 'הצגה', tools: 'HTML, Vercel', ai: 'בניית אתר לתיק עבודות', check: 'קישורים, תצוגה בטלפון וקרדיטים' },
  ];

  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed max-w-2xl">
        בכל שלב AI מזרז את העבודה, אבל האחריות על המידע ועל התכנון נשארת אצלכם. סמנו שלבים כדי לעקוב אחרי פרויקט:
      </p>

      <div className="space-y-3">
        {workflow.map((w) => {
          const done = !!checkedSteps[w.num];
          return (
            <div
              key={w.num}
              className={`rounded-2xl border p-4 sm:p-5 transition-colors grid grid-cols-1 lg:grid-cols-[170px_1fr_1fr] gap-4 items-start ${
                done ? 'bg-[#EDF3F0]/60 border-[#C9D8CE]' : 'bg-white border-[#DCD8CE]'
              }`}
            >
              <button
                type="button"
                onClick={() => setCheckedSteps((p) => ({ ...p, [w.num]: !p[w.num] }))}
                className="flex items-start gap-3 text-right cursor-pointer"
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                    done ? 'bg-[#2F5D46] border-[#2F5D46] text-white' : 'border-[#C6C1B5] bg-white'
                  }`}
                >
                  {done && <Check className="w-3.5 h-3.5" />}
                </span>
                <span>
                  <span className="block text-sm font-bold text-[#1F2421]">
                    {w.num}. {w.stage}
                  </span>
                  <span className="block text-xs text-[#525B56] mt-0.5 font-mono">{w.tools}</span>
                </span>
              </button>

              <div>
                <p className="text-xs font-semibold text-[#2F5D46] mb-1">במה AI עוזר</p>
                <p className="text-sm text-[#1F2421] leading-relaxed">{w.ai}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#87431A] mb-1">מה בודקים ידנית</p>
                <p className="text-sm text-[#4A524D] leading-relaxed">{w.check}</p>
              </div>
            </div>
          );
        })}
      </div>

      <Callout tone="lvl2" title="טיפ למעבר מ־GIS ל־Rhino">
        עבדו ברשת ישראל החדשה (<strong>EPSG 2039</strong>), שיחידותיה מטרים. הקואורדינטות בה גדולות מאוד, ולכן מזיזים
        את המודל קרוב לראשית הצירים ורושמים את ההזזה, כדי שאפשר יהיה לחזור למיקום האמיתי.
      </Callout>
    </div>
  );
};

/* ── Page 13: AI בתואר עיצובי ── */
export const LessonDesignDegree: React.FC = () => {
  const parallel = [
    { studio: 'בריף', ai: 'PRD או פרומפט' },
    { studio: 'סקיצות', ai: 'חלופות' },
    { studio: 'ביקורת', ai: 'בדיקה ותיקון' },
    { studio: 'פיתוח', ai: 'סיבוב נוסף' },
    { studio: 'הגשה', ai: 'תוצאה בדוקה' },
  ];

  const courses = [
    { name: 'סטודיו', ai: 'חלופות מהירות, שאלות של מבקר, לוחות השראה', you: 'הרעיון, הבחירה והנימוק' },
    { name: 'ניתוח אתר ו־GIS', ai: 'סקריפטים, סיכום נתונים, ניסוח ממצאים', you: 'הביקור בשטח והפרשנות' },
    { name: 'צמחייה', ai: 'סינון, השוואה ולוח פריחה', you: 'ההתאמה למקום, מול מקור מקומי' },
    { name: 'ייצוג והדמיה', ai: 'אווירה, חומרים והנפשה', you: 'הסקיצה, הקומפוזיציה והאמינות' },
    { name: 'תכנון פרמטרי', ai: 'כתיבת Python ו־Grasshopper והסבר שגיאות', you: 'הכללים שלפיהם הצורה משתנה' },
    { name: 'היסטוריה ותיאוריה', ai: 'הסבר מושגים ומציאת כיווני חיפוש', you: 'קריאת המקור והטיעון' },
    { name: 'תיק עבודות', ai: 'בניית אתר, עריכת טקסט', you: 'מה להציג ואיזה סיפור לספר' },
  ];

  return (
    <div className="space-y-8">
      <p className="text-lg text-[#2C332F] leading-relaxed">
        דרך העבודה עם AI דומה למה שכבר לומדים בסטודיו: מגדירים בעיה, מציעים, מקבלים ביקורת ומתקנים.
      </p>

      {/* Studio Parallel Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {parallel.map((p, idx) => (
          <div
            key={p.studio}
            className={`rounded-xl border p-4 text-center ${
              idx === 2
                ? 'bg-[#2F5D46] border-[#2F5D46] text-white'
                : 'bg-white border-[#DCD8CE] text-[#1F2421]'
            }`}
          >
            <p className="text-base font-bold">{p.studio}</p>
            <p className={`text-xs mt-1 ${idx === 2 ? 'text-white/85' : 'text-[#525B56]'}`}>{p.ai}</p>
          </div>
        ))}
      </div>

      {/* Courses Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#DCD8CE] bg-white">
        <table className="w-full text-right border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#E3E0D8] bg-[#F7F6F2] text-xs font-semibold text-[#525B56]">
              <th className="py-3 px-5">הקורס</th>
              <th className="py-3 px-5 text-[#2F5D46]">במה AI עוזר</th>
              <th className="py-3 px-5 text-[#A45322]">מה נשאר שלכם</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECE9E1]">
            {courses.map((c) => (
              <tr key={c.name}>
                <td className="py-3.5 px-5 font-bold text-[#1F2421] whitespace-nowrap">{c.name}</td>
                <td className="py-3.5 px-5 text-[#3B433E]">{c.ai}</td>
                <td className="py-3.5 px-5 text-[#6B3212] font-medium">{c.you}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Callout tone="lvl2" title="שאלות שכדאי להביא לסטודיו">
        <ul className="space-y-1.5 list-disc list-inside mb-3">
          <li>אם AI מציע מאה חלופות, מהם הקריטריונים שלי לבחירה?</li>
          <li>האם התמונה יפה כי הרעיון טוב, או כי המודל תמיד עושה תמונות יפות?</li>
          <li>מה ייחודי למקום הזה ולא היה מופיע בפרומפט כללי?</li>
          <li>איזה שלב אני רוצה לעשות ביד, כי שם אני לומד?</li>
        </ul>
        <p className="font-semibold text-[#1F2421]">
          הכלל המרכזי: להשתמש ב־AI כדי לבדוק יותר אפשרויות, ולא כדי לדלג על ההחלטה.
        </p>
      </Callout>
    </div>
  );
};

/* ── Page 14: אתיקה, זכויות והצהרה ── */
export const LessonEthics: React.FC = () => {
  const [aiParts, setAiParts] = useState('ב־Claude לניסוח ראשוני ולכתיבת סקריפט ב־Python, וב־Kling להנפשת הדמיה שיצרתי');
  const [myParts, setMyParts] = useState('ניתוח האתר, התכנון ובחירת הצמחייה');

  const declaration = `השתמשתי ${aiParts}. ${myParts} נעשו על ידי. בדקתי את כל הנתונים והמקורות.`;

  const principles = [
    { k: 'כללי הקורס', v: 'הם קובעים מה מותר. אם לא כתוב, שואלים את המרצה לפני ההגשה.' },
    { k: 'הצהרה', v: 'מציינים באיזה כלי השתמשתם, לשם מה, ומה עשיתם בעצמכם.' },
    { k: 'מקורות', v: 'מודל יכול להמציא מאמר שנראה אמיתי. פותחים כל מקור לפני שמצטטים.' },
    { k: 'זכויות בתמונות', v: 'הדין על יצירות AI שונה בין מדינות ועדיין מתפתח. בודקים את תנאי השירות, במיוחד לשימוש מסחרי.' },
    { k: 'סגנון של יוצר חי', v: 'עדיף לתאר תכונות (אור, חומר, קומפוזיציה) ולא לבקש חיקוי בשם.' },
    { k: 'אנשים בתמונות', v: 'לא מעלים תמונה של אדם מזוהה בלי הסכמתו.' },
    { k: 'יושר בהדמיה', v: 'מסמנים ״הדמיה״ ולא מציגים צמחייה בוגרת כאילו זה המצב ביום הנטיעה.' },
  ];

  return (
    <div className="space-y-8">
      <div className="overflow-x-auto rounded-2xl border border-[#DCD8CE] bg-white">
        <table className="w-full text-right border-collapse text-sm">
          <tbody className="divide-y divide-[#ECE9E1]">
            {principles.map((p) => (
              <tr key={p.k}>
                <td className="py-3.5 px-5 font-bold text-[#1F2421] whitespace-nowrap align-top w-40">{p.k}</td>
                <td className="py-3.5 px-5 text-[#4A524D] leading-relaxed">{p.v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Interactive AI Declaration Builder */}
      <section className="rounded-2xl border border-[#C9D8CE] bg-[#EDF3F0]/55 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#1F2421]">עריכת הצהרת שימוש ב־AI להגשה</h2>
          <CopyButton text={declaration} label="העתק הצהרה" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="text-xs font-medium text-[#224735] space-y-1">
            <span>באיזה כלי השתמשתם ולשם מה?</span>
            <input
              type="text"
              value={aiParts}
              onChange={(e) => setAiParts(e.target.value)}
              className="w-full rounded-xl border border-[#CBDAD0] bg-white px-3 py-2 text-sm text-[#1F2421]"
            />
          </label>
          <label className="text-xs font-medium text-[#224735] space-y-1">
            <span>מה עשיתם בעצמכם?</span>
            <input
              type="text"
              value={myParts}
              onChange={(e) => setMyParts(e.target.value)}
              className="w-full rounded-xl border border-[#CBDAD0] bg-white px-3 py-2 text-sm text-[#1F2421]"
            />
          </label>
        </div>
        <div className="rounded-xl bg-white border border-[#CBDAD0] p-4 text-[15px] text-[#1F2421] leading-relaxed">
          ״{declaration}״
        </div>
        <p className="text-xs text-[#3B5245]">כותבים רק מה שבאמת נכון לגבי העבודה שלכם.</p>
      </section>

      <Callout tone="warning" title="איפה צריך להיזהר">
        <ul className="space-y-1.5 list-disc list-inside">
          <li><strong>דיוק:</strong> מידות, תקנים ומקורות בודקים ידנית. תמונה יפה אינה תוכנית נכונה.</li>
          <li><strong>הרשאות:</strong> שרת MCP יכול לשנות קבצים או להריץ קוד. מתקינים ממקור אמין ועובדים על עותק.</li>
          <li><strong>הזרקת פרומפט:</strong> הוראות שמוסתרות באתר או בקובץ עלולות להטות סוכן.</li>
          <li><strong>פרטיות וזכויות:</strong> לא מעלים חומר רגיש בלי לבדוק את תנאי השירות ואת כללי המוסד.</li>
        </ul>
      </Callout>

      <div className="flex items-center gap-2 text-xs text-[#6B736E]">
        <AlertTriangle className="w-3.5 h-3.5 text-[#A45322] shrink-0" />
        <span>תמיד שמרו עותק מקור של הקבצים שלכם לפני שמחברים סוכן או סקריפט אוטומטי.</span>
      </div>
    </div>
  );
};
