'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useState, useEffect, useCallback } from 'react';
import { Section } from '@/contexts/SectionContext';

export function useSectionNavigation() {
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

  // Logique de navigation spécifique
  const navigateToSection = useCallback(
    (section: Section) => {
      setActiveSection(section);

      // Navigation basée sur le contexte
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
    },
    [pathname, router],
  );

  return {
    activeSection,
    setActiveSection,
    navigateToSection,
    getCurrentSection,
  };
}
