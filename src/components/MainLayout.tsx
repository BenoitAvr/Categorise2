'use client';

import { Session } from 'next-auth';
import { SectionContext } from '@/contexts/SectionContext';
import { useSectionNavigation } from '@/hooks/useSectionNavigation';
import { theme } from '@/styles/theme';
import { CategoryTreeItem } from '@/types/types';
import NavigationTab from '@/ui/tab/NavigationTab';

interface MainLayoutProps {
  children: React.ReactNode;
  session: Session | null;
  categories: CategoryTreeItem[];
}

export default function MainLayout({ children }: MainLayoutProps) {
  const { activeSection, navigateToSection } = useSectionNavigation();
  return (
    <SectionContext.Provider value={{ activeSection }}>
      <div className={`min-h-screen ${theme.colors.background.primary}`}>
        {/* Menu de navigation en onglets */}
        <div
          className={`sticky top-0 z-40 border-b ${theme.colors.border.primary} ${theme.colors.background.secondary} ${theme.effects.backdrop}`}
        >
          <div className="mx-auto max-w-7xl p-4">
            <div className={theme.components.tabs.container}>
              <div className="flex gap-2">
                <NavigationTab
                  label="📚 Apprendre"
                  section="apprendre"
                  isActive={activeSection === 'apprendre'}
                  onClick={() => navigateToSection('apprendre')}
                />
                <NavigationTab
                  label="🏆 Classement"
                  section="classement"
                  isActive={activeSection === 'classement'}
                  onClick={() => navigateToSection('classement')}
                />
                <NavigationTab
                  label="💬 Forum"
                  section="forum"
                  isActive={activeSection === 'forum'}
                  onClick={() => navigateToSection('forum')}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Contenu principal avec sidebar */}
        <div className="mx-auto max-w-7xl p-4">
          <div className="flex gap-4">{children}</div>
        </div>
      </div>
    </SectionContext.Provider>
  );
}
