'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

type SectionType = 'classement' | 'forum' | 'apprentissage' | 'media';

interface CategoryLayoutProps {
  children: React.ReactNode;
  categorySlug: string;
}

const CategoryLayout: React.FC<CategoryLayoutProps> = ({ children, categorySlug }) => {
  const pathname = usePathname();

  const sections: SectionType[] = ['classement', 'forum', 'apprentissage', 'media'];

  const getActiveSection = (): SectionType => {
    if (!pathname) return 'classement';

    // Amélioration de la détection de section active
    const pathParts = pathname.split('/');
    const sectionFromPath = pathParts[pathParts.length - 1];

    if (sections.includes(sectionFromPath as SectionType)) {
      return sectionFromPath as SectionType;
    }

    return 'classement'; // Section par défaut
  };

  const activeSection = getActiveSection();

  return (
    <div className="mt-4 flex h-full flex-1 justify-center">
      <div className="relative">
        <div className="ml-4 w-[800px]">
          <div className="container mx-auto px-4 py-8">
            <h1 className="mb-6 text-3xl font-bold">{categorySlug}</h1>

            <div className="mb-4 flex items-center justify-between">
              <div>
                {sections.map((section) => (
                  <Link
                    key={section}
                    href={`/categories/${categorySlug}/${section}`}
                    className={`mr-2 inline-block rounded-md px-4 py-2 ${
                      activeSection === section ? 'bg-blue-400 text-white' : 'bg-gray-200'
                    }`}
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </Link>
                ))}
              </div>
              <Link
                href={`/categories/${categorySlug}/create-article`}
                className="rounded bg-blue-400 px-4 py-2 font-bold text-white"
              >
                Créer un article
              </Link>
            </div>

            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryLayout;
