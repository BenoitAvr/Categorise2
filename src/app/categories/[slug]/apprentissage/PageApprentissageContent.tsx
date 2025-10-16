'use client';

import { useState } from 'react';
import type { Tutorial } from '@/types/types';

export default function TutorialTabs({
  tutorialsByLevel,
}: {
  tutorialsByLevel: Record<string, Tutorial[]>;
}) {
  const levels = Object.keys(tutorialsByLevel);
  const [activeLevel, setActiveLevel] = useState(levels[0] || '');

  const tutorials = tutorialsByLevel[activeLevel] || [];

  return (
    <div>
      <div className="mb-6 flex gap-2">
        {levels.map((level) => (
          <button
            key={level}
            onClick={() => setActiveLevel(level)}
            className={`rounded-xl px-4 py-2 font-medium transition-all duration-200 ${
              level === activeLevel
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30'
                : 'border border-slate-600/30 bg-slate-700/30 text-slate-300 hover:bg-slate-700/50 hover:text-white'
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      {tutorials.length === 0 ? (
        <div className="py-8 text-center">
          <div className="mb-4 text-4xl">📚</div>
          <p className="text-slate-300">Aucun tutoriel disponible pour ce niveau.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {tutorials.map((tuto) => (
            <article
              key={tuto.id}
              className="rounded-xl border border-slate-600/30 bg-slate-700/30 p-6 shadow-xl backdrop-blur-lg transition-all duration-200 hover:bg-slate-700/50"
            >
              <div className="prose prose-invert max-w-none text-slate-300">{tuto.content}</div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
