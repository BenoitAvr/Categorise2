import React from 'react';
import { articleClassementInMyList } from '@/types/types';
import { MovieCard } from './MovieCard';

interface UniqueRankingViewProps {
  maxRank: number;
  getArticlesByRank: (rank: number | string) => articleClassementInMyList[];
  draggedItem: articleClassementInMyList | null;
  draggedFromUnranked: boolean;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDropOnRank: (e: React.DragEvent<HTMLDivElement>, rank: number) => void;
  onDragStart: (
    e: React.DragEvent<HTMLDivElement>,
    article: articleClassementInMyList,
    fromUnranked: boolean,
  ) => void;
  onDragEnd: () => void;
  onRemoveFromRanking: (articleId: string) => void;
}

export function UniqueRankingView({
  maxRank,
  getArticlesByRank,
  draggedItem,
  draggedFromUnranked,
  onDragOver,
  onDropOnRank,
  onDragStart,
  onDragEnd,
  onRemoveFromRanking,
}: UniqueRankingViewProps) {
  return (
    <div className="max-h-96 overflow-y-auto pr-2">
      <div className="mb-4 space-y-4">
        {Array.from({ length: maxRank }, (_, index) => {
          const rank = index + 1;
          const articlesInRank = getArticlesByRank(rank);
          const article = articlesInRank[0];

          return (
            <div key={rank} className="flex items-center gap-4">
              {/* Numéro de rank */}
              <div className="shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-lg font-bold text-white shadow-lg">
                  {rank}
                </div>
              </div>
              {/* Zone de drop */}
              <div
                className={`min-h-20 flex-1 rounded-xl border-2 border-slate-600/30 bg-slate-700/30 p-4 transition-all duration-200 ${
                  draggedItem && !draggedFromUnranked ? 'border-purple-400/50 bg-purple-500/10' : ''
                }`}
                onDragOver={onDragOver}
                onDrop={(e) => onDropOnRank(e, rank)}
              >
                {!article ? (
                  <div className="rounded-lg border-2 border-dashed border-slate-600/30 py-4 text-center text-slate-400">
                    <p className="text-sm">Position {rank} - Glissez un film ici</p>
                  </div>
                ) : (
                  <MovieCard
                    article={article}
                    draggedItem={draggedItem}
                    onDragStart={onDragStart}
                    onDragEnd={onDragEnd}
                    onRemove={onRemoveFromRanking}
                    className="cursor-grab rounded-xl border border-slate-600/30 bg-slate-700/50 p-3 transition-all duration-200"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
