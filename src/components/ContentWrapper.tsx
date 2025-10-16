'use client';

import { ReactNode } from 'react';
import { getCardClasses, theme } from '@/styles/theme';

interface ContentWrapperProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export default function ContentWrapper({ children, title, subtitle }: ContentWrapperProps) {
  return (
    <div className={getCardClasses('primary')}>
      {title && (
        <div className="mb-6">
          <h1 className={`mb-2 text-4xl font-bold ${theme.colors.text.primary}`}>{title}</h1>
          {subtitle && <p className={`mb-4 text-lg ${theme.colors.text.muted}`}>{subtitle}</p>}
          <div className="h-1 w-24 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"></div>
        </div>
      )}

      <div className="prose prose-invert max-w-none">{children}</div>

      {/* Section supplémentaire pour donner plus de profondeur */}
      <div className={`mt-8 border-t pt-8 ${theme.colors.border.primary}`}>
        <h2 className={`mb-4 text-2xl font-bold ${theme.colors.text.primary}`}>
          Informations complémentaires
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className={getCardClasses('secondary')}>
            <div className="mb-2 text-3xl">💡</div>
            <h3 className={`mb-2 font-semibold ${theme.colors.text.primary}`}>Astuce</h3>
            <p className={`text-sm ${theme.colors.text.muted}`}>
              Consultez régulièrement cette section pour découvrir de nouvelles astuces et
              techniques.
            </p>
          </div>
          <div className={getCardClasses('secondary')}>
            <div className="mb-2 text-3xl">🔗</div>
            <h3 className={`mb-2 font-semibold ${theme.colors.text.primary}`}>Articles liés</h3>
            <p className={`text-sm ${theme.colors.text.muted}`}>
              Explorez d&apos;autres catégories pour approfondir vos connaissances.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
