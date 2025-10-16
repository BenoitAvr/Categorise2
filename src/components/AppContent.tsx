import { Session } from 'next-auth';
import { cache } from 'react';
import { getCategories } from '@/lib/categories';
import { getCardClasses, theme } from '@/styles/theme';
import Navbar from '@/ui/navbar';
import CategoryActions from './Category/CategoryActions';
import MainLayout from './MainLayout';

// Cache pour les catégories
const getCachedCategories = cache(async () => {
  return await getCategories();
});

interface AppContentProps {
  children: React.ReactNode;
  session: Session | null;
}

export default async function AppContent({ children, session }: AppContentProps) {
  // Récupérer les catégories côté serveur une seule fois
  const categories = await getCachedCategories();

  return (
    <>
      {/* Navbar principale - composant serveur */}
      <Navbar session={session} />

      <MainLayout session={session} categories={categories}>
        {/* Sidebar des catégories */}
        <aside className="w-72 flex-shrink-0">
          <div
            className={`${getCardClasses('sidebar')} sticky top-32 max-h-[calc(100vh-10rem)] overflow-y-auto`}
          >
            <h3 className={`mb-4 px-2 text-lg font-bold ${theme.colors.text.primary}`}>
              📑 Catégories
            </h3>
            <CategoryActions session={session} initialCategories={categories} />
          </div>
        </aside>

        {/* Contenu principal */}
        <main className="flex-1">{children}</main>
      </MainLayout>
    </>
  );
}
