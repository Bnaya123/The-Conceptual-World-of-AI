import React, { useEffect, useState } from 'react';
import { Check, Copy, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { ChapterId, LevelId } from '../types/booklet';
import { getLevelMeta } from '../data/bookletData';
import { LEVEL_LABELS_EN } from '../data/translationsAndFormats';
import { useLanguage } from '../i18n/LanguageContext';

export function useStoredState<T>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage errors
    }
  }, [key, value]);

  return [value, setValue];
}

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({ text, label, className = '' }) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const resolvedLabel = label ?? t('העתק', 'Copy');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#D8D4CA] bg-white text-[#1F2421] hover:bg-[#F2EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${className}`}
      aria-label={resolvedLabel}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-[#2F5D46]" />
          <span>{t('הועתק', 'Copied')}</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-[#525B56]" />
          <span>{resolvedLabel}</span>
        </>
      )}
    </button>
  );
};

interface CodeBlockProps {
  code: string;
  title?: string;
  copyLabel?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, title, copyLabel }) => {
  const { t } = useLanguage();
  return (
    <div className="rounded-xl border border-[#DCD8CE] bg-[#F2F0EA] overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-[#E3E0D8] bg-[#EBE8E0]">
        <span className="text-xs font-medium text-[#4A524D] truncate">{title || t('קוד / פקודות', 'Code / Commands')}</span>
        <CopyButton text={code} label={copyLabel ?? t('העתק פקודות', 'Copy')} />
      </div>
      <pre
        dir="ltr"
        className="p-4 text-[13px] leading-relaxed font-mono text-[#1F2421] overflow-x-auto text-left whitespace-pre"
      >
        {code}
      </pre>
    </div>
  );
};

interface CalloutProps {
  tone?: 'lvl1' | 'lvl2' | 'lvl3' | 'neutral' | 'warning';
  title?: string;
  children: React.ReactNode;
}

export const Callout: React.FC<CalloutProps> = ({ tone = 'neutral', title, children }) => {
  const styles: Record<string, string> = {
    lvl1: 'bg-[#EDF3F0] border-[#CBDAD0] text-[#1D3529]',
    lvl2: 'bg-[#F8EFE9] border-[#E8CEBE] text-[#4C2812]',
    lvl3: 'bg-[#EDF2F6] border-[#C8D6E2] text-[#1B2F42]',
    warning: 'bg-[#FDF4ED] border-[#E9CBB5] text-[#6B3212]',
    neutral: 'bg-[#EFEDE7] border-[#DDD9CE] text-[#1F2421]',
  };

  return (
    <div className={`rounded-xl border px-5 py-4 ${styles[tone]}`}>
      {title && <p className="text-sm font-semibold mb-1">{title}</p>}
      <div className="text-[15px] leading-relaxed">{children}</div>
    </div>
  );
};

interface ChapterHeaderProps {
  level: LevelId;
  pageNumber: number | string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

export const ChapterHeader: React.FC<ChapterHeaderProps> = ({
  level,
  pageNumber,
  title,
  subtitle,
  estimatedMinutes,
  isCompleted,
  onToggleComplete,
}) => {
  const { isEn, t } = useLanguage();
  const levelMeta = getLevelMeta(level);
  const accentText = levelMeta?.textAccentClass ?? 'text-[var(--ob-accent)]';
  const levelTitle =
    level !== 'overview' && isEn ? LEVEL_LABELS_EN[level].title : levelMeta?.title ?? t('מדריך', 'Guide');

  return (
    <header className="pb-6 mb-8 border-b border-[var(--ob-border)]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[var(--ob-text-faint)]">
          <span className={accentText}>{levelTitle}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{t(`עמוד ${pageNumber}`, `Page ${pageNumber}`)}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{t(`כ־${estimatedMinutes} דק׳ קריאה ותרגול`, `~${estimatedMinutes} min`)}</span>
        </div>

        <button
          type="button"
          onClick={onToggleComplete}
          className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isCompleted
              ? 'bg-[var(--ob-green-soft)] border-[var(--ob-green-border)] text-[var(--ob-green)]'
              : 'bg-[var(--ob-surface)] border-[var(--ob-border)] text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)]'
          }`}
        >
          <CheckCircle2 className={`w-3.5 h-3.5 ${isCompleted ? 'text-[var(--ob-green)]' : 'opacity-60'}`} />
          <span>{isCompleted ? t('סומן כנלמד', 'Completed') : t('סמן כנלמד', 'Mark complete')}</span>
        </button>
      </div>

      <h1 className="font-display text-2xl sm:text-[2.15rem] font-bold tracking-tight text-[var(--ob-text)] leading-[1.2] mb-2">
        {title}
      </h1>
      <p className="text-[15px] sm:text-base text-[var(--ob-text-muted)] leading-relaxed max-w-2xl">{subtitle}</p>
    </header>
  );
};

interface ChapterFooterProps {
  prevChapter?: { id: ChapterId; title: string };
  nextChapter?: { id: ChapterId; title: string };
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (id: ChapterId) => void;
  accentLevel: LevelId;
}

export const ChapterFooter: React.FC<ChapterFooterProps> = ({
  prevChapter,
  nextChapter,
  isCompleted,
  onToggleComplete,
  onNavigate,
  accentLevel,
}) => {
  const { isEn, t } = useLanguage();
  const levelMeta = getLevelMeta(accentLevel);
  const nextBtnClass = levelMeta?.buttonClass ?? 'bg-[var(--ob-accent)] hover:bg-[var(--ob-accent-hover)] text-white';

  const PrevIcon = isEn ? ArrowLeft : ArrowRight;
  const NextIcon = isEn ? ArrowRight : ArrowLeft;

  return (
    <footer className="mt-12 pt-6 border-t border-[var(--ob-border)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        {prevChapter ? (
          <button
            type="button"
            onClick={() => onNavigate(prevChapter.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--ob-border)] bg-[var(--ob-surface)] text-sm font-medium text-[var(--ob-text)] hover:bg-[var(--ob-hover)] transition-colors cursor-pointer"
          >
            <PrevIcon className="w-4 h-4 shrink-0" />
            <span className="truncate max-w-[180px]">{prevChapter.title}</span>
          </button>
        ) : (
          <span />
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 justify-end">
        {!isCompleted && (
          <button
            type="button"
            onClick={onToggleComplete}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--ob-green-border)] bg-[var(--ob-green-soft)] text-sm font-medium text-[var(--ob-green)] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>{t('סיימתי פרק זה', 'Mark done')}</span>
          </button>
        )}

        {nextChapter && (
          <button
            type="button"
            onClick={() => onNavigate(nextChapter.id)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${nextBtnClass}`}
          >
            <span className="truncate max-w-[210px]">
              {t(`לפרק הבא: ${nextChapter.title}`, `Next: ${nextChapter.title}`)}
            </span>
            <NextIcon className="w-4 h-4 shrink-0" />
          </button>
        )}
      </div>
    </footer>
  );
};
