'use client';

import { useRouter, usePathname } from 'next/navigation';
import { Session } from 'next-auth';
import { useState, useEffect, useCallback } from 'react';
import { SectionContext, Section } from '@/contexts/SectionContext';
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
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Menu de navigation en onglets */}
        <div className="sticky top-0 z-40 border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-lg">
          <div className="mx-auto max-w-7xl p-4">
            <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-2 shadow-2xl backdrop-blur-lg">
              <div className="flex gap-2">
                <button
                  onClick={() => handleSectionChange('apprendre')}
                  className={`flex-1 rounded-xl px-6 py-3 text-base font-semibold transition-all duration-300 ${
                    activeSection === 'apprendre'
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/50'
                      : 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50 hover:text-white'
                  }`}
                >
                  📚 Apprendre
                </button>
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
                  � Forum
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
    </SectionContext.Provider>
  );
}
