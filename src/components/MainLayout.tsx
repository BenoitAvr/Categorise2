'use client';

import { Session } from 'next-auth';
import { useState } from 'react';
import { CategoryTreeItem } from '@/types/types';

type Section = 'classement' | 'forum' | 'wiki';

interface MainLayoutProps {
  children: React.ReactNode;
  session: Session | null;
  categories: CategoryTreeItem[];
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [activeSection, setActiveSection] = useState<Section>('wiki');

  const handleSectionChange = (section: Section): void => {
    setActiveSection(section);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Menu de navigation en onglets */}
      <div className="sticky top-0 z-40 border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl p-4">
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-2 shadow-2xl backdrop-blur-lg">
            <div className="flex gap-2">
              <button
                onClick={() => handleSectionChange('classement')}
                className={`flex-1 rounded-xl px-6 py-3 text-base font-semibold transition-all duration-300 ${
                  activeSection === 'classement'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50'
                    : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50 hover:text-white'
                }`}
              >
                🏆 Classement
              </button>
              <button
                onClick={() => handleSectionChange('forum')}
                className={`flex-1 rounded-xl px-6 py-3 text-base font-semibold transition-all duration-300 ${
                  activeSection === 'forum'
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/50'
                    : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50 hover:text-white'
                }`}
              >
                💬 Forum
              </button>
              <button
                onClick={() => handleSectionChange('wiki')}
                className={`flex-1 rounded-xl px-6 py-3 text-base font-semibold transition-all duration-300 ${
                  activeSection === 'wiki'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/50'
                    : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50 hover:text-white'
                }`}
              >
                📚 Wiki
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal avec sidebar */}
      <div className="mx-auto max-w-7xl p-4">
        <div className="flex gap-4">{children}</div>
      </div>
    </div>
  );
}
