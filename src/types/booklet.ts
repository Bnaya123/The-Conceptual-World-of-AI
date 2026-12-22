export type LevelId = 'overview' | 'lvl1' | 'lvl2' | 'lvl3' | 'ref';

export type ChapterId =
  | 'home'
  // Level 1 (Pages 2-6)
  | 'l1-what-is-ai'
  | 'l1-first-exercise'
  | 'l1-noa-story'
  | 'l1-ten-concepts'
  | 'l1-mistakes'
  // Level 2 (Pages 7-14)
  | 'l2-theory'
  | 'l2-layers-llm'
  | 'l2-image-video'
  | 'l2-prompting'
  | 'l2-tools-prd'
  | 'l2-landscape-workflow'
  | 'l2-design-degree'
  | 'l2-ethics'
  // Level 3 (Pages 15-24 + Open Source Extension)
  | 'l3-agents'
  | 'l3-mcp'
  | 'l3-skills'
  | 'l3-together'
  | 'l3-setup'
  | 'l3-git-github'
  | 'l3-linux-languages'
  | 'l3-open-source'
  | 'l3-python'
  | 'l3-capstone'
  | 'l3-file-types'
  // Reference (Pages 25-26)
  | 'ref-quiz'
  | 'ref-glossary';

export interface ChapterMeta {
  id: ChapterId;
  level: LevelId;
  pageNumber: number | string;
  title: string;
  shortTitle: string;
  subtitle: string;
  estimatedMinutes: number;
  tags?: string[];
}

export interface GlossaryItem {
  id: string;
  term: string;
  category:
    | 'מודלים'
    | 'תמונה ווידאו'
    | 'סוכנים וחיבורים'
    | 'תלת־ממד'
    | 'אתר'
    | 'קוד וגרסאות'
    | 'קוד פתוח ושפות'
    | 'סביבות AI';
  definition: string;
  chapterId: ChapterId;
  isLtrTerm?: boolean;
}

export interface QuizItem {
  id: string;
  levelGroup: 'lvl1' | 'lvl23';
  number: number;
  question: string;
  answer: string;
  chapterId: ChapterId;
}

export interface OpenSourceLanguage {
  id: string;
  name: string;
  category: 'AI ונתונים' | 'רשת ושרת' | 'תלת־ממד ו־GIS' | 'מערכות וביצועים' | 'אוטומציה';
  license: string;
  tagline: string;
  usedFor: string;
  whyLearn: string;
  difficulty: 'מתחילים' | 'בינוני' | 'מתקדם';
  sampleTitle: string;
  sampleCode: string;
  ecosystem: string[];
}
