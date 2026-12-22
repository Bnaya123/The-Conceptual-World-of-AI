/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpenText,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  FileText,
  Folder,
  FolderOpen,
  Home,
  Menu,
  Moon,
  Network,
  PanelRightClose,
  PanelRightOpen,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { CHAPTERS, GLOSSARY_ITEMS, LEVELS, OPEN_SOURCE_LANGUAGES, getChapterMeta } from './data/bookletData';
import { ChapterId } from './types/booklet';
import { HomeView } from './components/HomeView';
import { GraphView } from './components/GraphView';
import { PageReaderView } from './components/PageReaderView';
import { ChapterFooter, ChapterHeader } from './components/SharedUI';
import {
  LessonWhatIsAI,
  LessonFirstExercise,
  LessonNoaStory,
  LessonTenConcepts,
  LessonMistakes,
} from './components/lessons/Level1Lessons';
import {
  LessonTheory,
  LessonLayersLLM,
  LessonImageVideo,
  LessonPrompting,
  LessonToolsPRD,
  LessonLandscapeWorkflow,
  LessonDesignDegree,
  LessonEthics,
} from './components/lessons/Level2Lessons';
import {
  LessonAgents,
  LessonMCP,
  LessonSkills,
  LessonTogether,
  LessonSetup,
  LessonGitGitHub,
  LessonLinuxLanguages,
  LessonPython,
  LessonCapstone,
  LessonFileTypes,
} from './components/lessons/Level3Lessons';
import { LessonOpenSource } from './components/lessons/OpenSourceLesson';
import { ReferenceGlossaryView, ReferenceQuizView } from './components/lessons/ReferenceViews';

const STORAGE_KEYS = {
  completed: 'ai_booklet_completed_v1',
  quiz: 'ai_booklet_quiz_v1',
  theme: 'ai_vault_theme_v1',
  sidebar: 'ai_vault_sidebar_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

type ViewId = ChapterId | 'graph' | 'page';

export default function App() {
  const [history, setHistory] = useState<ViewId[]>(['home']);
  const [historyIdx, setHistoryIdx] = useState(0);
  const activeChapter = history[historyIdx];

  const [completedChapters, setCompletedChapters] = useState<Record<string, boolean>>(() =>
    loadJson(STORAGE_KEYS.completed, {})
  );
  const [quizStatus, setQuizStatus] = useState<Record<string, 'known' | 'review'>>(() =>
    loadJson(STORAGE_KEYS.quiz, {})
  );
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.theme);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.sidebar);
      return saved === 'false' ? false : true;
    } catch {
      return true;
    }
  });
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    lvl1: true,
    lvl2: true,
    lvl3: true,
    ref: true,
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSwitcherOpen, setQuickSwitcherOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Sync dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.sidebar, String(sidebarOpen));
    } catch {
      // ignore
    }
  }, [sidebarOpen]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify(completedChapters));
    } catch {
      // ignore
    }
  }, [completedChapters]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.quiz, JSON.stringify(quizStatus));
    } catch {
      // ignore
    }
  }, [quizStatus]);

  // Ctrl+K / Cmd+K Quick Switcher (Obsidian hallmark!)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickSwitcherOpen((open) => !open);
      } else if (e.key === 'Escape') {
        setQuickSwitcherOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = (id: ViewId) => {
    if (id !== activeChapter) {
      const nextHist = history.slice(0, historyIdx + 1);
      nextHist.push(id);
      setHistory(nextHist);
      setHistoryIdx(nextHist.length - 1);
    }
    setMobileMenuOpen(false);
    setQuickSwitcherOpen(false);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    if (historyIdx > 0) {
      setHistoryIdx(historyIdx - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goForward = () => {
    if (historyIdx < history.length - 1) {
      setHistoryIdx(historyIdx + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleComplete = (id: ChapterId) => {
    setCompletedChapters((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSetQuizStatus = (id: string, status: 'known' | 'review' | null) => {
    setQuizStatus((prev) => {
      const next = { ...prev };
      if (status === null) delete next[id];
      else next[id] = status;
      return next;
    });
  };

  const currentMeta =
    activeChapter !== 'home' && activeChapter !== 'graph' && activeChapter !== 'page'
      ? getChapterMeta(activeChapter)
      : undefined;
  const currentIndex = currentMeta ? CHAPTERS.findIndex((c) => c.id === currentMeta.id) : -1;
  const prevChapter = currentIndex > 0 ? CHAPTERS[currentIndex - 1] : undefined;
  const nextChapter = currentIndex >= 0 && currentIndex < CHAPTERS.length - 1 ? CHAPTERS[currentIndex + 1] : undefined;

  const totalDone = useMemo(() => CHAPTERS.filter((c) => completedChapters[c.id]).length, [completedChapters]);

  // Related glossary terms inside the active chapter ("Backlinks / Related")
  const relatedTerms = useMemo(() => {
    if (!currentMeta) return [];
    return GLOSSARY_ITEMS.filter((g) => g.chapterId === currentMeta.id);
  }, [currentMeta]);

  // Quick Switcher search results
  const switcherResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matchedChapters = CHAPTERS.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.shortTitle.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q)
    ).slice(0, 8);

    const matchedLangs = q
      ? OPEN_SOURCE_LANGUAGES.filter(
          (l) =>
            l.name.toLowerCase().includes(q) ||
            l.tagline.toLowerCase().includes(q) ||
            l.usedFor.toLowerCase().includes(q)
        ).slice(0, 5)
      : [];

    const matchedTerms = q
      ? GLOSSARY_ITEMS.filter(
          (g) => g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)
        ).slice(0, 6)
      : [];

    return { matchedChapters, matchedLangs, matchedTerms };
  }, [searchQuery]);

  const renderLessonContent = (id: ChapterId) => {
    switch (id) {
      case 'l1-what-is-ai':
        return <LessonWhatIsAI />;
      case 'l1-first-exercise':
        return <LessonFirstExercise />;
      case 'l1-noa-story':
        return <LessonNoaStory />;
      case 'l1-ten-concepts':
        return <LessonTenConcepts />;
      case 'l1-mistakes':
        return <LessonMistakes onNavigate={navigate} />;

      case 'l2-theory':
        return <LessonTheory />;
      case 'l2-layers-llm':
        return <LessonLayersLLM />;
      case 'l2-image-video':
        return <LessonImageVideo />;
      case 'l2-prompting':
        return <LessonPrompting />;
      case 'l2-tools-prd':
        return <LessonToolsPRD />;
      case 'l2-landscape-workflow':
        return <LessonLandscapeWorkflow />;
      case 'l2-design-degree':
        return <LessonDesignDegree />;
      case 'l2-ethics':
        return <LessonEthics />;

      case 'l3-agents':
        return <LessonAgents />;
      case 'l3-mcp':
        return <LessonMCP />;
      case 'l3-skills':
        return <LessonSkills />;
      case 'l3-together':
        return <LessonTogether />;
      case 'l3-setup':
        return <LessonSetup />;
      case 'l3-git-github':
        return <LessonGitGitHub />;
      case 'l3-linux-languages':
        return <LessonLinuxLanguages />;
      case 'l3-open-source':
        return <LessonOpenSource />;
      case 'l3-python':
        return <LessonPython />;
      case 'l3-capstone':
        return <LessonCapstone />;
      case 'l3-file-types':
        return <LessonFileTypes />;

      case 'ref-quiz':
        return (
          <ReferenceQuizView
            quizStatus={quizStatus}
            onSetQuizStatus={handleSetQuizStatus}
            onResetQuiz={() => setQuizStatus({})}
            onNavigate={navigate}
          />
        );
      case 'ref-glossary':
        return <ReferenceGlossaryView onNavigate={navigate} />;

      default:
        return null;
    }
  };

  const VaultTree = () => (
    <div className="flex flex-col h-full">
      {/* Vault Name & Search */}
      <div className="p-3 space-y-2.5 border-b border-[var(--ob-border)]">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-right hover:bg-[var(--ob-hover)] transition-colors cursor-pointer"
        >
          <span className="w-2 h-2 rounded-sm bg-[var(--ob-accent)] shrink-0" />
          <span className="font-semibold text-sm text-[var(--ob-text)] truncate">עולם המושגים של AI</span>
        </button>

        <button
          type="button"
          onClick={() => setQuickSwitcherOpen(true)}
          className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md border border-[var(--ob-border)] bg-[var(--ob-canvas)] text-xs text-[var(--ob-text-faint)] hover:text-[var(--ob-text)] hover:border-[var(--ob-border-strong)] transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-1.5">
            <Search className="w-3.5 h-3.5" />
            <span>חיפוש בכספת...</span>
          </span>
          <kbd dir="ltr" className="font-mono text-[10px]">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* File Explorer Tree */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        <button
          type="button"
          onClick={() => navigate('home')}
          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[13px] transition-colors cursor-pointer ${
            activeChapter === 'home'
              ? 'bg-[var(--ob-accent-soft)] text-[var(--ob-accent)] font-medium'
              : 'text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)]'
          }`}
        >
          <Home className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">מפת תוכן (ראשי)</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('graph')}
          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[13px] transition-colors cursor-pointer ${
            activeChapter === 'graph'
              ? 'bg-[var(--ob-accent-soft)] text-[var(--ob-accent)] font-medium'
              : 'text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)]'
          }`}
        >
          <Network className="w-3.5 h-3.5 shrink-0 text-[var(--ob-accent)]" />
          <span className="truncate">מפת קשרים (Graph)</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('page')}
          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[13px] transition-colors cursor-pointer ${
            activeChapter === 'page'
              ? 'bg-[var(--ob-accent-soft)] text-[var(--ob-accent)] font-medium'
              : 'text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)]'
          }`}
        >
          <BookOpenText className="w-3.5 h-3.5 shrink-0 text-[var(--ob-green)]" />
          <span className="truncate">קריאה כדף רציף</span>
        </button>

        {LEVELS.map((lvl) => {
          const items = CHAPTERS.filter((c) => c.level === lvl.id);
          const isOpen = !!expandedFolders[lvl.id];
          const doneInLvl = items.filter((c) => completedChapters[c.id]).length;

          return (
            <div key={lvl.id} className="pt-1">
              <button
                type="button"
                onClick={() => setExpandedFolders((p) => ({ ...p, [lvl.id]: !p[lvl.id] }))}
                className="w-full flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-md text-[12.5px] font-semibold text-[var(--ob-text)] hover:bg-[var(--ob-hover)] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 text-[var(--ob-text-faint)] shrink-0" />
                  ) : (
                    <ChevronLeft className="w-3.5 h-3.5 text-[var(--ob-text-faint)] shrink-0" />
                  )}
                  {isOpen ? (
                    <FolderOpen className="w-3.5 h-3.5 text-[var(--ob-accent)] shrink-0" />
                  ) : (
                    <Folder className="w-3.5 h-3.5 text-[var(--ob-text-faint)] shrink-0" />
                  )}
                  <span className="truncate">{lvl.shortTitle}</span>
                </span>
                <span className="text-[11px] font-mono text-[var(--ob-text-faint)] tabular-nums shrink-0">
                  {doneInLvl}/{items.length}
                </span>
              </button>

              {isOpen && (
                <div className="mr-4 pr-2 border-r border-[var(--ob-border)] mt-0.5 space-y-0.5">
                  {items.map((chap) => {
                    const isActive = chap.id === activeChapter;
                    const isDone = !!completedChapters[chap.id];
                    return (
                      <button
                        key={chap.id}
                        type="button"
                        onClick={() => navigate(chap.id)}
                        className={`w-full text-right px-2 py-1.5 rounded-md text-[13px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[var(--ob-accent-soft)] text-[var(--ob-accent)] font-medium'
                            : 'text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {isDone ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--ob-green)] shrink-0" />
                          ) : chap.id === 'l3-open-source' ? (
                            <Code2 className="w-3.5 h-3.5 text-[var(--ob-accent)] shrink-0" />
                          ) : (
                            <FileText className="w-3.5 h-3.5 opacity-60 shrink-0" />
                          )}
                          <span className="truncate">{chap.shortTitle}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Vault Status Footer */}
      <div className="p-3 border-t border-[var(--ob-border)] text-[11px] text-[var(--ob-text-faint)] space-y-1.5 tabular-nums">
        <div className="flex items-center justify-between">
          <span>פתקים שנלמדו</span>
          <span>
            {totalDone} / {CHAPTERS.length}
          </span>
        </div>
        <div className="w-full h-1 rounded-full bg-[var(--ob-border)] overflow-hidden">
          <div
            className="h-full bg-[var(--ob-accent)] transition-all duration-300"
            style={{ width: `${(totalDone / CHAPTERS.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--ob-canvas)] text-[var(--ob-text)] transition-colors" dir="rtl">
      {/* Desktop Obsidian Sidebar (Vault Explorer) */}
      <aside
        className={`hidden lg:block shrink-0 bg-[var(--ob-sidebar)] border-l border-[var(--ob-border)] sticky top-0 h-screen overflow-hidden transition-all duration-200 ${
          sidebarOpen ? 'w-[256px]' : 'w-0 border-l-0'
        }`}
      >
        <div className="w-[256px] h-full">
          <VaultTree />
        </div>
      </aside>

      {/* Mobile Slide-Over Vault Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[272px] max-w-[85vw] h-full bg-[var(--ob-sidebar)] border-l border-[var(--ob-border-strong)] shadow-2xl">
            <VaultTree />
          </aside>
        </div>
      )}

      {/* Main Workspace Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Obsidian Tab & Breadcrumb Bar — crisp h-11 */}
        <header className="sticky top-0 z-30 h-11 bg-[var(--ob-sidebar)] border-b border-[var(--ob-border)] px-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 min-w-0 h-full">
            {/* Sidebar toggle */}
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="hidden lg:inline-flex p-1.5 rounded text-[var(--ob-text-faint)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)] cursor-pointer transition-colors"
              aria-label="הצג או הסתר סרגל צד"
              title="הצג או הסתר כספת"
            >
              {sidebarOpen ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden inline-flex p-1.5 rounded text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)] cursor-pointer"
              aria-label="פתח תפריט פרקים"
            >
              <Menu className="w-4 h-4" />
            </button>

            {/* Back / Forward note history */}
            <div className="flex items-center gap-0.5 mr-0.5">
              <button
                type="button"
                disabled={historyIdx <= 0}
                onClick={goBack}
                className="p-1 rounded text-[var(--ob-text-faint)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)] disabled:opacity-25 cursor-pointer"
                aria-label="הפתק הקודם"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={historyIdx >= history.length - 1}
                onClick={goForward}
                className="p-1 rounded text-[var(--ob-text-faint)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)] disabled:opacity-25 cursor-pointer"
                aria-label="הפתק הבא"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Active Obsidian Note Tab */}
            <div className="h-full flex items-center mr-2">
              <div className="h-full flex items-center gap-2 px-3 bg-[var(--ob-canvas)] border-x border-[var(--ob-border)] text-xs font-medium text-[var(--ob-text)] min-w-0 max-w-[260px] sm:max-w-[340px] relative">
                <span className="absolute top-0 inset-x-0 h-[2px] bg-[var(--ob-accent)]" aria-hidden="true" />
                {activeChapter === 'graph' ? (
                  <Network className="w-3.5 h-3.5 text-[var(--ob-accent)] shrink-0" />
                ) : activeChapter === 'page' ? (
                  <BookOpenText className="w-3.5 h-3.5 text-[var(--ob-green)] shrink-0" />
                ) : currentMeta?.id === 'l3-open-source' ? (
                  <Code2 className="w-3.5 h-3.5 text-[var(--ob-accent)] shrink-0" />
                ) : currentMeta ? (
                  <FileText className="w-3.5 h-3.5 text-[var(--ob-text-faint)] shrink-0" />
                ) : (
                  <Home className="w-3.5 h-3.5 text-[var(--ob-accent)] shrink-0" />
                )}
                <span className="truncate">
                  {activeChapter === 'graph'
                    ? 'מפת קשרים'
                    : activeChapter === 'page'
                    ? 'מצב דף'
                    : currentMeta
                    ? currentMeta.shortTitle
                    : 'מפת תוכן'}
                </span>
              </div>
            </div>
          </div>

          {/* Right controls: Page Mode + Graph Map + Open Source shortcut + Quick Switcher + Theme Toggle */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => navigate('page')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeChapter === 'page'
                  ? 'bg-[var(--ob-green-soft)] text-[var(--ob-green)]'
                  : 'text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)]'
              }`}
            >
              <BookOpenText className="w-3.5 h-3.5 text-[var(--ob-green)]" />
              <span>מצב דף</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('graph')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeChapter === 'graph'
                  ? 'bg-[var(--ob-accent-soft)] text-[var(--ob-accent)]'
                  : 'text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)]'
              }`}
            >
              <Network className="w-3.5 h-3.5 text-[var(--ob-accent)]" />
              <span className="hidden sm:inline">מפה אינטראקטיבית</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('l3-open-source')}
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Code2 className="w-3.5 h-3.5 text-[var(--ob-accent)]" />
              <span>קוד פתוח</span>
            </button>

            <button
              type="button"
              onClick={() => setQuickSwitcherOpen(true)}
              className="p-1.5 rounded-md text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)] cursor-pointer"
              aria-label="חיפוש מהיר"
              title="חיפוש מהיר (Ctrl+K)"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              className="p-1.5 rounded-md text-[var(--ob-text-muted)] hover:bg-[var(--ob-hover)] hover:text-[var(--ob-text)] cursor-pointer"
              aria-label={theme === 'dark' ? 'עבור למצב בהיר' : 'עבור למצב כהה'}
              title={theme === 'dark' ? 'מצב בהיר' : 'מצב כהה (Obsidian)'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Note Reading Canvas / Full-width Graph View / Continuous Page View */}
        <main
          className={`flex-1 w-full mx-auto px-5 sm:px-8 py-7 sm:py-9 ${
            activeChapter === 'graph'
              ? 'max-w-[1380px]'
              : activeChapter === 'page'
              ? 'max-w-[960px]'
              : 'max-w-[920px] lg:px-10'
          }`}
        >
          {activeChapter === 'home' ? (
            <HomeView
              completedChapters={completedChapters}
              onNavigate={navigate}
              onOpenGraph={() => navigate('graph')}
              onOpenPageMode={() => navigate('page')}
              onOpenQuickSwitcher={() => setQuickSwitcherOpen(true)}
            />
          ) : activeChapter === 'graph' ? (
            <GraphView completedChapters={completedChapters} onNavigate={navigate} />
          ) : activeChapter === 'page' ? (
            <PageReaderView
              completedChapters={completedChapters}
              onToggleComplete={toggleComplete}
              onOpenNote={navigate}
              renderLesson={renderLessonContent}
            />
          ) : (
            currentMeta && (
              <>
                <ChapterHeader
                  level={currentMeta.level}
                  pageNumber={currentMeta.pageNumber}
                  title={currentMeta.title}
                  subtitle={currentMeta.subtitle}
                  estimatedMinutes={currentMeta.estimatedMinutes}
                  isCompleted={!!completedChapters[currentMeta.id]}
                  onToggleComplete={() => toggleComplete(currentMeta.id)}
                />

                <article>{renderLessonContent(currentMeta.id)}</article>

                {/* Obsidian-style Related Glossary Links / Backlinks */}
                {relatedTerms.length > 0 && currentMeta.id !== 'ref-glossary' && (
                  <section className="mt-10 pt-5 border-t border-[var(--ob-border)]">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-semibold text-[var(--ob-text-faint)]">
                        מושגים מקושרים מפתק זה ({relatedTerms.length})
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate('ref-glossary')}
                        className="text-xs text-[var(--ob-accent)] hover:underline cursor-pointer"
                      >
                        לכל המילון ←
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
                      {relatedTerms.map((term) => (
                        <button
                          key={term.id}
                          type="button"
                          onClick={() => navigate('ref-glossary')}
                          className="text-[var(--ob-accent)] hover:underline cursor-pointer"
                        >
                          [[{term.term}]]
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                <ChapterFooter
                  prevChapter={prevChapter ? { id: prevChapter.id, title: prevChapter.shortTitle } : undefined}
                  nextChapter={nextChapter ? { id: nextChapter.id, title: nextChapter.shortTitle } : undefined}
                  isCompleted={!!completedChapters[currentMeta.id]}
                  onToggleComplete={() => toggleComplete(currentMeta.id)}
                  onNavigate={navigate}
                  accentLevel={currentMeta.level}
                />
              </>
            )
          )}
        </main>

        {/* Quiet Obsidian-style status footer */}
        <footer className="border-t border-[var(--ob-border)] bg-[var(--ob-sidebar)] px-5 py-2.5 text-[11px] text-[var(--ob-text-faint)] flex flex-wrap items-center justify-between gap-2 tabular-nums">
          <span>כספת למידה · עולם המושגים של AI ושפות קוד פתוח</span>
          <span>
            {totalDone} / {CHAPTERS.length} פרקים · {GLOSSARY_ITEMS.length} מושגים · {OPEN_SOURCE_LANGUAGES.length} שפות
          </span>
        </footer>
      </div>

      {/* Obsidian Quick Switcher Modal (Ctrl+K) */}
      {quickSwitcherOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/55 backdrop-blur-[2px]"
          onClick={() => setQuickSwitcherOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-xl border border-[var(--ob-border-strong)] bg-[var(--ob-surface)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--ob-border)]">
              <Search className="w-4 h-4 text-[var(--ob-text-faint)] shrink-0" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="מצא פרק, שפת קוד פתוח או מושג..."
                className="flex-1 bg-transparent text-sm text-[var(--ob-text)] placeholder:text-[var(--ob-text-faint)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setQuickSwitcherOpen(false)}
                className="p-1 rounded hover:bg-[var(--ob-hover)] text-[var(--ob-text-faint)] cursor-pointer"
                aria-label="סגור"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-3">
              {/* Chapters */}
              {switcherResults.matchedChapters.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[11px] font-semibold text-[var(--ob-text-faint)]">פרקים ופתקים</p>
                  {switcherResults.matchedChapters.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => navigate(c.id)}
                      className="w-full text-right px-3 py-2 rounded-lg hover:bg-[var(--ob-accent-soft)] flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <FileText className="w-3.5 h-3.5 text-[var(--ob-accent)] shrink-0" />
                        <span className="text-sm text-[var(--ob-text)] truncate">{c.title}</span>
                      </span>
                      <span className="text-[11px] font-mono text-[var(--ob-text-faint)] shrink-0">{c.pageNumber}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Open Source Languages */}
              {switcherResults.matchedLangs.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[11px] font-semibold text-[var(--ob-text-faint)]">שפות קוד פתוח</p>
                  {switcherResults.matchedLangs.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => navigate('l3-open-source')}
                      className="w-full text-right px-3 py-2 rounded-lg hover:bg-[var(--ob-accent-soft)] flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Code2 className="w-3.5 h-3.5 text-[var(--ob-green)] shrink-0" />
                        <span dir="ltr" className="font-mono text-sm font-medium text-[var(--ob-text)]">
                          {l.name}
                        </span>
                        <span className="text-xs text-[var(--ob-text-faint)] truncate">{l.tagline}</span>
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Glossary Terms */}
              {switcherResults.matchedTerms.length > 0 && (
                <div>
                  <p className="px-2.5 py-1 text-[11px] font-semibold text-[var(--ob-text-faint)]">מושגים במילון</p>
                  {switcherResults.matchedTerms.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => navigate(g.chapterId)}
                      className="w-full text-right px-3 py-2 rounded-lg hover:bg-[var(--ob-accent-soft)] flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="text-sm text-[var(--ob-text)] truncate">
                        <span className="text-[var(--ob-accent)] font-medium ml-1.5">[[{g.term}]]</span>
                        <span className="text-[var(--ob-text-muted)] text-xs">{g.definition}</span>
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {switcherResults.matchedChapters.length === 0 &&
                switcherResults.matchedLangs.length === 0 &&
                switcherResults.matchedTerms.length === 0 && (
                  <p className="py-8 text-center text-sm text-[var(--ob-text-faint)]">
                    לא נמצאו תוצאות עבור ״{searchQuery}״.
                  </p>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
