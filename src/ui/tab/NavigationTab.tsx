import React from 'react';
import { Section } from '@/contexts/SectionContext';
import { getButtonClasses } from '@/styles/theme';

interface NavigationTabProps {
  label: string;
  section: Section;
  isActive: boolean;
  onClick: () => void;
}

export default function NavigationTab({ label, section, isActive, onClick }: NavigationTabProps) {
  return (
    <button onClick={onClick} className={getButtonClasses(section, isActive)}>
      {label}
    </button>
  );
}
