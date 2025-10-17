'use client';

import { useRouter, usePathname } from 'next/navigation';
import { Session } from 'next-auth';
import { useState, useEffect, useCallback } from 'react';
import NavigationTab from '@/components/ui/NavigationTab';
import { SectionContext, Section } from '@/contexts/SectionContext';
import { theme } from '@/styles/theme';
import { CategoryTreeItem } from '@/types/types';

interface MainLayoutProps {
  children: React.ReactNode;
  session: Session | null;
  categories: CategoryTreeItem[];
}

export default function MainLayout({ children }: MainLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  // Détecter la section active basée sur l'URL
  const getCurrentSection = useCallback((): Section => {
    if (pathname.includes('/apprentissage') || pathname.includes('/apprendre')) {
      return 'apprendre';
    } else if (pathname.includes('/classement')) {
      return 'classement';
    } else if (pathname.includes('/forum')) {
      return 'forum';
    }
    return 'apprendre'; // section par défaut
  }, [pathname]);

  const [activeSection, setActiveSection] = useState<Section>('apprendre');

  // Synchroniser avec l'URL
  useEffect(() => {
    const currentSection = getCurrentSection();
    setActiveSection(currentSection);
  }, [getCurrentSection]);

  const handleSectionChange = (section: Section): void => {
    setActiveSection(section);

    // Vérifier si on est dans une URL de catégorie (/categories/slug/...)
    const categoryMatch = pathname.match(/^\/categories\/([^\/]+)\//);

    if (categoryMatch) {
      // On est dans une catégorie, on garde le même chemin mais change la section
      const categorySlug = categoryMatch[1];
      const sectionPath = section === 'apprendre' ? 'apprentissage' : section;
      router.push(`/categories/${categorySlug}/${sectionPath}`);
    } else {
      // Navigation vers les pages principales
      switch (section) {
        case 'apprendre':
          router.push('/apprendre');
          break;
        case 'classement':
          router.push('/classement');
          break;
        case 'forum':
          router.push('/forum');
          break;
      }
    }
  };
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
                  id="apprendre"
                  label="📚 Apprendre"
                  isActive={activeSection === 'apprendre'}
                  onClick={() => handleSectionChange('apprendre')}
                  variant="section"
                  section="apprendre"
                />
                <NavigationTab
                  id="classement"
                  label="🏆 Classement"
                  isActive={activeSection === 'classement'}
                  onClick={() => handleSectionChange('classement')}
                  variant="section"
                  section="classement"
                />
                <NavigationTab
                  id="forum"
                  label="💬 Forum"
                  isActive={activeSection === 'forum'}
                  onClick={() => handleSectionChange('forum')}
                  variant="section"
                  section="forum"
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
