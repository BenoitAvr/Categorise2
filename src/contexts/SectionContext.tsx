'use client';

import { createContext, useContext } from 'react';

type Section = 'apprendre' | 'classement' | 'forum';

interface SectionContextType {
  activeSection: Section;
}

const SectionContext = createContext<SectionContextType | undefined>(undefined);

export function useSectionContext() {
  const context = useContext(SectionContext);
  if (!context) {
    throw new Error('useSectionContext must be used within a SectionProvider');
  }
  return context;
}

export { SectionContext };
export type { Section };
