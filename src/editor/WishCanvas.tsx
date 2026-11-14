import React from 'react';
import { StoryPage, StoryPiece } from '../types/schema';

interface WishCanvasProps {
  page: StoryPage;
  selectedPieceId: string | null;
  onSelectPiece: (pieceId: string | null) => void;
  onDuplicatePiece?: (pieceId: string) => void;
  onDeletePiece?: (pieceId: string) => void;
  isMobileFullscreen?: boolean;
}

export const WishCanvas: React.FC<WishCanvasProps> = ({
  page,
  selectedPieceId,
  onSelectPiece,
  onDuplicatePiece,
  onDeletePiece,
  isMobileFullscreen = false,
}) => {
  const pieces = page.pieces || [];

  return (
    <div
      onClick={() => onSelectPiece(null)}
      className={`relative select-none overflow-hidden transition-all duration-300 flex flex-col ${
        isMobileFullscreen
          ? 'w-full h-full max-w-full rounded-none'
          : 'w-full max-w-[360px] h-[640px] sm:max-w-[390px] sm:h-[780px] md:h-[800px] rounded-[36px] sm:rounded-[48px] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.35)] border-[8px] border-[#1a1b20]'
      }`}
      style={{
        background: 'linear-gradient(180deg, #fcd5be 0%, #fab1bc 48%, #fcd6be 100%)',
      }}
    >
      {/* Authentic iPhone Dynamic Island on Desktop frame */}
      {!isMobileFullscreen && (
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#1a1b20] rounded-full z-30 flex items-center justify-between px-2.5 pointer-events-none shadow-sm">
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-900 ring-1 ring-neutral-800" />
          <div className="w-2 h-2 rounded-full bg-indigo-950/80" />
        </div>
      )}

      {/* Subtle Specular Sheen Highlight */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/10 via-transparent to-white/20 z-10" />

      {/* Canvas Elements Scrollable Viewport (Zero-Overflow with safe bottom padding) */}
      <div className="relative w-full h-full overflow-y-auto no-scrollbar p-5 sm:p-6 flex flex-col justify-between pb-32 sm:pb-24 z-20">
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
                  <div className="relative w-full border-2 border-[#7C5CFF] bg-white/10 backdrop-blur-xs px-4 py-3 sm:px-5 sm:py-4 rounded-xl cursor-move shadow-md animate-in fade-in zoom-in-95 duration-150">
                    {/* 4 Corner Resize Handles */}
                    <span className="absolute -top-[5px] -left-[5px] w-2.5 h-2.5 rounded-full bg-white border-2 border-[#7C5CFF] shadow-xs" />
                    <span className="absolute -top-[5px] -right-[5px] w-2.5 h-2.5 rounded-full bg-white border-2 border-[#7C5CFF] shadow-xs" />
                    <span className="absolute -bottom-[5px] -left-[5px] w-2.5 h-2.5 rounded-full bg-white border-2 border-[#7C5CFF] shadow-xs" />
                    <span className="absolute -bottom-[5px] -right-[5px] w-2.5 h-2.5 rounded-full bg-white border-2 border-[#7C5CFF] shadow-xs" />

                    {/* Piece Content Rendering */}
                    {renderPieceContent(piece)}

                    {/* Floating Quick Action Pill Menu with Spring Animation */}
                    <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-40 inline-flex items-center bg-zinc-900/90 dark:bg-black/90 backdrop-blur-xl text-white px-3.5 py-1.5 rounded-full shadow-2xl border border-white/20 space-x-3 text-xs font-medium whitespace-nowrap animate-in fade-in slide-in-from-bottom-2 duration-200">
                      <button
                        type="button"
                        className="font-semibold text-[12px] text-white hover:text-[#FF8FB8] active:scale-95 transition"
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
                  <div className="px-4 py-3 sm:px-5 sm:py-4 rounded-xl hover:ring-1 hover:ring-white/60 hover:bg-white/10 transition-all duration-150">
                    {renderPieceContent(piece)}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Floating Replay Button with Hover Animation */}
        <div className="w-full flex justify-center pt-6 pb-2 z-20 pointer-events-auto">
          <button
            type="button"
            className="group inline-flex items-center space-x-1.5 px-4 py-1.5 bg-white/70 backdrop-blur-md border border-[#b894e6]/60 text-[#6b47cc] text-[12px] font-semibold rounded-full shadow-sm hover:bg-white/95 hover:shadow-md active:scale-95 transition-all duration-200"
          >
            <span>Replay wish</span>
            <span className="material-symbols-outlined text-[14px] group-hover:rotate-180 transition-transform duration-500">replay</span>
          </button>
        </div>
      </div>
    </div>
  );
};

function renderPieceContent(piece: StoryPiece) {
  switch (piece.type) {
    case 'heading':
      return (
        <h2 className="text-center text-xl sm:text-2xl font-serif font-bold text-[#2d1b24] tracking-tight">
          {piece.props?.title || 'Happy Anniversary My Love'}
        </h2>
      );
    case 'letter':
      return (
        <p className="text-center text-[15px] sm:text-[16px] leading-relaxed font-normal text-[#2d1b24] tracking-tight">
          {piece.props?.body ||
            'Some people make the whole world feel softer. You’re one of them.'}
        </p>
      );
    case 'vault_lock':
      return (
        <div className="flex flex-col items-center justify-center p-5 sm:p-6 rounded-2xl bg-white/40 backdrop-blur-md border border-white/60 text-[#2d1b24] shadow-sm">
          <span className="material-symbols-outlined text-3xl mb-1 text-purple-700 animate-pulse">lock</span>
          <span className="text-xs font-semibold uppercase tracking-wider">Secret Vault</span>
          <span className="text-[11px] text-zinc-600">Enter secret code to unlock</span>
        </div>
      );
    case 'scratch_card':
      return (
        <div className="flex flex-col items-center justify-center p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-200 to-amber-300 border border-amber-400/50 text-amber-900 shadow-sm">
          <span className="material-symbols-outlined text-3xl mb-1">auto_fix_high</span>
          <span className="text-xs font-bold uppercase tracking-wider">Scratch & Reveal</span>
          <span className="text-[11px] text-amber-800">Rub here to reveal surprise</span>
        </div>
      );
    case 'music_player':
      return (
        <div className="flex items-center gap-3 p-3 rounded-full bg-white/60 backdrop-blur-md border border-white/80 shadow-sm">
          <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center shadow-xs">
            <span className="material-symbols-outlined text-[18px]">play_arrow</span>
          </div>
          <div className="flex-1 text-left">
            <p className="text-xs font-semibold text-zinc-900 leading-none">Our Song</p>
            <p className="text-[10px] text-zinc-500">Perfect - Ed Sheeran</p>
          </div>
          <span className="material-symbols-outlined text-zinc-400 text-[18px]">volume_up</span>
        </div>
      );
    default:
      return (
        <div className="p-3 rounded-xl bg-white/40 backdrop-blur text-xs text-center text-zinc-800 font-medium">
          {piece.type} piece
        </div>
      );
  }
}
