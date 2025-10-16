// components/MovieCard.tsx
import Image from 'next/image';
import React from 'react';
import { articleClassementInMyList } from '@/types/types';

interface MovieCardProps {
  article: articleClassementInMyList;
  draggedItem: articleClassementInMyList | null;
  onDragStart: (
    e: React.DragEvent<HTMLDivElement>,
    article: articleClassementInMyList,
    fromUnranked: boolean,
  ) => void;
  onDragEnd: () => void;
  onRemove: (articleId: string) => void;
  className: string;
}

export function MovieCard({
  article,
  draggedItem,
  onDragStart,
  onDragEnd,
  onRemove,
  className,
}: MovieCardProps) {
  return (
    <div
      className={`${className} ${
        draggedItem?.id === article.id ? 'scale-95 opacity-50' : 'hover:scale-105 hover:shadow-md'
      }`}
      draggable
      onDragStart={(e) => onDragStart(e, article, false)}
      onDragEnd={onDragEnd}
    >
      <div className="flex items-center gap-3">
        <div className="relative h-16 w-12 shrink-0">
          {article.image_url ? (
            <Image
              src={article.image_url}
              alt={article.titre_fr || article.titre_en || 'film'}
              fill
              className="rounded object-cover"
              sizes="48px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded bg-slate-600/50">
              <span className="text-xs text-slate-300">📽️</span>
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="truncate text-sm font-medium text-slate-200">
            {article.titre_fr || article.titre_en || 'Sans titre'}
          </h4>
          <div className="mt-1 flex gap-2 text-xs text-slate-400">
            {article.averageRatingIMDB && <span>⭐ {article.averageRatingIMDB.toFixed(1)}</span>}
            {article.scoreCategorise && <span>📊 {Number(article.scoreCategorise)}</span>}
          </div>
        </div>
        <button
          onClick={() => onRemove(article.id)}
          className="p-1 text-xs text-red-400 hover:text-red-300"
          title="Retirer du classement"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
