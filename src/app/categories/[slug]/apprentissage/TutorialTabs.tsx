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
      <div className="mb-4 flex gap-2">
        {levels.map((level) => (
          <button
            key={level}
            onClick={() => setActiveLevel(level)}
            className={`rounded border px-3 py-1 ${
              level === activeLevel ? 'bg-blue-600 text-white' : 'bg-gray-200'
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      {tutorials.length === 0 ? (
        <p>Aucun tutoriel disponible pour ce niveau.</p>
      ) : (
        <div className="space-y-6">
          {tutorials.map((tuto) => (
            <article key={tuto.id} className="rounded-lg border bg-white p-4 shadow-sm">
              <div className="prose mt-2">{tuto.content}</div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
