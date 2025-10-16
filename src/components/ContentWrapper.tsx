'use client';

import { ReactNode } from 'react';

interface ContentWrapperProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export default function ContentWrapper({ children, title, subtitle }: ContentWrapperProps) {
  return (
    <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 shadow-xl backdrop-blur-lg">
      {title && (
        <div className="mb-6">
          <h1 className="mb-2 text-4xl font-bold text-white">{title}</h1>
          {subtitle && <p className="mb-4 text-lg text-slate-400">{subtitle}</p>}
          <div className="h-1 w-24 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"></div>
        </div>
      )}

      <div className="prose prose-invert max-w-none">{children}</div>

      {/* Section supplémentaire pour donner plus de profondeur */}
      <div className="mt-8 border-t border-slate-700/50 pt-8">
        <h2 className="mb-4 text-2xl font-bold text-white">Informations complémentaires</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-slate-700/30 p-4">
            <div className="mb-2 text-3xl">💡</div>
            <h3 className="mb-2 font-semibold text-white">Astuce</h3>
            <p className="text-sm text-slate-400">
              Consultez régulièrement cette section pour découvrir de nouvelles astuces et
              techniques.
            </p>
          </div>
          <div className="rounded-xl bg-slate-700/30 p-4">
            <div className="mb-2 text-3xl">🔗</div>
            <h3 className="mb-2 font-semibold text-white">Articles liés</h3>
            <p className="text-sm text-slate-400">
              Explorez d&apos;autres catégories pour approfondir vos connaissances.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
