import React from 'react';
import { StoryPage, StoryPiece } from '../types/schema';

export const THEME_STYLES: Record<string, {
  name: string;
  canvasBg: string;
  textColor: string;
  subtextColor: string;
  accent: string;
  cardBg: string;
  cardBorder: string;
  swatch1: string;
  swatch2: string;
}> = {
  'sapphire-vault': {
    name: 'Sapphire & Starlight',
    canvasBg: 'linear-gradient(180deg, #090e1f 0%, #111a3b 45%, #070b18 100%)',
    textColor: '#ffffff',
    subtextColor: '#93c5fd',
    accent: '#60a5fa',
    cardBg: 'rgba(255, 255, 255, 0.08)',
    cardBorder: 'rgba(147, 197, 253, 0.25)',
    swatch1: '#1A7CFF',
    swatch2: '#7C5CFF',
  },
  'royal-velvet': {
    name: 'Royal Velvet & Gold',
    canvasBg: 'linear-gradient(180deg, #18091e 0%, #280f33 45%, #15071a 100%)',
    textColor: '#ffffff',
    subtextColor: '#f5d0fe',
    accent: '#FF8FB8',
    cardBg: 'rgba(255, 255, 255, 0.08)',
    cardBorder: 'rgba(245, 208, 254, 0.25)',
    swatch1: '#7C5CFF',
    swatch2: '#FF8FB8',
  },
  'obsidian-vault': {
    name: 'Midnight Obsidian',
    canvasBg: 'linear-gradient(180deg, #0b0c12 0%, #171824 45%, #08080d 100%)',
    textColor: '#ffffff',
    subtextColor: '#a1a1aa',
    accent: '#7C5CFF',
    cardBg: 'rgba(255, 255, 255, 0.06)',
    cardBorder: 'rgba(255, 255, 255, 0.15)',
    swatch1: '#18181B',
    swatch2: '#7C5CFF',
  },
  'lavender-peach': {
    name: 'Lavender Dusk & Rose',
    canvasBg: 'linear-gradient(180deg, #221230 0%, #36173d 45%, #180c22 100%)',
    textColor: '#ffffff',
    subtextColor: '#fbcfe8',
    accent: '#f472b6',
    cardBg: 'rgba(255, 255, 255, 0.08)',
    cardBorder: 'rgba(251, 207, 232, 0.25)',
    swatch1: '#E8D5F5',
    swatch2: '#FCD5BE',
  },
  'mint-butter': {
    name: 'Emerald Aurora',
    canvasBg: 'linear-gradient(180deg, #081a14 0%, #0f2e23 45%, #06140f 100%)',
    textColor: '#ffffff',
    subtextColor: '#a7f3d0',
    accent: '#34d399',
    cardBg: 'rgba(255, 255, 255, 0.08)',
    cardBorder: 'rgba(167, 243, 208, 0.25)',
    swatch1: '#D1F2D9',
    swatch2: '#FFF0B3',
  },
  'blush-sky': {
    name: 'Celestial Twilight',
    canvasBg: 'linear-gradient(180deg, #161028 0%, #261742 45%, #0f0a1c 100%)',
    textColor: '#ffffff',
    subtextColor: '#ddd6fe',
    accent: '#c084fc',
    cardBg: 'rgba(255, 255, 255, 0.08)',
    cardBorder: 'rgba(221, 214, 254, 0.25)',
    swatch1: '#FCE2DB',
    swatch2: '#D2ECF9',
  },
};

interface WishCanvasProps {
  page: StoryPage;
  theme?: string;
  selectedPieceId: string | null;
  onSelectPiece: (pieceId: string | null) => void;
  onDuplicatePiece?: (pieceId: string) => void;
  onDeletePiece?: (pieceId: string) => void;
  onAddPiece?: (piece: StoryPiece) => void;
  isMobileFullscreen?: boolean;
}

export const WishCanvas: React.FC<WishCanvasProps> = ({
  page,
  theme = 'sapphire-vault',
  selectedPieceId,
  onSelectPiece,
  onDuplicatePiece,
  onDeletePiece,
  onAddPiece,
  isMobileFullscreen = false,
}) => {
  const pieces = page.pieces || [];
  const currentTheme = THEME_STYLES[theme] || THEME_STYLES['sapphire-vault'];

  return (
    <div
      onClick={() => onSelectPiece(null)}
      className={`relative select-none overflow-hidden transition-all duration-300 flex flex-col shrink-0 ${
        isMobileFullscreen
          ? 'w-full h-full max-w-full rounded-none'
          : 'w-[330px] sm:w-[350px] md:w-[370px] h-[min(660px,calc(100vh-145px))] rounded-[36px] sm:rounded-[48px] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.6)] border-[8px] border-[#181920]'
      }`}
      style={{
        background: currentTheme.canvasBg,
      }}
    >
      {/* Authentic iPhone Dynamic Island on Desktop frame */}
      {!isMobileFullscreen && (
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#181920] rounded-full z-30 flex items-center justify-between px-2.5 pointer-events-none shadow-sm">
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-900 ring-1 ring-neutral-800" />
          <div className="w-2 h-2 rounded-full bg-indigo-950/80" />
        </div>
      )}

      {/* Ambient Starlight / Specular Sheen Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/[0.04] via-transparent to-white/[0.08] z-10" />

      {/* Canvas Elements Scrollable Viewport (Zero-Overflow with safe bottom padding) */}
      <div className="relative w-full h-full overflow-y-auto no-scrollbar p-5 sm:p-6 flex flex-col justify-between pb-32 sm:pb-24 z-20">
        {/* If pieces exist, render them */}
        {pieces.length > 0 ? (
          <div className="space-y-4 pt-8 sm:pt-10">
            {pieces.map((piece: StoryPiece) => {
              const isSelected = selectedPieceId === piece.id;

              return (
                <div
                  key={piece.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPiece(piece.id);
                  }}
                  className="relative cursor-pointer transition-all duration-200"
                >
                  {/* Bounding Box with Corner Handles if Selected */}
                  {isSelected ? (
                    <div className="relative w-full border-2 border-[#7C5CFF] bg-white/[0.06] backdrop-blur-xs px-4 py-3 sm:px-5 sm:py-4 rounded-2xl cursor-move shadow-md ring-2 ring-[#7C5CFF]/30 animate-in fade-in zoom-in-95 duration-150">
                      {/* 4 Corner Resize Handles */}
                      <span className="absolute -top-[5px] -left-[5px] w-2.5 h-2.5 rounded-full bg-white border-2 border-[#7C5CFF] shadow-xs" />
                      <span className="absolute -top-[5px] -right-[5px] w-2.5 h-2.5 rounded-full bg-white border-2 border-[#7C5CFF] shadow-xs" />
                      <span className="absolute -bottom-[5px] -left-[5px] w-2.5 h-2.5 rounded-full bg-white border-2 border-[#7C5CFF] shadow-xs" />
                      <span className="absolute -bottom-[5px] -right-[5px] w-2.5 h-2.5 rounded-full bg-white border-2 border-[#7C5CFF] shadow-xs" />

                      {/* Piece Content Rendering */}
                      {renderPieceContent(piece, currentTheme)}

                      {/* Floating Quick Action Pill Menu with Spring Animation */}
                      <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-40 inline-flex items-center bg-zinc-950/95 backdrop-blur-2xl text-white px-3.5 py-1.5 rounded-full shadow-2xl border border-white/20 space-x-3 text-xs font-medium whitespace-nowrap animate-in fade-in slide-in-from-bottom-2 duration-200">
                        <button
                          type="button"
                          className="font-bold text-[12px] text-white hover:text-[#FF8FB8] active:scale-95 transition"
                        >
                          {piece.type === 'heading' || piece.type === 'letter' ? 'Text' : 'Piece'}
                        </button>
                        <div className="w-[1px] h-3 bg-white/20" />
                        <button
                          type="button"
                          title="Duplicate"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDuplicatePiece?.(piece.id);
                          }}
                          className="text-white/80 hover:text-white active:scale-90 flex items-center transition"
                        >
                          <span className="material-symbols-outlined text-[15px]">content_copy</span>
                        </button>
                        <button
                          type="button"
                          title="Delete"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeletePiece?.(piece.id);
                          }}
                          className="text-white/80 hover:text-rose-400 active:scale-90 flex items-center transition"
                        >
                          <span className="material-symbols-outlined text-[15px]">delete</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="px-4 py-3 sm:px-5 sm:py-4 rounded-2xl hover:ring-1 hover:ring-white/40 hover:bg-white/[0.04] transition-all duration-150">
                      {renderPieceContent(piece, currentTheme)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty Page Dropzone with Quick-Add Elements */
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4 my-auto pt-12">
            <div className="w-14 h-14 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-white/20 flex items-center justify-center text-2xl shadow-xl">
              <span className="material-symbols-outlined text-3xl text-[#FF8FB8] animate-pulse">auto_awesome</span>
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white tracking-tight">Your Canvas is Ready</h3>
              <p className="text-xs text-zinc-300 max-w-[240px] leading-relaxed mx-auto">
                Add interactive pieces to craft an unforgettable personal keepsake.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center pt-2 max-w-[280px]">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddPiece?.({
                    id: `piece_${Date.now()}_h`,
                    type: 'heading',
                    order: 0,
                    props: { title: 'To Someone Extraordinary' },
                  });
                }}
                className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-sm border border-white/20 transition active:scale-95 flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">title</span>
                <span>Heading</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddPiece?.({
                    id: `piece_${Date.now()}_let`,
                    type: 'letter',
                    order: 1,
                    props: { body: 'In a world of constant motion, you are my favorite place to pause and breathe.' },
                  });
                }}
                className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-sm border border-white/20 transition active:scale-95 flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">edit_note</span>
                <span>Letter</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddPiece?.({
                    id: `piece_${Date.now()}_v`,
                    type: 'vault_lock',
                    order: 2,
                    props: { code: '2026', hint: 'Year of our journey' },
                  });
                }}
                className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-sm border border-white/20 transition active:scale-95 flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">lock</span>
                <span>Secret Vault</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddPiece?.({
                    id: `piece_${Date.now()}_m`,
                    type: 'music_player',
                    order: 3,
                    props: { songTitle: 'Celestial Waltz', artist: 'WishCraft Strings' },
                  });
                }}
                className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-sm border border-white/20 transition active:scale-95 flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">music_note</span>
                <span>Music</span>
              </button>
            </div>
          </div>
        )}

        {/* Floating Replay Button with Hover Animation */}
        <div className="w-full flex justify-center pt-6 pb-2 z-20 pointer-events-auto">
          <button
            type="button"
            className="group inline-flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/20 text-white text-[12px] font-semibold rounded-full shadow-lg hover:shadow-xl active:scale-95 transition-all duration-200"
          >
            <span>Replay wish</span>
            <span className="material-symbols-outlined text-[15px] text-white/80 group-hover:rotate-180 transition-transform duration-500">replay</span>
          </button>
        </div>
      </div>
    </div>
  );
};

function renderPieceContent(
  piece: StoryPiece,
  theme: typeof THEME_STYLES[string]
) {
  switch (piece.type) {
    case 'heading':
      return (
        <h2 
          className="text-center text-xl sm:text-2xl font-serif font-bold tracking-tight drop-shadow-md"
          style={{ color: theme.textColor }}
        >
          {piece.props?.title || piece.content?.text || 'Happy Anniversary My Love'}
        </h2>
      );
    case 'letter':
      return (
        <p 
          className="text-center text-[15px] sm:text-[16px] leading-relaxed font-light tracking-wide px-2"
          style={{ color: theme.subtextColor }}
        >
          {piece.props?.body || piece.content?.body ||
            'Some people make the whole world feel softer. You’re one of them.'}
        </p>
      );
    case 'vault_lock':
      return (
        <div 
          className="flex flex-col items-center justify-center p-6 rounded-2xl backdrop-blur-xl shadow-xl transition-all"
          style={{
            backgroundColor: theme.cardBg,
            border: `1px solid ${theme.cardBorder}`,
          }}
        >
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mb-2 shadow-inner">
            <span className="material-symbols-outlined text-2xl animate-pulse" style={{ color: theme.accent }}>lock</span>
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-white">Secret Vault</span>
          <span className="text-[11px] mt-0.5" style={{ color: theme.subtextColor }}>
            {piece.props?.hint ? `Hint: ${piece.props.hint}` : 'Enter secret code to unlock'}
          </span>
        </div>
      );
    case 'scratch_card':
      return (
        <div 
          className="flex flex-col items-center justify-center p-6 rounded-2xl backdrop-blur-xl shadow-xl transition-all bg-gradient-to-r from-amber-400/20 via-amber-300/30 to-amber-500/20 border border-amber-300/30"
        >
          <span className="material-symbols-outlined text-3xl mb-1 text-amber-300">auto_fix_high</span>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-100">Scratch & Reveal</span>
          <span className="text-[11px] text-amber-200/80 mt-0.5">Rub here to reveal surprise</span>
        </div>
      );
    case 'music_player':
      return (
        <div 
          className="flex items-center gap-3 p-3.5 rounded-full backdrop-blur-xl shadow-xl transition-all"
          style={{
            backgroundColor: theme.cardBg,
            border: `1px solid ${theme.cardBorder}`,
          }}
        >
          <div 
            className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-md"
            style={{ backgroundColor: theme.accent }}
          >
            <span className="material-symbols-outlined text-[18px]">play_arrow</span>
          </div>
          <div className="flex-1 text-left min-w-0">
            <p className="text-xs font-bold text-white leading-none truncate">
              {piece.props?.songTitle || piece.content?.track || 'Celestial Strings'}
            </p>
            <p className="text-[10px] mt-0.5 truncate" style={{ color: theme.subtextColor }}>
              {piece.props?.artist || 'WishCraft Acoustic'}
            </p>
          </div>
          <span className="material-symbols-outlined text-white/50 text-[18px]">volume_up</span>
        </div>
      );
    default:
      return (
        <div 
          className="p-4 rounded-2xl backdrop-blur-xl text-xs text-center font-medium shadow-md"
          style={{
            backgroundColor: theme.cardBg,
            border: `1px solid ${theme.cardBorder}`,
            color: theme.textColor,
          }}
        >
          {piece.type.replace('_', ' ')} piece
        </div>
      );
  }
}
