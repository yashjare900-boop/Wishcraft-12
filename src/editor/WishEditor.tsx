import React, { useState } from 'react';
import { CreatorProject, StoryPiece } from '../types/schema';
import { useEditorHistory } from './useEditorHistory';
import { useAutosave } from './useAutosave';
import { WishCanvas, THEME_STYLES } from './WishCanvas';
import { SubmitForReviewDialog } from '../components/SubmitForReviewDialog';
import { PluginsSheet } from './PluginsSheet';

interface WishEditorProps {
  project: CreatorProject;
  onBack: () => void;
  onSubmitForReview?: () => void;
  onOpenPluginStore?: () => void;
}

export const WishEditor: React.FC<WishEditorProps> = ({
  project: initialProject,
  onBack,
  onSubmitForReview,
  onOpenPluginStore,
}) => {
  const {
    project,
    canUndo,
    canRedo,
    undo,
    redo,
    setProject,
    updatePages,
  } = useEditorHistory(initialProject);

  const { saveStatus } = useAutosave(project);

  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(
    project.designData.pages[0]?.pieces[0]?.id || null
  );
  const [deviceViewport, setDeviceViewport] = useState<'phone' | 'tablet' | 'desktop' | 'all'>('phone');
  const [leftTab, setLeftTab] = useState<'layers' | 'add' | 'plugins' | 'assets'>('add');
  const [subTab, setSubTab] = useState<'pieces' | 'pages'>('pieces');
  const [activeCategory, setActiveCategory] = useState('All');
  const [editorMode, setEditorMode] = useState<'screens' | 'design' | 'prototype' | 'flow'>('design');
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
  const [isPluginsSheetOpen, setIsPluginsSheetOpen] = useState(false);
  const [isMobileScreen, setIsMobileScreen] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobileScreen(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const activeThemeKey = project.designData?.theme || 'sapphire-vault';
  const handleSelectTheme = (themeKey: string) => {
    setProject((prev) => ({
      ...prev,
      designData: {
        ...prev.designData,
        theme: themeKey,
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const pages = project.designData.pages || [];
  const currentPage = pages[currentPageIndex] || {
    id: 'page_1',
    title: 'Page 1',
    order: 0,
    background: '#ffffff',
    pieces: [],
  };

  const handleDuplicatePiece = (pieceId: string) => {
    const piece = currentPage.pieces.find((p) => p.id === pieceId);
    if (!piece) return;

    const duplicated: StoryPiece = {
      ...piece,
      id: `piece_${Date.now()}`,
      order: currentPage.pieces.length,
    };

    const updatedPages = pages.map((p, idx) => {
      if (idx !== currentPageIndex) return p;
      return {
        ...p,
        pieces: [...p.pieces, duplicated],
      };
    });

    updatePages(updatedPages);
    setSelectedPieceId(duplicated.id);
  };

  const handleDeletePiece = (pieceId: string) => {
    const updatedPages = pages.map((p, idx) => {
      if (idx !== currentPageIndex) return p;
      return {
        ...p,
        pieces: p.pieces.filter((piece) => piece.id !== pieceId),
      };
    });

    updatePages(updatedPages);
    if (selectedPieceId === pieceId) {
      setSelectedPieceId(null);
    }
  };

  const handleAddPieceToPage = (piece: StoryPiece) => {
    const updatedPages = pages.map((p, idx) => {
      if (idx !== currentPageIndex) return p;
      return {
        ...p,
        pieces: [...p.pieces, piece],
      };
    });
    updatePages(updatedPages);
    setSelectedPieceId(piece.id);
  };

  const handleUpdateProjectStatus = (updatedProject: CreatorProject) => {
    setProject(updatedProject);
  };

  const handleTitleChange = (newTitle: string) => {
    setProject((prev) => ({
      ...prev,
      title: newTitle,
      updatedAt: new Date().toISOString(),
    }));
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#f4f5f7] text-slate-800 font-sans select-none overflow-hidden text-xs">
      {/* ========================================================= */}
      {/* 1. TOP HEADER (Stitch desktop & mobile responsive header) */}
      {/* ========================================================= */}
      <header className="h-12 bg-white/80 dark:bg-[#0B0B12]/80 backdrop-blur-2xl border-b border-black/[0.08] dark:border-white/10 flex items-center justify-between px-3 shrink-0 z-30 transition-colors">
        {/* Left: Back & Document Title & Autosave status */}
        <div className="flex items-center space-x-2.5">
          <button
            onClick={onBack}
            className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg text-slate-700 dark:text-slate-200 transition flex items-center active:scale-90"
            title="Back to Dashboard"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          </button>
          <div className="flex items-center text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer">
            <span className="material-symbols-outlined text-[16px] mr-1 text-[#7C5CFF]">description</span>
            <input
              type="text"
              value={project.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm tracking-tight bg-transparent border-0 focus:ring-1 focus:ring-[#7C5CFF] rounded px-1 max-w-[130px] sm:max-w-[240px] truncate"
            />
            <span className="text-slate-400 dark:text-slate-500 ml-1.5 font-normal flex items-center gap-1">
              {saveStatus === 'saved' && (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[11px] font-medium hidden sm:inline">Saved</span>
                </>
              )}
              {saveStatus === 'saving' && (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  <span className="text-[11px] font-medium hidden sm:inline">Saving...</span>
                </>
              )}
              {saveStatus === 'unsaved' && (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                  <span className="text-[11px] font-medium hidden sm:inline">Unsaved</span>
                </>
              )}
            </span>
          </div>
        </div>

        {/* Center: Device Viewport Switches & Modes (Desktop view) */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Device Switcher Segment */}
          <div className="bg-black/5 dark:bg-white/10 p-0.5 rounded-lg flex items-center border border-black/5 dark:border-white/10 text-slate-600 dark:text-slate-300 font-medium">
            <button
              type="button"
              onClick={() => setDeviceViewport('phone')}
              className={`px-2.5 py-1 rounded-md flex items-center space-x-1 transition active:scale-95 ${
                deviceViewport === 'phone'
                  ? 'bg-white dark:bg-zinc-800 shadow-sm text-slate-900 dark:text-white font-semibold'
                  : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">smartphone</span>
              <span className="text-[11px]">Phone</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceViewport('tablet')}
              className={`px-2.5 py-1 rounded-md flex items-center space-x-1 transition active:scale-95 ${
                deviceViewport === 'tablet'
                  ? 'bg-white dark:bg-zinc-800 shadow-sm text-slate-900 dark:text-white font-semibold'
                  : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">tablet</span>
              <span className="text-[11px]">Tablet</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceViewport('desktop')}
              className={`px-2.5 py-1 rounded-md flex items-center space-x-1 transition active:scale-95 ${
                deviceViewport === 'desktop'
                  ? 'bg-white dark:bg-zinc-800 shadow-sm text-slate-900 dark:text-white font-semibold'
                  : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">laptop</span>
              <span className="text-[11px]">Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceViewport('all')}
              className={`px-2.5 py-1 rounded-md flex items-center space-x-1 transition active:scale-95 ${
                deviceViewport === 'all'
                  ? 'bg-white dark:bg-zinc-800 shadow-sm text-slate-900 dark:text-white font-semibold'
                  : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">grid_view</span>
              <span className="text-[11px]">All sizes</span>
            </button>
          </div>

          {/* Mode Tabs */}
          <div className="flex items-center space-x-3 border-l pl-4 border-slate-200 dark:border-white/10">
            <button
              type="button"
              onClick={() => setEditorMode('screens')}
              className={`font-medium flex items-center space-x-1 transition ${
                editorMode === 'screens' ? 'text-[#7C5CFF] font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">auto_stories</span>
              <span>Screens</span>
            </button>
            <button
              type="button"
              onClick={() => setEditorMode('design')}
              className={`font-medium relative py-3.5 transition ${
                editorMode === 'design'
                  ? 'text-[#7C5CFF] font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#7C5CFF]'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              Design
            </button>
            <button
              type="button"
              onClick={() => setEditorMode('prototype')}
              className={`font-medium transition ${
                editorMode === 'prototype' ? 'text-[#7C5CFF] font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              Prototype
            </button>
            <button
              type="button"
              onClick={() => setEditorMode('flow')}
              className={`font-medium transition ${
                editorMode === 'flow' ? 'text-[#7C5CFF] font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              Flow map
            </button>
          </div>

          {/* Undo / Redo Toolbar */}
          <div className="flex items-center space-x-1 text-slate-500 dark:text-slate-400 border-l pl-3 border-slate-200 dark:border-white/10">
            <button
              type="button"
              onClick={undo}
              disabled={!canUndo}
              className={`p-1.5 rounded transition active:scale-90 ${
                canUndo ? 'hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10' : 'text-slate-300 dark:text-slate-700 cursor-not-allowed'
              }`}
              title="Undo (Ctrl+Z)"
            >
              <span className="material-symbols-outlined text-[17px]">undo</span>
            </button>
            <button
              type="button"
              onClick={redo}
              disabled={!canRedo}
              className={`p-1.5 rounded transition active:scale-90 ${
                canRedo ? 'hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10' : 'text-slate-300 dark:text-slate-700 cursor-not-allowed'
              }`}
              title="Redo (Ctrl+Y)"
            >
              <span className="material-symbols-outlined text-[17px]">redo</span>
            </button>
          </div>
        </div>

        {/* Right Section: Preview & Submit */}
        <div className="flex items-center space-x-2">
          {/* Mobile Undo/Redo */}
          <div className="flex md:hidden items-center space-x-1 mr-1 text-slate-700 dark:text-slate-300">
            <button
              type="button"
              onClick={undo}
              disabled={!canUndo}
              className={`p-1 transition active:scale-90 ${canUndo ? 'hover:text-black dark:hover:text-white' : 'text-slate-300 dark:text-slate-700'}`}
              title="Undo"
            >
              <span className="material-symbols-outlined text-[18px]">undo</span>
            </button>
            <button
              type="button"
              onClick={redo}
              disabled={!canRedo}
              className={`p-1 transition active:scale-90 ${canRedo ? 'hover:text-black dark:hover:text-white' : 'text-slate-300 dark:text-slate-700'}`}
              title="Redo"
            >
              <span className="material-symbols-outlined text-[18px]">redo</span>
            </button>
          </div>

          <button
            type="button"
            className="hidden sm:flex px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 text-slate-700 dark:text-slate-200 font-medium hover:bg-black/5 dark:hover:bg-white/10 items-center space-x-1.5 transition active:scale-95"
          >
            <span className="material-symbols-outlined text-[16px] text-slate-500">visibility</span>
            <span>Preview</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (onSubmitForReview) onSubmitForReview();
              setIsReviewDialogOpen(true);
            }}
            className="hidden sm:flex px-3.5 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#FF8FB8] hover:opacity-95 text-white font-bold text-xs shadow-md shadow-[#7C5CFF]/30 transition-all tracking-tight items-center gap-1.5 active:scale-95 shrink-0"
          >
            <span>Submit for review</span>
            {project.status === 'in_review' && <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />}
            {project.status === 'published' && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
            {project.status === 'needs_changes' && <span className="w-2 h-2 rounded-full bg-rose-400" />}
          </button>
        </div>
      </header>

      {/* ========================================================= */}
      {/* 2. MAIN WORKSPACE (Desktop: 3-column; Mobile: full canvas) */}
      {/* ========================================================= */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* DESKTOP LEFT SIDEBAR (300px) */}
        <aside className="hidden lg:flex w-[300px] bg-white/95 dark:bg-[#10121D]/95 backdrop-blur-2xl border-r border-black/[0.08] dark:border-white/10 flex-col shrink-0 z-20 transition-colors">
          {/* Tabs: Layers / Add / Assets */}
          <div className="flex items-center border-b border-black/[0.08] dark:border-white/10 px-4 pt-2.5">
            <button
              type="button"
              onClick={() => setLeftTab('layers')}
              className={`px-3 py-2 font-bold text-xs transition-all active:scale-95 ${
                leftTab === 'layers'
                  ? 'text-[#7C5CFF] dark:text-[#A78BFA] border-b-2 border-[#7C5CFF]'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Layers
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('add')}
              className={`px-3 py-2 font-bold text-xs transition-all active:scale-95 ${
                leftTab === 'add'
                  ? 'text-[#7C5CFF] dark:text-[#A78BFA] border-b-2 border-[#7C5CFF]'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => setIsPluginsSheetOpen(true)}
              className="px-3 py-2 font-bold text-xs text-[#7C5CFF] dark:text-[#A78BFA] hover:opacity-80 flex items-center gap-1 transition active:scale-95"
            >
              <span className="material-symbols-outlined text-[15px]">extension</span>
              <span>Plugins</span>
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('assets')}
              className={`px-3 py-2 font-bold text-xs transition-all active:scale-95 ${
                leftTab === 'assets'
                  ? 'text-[#7C5CFF] dark:text-[#A78BFA] border-b-2 border-[#7C5CFF]'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Assets
            </button>
          </div>

          {/* Pieces / Pages switcher */}
          <div className="px-4 pt-3 pb-2">
            <div className="grid grid-cols-2 bg-black/5 dark:bg-white/10 p-1 rounded-xl text-center font-medium border border-black/5 dark:border-white/10">
              <button
                type="button"
                onClick={() => setSubTab('pieces')}
                className={`py-1.5 rounded-lg text-xs transition-all active:scale-95 ${
                  subTab === 'pieces'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm font-bold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white font-medium'
                }`}
              >
                Pieces
              </button>
              <button
                type="button"
                onClick={() => setSubTab('pages')}
                className={`py-1.5 rounded-lg text-xs transition-all active:scale-95 ${
                  subTab === 'pages'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm font-bold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white font-medium'
                }`}
              >
                Pages ({pages.length})
              </button>
            </div>
          </div>

          {/* Search Box */}
          <div className="px-4 py-2">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-2.5 text-zinc-400 text-[16px]">
                search
              </span>
              <input
                type="text"
                placeholder="Search pieces..."
                className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#7C5CFF] transition"
              />
            </div>
          </div>

          {/* Filter Categories Chips */}
          <div className="px-4 py-2 overflow-x-auto no-scrollbar flex items-center space-x-1.5 shrink-0 border-b border-black/[0.08] dark:border-white/10">
            {['All', 'Words', 'Photos', 'Layout', 'Music', 'Cards', 'Vault', 'Reveal'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-full font-semibold shrink-0 text-[11px] transition-all active:scale-95 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#7C5CFF] to-[#FF8FB8] text-white shadow-sm shadow-[#7C5CFF]/30 font-bold'
                    : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white border border-black/5 dark:border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Component Pieces List / Registry */}
          <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-2.5">
            <div className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
              Page Elements ({currentPage.pieces.length})
            </div>
            {currentPage.pieces.map((piece) => (
              <div
                key={piece.id}
                onClick={() => setSelectedPieceId(piece.id)}
                className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all duration-150 ${
                  selectedPieceId === piece.id
                    ? 'border-[#7C5CFF] bg-[#7C5CFF]/15 text-zinc-900 dark:text-white ring-1 ring-[#7C5CFF]/50 shadow-sm'
                    : 'border-black/5 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 bg-black/[0.02] dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center text-[#7C5CFF] dark:text-[#A78BFA] shrink-0">
                    <span className="material-symbols-outlined text-[18px]">
                      {piece.type === 'heading' || piece.type === 'letter' ? 'text_fields' : piece.type === 'vault_lock' ? 'lock' : piece.type === 'music_player' ? 'music_note' : 'extension'}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs text-zinc-900 dark:text-white capitalize truncate">{piece.type.replace('_', ' ')}</p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-1 truncate">
                      {piece.props?.title || piece.props?.body || piece.content?.text || piece.content?.body || piece.id}
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[16px] text-zinc-400 shrink-0">drag_handle</span>
              </div>
            ))}
          </div>
        </aside>

        {/* CENTER STAGE: Phone Frame Canvas */}
        <section className={`flex-1 flex flex-col items-center justify-center relative overflow-hidden bg-[#090b14] transition-colors ${isMobileScreen ? 'p-0 w-full h-full' : 'p-4 sm:p-6 pb-20'}`}>
          {/* Zoomable Wrapper for Phone Canvas */}
          <div
            className="transition-transform duration-200 flex items-center justify-center"
            style={{
              transform: isMobileScreen ? undefined : `scale(${zoomLevel / 100})`,
              transformOrigin: 'center center',
            }}
          >
            <WishCanvas
              page={currentPage}
              theme={activeThemeKey}
              selectedPieceId={selectedPieceId}
              onSelectPiece={setSelectedPieceId}
              onDuplicatePiece={handleDuplicatePiece}
              onDeletePiece={handleDeletePiece}
              onAddPiece={handleAddPieceToPage}
              isMobileFullscreen={isMobileScreen}
            />
          </div>

          {/* Floating Zoom / Pan Canvas Controller (Safe distance at bottom center) */}
          <div className="hidden sm:flex absolute bottom-4 items-center liquid-glass shadow-2xl border border-white/20 dark:border-white/10 rounded-full p-1 space-x-1 z-30">
            <button
              type="button"
              className="w-7 h-7 flex items-center justify-center rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm active:scale-95 transition"
              title="Pointer select"
            >
              <span className="material-symbols-outlined text-[14px]">near_me</span>
            </button>
            <button
              type="button"
              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 active:scale-95 transition"
              title="Pan hand"
            >
              <span className="material-symbols-outlined text-[14px]">pan_tool</span>
            </button>
            <div className="h-4 w-px bg-slate-200 dark:bg-white/10" />
            <button
              type="button"
              onClick={() => setZoomLevel((z) => (z >= 120 ? 80 : z + 10))}
              className="px-2.5 py-1 text-slate-700 dark:text-slate-200 font-semibold hover:bg-black/5 dark:hover:bg-white/10 rounded-full flex items-center space-x-1 active:scale-95 transition"
            >
              <span>{zoomLevel}%</span>
              <span className="material-symbols-outlined text-[12px]">expand_more</span>
            </button>
          </div>
        </section>

        {/* DESKTOP RIGHT INSPECTOR PANEL (320px) */}
        <aside className="hidden xl:flex w-[320px] bg-white/95 dark:bg-[#10121D]/95 backdrop-blur-2xl border-l border-black/[0.08] dark:border-white/10 flex-col shrink-0 overflow-y-auto no-scrollbar z-20 transition-colors">
          <div className="flex items-center border-b border-black/[0.08] dark:border-white/10 px-5 pt-2.5 shrink-0">
            <button
              type="button"
              className="px-3 py-2 font-bold text-xs text-[#7C5CFF] dark:text-[#A78BFA] border-b-2 border-[#7C5CFF]"
            >
              Edit & Style
            </button>
            <button
              type="button"
              className="px-3 py-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white font-medium text-xs transition"
            >
              Interactions
            </button>
          </div>

          <div className="p-5 space-y-6">
            {/* Page Info */}
            <div className="space-y-1">
              <h3 className="font-bold text-zinc-900 dark:text-white text-sm">Active Keepsake Page</h3>
              <p className="text-zinc-600 dark:text-zinc-300 text-xs leading-relaxed">
                Themes, colors, typography, and atmospheric soundscapes for your keepsake.
              </p>
            </div>

            {/* Themes Selection Palette */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-zinc-900 dark:text-white text-xs">Curated Atmospheric Themes</h4>
                <span className="text-[10px] font-bold text-[#7C5CFF] dark:text-[#A78BFA] uppercase tracking-wider">6 Palettes</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {Object.entries(THEME_STYLES).map(([key, style]) => {
                  const isActive = activeThemeKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectTheme(key)}
                      className={`flex items-center justify-between p-2.5 rounded-xl border text-xs transition-all active:scale-95 ${
                        isActive
                          ? 'border-[#7C5CFF] bg-[#7C5CFF]/15 text-zinc-900 dark:text-white ring-1 ring-[#7C5CFF] font-bold shadow-sm'
                          : 'border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <span className="flex -space-x-1 shrink-0">
                          <span className="w-3.5 h-3.5 rounded-full border border-white shadow-xs" style={{ backgroundColor: style.swatch1 }} />
                          <span className="w-3.5 h-3.5 rounded-full border border-white shadow-xs" style={{ backgroundColor: style.swatch2 }} />
                        </span>
                        <span className="font-semibold">{style.name}</span>
                      </div>
                      {isActive && (
                        <span className="material-symbols-outlined text-[16px] text-[#7C5CFF] dark:text-[#A78BFA]">check_circle</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Element Properties */}
            {selectedPieceId && (
              <div className="pt-4 border-t border-black/[0.08] dark:border-white/10 space-y-3">
                <h4 className="font-bold text-zinc-900 dark:text-white text-xs">Selected Piece Properties</h4>
                <div className="p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/10 dark:border-white/10 text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-400 font-medium">Element ID:</span>
                    <span className="font-mono text-zinc-800 dark:text-zinc-200 font-bold">{selectedPieceId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500 dark:text-zinc-400 font-medium">Type:</span>
                    <span className="font-bold text-[#7C5CFF] dark:text-[#A78BFA] capitalize">
                      {currentPage.pieces.find((p) => p.id === selectedPieceId)?.type.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>
      </main>

      {/* ========================================================= */}
      {/* 3. MOBILE BOTTOM TOOLBAR (Stitch mobile full-screen dock) */}
      {/* ========================================================= */}
      <footer className="md:hidden relative z-40 liquid-glass-nav border-t border-black/[0.08] dark:border-white/10 px-3 py-2 flex items-center justify-between shrink-0 backdrop-blur-2xl">
        <div className="flex items-center space-x-2.5 sm:space-x-4 text-zinc-700 dark:text-zinc-200">
          <button
            type="button"
            onClick={() => setIsPluginsSheetOpen(true)}
            className="flex flex-col items-center justify-center space-y-0.5 active:scale-90 transition-transform text-[#7C5CFF] dark:text-[#A78BFA] min-w-[36px]"
          >
            <span className="material-symbols-outlined text-[19px]">extension</span>
            <span className="text-[10px] font-bold leading-none">Plugins</span>
          </button>
          <button 
            type="button" 
            onClick={() => setLeftTab('add')}
            className="flex flex-col items-center justify-center space-y-0.5 active:scale-90 transition-transform hover:text-[#7C5CFF] min-w-[34px]"
          >
            <span className="material-symbols-outlined text-[19px]">add</span>
            <span className="text-[10px] font-semibold leading-none">Add</span>
          </button>
          <button 
            type="button" 
            onClick={() => setLeftTab('layers')}
            className="flex flex-col items-center justify-center space-y-0.5 active:scale-90 transition-transform hover:text-[#7C5CFF] min-w-[34px]"
          >
            <span className="material-symbols-outlined text-[19px]">layers</span>
            <span className="text-[10px] font-semibold leading-none">Layers</span>
          </button>
          <button 
            type="button" 
            className="flex flex-col items-center justify-center space-y-0.5 active:scale-90 transition-transform hover:text-[#7C5CFF] min-w-[34px]"
          >
            <span className="material-symbols-outlined text-[19px]">palette</span>
            <span className="text-[10px] font-semibold leading-none">Style</span>
          </button>
          <button 
            type="button" 
            className="flex flex-col items-center justify-center space-y-0.5 active:scale-90 transition-transform hover:text-[#7C5CFF] min-w-[34px]"
          >
            <span className="material-symbols-outlined text-[19px]">visibility</span>
            <span className="text-[10px] font-semibold leading-none">Preview</span>
          </button>
        </div>
        <button
          type="button"
          onClick={() => setIsReviewDialogOpen(true)}
          className="bg-gradient-to-r from-[#7C5CFF] to-[#FF8FB8] hover:opacity-95 text-white text-[12px] font-bold px-4 py-2.5 rounded-full shadow-md shadow-[#7C5CFF]/30 tracking-tight active:scale-95 transition-all ml-2 flex items-center gap-1.5 shrink-0"
        >
          <span>Submit</span>
          {project.status === 'in_review' && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />}
          {project.status === 'published' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
          {project.status === 'needs_changes' && <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />}
        </button>
      </footer>

      {/* ========================================================= */}
      {/* 4. MODALS & SHEETS */}
      {/* ========================================================= */}
      <SubmitForReviewDialog
        isOpen={isReviewDialogOpen}
        onClose={() => setIsReviewDialogOpen(false)}
        project={project}
        onUpdateProjectStatus={handleUpdateProjectStatus}
      />

      <PluginsSheet
        isOpen={isPluginsSheetOpen}
        onClose={() => setIsPluginsSheetOpen(false)}
        currentPage={currentPage}
        onAddPieceToPage={handleAddPieceToPage}
        onOpenStore={onOpenPluginStore}
      />
    </div>
  );
};
