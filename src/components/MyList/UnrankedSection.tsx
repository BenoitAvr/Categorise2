// components/UnrankedSection.tsx
import Image from 'next/image';
import React from 'react';
import { articleClassementInMyList } from '@/types/types';

interface UnrankedSectionProps {
  unrankedArticles: articleClassementInMyList[];
  draggedItem: articleClassementInMyList | null;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDropOnUnranked: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragStart: (
    e: React.DragEvent<HTMLDivElement>,
    article: articleClassementInMyList,
    fromUnranked: boolean,
  ) => void;
  onDragEnd: () => void;
}

export function UnrankedSection({
  unrankedArticles,
  draggedItem,
  onDragOver,
  onDropOnUnranked,
  onDragStart,
  onDragEnd,
}: UnrankedSectionProps) {
  return (
    <div className="rounded-xl border border-slate-600/30 bg-slate-700/30 p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-200">Films non classés</h3>
        <span className="rounded bg-slate-600/50 px-2 py-1 text-sm text-slate-300">
          {unrankedArticles.length} film{unrankedArticles.length > 1 ? 's' : ''}
        </span>
      </div>
      {unrankedArticles.length === 0 ? (
        <div
          className="rounded-lg border-2 border-dashed border-slate-500/50 py-8 text-center"
          onDragOver={onDragOver}
          onDrop={onDropOnUnranked}
        >
          <p className="text-slate-400">Déposez ici les films à retirer du classement</p>
        </div>
      ) : (
        <div
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8"
          onDragOver={onDragOver}
          onDrop={onDropOnUnranked}
        >
          {unrankedArticles.map((article) => (
            <div
              key={article.id}
              className={`cursor-grab rounded-lg border border-slate-500/30 bg-slate-600/30 p-2 transition-all duration-200 ${
                draggedItem?.id === article.id
                  ? 'scale-95 opacity-50'
                  : 'hover:scale-105 hover:border-slate-400/50 hover:bg-slate-600/50 hover:shadow-md'
              }`}
              draggable
              onDragStart={(e) => onDragStart(e, article, true)}
              onDragEnd={onDragEnd}
            >
              <div className="relative mb-2 aspect-3/4 w-full">
                {article.image_url ? (
                  <Image
                    src={article.image_url}
                    alt={article.titre_fr || article.titre_en || 'film'}
                    fill
                    className="rounded object-cover"
                    sizes="120px"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded bg-slate-600/50">
                    <span className="text-2xl text-slate-300">📽️</span>
                  </div>
                )}
              </div>
              <h4 className="truncate text-center text-xs font-medium text-slate-200">
                {article.titre_fr || article.titre_en || 'Sans titre'}
              </h4>
              <div className="mt-1 flex justify-center gap-1 text-xs text-slate-400">
                {article.averageRatingIMDB && <span>⭐{article.averageRatingIMDB.toFixed(1)}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
