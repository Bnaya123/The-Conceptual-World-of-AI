import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Search, ZoomIn, ZoomOut } from 'lucide-react';
import { CHAPTERS } from '../data/bookletData';
import { CHAPTER_TEXT_EN, LEVEL_LABELS_EN } from '../data/translationsAndFormats';
import { useLanguage } from '../i18n/LanguageContext';
import { ChapterId, LevelId } from '../types/booklet';

interface GraphViewProps {
  completedChapters: Record<string, boolean>;
  onNavigate: (id: ChapterId) => void;
}

interface GraphNode {
  id: ChapterId;
  label: string;
  title: string;
  subtitle: string;
  level: Exclude<LevelId, 'overview'>;
  pageNumber: number | string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface GraphEdge {
  source: ChapterId;
  target: ChapterId;
  kind: 'sequence' | 'concept';
}

const LEVEL_COLORS: Record<Exclude<LevelId, 'overview'>, { fill: string; label: string }> = {
  lvl1: { fill: '#4AA878', label: 'רמה 1: מאפס' },
  lvl2: { fill: '#E08A4F', label: 'רמה 2: מבינים' },
  lvl3: { fill: '#649ED6', label: 'רמה 3: בונים' },
  ref: { fill: '#9E8CFF', label: 'עזר ובדיקה' },
};

// Cross-level semantic links so the graph reveals how concepts truly connect (like Obsidian!)
const CONCEPT_LINKS: Array<[ChapterId, ChapterId]> = [
  ['l1-what-is-ai', 'l2-theory'],
  ['l1-first-exercise', 'l2-prompting'],
  ['l1-noa-story', 'l2-landscape-workflow'],
  ['l1-noa-story', 'l3-agents'],
  ['l1-noa-story', 'l3-mcp'],
  ['l1-ten-concepts', 'ref-glossary'],
  ['l1-mistakes', 'l2-ethics'],
  ['l1-mistakes', 'ref-quiz'],
  ['l2-theory', 'l2-image-video'],
  ['l2-layers-llm', 'l2-image-video'],
  ['l2-layers-llm', 'l3-agents'],
  ['l2-prompting', 'l3-skills'],
  ['l2-tools-prd', 'l3-capstone'],
  ['l2-tools-prd', 'l2-landscape-workflow'],
  ['l2-landscape-workflow', 'l2-design-degree'],
  ['l2-landscape-workflow', 'l3-file-types'],
  ['l2-ethics', 'l3-capstone'],
  ['l3-agents', 'l3-together'],
  ['l3-mcp', 'l3-together'],
  ['l3-skills', 'l3-together'],
  ['l3-setup', 'l3-git-github'],
  ['l3-git-github', 'l3-capstone'],
  ['l3-linux-languages', 'l3-open-source'],
  ['l3-open-source', 'l3-python'],
  ['l3-open-source', 'l3-file-types'],
  ['l3-python', 'l2-landscape-workflow'],
  ['l3-file-types', 'ref-quiz'],
  ['l3-mcp', 'ref-quiz'],
  ['l3-git-github', 'ref-quiz'],
  ['l3-skills', 'ref-quiz'],
  ['ref-quiz', 'ref-glossary'],
];

const WIDTH = 1000;
const HEIGHT = 640;

function buildInitialNodes(): GraphNode[] {
  const clusterCenters: Record<Exclude<LevelId, 'overview'>, { cx: number; cy: number }> = {
    lvl1: { cx: 730, cy: 230 },
    lvl2: { cx: 470, cy: 195 },
    lvl3: { cx: 310, cy: 430 },
    ref: { cx: 710, cy: 465 },
  };

  const countPerLevel: Record<string, number> = { lvl1: 0, lvl2: 0, lvl3: 0, ref: 0 };

  return CHAPTERS.map((chap) => {
    const lvl = chap.level === 'overview' ? 'ref' : chap.level;
    const sameLevel = CHAPTERS.filter((c) => c.level === lvl);
    const idx = countPerLevel[lvl]++;
    const angle = (idx / Math.max(1, sameLevel.length)) * Math.PI * 2 - Math.PI / 2;
    const spread = lvl === 'lvl3' ? 145 : lvl === 'lvl2' ? 120 : 90;
    const center = clusterCenters[lvl];

    // Hub chapters get slightly larger node radii
    const isHub =
      chap.id === 'l1-noa-story' ||
      chap.id === 'l3-together' ||
      chap.id === 'l3-open-source' ||
      chap.id === 'l2-landscape-workflow' ||
      chap.id === 'ref-glossary' ||
      chap.id === 'ref-quiz';

    return {
      id: chap.id,
      label: chap.shortTitle,
      title: chap.title,
      subtitle: chap.subtitle,
      level: lvl,
      pageNumber: chap.pageNumber,
      x: center.cx + Math.cos(angle) * spread,
      y: center.cy + Math.sin(angle) * spread,
      vx: 0,
      vy: 0,
      radius: isHub ? 12 : 8.5,
    };
  });
}

export const GraphView: React.FC<GraphViewProps> = ({ completedChapters, onNavigate }) => {
  const { isEn, t } = useLanguage();
  const [nodes, setNodes] = useState<GraphNode[]>(() => buildInitialNodes());
  const [hoveredId, setHoveredId] = useState<ChapterId | null>(null);
  const [selectedId, setSelectedId] = useState<ChapterId | null>('l3-open-source');
  const [activeLevels, setActiveLevels] = useState<Record<string, boolean>>({
    lvl1: true,
    lvl2: true,
    lvl3: true,
    ref: true,
  });
  const [showConceptLinks, setShowConceptLinks] = useState(true);
  const [showSequenceLinks, setShowSequenceLinks] = useState(true);
  const [search, setSearch] = useState('');

  // Pan & Zoom state
  const [view, setView] = useState({ x: 0, y: 0, scale: 1 });
  const dragRef = useRef<{
    type: 'node' | 'pan';
    nodeId?: ChapterId;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const edges = useMemo<GraphEdge[]>(() => {
    const list: GraphEdge[] = [];
    for (let i = 0; i < CHAPTERS.length - 1; i++) {
      if (CHAPTERS[i].level === CHAPTERS[i + 1].level) {
        list.push({
          source: CHAPTERS[i].id,
          target: CHAPTERS[i + 1].id,
          kind: 'sequence',
        });
      }
    }
    CONCEPT_LINKS.forEach(([source, target]) => {
      list.push({ source, target, kind: 'concept' });
    });
    return list;
  }, []);

  // Gentle force-directed relaxation for a natural Obsidian cluster layout
  useEffect(() => {
    let frame = 0;
    const maxFrames = 95;
    let rafId = 0;

    const tick = () => {
      frame++;
      setNodes((prev) => {
        const next = prev.map((n) => ({ ...n }));
        const map = new Map(next.map((n) => [n.id, n]));

        // Repulsion between nodes
        for (let i = 0; i < next.length; i++) {
          for (let j = i + 1; j < next.length; j++) {
            const a = next[i];
            const b = next[j];
            let dx = b.x - a.x;
            let dy = b.y - a.y;
            let dist = Math.hypot(dx, dy) || 0.1;
            const minDist = 82;
            if (dist < minDist * 2.1) {
              const force = (minDist * minDist) / (dist * dist + 120) * 1.15;
              const fx = (dx / dist) * force;
              const fy = (dy / dist) * force;
              a.vx -= fx;
              a.vy -= fy;
              b.vx += fx;
              b.vy += fy;
            }
          }
        }

        // Spring attraction along edges
        for (const e of edges) {
          const a = map.get(e.source);
          const b = map.get(e.target);
          if (!a || !b) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.1;
          const ideal = e.kind === 'sequence' ? 92 : 165;
          const strength = e.kind === 'sequence' ? 0.032 : 0.009;
          const f = (dist - ideal) * strength;
          const fx = (dx / dist) * f;
          const fy = (dy / dist) * f;
          a.vx += fx;
          a.vy += fy;
          b.vx -= fx;
          b.vy -= fy;
        }

        // Gentle pull to center so graph never drifts away
        for (const n of next) {
          if (dragRef.current?.type === 'node' && dragRef.current.nodeId === n.id) {
            n.vx = 0;
            n.vy = 0;
            continue;
          }
          n.vx += (WIDTH / 2 - n.x) * 0.0018;
          n.vy += (HEIGHT / 2 - n.y) * 0.0018;
          n.vx *= 0.78;
          n.vy *= 0.78;
          n.x = Math.max(60, Math.min(WIDTH - 60, n.x + n.vx));
          n.y = Math.max(52, Math.min(HEIGHT - 52, n.y + n.vy));
        }

        return next;
      });

      if (frame < maxFrames) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [edges]);

  const nodeMap = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  const visibleEdges = useMemo(
    () =>
      edges.filter((e) => {
        if (e.kind === 'concept' && !showConceptLinks) return false;
        if (e.kind === 'sequence' && !showSequenceLinks) return false;
        const a = nodeMap.get(e.source);
        const b = nodeMap.get(e.target);
        if (!a || !b) return false;
        return activeLevels[a.level] && activeLevels[b.level];
      }),
    [edges, showConceptLinks, showSequenceLinks, nodeMap, activeLevels]
  );

  // Active focus node for neighbor highlighting
  const focusId = hoveredId ?? selectedId;

  const connectedSet = useMemo(() => {
    const set = new Set<ChapterId>();
    if (!focusId) return set;
    set.add(focusId);
    visibleEdges.forEach((e) => {
      if (e.source === focusId) set.add(e.target);
      if (e.target === focusId) set.add(e.source);
    });
    return set;
  }, [focusId, visibleEdges]);

  const selectedNode = selectedId ? nodeMap.get(selectedId) : undefined;
  const selectedNeighbors = useMemo(() => {
    if (!selectedId) return [];
    const ids = new Set<ChapterId>();
    edges.forEach((e) => {
      if (e.source === selectedId) ids.add(e.target);
      if (e.target === selectedId) ids.add(e.source);
    });
    return Array.from(ids)
      .map((id) => nodeMap.get(id))
      .filter((n): n is GraphNode => !!n);
  }, [selectedId, edges, nodeMap]);

  const q = search.trim().toLowerCase();

  const screenToSvgDelta = (dx: number, dy: number) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return { dx, dy };
    return {
      dx: (dx / rect.width) * WIDTH / view.scale,
      dy: (dy / rect.height) * HEIGHT / view.scale,
    };
  };

  const handleNodePointerDown = (e: React.PointerEvent, node: GraphNode) => {
    e.stopPropagation();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    dragRef.current = {
      type: 'node',
      nodeId: node.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: node.x,
      origY: node.y,
    };
    setSelectedId(node.id);
  };

  const handleBgPointerDown = (e: React.PointerEvent) => {
    dragRef.current = {
      type: 'pan',
      startX: e.clientX,
      startY: e.clientY,
      origX: view.x,
      origY: view.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const rawDx = e.clientX - dragRef.current.startX;
    const rawDy = e.clientY - dragRef.current.startY;

    if (dragRef.current.type === 'node' && dragRef.current.nodeId) {
      const { dx, dy } = screenToSvgDelta(rawDx, rawDy);
      const id = dragRef.current.nodeId;
      const nx = dragRef.current.origX + dx;
      const ny = dragRef.current.origY + dy;
      setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, x: nx, y: ny, vx: 0, vy: 0 } : n)));
    } else if (dragRef.current.type === 'pan') {
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) return;
      const dx = (rawDx / rect.width) * WIDTH;
      const dy = (rawDy / rect.height) * HEIGHT;
      setView((v) => ({ ...v, x: dragRef.current!.origX + dx, y: dragRef.current!.origY + dy }));
    }
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setView((v) => ({ ...v, scale: Math.max(0.55, Math.min(2.2, v.scale + delta)) }));
  };

  const resetGraph = () => {
    setNodes(buildInitialNodes());
    setView({ x: 0, y: 0, scale: 1 });
    setSearch('');
  };

  const getLevelLabel = (lvl: Exclude<LevelId, 'overview'>) =>
    isEn ? LEVEL_LABELS_EN[lvl].shortTitle : LEVEL_COLORS[lvl].label;

  const getNodeLabel = (node: GraphNode) =>
    isEn ? CHAPTER_TEXT_EN[node.id].shortTitleEn : node.label;

  const getNodeTitle = (node: GraphNode) =>
    isEn ? CHAPTER_TEXT_EN[node.id].titleEn : node.title;

  const getNodeSubtitle = (node: GraphNode) =>
    isEn ? CHAPTER_TEXT_EN[node.id].subtitleEn : node.subtitle;

  const OpenArrow = isEn ? ArrowRight : ArrowLeft;

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--ob-border)] pb-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ob-text)]">
            {t('מפת קשרים אינטראקטיבית (Graph View)', 'Interactive Graph View')}
          </h1>
          <p className="text-sm text-[var(--ob-text-muted)] mt-1">
            {t(
              'גררו צמתים, התקרבו עם הגלגלת, ריחוף מדגיש קשרים, לחיצה כפולה פותחת את הפתק.',
              'Drag nodes, scroll to zoom, hover to highlight connections, double-click to open a note.'
            )}
          </p>
        </div>

        <div className="relative w-full sm:w-56">
          <Search
            className={`w-3.5 h-3.5 text-[var(--ob-text-faint)] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
              isEn ? 'left-3' : 'right-3'
            }`}
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('סנן צמתים במפה...', 'Filter graph nodes...')}
            className={`w-full rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface-alt)] py-1.5 text-xs text-[var(--ob-text)] placeholder:text-[var(--ob-text-faint)] focus:border-[var(--ob-accent)] ${
              isEn ? 'pl-8 pr-3' : 'pr-8 pl-3'
            }`}
          />
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(LEVEL_COLORS) as Array<Exclude<LevelId, 'overview'>>).map((lvl) => {
            const on = activeLevels[lvl];
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setActiveLevels((p) => ({ ...p, [lvl]: !p[lvl] }))}
                className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                  on
                    ? 'bg-[var(--ob-surface)] border-[var(--ob-border-strong)] text-[var(--ob-text)]'
                    : 'bg-transparent border-[var(--ob-border)] text-[var(--ob-text-faint)] opacity-60'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: LEVEL_COLORS[lvl].fill }}
                />
                <span>{getLevelLabel(lvl)}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSequenceLinks((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg border cursor-pointer transition-colors ${
              showSequenceLinks
                ? 'bg-[var(--ob-surface)] border-[var(--ob-border-strong)] text-[var(--ob-text)]'
                : 'border-[var(--ob-border)] text-[var(--ob-text-faint)]'
            }`}
          >
            {t('רצף פרקים', 'Sequence links')}
          </button>
          <button
            type="button"
            onClick={() => setShowConceptLinks((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg border cursor-pointer transition-colors ${
              showConceptLinks
                ? 'bg-[var(--ob-accent-soft)] border-[var(--ob-accent-border)] text-[var(--ob-accent)]'
                : 'border-[var(--ob-border)] text-[var(--ob-text-faint)]'
            }`}
          >
            {t('קשרי מושגים', 'Concept links')}
          </button>
        </div>
      </div>

      {/* Main Graph Stage + Node Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_270px] gap-4 items-stretch">
        <div
          dir="ltr"
          className="relative rounded-lg border border-[var(--ob-border)] bg-[var(--ob-code-bg)] overflow-hidden min-h-[460px] lg:min-h-[560px]"
        >
          <svg
            ref={svgRef}
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="w-full h-full min-h-[460px] lg:min-h-[560px] select-none touch-none cursor-grab active:cursor-grabbing"
            onPointerDown={handleBgPointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onWheel={handleWheel}
            aria-label="מפת קשרים אינטראקטיבית של כספת הלמידה"
          >
            <g transform={`translate(${view.x}, ${view.y}) scale(${view.scale})`}>
              {/* Edges */}
              {visibleEdges.map((edge, idx) => {
                const a = nodeMap.get(edge.source);
                const b = nodeMap.get(edge.target);
                if (!a || !b) return null;

                const isAdjacentToFocus = focusId && (edge.source === focusId || edge.target === focusId);
                const dimmed = focusId && !isAdjacentToFocus;

                return (
                  <line
                    key={`${edge.source}-${edge.target}-${idx}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={
                      isAdjacentToFocus
                        ? 'var(--ob-accent)'
                        : edge.kind === 'concept'
                        ? 'var(--ob-border-strong)'
                        : 'var(--ob-text-faint)'
                    }
                    strokeWidth={isAdjacentToFocus ? 2 : edge.kind === 'sequence' ? 1.4 : 1}
                    strokeDasharray={edge.kind === 'concept' && !isAdjacentToFocus ? '4 4' : undefined}
                    opacity={dimmed ? 0.14 : isAdjacentToFocus ? 0.95 : edge.kind === 'sequence' ? 0.55 : 0.4}
                  />
                );
              })}

              {/* Nodes */}
              {nodes.map((node) => {
                if (!activeLevels[node.level]) return null;
                const isSelected = selectedId === node.id;
                const isHovered = hoveredId === node.id;
                const isConnected = !focusId || connectedSet.has(node.id);
                const displayLabel = getNodeLabel(node);
                const displayTitle = getNodeTitle(node);
                const matchesSearch =
                  !q ||
                  node.label.toLowerCase().includes(q) ||
                  node.title.toLowerCase().includes(q) ||
                  displayLabel.toLowerCase().includes(q) ||
                  displayTitle.toLowerCase().includes(q);
                const dimmed = (!isConnected && !matchesSearch) || (q && !matchesSearch);
                const isDone = !!completedChapters[node.id];
                const color = LEVEL_COLORS[node.level].fill;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    style={{
                      cursor: 'pointer',
                      opacity: dimmed ? 0.2 : 1,
                      transition: 'opacity 150ms ease',
                    }}
                    onPointerDown={(e) => handleNodePointerDown(e, node)}
                    onPointerEnter={() => setHoveredId(node.id)}
                    onPointerLeave={() => setHoveredId(null)}
                    onDoubleClick={() => onNavigate(node.id)}
                  >
                    {/* Glow ring on focus */}
                    {(isSelected || isHovered) && (
                      <circle r={node.radius + 7} fill="none" stroke="var(--ob-accent)" strokeWidth="1.6" opacity="0.7" />
                    )}

                    {/* Node circle */}
                    <circle
                      r={node.radius}
                      fill={color}
                      stroke={isDone ? '#FFFFFF' : 'var(--ob-code-bg)'}
                      strokeWidth={isDone ? 2.2 : 1.5}
                    />

                    {/* Crisp bilingual label */}
                    <text
                      y={node.radius + 16}
                      textAnchor="middle"
                      fontSize={isSelected || isHovered ? 13 : 11.5}
                      fontWeight={isSelected || isHovered ? 700 : 400}
                      fill={isSelected || isHovered ? 'var(--ob-text)' : 'var(--ob-text-muted)'}
                      style={{ pointerEvents: 'none', direction: isEn ? 'ltr' : 'rtl' }}
                    >
                      {displayLabel}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Zoom Controls */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface)] p-1 shadow-md">
            <button
              type="button"
              onClick={() => setView((v) => ({ ...v, scale: Math.min(2.2, v.scale + 0.2) }))}
              className="p-1.5 rounded hover:bg-[var(--ob-hover)] text-[var(--ob-text)] cursor-pointer"
              aria-label={t('התקרב', 'Zoom in')}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 text-[11px] font-mono tabular-nums text-[var(--ob-text-muted)]">
              {Math.round(view.scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setView((v) => ({ ...v, scale: Math.max(0.55, v.scale - 0.2) }))}
              className="p-1.5 rounded hover:bg-[var(--ob-hover)] text-[var(--ob-text)] cursor-pointer"
              aria-label={t('התרחק', 'Zoom out')}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={resetGraph}
              className="p-1.5 rounded hover:bg-[var(--ob-hover)] text-[var(--ob-text-muted)] hover:text-[var(--ob-text)] cursor-pointer border-l border-[var(--ob-border)] ml-0.5 pl-2"
              aria-label={t('אפס מפה', 'Reset graph')}
              title={t('אפס מיקום וזום', 'Reset position and zoom')}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Selected Node Inspector */}
        <aside className="rounded-lg border border-[var(--ob-border)] bg-[var(--ob-surface)] p-5 flex flex-col justify-between gap-5">
          {selectedNode ? (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--ob-text-faint)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: LEVEL_COLORS[selectedNode.level].fill }}
                    />
                    <span>{getLevelLabel(selectedNode.level)}</span>
                  </span>
                  <span className="font-mono tabular-nums">
                    {t(`עמ׳ ${selectedNode.pageNumber}`, `p. ${selectedNode.pageNumber}`)}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-[var(--ob-text)] leading-snug">
                  {getNodeTitle(selectedNode)}
                </h2>
                <p className="text-sm text-[var(--ob-text-muted)] leading-relaxed">
                  {getNodeSubtitle(selectedNode)}
                </p>

                {completedChapters[selectedNode.id] && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-[var(--ob-green)]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t('פרק זה סומן כנלמד', 'Marked as completed')}</span>
                  </p>
                )}

                {selectedNeighbors.length > 0 && (
                  <div className="pt-3 border-t border-[var(--ob-border)] space-y-2">
                    <p className="text-xs font-semibold text-[var(--ob-text-faint)]">
                      {t(
                        `פתקים מקושרים (${selectedNeighbors.length})`,
                        `Connected notes (${selectedNeighbors.length})`
                      )}
                    </p>
                    <div className="flex flex-col gap-1 max-h-48 overflow-y-auto">
                      {selectedNeighbors.map((nb) => (
                        <button
                          key={nb.id}
                          type="button"
                          onClick={() => setSelectedId(nb.id)}
                          className={`text-xs py-1 px-2 rounded hover:bg-[var(--ob-hover)] text-[var(--ob-accent)] cursor-pointer truncate ${
                            isEn ? 'text-left' : 'text-right'
                          }`}
                        >
                          [[{getNodeLabel(nb)}]]
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onNavigate(selectedNode.id)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--ob-accent)] hover:bg-[var(--ob-accent-hover)] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <span>{t('פתח פתק', 'Open note')}</span>
                <OpenArrow className="w-4 h-4" />
              </button>
            </>
          ) : (
            <p className="text-sm text-[var(--ob-text-muted)]">
              {t(
                'לחצו על צומת במפה כדי לראות פרטים וקישורים.',
                'Click any node on the map to inspect details and connections.'
              )}
            </p>
          )}
        </aside>
      </div>
    </div>
  );
};
