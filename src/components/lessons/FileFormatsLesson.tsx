import React, { useMemo, useState } from 'react';
import { Search, Globe, FileCode2, ShieldCheck, Info } from 'lucide-react';
import { EXTENDED_FILE_FORMATS, ExtendedFileFormat } from '../../data/translationsAndFormats';
import { useLanguage } from '../../i18n/LanguageContext';
import { Callout } from '../SharedUI';

const CATS: Array<{ id: 'all' | ExtendedFileFormat['category']; he: string; en: string }> = [
  { id: 'all', he: 'הכל', en: 'All' },
  { id: 'אינטרנט וקוד', he: 'אינטרנט וקוד', en: 'Web & Code' },
  { id: 'מסמכים ומחשב', he: 'מסמכים ומחשב', en: 'Computer & Docs' },
  { id: 'מדיה ורשת', he: 'מדיה ורשת', en: 'Media & Web' },
  { id: 'טבלאות ונתונים', he: 'טבלאות ונתונים', en: 'Data & Tables' },
  { id: 'GIS ומיפוי', he: 'GIS ומיפוי', en: 'GIS & Mapping' },
  { id: 'תלת־ממד ו־CAD', he: 'תלת־ממד ו־CAD', en: '3D & CAD' },
];

export const FileFormatsLesson: React.FC = () => {
  const { isEn, t } = useLanguage();
  const [cat, setCat] = useState<'all' | ExtendedFileFormat['category']>('all');
  const [query, setQuery] = useState('');
  const [webOnly, setWebOnly] = useState(false);
  const [selectedExt, setSelectedExt] = useState<string>('HTML');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXTENDED_FILE_FORMATS.filter((f) => {
      if (cat !== 'all' && f.category !== cat) return false;
      if (webOnly && !f.webFriendly) return false;
      if (!q) return true;
      return (
        f.ext.toLowerCase().includes(q) ||
        f.whatHe.toLowerCase().includes(q) ||
        f.whatEn.toLowerCase().includes(q) ||
        f.whenHe.toLowerCase().includes(q) ||
        f.whenEn.toLowerCase().includes(q) ||
        f.mimeOrSpec.toLowerCase().includes(q)
      );
    });
  }, [cat, query, webOnly]);

  const active =
    filtered.find((f) => f.ext === selectedExt) ||
    filtered[0] ||
    EXTENDED_FILE_FORMATS.find((f) => f.ext === selectedExt) ||
    EXTENDED_FILE_FORMATS[0];

  return (
    <div className="space-y-8">
      <p className="text-[15.5px] leading-relaxed text-[var(--ob-text)] max-w-2xl">
        {t(
          'כל מה שעובר בין המחשב, הדפדפן, תוכנות העיצוב והשרתים: מסמכים, פורמטי אינטרנט וקוד, מדיה מודרנית לרשת, נתונים, GIS ותלת־ממד. לחצו על כל פורמט לפרטים מלאים וטיפ מעשי.',
          'Every file format moving between your computer, browser, design software, and servers: documents, web standards, modern web media, data tables, GIS layers, and 3D models. Click any format for full details and practical tips.'
        )}
      </p>

      {/* Search & Controls */}
      <div className="rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface)] p-4 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search
              className={`w-3.5 h-3.5 text-[var(--ob-text-faint)] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                isEn ? 'left-3' : 'right-3'
              }`}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                'חפשו פורמט (למשל PDF, WebP, JSON, WASM, GLB)...',
                'Search format (e.g. PDF, WebP, JSON, WASM, GLB)...'
              )}
              className={`w-full rounded-md border border-[var(--ob-border)] bg-[var(--ob-surface-alt)] py-2 text-xs text-[var(--ob-text)] placeholder:text-[var(--ob-text-faint)] focus:border-[var(--ob-accent)] ${
                isEn ? 'pl-9 pr-3' : 'pr-9 pl-3'
              }`}
            />
          </div>

          <button
            type="button"
            onClick={() => setWebOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              webOnly
                ? 'bg-[var(--ob-green-soft)] border-[var(--ob-green-border)] text-[var(--ob-green)]'
                : 'bg-[var(--ob-surface-alt)] border-[var(--ob-border)] text-[var(--ob-text-muted)] hover:text-[var(--ob-text)]'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{t('ידידותי לרשת בלבד', 'Web-friendly only')}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                cat === c.id
                  ? 'bg-[var(--ob-text)] text-[var(--ob-canvas)] border-[var(--ob-text)]'
                  : 'bg-transparent border-[var(--ob-border)] text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)]'
              }`}
            >
              {isEn ? c.en : c.he}
            </button>
          ))}
        </div>
      </div>

      {/* Master-Detail Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)] gap-4 items-start">
        {/* Format List */}
        <div className="rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface)] divide-y divide-[var(--ob-border)] overflow-hidden max-h-[540px] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-[var(--ob-text-faint)]">
              {t('לא נמצאו פורמטים מתאימים.', 'No matching file formats found.')}
            </div>
          ) : (
            filtered.map((f) => {
              const isSelected = active.ext === f.ext;
              return (
                <button
                  key={f.ext}
                  type="button"
                  onClick={() => setSelectedExt(f.ext)}
                  className={`w-full px-4 py-2.5 transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    isEn ? 'text-left' : 'text-right'
                  } ${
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
                      {f.ext}
                    </span>
                    <span className="block text-[11px] text-[var(--ob-text-faint)] truncate mt-0.5">
                      {isEn ? f.categoryEn : f.category}
                    </span>
                  </div>
                  {f.webFriendly && (
                    <Globe className="w-3.5 h-3.5 text-[var(--ob-green)] opacity-80 shrink-0" />
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Selected Format Detail Card */}
        {active && (
          <div className="rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface)] p-5 sm:p-6 space-y-5">
            <div className="border-b border-[var(--ob-border)] pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ob-text-faint)] mb-1.5">
                <span>{isEn ? active.categoryEn : active.category}</span>
                <span aria-hidden="true">·</span>
                <span dir="ltr" className="font-mono">
                  {active.mimeOrSpec}
                </span>
              </div>
              <h2 dir="ltr" className={`text-2xl sm:text-3xl font-mono font-bold text-[var(--ob-text)] ${isEn ? 'text-left' : 'text-right'}`}>
                {active.ext}
              </h2>
              <p className="text-[15px] text-[var(--ob-text)] mt-2 leading-relaxed">
                {isEn ? active.whatEn : active.whatHe}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs font-semibold text-[var(--ob-accent)] mb-1 flex items-center gap-1.5">
                  <FileCode2 className="w-3.5 h-3.5" />
                  <span>{t('מתי משתמשים', 'When to use')}</span>
                </p>
                <p className="text-[var(--ob-text-muted)] leading-relaxed">
                  {isEn ? active.whenEn : active.whenHe}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--ob-green)] mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{t('תכונות טכניות', 'Technical profile')}</span>
                </p>
                <p className="text-[var(--ob-text-muted)] leading-relaxed">
                  {active.openStandard
                    ? t('תקן פתוח', 'Open standard')
                    : t('פורמט קנייני / ייעודי', 'Proprietary / specialized')}{' '}
                  ·{' '}
                  {active.webFriendly
                    ? t('רץ/מוצג ישירות בדפדפן', 'Native web support')
                    : t('מיועד לתוכנות מחשב / שרת', 'Desktop / server oriented')}
                </p>
              </div>
            </div>

            <div className="rounded-md bg-[var(--ob-surface-alt)] border border-[var(--ob-border)] p-4 flex items-start gap-2.5 text-sm">
              <Info className="w-4 h-4 text-[var(--ob-accent)] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[var(--ob-text)]">{t('טיפ מעשי: ', 'Practical tip: ')}</span>
                <span className="text-[var(--ob-text-muted)] leading-relaxed">
                  {isEn ? active.tipEn : active.tipHe}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Golden Rules for Computer, Web, 3D & GIS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Callout tone="lvl1" title={t('כללים לאינטרנט ומסמכי מחשב', 'Computer & Web Rules')}>
          <ul className="space-y-1.5 list-disc list-inside text-sm">
            <li>
              <strong>UTF-8:</strong>{' '}
              {t(
                'שומרים קובצי HTML, CSV, JSON ו־MD בקידוד UTF-8 כדי שעברית תוצג תקין בכל מערכת.',
                'Always save HTML, CSV, JSON, and MD in UTF-8 encoding for universal text support.'
              )}
            </li>
            <li>
              <strong>{t('מהירות ברשת:', 'Web performance:')}</strong>{' '}
              {t(
                'לאתרים מעדיפים WebP/AVIF לתמונות, WOFF2 לפונטים, SVG לסמלים ו־GLB לתלת־ממד.',
                'Prefer WebP/AVIF for photos, WOFF2 for fonts, SVG for icons, and GLB for web 3D.'
              )}
            </li>
            <li>
              <strong>{t('בטיחות:', 'Safety:')}</strong>{' '}
              {t(
                'לא מריצים קובצי EXE/DMG ממקור לא מוכר ולא משתפים מפתחות API בתוך JSON או קוד.',
                'Only run EXE/DMG installers from trusted sources and never commit API keys in JSON or code.'
              )}
            </li>
          </ul>
        </Callout>

        <Callout tone="lvl3" title={t('שלושה כללים לתלת־ממד ו־GIS', 'Three Rules for 3D & GIS')}>
          <ul className="space-y-1.5 list-disc list-inside text-sm">
            <li>
              <strong>{t('מדויק לעומת רשת:', 'Exact vs Mesh:')}</strong>{' '}
              {t(
                'מ־3DM ל־OBJ המשטח הופך למשולשים. הדרך חזרה לא משחזרת את הדיוק, ולכן שומרים מקור.',
                'Converting 3DM to OBJ turns NURBS into triangles — keep the original master file.'
              )}
            </li>
            <li>
              <strong>{t('יחידות:', 'Units:')}</strong>{' '}
              {t(
                'OBJ ו־STL לא שומרים יחידות באופן אמין. אחרי ייבוא מודדים אורך אחד ידוע.',
                'OBJ and STL do not reliably store units — verify one known length after import.'
              )}
            </li>
            <li>
              <strong>{t('מיקום:', 'Location / CRS:')}</strong>{' '}
              {t(
                'אם שכבת GIS נופלת במקום הלא נכון, בודקים קודם את מערכת הקואורדינטות.',
                'If a GIS layer lands in the wrong place, check its coordinate reference system first.'
              )}
            </li>
          </ul>
        </Callout>
      </div>
    </div>
  );
};
