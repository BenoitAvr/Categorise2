// components/TierListView.jsx
import React from 'react';
import { MovieCard } from './MovieCard';

const tierConfig = [
  {
    key: 'S',
    label: 'S',
    color: 'bg-red-500',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
  },
  {
    key: 'A',
    label: 'A',
    color: 'bg-orange-500',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/30',
  },
  {
    key: 'B',
    label: 'B',
    color: 'bg-yellow-500',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
  },
  {
    key: 'C',
    label: 'C',
    color: 'bg-green-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
  },
  {
    key: 'D',
    label: 'D',
    color: 'bg-blue-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
  },
];

export function TierListView({
  getArticlesByRank,
  draggedItem,
  draggedFromUnranked,
  onDragOver,
  onDropOnRank,
  onDragStart,
  onDragEnd,
  onRemoveFromRanking,
}) {
  return (
    <div className="mb-4 flex gap-4">
      {tierConfig.map((tier) => {
        const articlesInTier = getArticlesByRank(tier.key);

        return (
          <div key={tier.key} className="min-w-0 flex-1">
            {/* En-tête de tier */}
            <div
              className={`${tier.bgColor} ${tier.borderColor} rounded-t-lg border border-b-0 p-3 text-center`}
            >
              <div
                className={`h-12 w-12 ${tier.color} mx-auto mb-2 flex items-center justify-center rounded-lg text-xl font-bold text-white shadow-lg`}
              >
                {tier.label}
              </div>
              <span className="text-sm font-medium text-slate-300">Tier {tier.label}</span>
            </div>
            {/* Zone de drop */}
            <div
              className={`${tier.bgColor} ${tier.borderColor} min-h-96 space-y-3 rounded-b-lg border p-3 transition-all duration-200 ${
                draggedItem && !draggedFromUnranked ? `${tier.borderColor} border-2` : ''
              }`}
              onDragOver={onDragOver}
              onDrop={(e) => onDropOnRank(e, tier.key)}
            >
              {articlesInTier.length === 0 ? (
                <div className="rounded-lg border-2 border-dashed border-slate-600/30 bg-slate-700/20 py-8 text-center text-slate-400">
                  <p className="text-sm">Glissez un film ici</p>
                </div>
              ) : (
                articlesInTier.map((article) => (
                  <MovieCard
                    key={article.id}
                    article={article}
                    draggedItem={draggedItem}
                    onDragStart={onDragStart}
                    onDragEnd={onDragEnd}
                    onRemove={onRemoveFromRanking}
                    className={`rounded-lg border-2 bg-slate-700/30 p-3 ${tier.borderColor} cursor-grab shadow-xs transition-all duration-200`}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
