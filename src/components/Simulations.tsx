import React, { useEffect, useMemo, useState } from 'react';
import { Play, Pause, RotateCcw, Shuffle, AlertTriangle, CheckCircle2, ArrowLeft } from 'lucide-react';

/* ──────────────────────────────────────────────────────────
 * 1. Next Token Probability Simulator (Page 9)
 * ────────────────────────────────────────────────────────── */
const BASE_TOKENS = [
  { word: 'עצים', baseProb: 0.62, note: 'המשך טבעי ושכיח ביותר במשפטים על שבילים' },
  { word: 'שיחים', baseProb: 0.21, note: 'מתאים מאוד בהקשר של גינון ושביל' },
  { word: 'ברושים', baseProb: 0.12, note: 'ספציפי יותר — מוסיף אופי מקומי' },
  { word: 'מכוניות', baseProb: 0.01, note: 'בלתי סביר, אבל בעל סיכוי קטן בטמפרטורה גבוהה' },
];

export const NextTokenSimulator: React.FC = () => {
  const [temperature, setTemperature] = useState(0.7);
  const [pickedWord, setPickedWord] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  const distribution = useMemo(() => {
    // Convert base probabilities to logits and apply temperature scaling
    const t = Math.max(0.15, temperature);
    const logits = BASE_TOKENS.map((item) => Math.log(item.baseProb) / t);
    const maxLogit = Math.max(...logits);
    const exps = logits.map((l) => Math.exp(l - maxLogit));
    const sumExp = exps.reduce((a, b) => a + b, 0);
    return BASE_TOKENS.map((item, idx) => ({
      ...item,
      prob: exps[idx] / sumExp,
    }));
  }, [temperature]);

  const sampleWord = () => {
    const r = Math.random();
    let acc = 0;
    let chosen = distribution[0].word;
    for (const item of distribution) {
      acc += item.prob;
      if (r <= acc) {
        chosen = item.word;
        break;
      }
    }
    setPickedWord(chosen);
    setHistory((prev) => [chosen, ...prev].slice(0, 6));
  };

  const tempLabel =
    temperature <= 0.35
      ? 'נמוכה (עקבית ושמרנית)'
      : temperature <= 1.05
      ? 'בינונית (מאוזנת)'
      : 'גבוהה (מגוונת ומפתיעה)';

  return (
    <div className="rounded-2xl border border-[#DCD8CE] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
        <div>
          <h3 className="text-lg font-semibold text-[#1F2421]">הדמיה: המודל בוחר את המילה הבאה</h3>
          <p className="text-sm text-[#525B56] mt-0.5">
            שנו את הטמפרטורה וראו איך הסיכויים לכל מילה משתנים. המספרים להמחשה בלבד.
          </p>
        </div>
        <button
          type="button"
          onClick={sampleWord}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#A45322] hover:bg-[#87431A] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Shuffle className="w-4 h-4" />
          <span>הגרל מילה</span>
        </button>
      </div>

      {/* Prompt Preview */}
      <div className="rounded-xl bg-[#F7F6F2] border border-[#E3E0D8] px-4 py-3.5 mb-5 text-lg font-medium text-[#1F2421]">
        ״בקצה השביל נטענו שורת{' '}
        <span
          className={`inline-block min-w-[68px] text-center px-2 py-0.5 rounded-lg transition-colors ${
            pickedWord ? 'bg-[#F8EFE9] text-[#87431A] font-bold border border-[#E6CEBE]' : 'bg-[#E9E6DE] text-[#6E7570]'
          }`}
        >
          {pickedWord ?? '...'}
        </span>
        ״
      </div>

      {/* Bars */}
      <div className="space-y-3 mb-6">
        {distribution.map((item) => {
          const pct = Math.round(item.prob * 100);
          const isPicked = pickedWord === item.word;
          return (
            <div key={item.word} className="grid grid-cols-[72px_1fr_48px] items-center gap-3">
              <span className={`text-sm font-semibold ${isPicked ? 'text-[#87431A]' : 'text-[#1F2421]'}`}>
                {item.word}
              </span>
              <div className="h-7 rounded-lg bg-[#F0EEE8] overflow-hidden relative">
                <div
                  className={`h-full rounded-lg transition-all duration-200 ${
                    isPicked ? 'bg-[#A45322]' : 'bg-[#2F5D46]'
                  }`}
                  style={{ width: `${Math.max(1.5, pct)}%`, opacity: isPicked ? 1 : 0.85 }}
                />
              </div>
              <span className="text-sm font-mono font-semibold tabular-nums text-left text-[#1F2421]">
                {pct}%
              </span>
            </div>
          );
        })}
      </div>

      {/* Temperature Slider */}
      <div className="pt-4 border-t border-[#E3E0D8] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <label htmlFor="temp-slider" className="font-semibold text-[#1F2421]">
            טמפרטורה (Temperature): <span className="font-mono tabular-nums text-[#A45322]">{temperature.toFixed(1)}</span>
          </label>
          <span className="text-xs font-medium text-[#525B56]">{tempLabel}</span>
        </div>
        <input
          id="temp-slider"
          type="range"
          min="0.2"
          max="1.8"
          step="0.1"
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="w-full studio-slider"
          style={{ ['--slider-accent' as string]: '#A45322' }}
        />
        <div className="flex justify-between text-xs text-[#6B736E] tabular-nums">
          <span>0.2 — מדויקת</span>
          <span>1.0 — רגילה</span>
          <span>1.8 — יצירתית מאוד</span>
        </div>
      </div>

      {history.length > 0 && (
        <div className="mt-4 pt-3 border-t border-[#ECE9E1] flex flex-wrap items-center gap-2 text-xs text-[#525B56]">
          <span>הגרלות אחרונות:</span>
          {history.map((w, idx) => (
            <span key={`${w}-${idx}`} className="font-medium text-[#1F2421]">
              {w}
              {idx < history.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

/* ──────────────────────────────────────────────────────────
 * 2. Diffusion Denoising Simulator (Page 9)
 * ────────────────────────────────────────────────────────── */
const DIFFUSION_STAGES = [
  { step: 0, label: 'רעש אקראי', desc: 'המודל מתחיל מתמונה של רעש סטטי מוחלט, בלי שום צורה מזוהה.' },
  { step: 1, label: 'כתמים', desc: 'בשלבים הראשונים מסירים חלק מהרעש ומופיעים אזורי אור וצל כלליים.' },
  { step: 2, label: 'צורות', desc: 'הפרומפט מכוון את המודל: מתחילים לזהות קו אופק, שביל ושני עצים.' },
  { step: 3, label: 'פרטים', desc: 'הקצוות מתחדדים והמרחב הסמוי (Latent) מתבהר לתמונה ברורה.' },
  { step: 4, label: 'תמונה', desc: 'התוצאה הסופית: גינה עם שביל ושני עצים, בנויה בהדרגה מפרומפט.' },
];

export const DiffusionSimulator: React.FC = () => {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Deterministic pseudo-random noise grid so transitions never flicker wildly
  const noiseCells = useMemo(() => {
    const cells: { x: number; y: number; shade: number }[] = [];
    for (let y = 0; y < 12; y++) {
      for (let x = 0; x < 12; x++) {
        const seed = Math.sin((x + 1) * 12.9898 + (y + 1) * 78.233) * 43758.5453;
        const val = seed - Math.floor(seed);
        cells.push({ x, y, shade: Math.round(60 + val * 165) });
      }
    }
    return cells;
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStage((prev) => {
        if (prev >= 4) {
          setPlaying(false);
          return 4;
        }
        return prev + 1;
      });
    }, 950);
    return () => window.clearInterval(timer);
  }, [playing]);

  const handlePlay = () => {
    if (stage >= 4) setStage(0);
    setPlaying((p) => !p);
  };

  const noiseOpacity = [0.95, 0.65, 0.35, 0.14, 0][stage];
  const sceneOpacity = [0.05, 0.35, 0.68, 0.9, 1][stage];
  const blurPx = [8, 5, 2.5, 0.8, 0][stage];

  return (
    <div className="rounded-2xl border border-[#DCD8CE] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-lg font-semibold text-[#1F2421]">איך נוצרים תמונה ווידאו (דיפוזיה)</h3>
          <p className="text-sm text-[#525B56] mt-0.5">
            גררו את המחוון או לחצו הפעל כדי לראות איך המודל מסיר רעש צעד אחר צעד.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePlay}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2F5D46] hover:bg-[#254A37] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{playing ? 'עצור' : stage === 4 ? 'הפעל מהתחלה' : 'הפעל'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStage(0);
            }}
            className="p-2 rounded-xl border border-[#DCD8CE] bg-white hover:bg-[#F2EFE8] text-[#4A524D] cursor-pointer"
            aria-label="אפס שלב"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Split: Live Frame + 5-Step Strip */}
      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 items-center">
        <div className="mx-auto w-full max-w-[260px]">
          <div className="relative aspect-square rounded-xl overflow-hidden border border-[#D4CFC4] bg-[#E8E6E0]">
            {/* Underlying Clean Landscape Scene */}
            <svg
              viewBox="0 0 240 240"
              className="w-full h-full transition-all duration-300"
              style={{ opacity: sceneOpacity, filter: `blur(${blurPx}px)` }}
              aria-label="הדמיית נוף של שני עצים ושביל"
            >
              {/* Sky */}
              <rect width="240" height="150" fill="#DDE6EC" />
              {/* Soft Distant Hill */}
              <path d="M0 150 Q 80 118 165 138 T 240 132 L 240 160 L 0 160 Z" fill="#B8C8BA" />
              {/* Lawn */}
              <rect y="146" width="240" height="94" fill="#89A483" />
              {/* Curved Path */}
              <path d="M100 240 C 102 200, 114 176, 119 148 L 128 148 C 134 178, 148 205, 160 240 Z" fill="#E3D4BC" />
              {/* Left Tree */}
              <rect x="48" y="128" width="9" height="44" rx="2" fill="#6F543E" />
              <circle cx="52" cy="110" r="32" fill="#3D6B4F" />
              <circle cx="62" cy="100" r="18" fill="#4D7F5F" opacity="0.65" />
              {/* Right Larger Tree */}
              <rect x="172" y="114" width="12" height="62" rx="2" fill="#634A36" />
              <circle cx="178" cy="92" r="42" fill="#2F5D46" />
              <circle cx="164" cy="79" r="21" fill="#467A5C" opacity="0.55" />
            </svg>

            {/* Noise Overlay Layer */}
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 w-full h-full transition-opacity duration-300 pointer-events-none"
              style={{ opacity: noiseOpacity }}
              preserveAspectRatio="none"
            >
              {noiseCells.map((cell) => {
                // Keep a few larger patches in early stages to echo the booklet diagram
                if (stage === 3 && (cell.x + cell.y) % 2 === 0) return null;
                return (
                  <rect
                    key={`${cell.x}-${cell.y}`}
                    x={cell.x * 10}
                    y={cell.y * 10}
                    width="10"
                    height="10"
                    fill={`rgb(${cell.shade}, ${cell.shade}, ${cell.shade})`}
                  />
                );
              })}
            </svg>
          </div>
          <p className="text-center text-xs font-medium text-[#525B56] mt-2 tabular-nums">
            שלב {stage + 1} מתוך 5 — {DIFFUSION_STAGES[stage].label}
          </p>
        </div>

        <div className="space-y-5">
          {/* 5 clickable step buttons */}
          <div className="grid grid-cols-5 gap-1.5">
            {DIFFUSION_STAGES.map((s) => {
              const active = stage === s.step;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setStage(s.step);
                  }}
                  className={`py-2 px-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer text-center ${
                    active
                      ? 'bg-[#2F5D46] text-white border-[#2F5D46]'
                      : 'bg-[#F7F6F2] text-[#4A524D] border-[#DCD8CE] hover:bg-[#ECE9E1]'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm font-medium text-[#1F2421]">
              <label htmlFor="diffusion-slider">רמת ניקוי הרעש</label>
              <span className="font-mono tabular-nums text-[#2F5D46]">{stage * 25}%</span>
            </div>
            <input
              id="diffusion-slider"
              type="range"
              min="0"
              max="4"
              step="1"
              value={stage}
              onChange={(e) => {
                setPlaying(false);
                setStage(parseInt(e.target.value, 10));
              }}
              className="w-full studio-slider"
              style={{ ['--slider-accent' as string]: '#2F5D46' }}
            />
          </div>

          <div className="rounded-xl bg-[#F7F6F2] border border-[#E3E0D8] p-4">
            <p className="text-sm font-semibold text-[#1F2421] mb-1">
              {DIFFUSION_STAGES[stage].step + 1}. {DIFFUSION_STAGES[stage].label}
            </p>
            <p className="text-sm text-[#4A524D] leading-relaxed">{DIFFUSION_STAGES[stage].desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────
 * 3. Rhino Agent Loop Simulator (Page 15)
 * ────────────────────────────────────────────────────────── */
const AGENT_ROUNDS = [
  {
    round: 0,
    title: 'סיבוב 1: קריאת השטח',
    action: 'קורא את הקו ואת קיר הבניין',
    result: 'קו באורך 48 מטר, קיר בניין קרוב לקצה המערבי',
    stageLabel: 'תכנון ובדיקה ראשונית',
  },
  {
    round: 1,
    title: 'סיבוב 2: הצבת נקודות',
    action: 'מציב נקודה כל 6 מטר',
    result: 'נוצרו 9 נקודות (0, 6, 12, 18, 24, 30, 36, 42, 48 מ׳)',
    stageLabel: 'פעולה (שימוש בכלים)',
  },
  {
    round: 2,
    title: 'סיבוב 3: מדידת מרחק',
    action: 'מודד מרחק מכל נקודה לבניין',
    result: '2 נקודות קרובות מדי (פחות מ־3 מטר מהקיר)',
    stageLabel: 'בדיקה עצמית',
  },
  {
    round: 3,
    title: 'סיבוב 4: תיקון ובדיקה',
    action: 'מסיר את השתיים ובודק שוב',
    result: '7 עצים נותרו, וכולם במרחק תקין מהבניין',
    stageLabel: 'תיקון ואימות',
  },
  {
    round: 4,
    title: 'סיום: דיווח למשתמש',
    action: 'מדווח מה הוסר ולמה',
    result: 'אתם מחליטים אם הפריסה מתאימה לפרויקט',
    stageLabel: 'תוצאה סופית',
  },
];

export const RhinoAgentSimulator: React.FC = () => {
  const [step, setStep] = useState(0);

  // 48m line rendered across x = 40..520 (10px per meter)
  const points = [0, 6, 12, 18, 24, 30, 36, 42, 48];
  const collidingIndices = [0, 1]; // closest to the building on the left

  return (
    <div className="rounded-2xl border border-[#DCD8CE] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <h3 className="text-lg font-semibold text-[#1F2421]">הדמיה: סוכן מציב עצים ב־Rhino</h3>
          <p className="text-sm text-[#525B56] mt-0.5">
            הבקשה: ״הצב עצים כל 6 מטר לאורך הקו, ולא קרוב מ־3 מטר לבניין״. (דוגמה להמחשה)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="px-3 py-1.5 rounded-lg border border-[#DCD8CE] text-xs font-medium text-[#1F2421] bg-white hover:bg-[#F2EFE8] disabled:opacity-40 cursor-pointer"
          >
            הקודם
          </button>
          <button
            type="button"
            onClick={() => setStep((s) => (s < 4 ? s + 1 : 0))}
            className="px-3.5 py-1.5 rounded-lg bg-[#2B4660] hover:bg-[#21374D] text-white text-xs font-medium cursor-pointer"
          >
            {step < 4 ? 'לסיבוב הבא' : 'התחל מחדש'}
          </button>
        </div>
      </div>

      {/* SVG Architectural Site Plan */}
      <div className="rounded-xl border border-[#D4DFE8] bg-[#F5F8FA] p-3 sm:p-4 mb-5 overflow-x-auto">
        <svg viewBox="0 0 580 185" className="w-full min-w-[420px] h-auto rounded-lg bg-[#F5F8FA]" aria-label="תכנית הצבת עצים ליד קיר בניין">
          {/* Grid ticks */}
          <defs>
            <pattern id="minorGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2EAF0" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="580" height="185" fill="url(#minorGrid)" rx="8" />

          {/* Building Footprint on the left */}
          <rect x="18" y="20" width="90" height="105" fill="#DCE4EC" stroke="#2B4660" strokeWidth="1.5" rx="4" />
          <text x="63" y="68" textAnchor="middle" fill="#1F2F3F" fontSize="13" fontWeight="700">
            בניין
          </text>
          <text x="63" y="86" textAnchor="middle" fill="#4A5D70" fontSize="10">
            קיר קיים
          </text>

          {/* 3m Exclusion Buffer Zone (shown clearly from step >= 2) */}
          {step >= 0 && (
            <g opacity={step >= 2 ? 1 : 0.35}>
              <rect
                x="108"
                y="20"
                width="36"
                height="105"
                fill="#A45322"
                fillOpacity={step === 2 ? 0.18 : 0.08}
                stroke="#A45322"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <text x="126" y="14" textAnchor="middle" fill="#87431A" fontSize="9.5" fontWeight="600">
                אזור אסור (3 מ׳)
              </text>
            </g>
          )}

          {/* 48m Planting Line */}
          <line x1="65" y1="145" x2="545" y2="145" stroke="#2B4660" strokeWidth="2.5" strokeLinecap="round" />
          <text x="305" y="172" textAnchor="middle" fill="#2B4660" fontSize="11.5" fontWeight="600">
            קו נטיעה — אורך 48 מטר
          </text>

          {/* Placed Trees */}
          {points.map((m, idx) => {
            if (step < 1) return null;
            const cx = 65 + m * 10;
            const isBad = collidingIndices.includes(idx);

            // Step 3 & 4: bad points removed
            if (step >= 3 && isBad) {
              return (
                <g key={m} opacity="0.55">
                  <circle cx={cx} cy={145} r="8" fill="none" stroke="#A45322" strokeWidth="1.5" strokeDasharray="3 3" />
                  <line x1={cx - 4} y1={141} x2={cx + 4} y2={149} stroke="#A45322" strokeWidth="1.5" />
                  <line x1={cx + 4} y1={141} x2={cx - 4} y2={149} stroke="#A45322" strokeWidth="1.5" />
                </g>
              );
            }

            // Step 2: highlight colliding points in terracotta
            const highlightError = step === 2 && isBad;
            return (
              <g key={m}>
                <circle
                  cx={cx}
                  cy={145}
                  r={highlightError ? 13 : 11}
                  fill={highlightError ? '#F8EFE9' : '#EDF3F0'}
                  stroke={highlightError ? '#A45322' : '#2F5D46'}
                  strokeWidth={highlightError ? 2.5 : 2}
                />
                <circle cx={cx} cy={145} r="3" fill={highlightError ? '#A45322' : '#2F5D46'} />
                <text
                  x={cx}
                  y={127}
                  textAnchor="middle"
                  fill={highlightError ? '#87431A' : '#2F5D46'}
                  fontSize="9.5"
                  fontWeight="600"
                >
                  {highlightError ? 'קרוב מדי!' : `${m} מ׳`}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Round Stepper Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">
        {AGENT_ROUNDS.map((r) => (
          <button
            key={r.round}
            type="button"
            onClick={() => setStep(r.round)}
            className={`px-2.5 py-2 rounded-lg text-xs font-medium border text-center transition-colors cursor-pointer ${
              step === r.round
                ? 'bg-[#2B4660] text-white border-[#2B4660]'
                : 'bg-[#F7F6F2] text-[#4A524D] border-[#DCD8CE] hover:bg-[#ECE9E1]'
            }`}
          >
            {r.round < 4 ? `סיבוב ${r.round + 1}` : 'סיום'}
          </button>
        ))}
      </div>

      {/* Current Round Details */}
      <div className="rounded-xl bg-[#F7F6F2] border border-[#E3E0D8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2B4660]">
            {step === 2 ? (
              <AlertTriangle className="w-3.5 h-3.5 text-[#A45322]" />
            ) : step >= 3 ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2F5D46]" />
            ) : null}
            <span>{AGENT_ROUNDS[step].title}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#525B56]">{AGENT_ROUNDS[step].stageLabel}</span>
          </div>
          <p className="text-sm font-medium text-[#1F2421]">פעולה: {AGENT_ROUNDS[step].action}</p>
          <p className="text-sm text-[#4A524D]">מה חזר: {AGENT_ROUNDS[step].result}</p>
        </div>
        <div className="shrink-0 text-right sm:text-left font-mono text-xs text-[#525B56] tabular-nums">
          עצים תקינים:{' '}
          <strong className="text-base text-[#1F2421]">
            {step === 0 ? '0' : step === 1 || step === 2 ? '9 (2 לבדיקה)' : '7'}
          </strong>
        </div>
      </div>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────
 * 4. MCP N×M vs N+M Interactive Diagram (Page 16)
 * ────────────────────────────────────────────────────────── */
export const McpConnectionDiagram: React.FC = () => {
  const [mode, setMode] = useState<'mcp' | 'direct'>('mcp');
  const [appsCount, setAppsCount] = useState(3);
  const [toolsCount, setToolsCount] = useState(3);

  const appNames = ['Claude', 'אפליקציה ב', 'אפליקציה ג', 'אפליקציה ד', 'אפליקציה ה'].slice(0, appsCount);
  const toolNames = ['Rhino', 'Blender', 'GitHub', 'QGIS', 'Drive'].slice(0, toolsCount);

  const directConnections = appsCount * toolsCount;
  const mcpConnections = appsCount + toolsCount;

  const getY = (idx: number, total: number) => {
    const start = 36;
    const end = 204;
    if (total === 1) return 120;
    return start + ((end - start) * idx) / (total - 1);
  };

  return (
    <div className="rounded-2xl border border-[#DCD8CE] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <h3 className="text-lg font-semibold text-[#1F2421]">למה צריך תקן? השוואת חיבורים</h3>
          <p className="text-sm text-[#525B56] mt-0.5">
            שנו את מספר האפליקציות והכלים וראו את הפער במספר החיבורים הנדרש.
          </p>
        </div>

        {/* Interactive mode toggle */}
        <div className="flex items-center gap-1 p-1 bg-[#F0EEE8] rounded-xl border border-[#DCD8CE]">
          <button
            type="button"
            onClick={() => setMode('direct')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'direct' ? 'bg-white text-[#87431A] shadow-sm' : 'text-[#525B56] hover:text-[#1F2421]'
            }`}
          >
            בלי תקן ({directConnections})
          </button>
          <button
            type="button"
            onClick={() => setMode('mcp')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'mcp' ? 'bg-white text-[#2F5D46] shadow-sm' : 'text-[#525B56] hover:text-[#1F2421]'
            }`}
          >
            עם MCP ({mcpConnections})
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#F7F6F2] border border-[#E3E0D8] p-3 mb-5">
        <svg viewBox="0 0 560 240" className="w-full h-auto" aria-label="השוואת חיבורים עם MCP ובלי תקן">
          {/* Lines */}
          {mode === 'direct'
            ? appNames.flatMap((a, ai) =>
                toolNames.map((t, ti) => (
                  <line
                    key={`${a}-${t}`}
                    x1="150"
                    y1={getY(ai, appsCount)}
                    x2="410"
                    y2={getY(ti, toolsCount)}
                    stroke="#A45322"
                    strokeOpacity="0.5"
                    strokeWidth="1.8"
                  />
                ))
              )
            : (
              <>
                {appNames.map((a, ai) => (
                  <line
                    key={`a-${a}`}
                    x1="150"
                    y1={getY(ai, appsCount)}
                    x2="245"
                    y2="120"
                    stroke="#2F5D46"
                    strokeWidth="2.2"
                  />
                ))}
                {toolNames.map((t, ti) => (
                  <line
                    key={`t-${t}`}
                    x1="315"
                    y1="120"
                    x2="410"
                    y2={getY(ti, toolsCount)}
                    stroke="#2F5D46"
                    strokeWidth="2.2"
                  />
                ))}
              </>
            )}

          {/* Central MCP Hub */}
          {mode === 'mcp' && (
            <g>
              <rect x="240" y="96" width="80" height="48" rx="10" fill="#2F5D46" />
              <text x="280" y="125" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
                MCP
              </text>
            </g>
          )}

          {/* Left: AI Apps */}
          {appNames.map((name, i) => {
            const y = getY(i, appsCount);
            return (
              <g key={name}>
                <rect x="30" y={y - 16} width="120" height="32" rx="8" fill="#EDF3F0" stroke="#2F5D46" strokeWidth="1.2" />
                <text x="90" y={y + 5} textAnchor="middle" fill="#1F2421" fontSize="12" fontWeight="600">
                  {name}
                </text>
              </g>
            );
          })}

          {/* Right: Tools */}
          {toolNames.map((name, i) => {
            const y = getY(i, toolsCount);
            return (
              <g key={name}>
                <rect x="410" y={y - 16} width="120" height="32" rx="8" fill="#F8EFE9" stroke="#A45322" strokeWidth="1.2" />
                <text x="470" y={y + 5} textAnchor="middle" fill="#1F2421" fontSize="12" fontWeight="600">
                  {name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
        <div>
          <div className="flex justify-between text-xs font-medium mb-1.5">
            <span>מספר אפליקציות AI</span>
            <span className="font-mono tabular-nums font-bold">{appsCount}</span>
          </div>
          <input
            type="range"
            min="2"
            max="5"
            step="1"
            value={appsCount}
            onChange={(e) => setAppsCount(parseInt(e.target.value, 10))}
            className="w-full studio-slider"
            style={{ ['--slider-accent' as string]: '#2F5D46' }}
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-medium mb-1.5">
            <span>מספר תוכנות חיצוניות</span>
            <span className="font-mono tabular-nums font-bold">{toolsCount}</span>
          </div>
          <input
            type="range"
            min="2"
            max="5"
            step="1"
            value={toolsCount}
            onChange={(e) => setToolsCount(parseInt(e.target.value, 10))}
            className="w-full studio-slider"
            style={{ ['--slider-accent' as string]: '#A45322' }}
          />
        </div>
      </div>

      <p className="mt-4 pt-3 border-t border-[#E3E0D8] text-sm text-[#4A524D] tabular-nums">
        <strong className="text-[#1F2421]">{appsCount} אפליקציות</strong> ו־
        <strong className="text-[#1F2421]">{toolsCount} תוכנות</strong>: בלי תקן נדרשים{' '}
        <strong className="text-[#87431A]">{directConnections} חיבורים</strong> נפרדים (כפל). עם תקן MCP מספיקים{' '}
        <strong className="text-[#2F5D46]">{mcpConnections} חיבורים</strong> (חיבור אחד לכל צד).
      </p>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────
 * 5. Git Branch & Merge Visualizer (Page 20)
 * ────────────────────────────────────────────────────────── */
const GIT_STEPS = [
  { label: 'Commit ראשון', desc: 'נקודת השמירה הראשונה בפרויקט. הענף הראשי (main) יציב ושמור.' },
  { label: 'פתיחת Branch', desc: 'פותחים ענף ניסוי נפרד (״ניסוי: פריסת עצים אחרת״) כדי לא לסכן את הגרסה הטובה.' },
  { label: 'עבודה בשני ענפים', desc: 'בענף הניסוי בודקים פריסה חדשה של עצים, ובמקביל הגרסה ב־main נשארת נקייה ובטוחה.' },
  { label: 'Merge (מיזוג)', desc: 'הניסוי הצליח! ממזגים את הענף בחזרה אל main ומקבלים גרסה מעודכנת ומסודרת.' },
];

export const GitBranchSimulator: React.FC = () => {
  const [step, setStep] = useState(3);

  return (
    <div className="rounded-2xl border border-[#DCD8CE] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-lg font-semibold text-[#1F2421]">הדמיה: ענף לניסוי ומיזוג בחזרה</h3>
          <p className="text-sm text-[#525B56] mt-0.5">לחצו על השלבים כדי לראות איך Branch מגן על הגרסה העובדת.</p>
        </div>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % GIT_STEPS.length)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2B4660] hover:bg-[#21374D] text-white text-xs font-medium cursor-pointer"
        >
          <span>לשלב הבא</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="rounded-xl bg-[#F7F6F2] border border-[#E3E0D8] p-4 mb-4 overflow-x-auto">
        <svg viewBox="0 0 600 135" className="w-full min-w-[440px] h-auto" aria-label="תרשים Branch ו־Merge ב־Git">
          {/* Main line */}
          <line x1="510" y1="88" x2={step >= 3 ? 90 : step >= 2 ? 240 : step >= 1 ? 390 : 490} y2="88" stroke="#2F5D46" strokeWidth="3.5" strokeLinecap="round" />

          {/* Branch curve */}
          {step >= 1 && (
            <path
              d="M 410 88 C 385 88, 385 38, 355 38"
              fill="none"
              stroke="#A45322"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )}
          {step >= 2 && (
            <line x1="355" y1="38" x2="255" y2="38" stroke="#A45322" strokeWidth="3" strokeLinecap="round" />
          )}
          {step >= 3 && (
            <path
              d="M 255 38 C 225 38, 225 88, 200 88"
              fill="none"
              stroke="#A45322"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )}

          {/* Branch Label */}
          {step >= 1 && (
            <text x="305" y="18" textAnchor="middle" fill="#87431A" fontSize="11.5" fontWeight="700">
              ניסוי: פריסת עצים אחרת
            </text>
          )}

          {/* Nodes (right-to-left reading direction like the PDF diagram!) */}
          <g>
            <circle cx="510" cy="88" r="8" fill="#FFFFFF" stroke="#2F5D46" strokeWidth="3" />
            <text x="510" y="114" textAnchor="middle" fill="#1F2421" fontSize="11" fontWeight="600">
              Commit ראשון
            </text>
          </g>

          {step >= 1 && (
            <g>
              <circle cx="410" cy="88" r="8" fill="#FFFFFF" stroke="#2F5D46" strokeWidth="3" />
              <text x="410" y="114" textAnchor="middle" fill="#1F2421" fontSize="11" fontWeight="600">
                פתיחת Branch
              </text>
            </g>
          )}

          {step >= 2 && (
            <>
              <circle cx="350" cy="38" r="7" fill="#FFFFFF" stroke="#A45322" strokeWidth="3" />
              <circle cx="255" cy="38" r="7" fill="#FFFFFF" stroke="#A45322" strokeWidth="3" />
              <circle cx="302" cy="88" r="8" fill="#FFFFFF" stroke="#2F5D46" strokeWidth="3" />
              <text x="302" y="114" textAnchor="middle" fill="#1F2421" fontSize="11" fontWeight="600">
                main ממשיך
              </text>
            </>
          )}

          {step >= 3 && (
            <>
              <circle cx="200" cy="88" r="8" fill="#FFFFFF" stroke="#2F5D46" strokeWidth="3" />
              <text x="200" y="114" textAnchor="middle" fill="#1F2421" fontSize="11" fontWeight="600">
                Merge
              </text>
              <circle cx="90" cy="88" r="9" fill="#2F5D46" stroke="#2F5D46" strokeWidth="2" />
              <text x="90" y="114" textAnchor="middle" fill="#2F5D46" fontSize="11" fontWeight="700">
                הגרסה המעודכנת
              </text>
            </>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
        {GIT_STEPS.map((s, idx) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setStep(idx)}
            className={`py-2 px-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              step === idx
                ? 'bg-[#2B4660] text-white border-[#2B4660]'
                : 'bg-[#F7F6F2] text-[#4A524D] border-[#DCD8CE] hover:bg-[#ECE9E1]'
            }`}
          >
            {idx + 1}. {s.label}
          </button>
        ))}
      </div>

      <p className="text-sm text-[#4A524D] bg-[#F7F6F2] border border-[#E3E0D8] rounded-xl px-4 py-3">
        <strong className="text-[#1F2421]">{GIT_STEPS[step].label}: </strong>
        {GIT_STEPS[step].desc}
      </p>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────
 * 6. Python Tree Planting Interactive Script Simulator (Page 22)
 * ────────────────────────────────────────────────────────── */
const CODE_LINES = [
  { line: 'import rhinoscriptsyntax as rs', role: 'ספרייה', explanation: 'טוען יכולות מוכנות. rs הוא הקיצור לפקודות של Rhino.' },
  { line: 'import random', role: 'ספרייה', explanation: 'טוען ספרייה שמייצרת מספרים אקראיים לגודל משתנה של העצים.' },
  { line: '', role: '', explanation: '' },
  { line: 'SPACING = 6', role: 'משתנה', explanation: 'שומר ערך בשם. כאן: המרווח בין העצים, ביחידות של הקובץ.' },
  { line: '', role: '', explanation: '' },
  { line: 'def plant_trees(line):', role: 'פונקציה', explanation: 'אורזת פעולה שאפשר להפעיל שוב ושוב בכל פעם שצריך.' },
  { line: '    points = rs.DivideCurveLength(line, SPACING) or []', role: 'הזחה + חלוקה', explanation: 'מחלק את הקו לנקודות לפי המרווח. הרווחים בתחילת השורה קובעים שזו שורה בתוך הפונקציה.' },
  { line: '    for p in points:', role: 'לולאה', explanation: 'חוזרת על אותה פעולה עבור כל נקודה ברשימה.' },
  { line: '        radius = random.uniform(1.5, 2.5)', role: 'משתנה מקומי', explanation: 'מגריל רדיוס שונה לכל עץ בטווח שבחרתם כדי ליצור מראה טבעי.' },
  { line: '        rs.AddCircle(p, radius)', role: 'פעולה ב־Rhino', explanation: 'מצייר עיגול (חופת עץ) במיקום p וברדיוס שנוצר.' },
  { line: '    return len(points)', role: 'החזרה', explanation: 'מוסר בחזרה את התוצאה: כמה עצים הוצבו.' },
  { line: '', role: '', explanation: '' },
  { line: 'line = rs.GetObject("Select planting line", 4)', role: 'קלט מהמשתמש', explanation: 'מבקש מהמשתמש לבחור קו נטיעה ב־Rhino.' },
  { line: 'if line:', role: 'תנאי', explanation: 'ממשיך רק אם באמת נבחר קו (ולא לחצו ביטול).' },
  { line: '    print(plant_trees(line))', role: 'הרצה והדפסה', explanation: 'מפעיל את הפונקציה ומדפיס את מספר העצים שהוצבו.' },
];

export const PythonTreeSimulator: React.FC = () => {
  const [spacing, setSpacing] = useState(6);
  const [minRadius, setMinRadius] = useState(1.5);
  const [maxRadius, setMaxRadius] = useState(2.5);
  const [seed, setSeed] = useState(1);
  const [selectedLine, setSelectedLine] = useState<number>(3);

  // Sample 48m curved planting line rendered in SVG
  const curveLengthMeters = 48;
  const trees = useMemo(() => {
    const count = Math.floor(curveLengthMeters / spacing) + 1;
    const list: { x: number; y: number; r: number; dist: number }[] = [];
    for (let i = 0; i < count; i++) {
      const dist = i * spacing;
      const t = dist / curveLengthMeters;
      const x = 45 + t * 470;
      const y = 110 + Math.sin(t * Math.PI * 1.4) * 32;
      const pseudo = Math.sin((i + 1) * 19.7 + seed * 73.1) * 43758.5453;
      const rand01 = pseudo - Math.floor(pseudo);
      const lo = Math.min(minRadius, maxRadius);
      const hi = Math.max(minRadius, maxRadius);
      const r = lo + rand01 * (hi - lo);
      list.push({ x, y, r, dist });
    }
    return list;
  }, [spacing, minRadius, maxRadius, seed]);

  const activeInfo = CODE_LINES[selectedLine];

  return (
    <div className="rounded-2xl border border-[#DCD8CE] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-lg font-semibold text-[#1F2421]">מריץ הסקריפט האינטראקטיבי</h3>
          <p className="text-sm text-[#525B56] mt-0.5">
            שנו את <span className="font-mono">SPACING</span> ואת טווח הרדיוסים, ולחצו על כל שורת קוד כדי להבין מה היא עושה.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2B4660] hover:bg-[#21374D] text-white text-xs font-medium cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>הגרל רדיוסים מחדש</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Interactive Code Viewer */}
        <div className="rounded-xl border border-[#DCD8CE] bg-[#F4F2EC] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-[#E9E6DE] border-b border-[#DCD8CE]">
            <span className="text-xs font-mono text-[#3F4843]">plant_trees.py</span>
            <span className="text-xs text-[#525B56]">לחצו על שורה להסבר</span>
          </div>
          <div dir="ltr" className="p-2 font-mono text-[12.5px] leading-6 overflow-x-auto text-left">
            {CODE_LINES.map((row, idx) => {
              if (!row.line) return <div key={idx} className="h-3" />;
              const isActive = selectedLine === idx;
              // Replace live numbers visually!
              const renderedLine = row.line
                .replace('SPACING = 6', `SPACING = ${spacing}`)
                .replace('random.uniform(1.5, 2.5)', `random.uniform(${minRadius.toFixed(1)}, ${maxRadius.toFixed(1)})`);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedLine(idx)}
                  className={`w-full text-left flex items-center gap-3 px-2.5 py-0.5 rounded-md transition-colors cursor-pointer ${
                    isActive ? 'bg-[#2B4660] text-white' : 'hover:bg-[#E7E3D9] text-[#1F2421]'
                  }`}
                >
                  <span className={`w-4 text-[11px] tabular-nums select-none ${isActive ? 'text-white/70' : 'text-[#8B928E]'}`}>
                    {idx + 1}
                  </span>
                  <span className="whitespace-pre">{renderedLine}</span>
                </button>
              );
            })}
          </div>
          {activeInfo && activeInfo.explanation && (
            <div className="p-3.5 bg-[#EDF2F6] border-t border-[#C8D6E2] text-sm">
              <p className="font-semibold text-[#1B2F42] mb-0.5">{activeInfo.role}</p>
              <p className="text-[#2B4660] leading-relaxed">{activeInfo.explanation}</p>
            </div>
          )}
        </div>

        {/* Live SVG Canvas + Controls */}
        <div className="space-y-4">
          <div className="rounded-xl border border-[#C8D6E2] bg-[#F5F8FA] p-3">
            <div className="flex items-center justify-between text-xs text-[#4A5D70] mb-2">
              <span>תצוגה מקדימה ב־Rhino (קו באורך 48 מ׳)</span>
              <span className="font-mono font-semibold text-[#2B4660] tabular-nums">
                return len(points) → {trees.length} עצים
              </span>
            </div>
            <svg viewBox="0 0 560 215" className="w-full h-auto" aria-label="תוצאת הרצת סקריפט העצים">
              {/* Planting Curve */}
              <path
                d={`M 45 110 ${Array.from({ length: 48 }, (_, i) => {
                  const t = (i + 1) / 48;
                  const x = 45 + t * 470;
                  const y = 110 + Math.sin(t * Math.PI * 1.4) * 32;
                  return `L ${x.toFixed(1)} ${y.toFixed(1)}`;
                }).join(' ')}`}
                fill="none"
                stroke="#2B4660"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
              {/* Scaled Tree Circles (1m = 9px visual radius) */}
              {trees.map((t, i) => (
                <g key={`${i}-${seed}`}>
                  <circle
                    cx={t.x}
                    cy={t.y}
                    r={t.r * 9}
                    fill="#2F5D46"
                    fillOpacity="0.24"
                    stroke="#2F5D46"
                    strokeWidth="2"
                  />
                  <circle cx={t.x} cy={t.y} r="2.6" fill="#2F5D46" />
                </g>
              ))}
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl bg-[#F7F6F2] border border-[#E3E0D8] p-4">
            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span>מרווח (SPACING)</span>
                <span className="font-mono tabular-nums font-bold">{spacing} מ׳</span>
              </div>
              <input
                type="range"
                min="3"
                max="12"
                step="1"
                value={spacing}
                onChange={(e) => setSpacing(parseInt(e.target.value, 10))}
                className="w-full studio-slider"
                style={{ ['--slider-accent' as string]: '#2B4660' }}
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span>רדיוס מינימלי</span>
                <span className="font-mono tabular-nums font-bold">{minRadius.toFixed(1)} מ׳</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="2.5"
                step="0.1"
                value={minRadius}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setMinRadius(v);
                  if (v > maxRadius) setMaxRadius(v);
                }}
                className="w-full studio-slider"
                style={{ ['--slider-accent' as string]: '#2F5D46' }}
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span>רדיוס מקסימלי</span>
                <span className="font-mono tabular-nums font-bold">{maxRadius.toFixed(1)} מ׳</span>
              </div>
              <input
                type="range"
                min="1.5"
                max="4.0"
                step="0.1"
                value={maxRadius}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setMaxRadius(v);
                  if (v < minRadius) setMinRadius(v);
                }}
                className="w-full studio-slider"
                style={{ ['--slider-accent' as string]: '#2F5D46' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
