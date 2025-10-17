import React from 'react';
import { Section } from '@/contexts/SectionContext';
import { getAccentClasses, getButtonClasses, theme } from '@/styles/theme';

interface NavigationTabProps {
  id: string;
  label: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  isActive: boolean;
  onClick: (id: string) => void;
  variant?: 'default' | 'section' | 'compact';
  section?: Section;
}

export default function NavigationTab({
  id,
  label,
  icon: Icon,
  isActive,
  onClick,
  variant = 'default',
  section = 'classement',
}: NavigationTabProps) {
  // Pour les boutons de section (MainLayout)
  if (variant === 'section') {
    return (
      <button onClick={() => onClick(id)} className={getButtonClasses(section, isActive)}>
        {label}
      </button>
    );
  }

  // Pour les boutons compacts (sélecteur de source de notation)
  if (variant === 'compact') {
    return (
      <button
        onClick={() => onClick(id)}
        className={`rounded-xl px-4 py-2 font-medium transition-all duration-200 ${
          isActive
            ? `bg-gradient-to-r ${getAccentClasses(section).primary} text-white shadow-lg ${getAccentClasses(section).hover}`
            : `${theme.colors.background.input} ${theme.colors.text.secondary} hover:${theme.colors.background.cardHover}`
        }`}
      >
        {label}
      </button>
    );
  }

  // Variant par défaut avec icône (pour les onglets principaux)
  return (
    <button
      onClick={() => onClick(id)}
      className={`flex items-center gap-2 rounded-xl px-4 py-3 font-medium transition-all duration-200 ${
        isActive
          ? `bg-gradient-to-r ${getAccentClasses(section).primary} text-white shadow-lg ${getAccentClasses(section).hover}`
          : `${theme.colors.background.input} ${theme.colors.text.secondary} hover:${theme.colors.background.cardHover}`
      }`}
    >
      {Icon && <Icon size={18} />}
      {label}
    </button>
  );
}
