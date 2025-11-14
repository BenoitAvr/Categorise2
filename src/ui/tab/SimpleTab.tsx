import React from 'react';
import { Section } from '@/contexts/SectionContext';
import { getAccentClasses, theme } from '@/styles/theme';

interface SimpleTabProps {
  id: string;
  label: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  isActive: boolean;
  onActivate: () => void;
  section?: Section;
}

export default function SimpleTab({
  label,
  icon: Icon,
  isActive,
  onActivate,
  section = 'classement',
}: SimpleTabProps) {
  // Auto-détection : si pas d'icône, utiliser le style compact
  const isCompact = !Icon;

  return (
    <button
      onClick={onActivate}
      className={`${isCompact ? '' : 'flex items-center gap-2'} rounded-xl px-4 ${isCompact ? 'py-2' : 'py-3'} font-medium transition-all duration-200 ${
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
