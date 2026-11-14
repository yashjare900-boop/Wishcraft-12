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
      className={`relative select-none overflow-hidden transition-all duration-300 ${
        isMobileFullscreen
          ? 'w-full h-full'
          : 'w-[375px] h-[667px] sm:w-[390px] sm:h-[844px] rounded-[36px] sm:rounded-[44px] shadow-2xl border-[6px] border-neutral-900/10'
      }`}
      style={{
        background: 'linear-gradient(180deg, #fcd5be 0%, #fab1bc 48%, #fcd6be 100%)',
      }}
    >
      {/* Canvas Elements */}
      <div className="relative w-full h-full p-6 flex flex-col justify-between">
        <div className="space-y-4 pt-10">
          {pieces.map((piece: StoryPiece) => {
            const isSelected = selectedPieceId === piece.id;

            return (
              <div
                key={piece.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPiece(piece.id);
                }}
                className="relative cursor-pointer transition"
              >
                {/* Bounding Box with 4 Corner Handles if Selected */}
                {isSelected ? (
                  <div className="relative w-full border border-[#6b5bf6] bg-transparent px-5 py-4 rounded-[4px] cursor-move shadow-sm">
                    {/* 4 Corner Resize Handles */}
                    <span className="absolute -top-[5px] -left-[5px] w-2.5 h-2.5 rounded-full bg-white border-2 border-[#6b5bf6]" />
                    <span className="absolute -top-[5px] -right-[5px] w-2.5 h-2.5 rounded-full bg-white border-2 border-[#6b5bf6]" />
                    <span className="absolute -bottom-[5px] -left-[5px] w-2.5 h-2.5 rounded-full bg-white border-2 border-[#6b5bf6]" />
                    <span className="absolute -bottom-[5px] -right-[5px] w-2.5 h-2.5 rounded-full bg-white border-2 border-[#6b5bf6]" />

                    {/* Piece Content Rendering */}
                    {renderPieceContent(piece)}

                    {/* Floating Quick Action Pill Menu */}
                    <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-30 inline-flex items-center bg-[#6355ff] text-white px-3.5 py-1.5 rounded-full shadow-lg space-x-3 text-xs font-medium whitespace-nowrap">
                      <button
                        type="button"
                        className="font-semibold text-[13px] hover:opacity-90"
                      >
                        {piece.type === 'heading' || piece.type === 'letter' ? 'Text' : 'Piece'}
                      </button>
                      <div className="w-[1px] h-3.5 bg-white/30" />
                      <button
                        type="button"
                        title="Crop / Transform"
                        className="hover:opacity-80 flex items-center"
                      >
                        <span className="material-symbols-outlined text-[15px]">crop</span>
                      </button>
                      <button
                        type="button"
                        title="Duplicate"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDuplicatePiece?.(piece.id);
                        }}
                        className="hover:opacity-80 flex items-center"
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
                        className="hover:opacity-80 flex items-center"
                      >
                        <span className="material-symbols-outlined text-[15px]">delete</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="px-5 py-4 hover:outline hover:outline-1 hover:outline-dashed hover:outline-purple-400 rounded-[4px]">
                    {renderPieceContent(piece)}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Floating Replay Button */}
        <div className="w-full flex justify-center pb-6 z-10 pointer-events-auto">
          <button
            type="button"
            className="inline-flex items-center space-x-1.5 px-3.5 py-1 bg-white/70 backdrop-blur-md border border-dashed border-[#b894e6] text-[#6b47cc] text-[12px] font-medium rounded-full shadow-sm hover:bg-white/90 active:scale-95 transition"
          >
            <span>Replay</span>
            <span className="material-symbols-outlined text-[14px]">replay</span>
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
        <h2 className="text-center text-xl font-serif font-bold text-[#2d1b24] tracking-tight">
          {piece.props?.title || 'Happy Anniversary My Love'}
        </h2>
      );
    case 'letter':
      return (
        <p className="text-center text-[15.5px] leading-relaxed font-normal text-[#2d1b24] tracking-tight">
          {piece.props?.body ||
            'Some people make the whole world feel softer. You’re one of them.'}
        </p>
      );
    case 'vault_lock':
      return (
        <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/40 backdrop-blur-md border border-white/60 text-[#2d1b24] shadow-sm">
          <span className="material-symbols-outlined text-3xl mb-1 text-purple-700">lock</span>
          <span className="text-xs font-semibold uppercase tracking-wider">Secret Vault</span>
          <span className="text-[11px] text-zinc-600">Enter secret code to unlock</span>
        </div>
      );
    case 'scratch_card':
      return (
        <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-r from-amber-200 to-amber-300 border border-amber-400/50 text-amber-900 shadow-sm">
          <span className="material-symbols-outlined text-3xl mb-1">auto_fix_high</span>
          <span className="text-xs font-bold uppercase tracking-wider">Scratch & Reveal</span>
          <span className="text-[11px] text-amber-800">Rub here to reveal surprise</span>
        </div>
      );
    case 'music_player':
      return (
        <div className="flex items-center gap-3 p-3 rounded-full bg-white/60 backdrop-blur-md border border-white/80 shadow-sm">
          <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center">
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
