import { Session } from 'next-auth';
import React from 'react';
import { cache } from 'react';
import { getCategories } from '@/lib/categories';
import CategoryActions from './CategoryActions';

// Votre fonction de mise en cache est parfaite, on la garde.
const getCachedCategories = cache(async () => {
  return await getCategories();
});

interface SideBarProps {
  session: Session | null;
}

export default async function SideBar({ session }: SideBarProps) {
  // 1. Récupérer les catégories côté serveur
  const categories = await getCachedCategories();

  return (
    // 2. Nouveau design moderne avec le conteneur stylé
    <aside className="w-72 flex-shrink-0">
      <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl border border-slate-700/50 bg-slate-800/50 p-4 shadow-xl backdrop-blur-lg">
        <h3 className="mb-4 px-2 text-lg font-bold text-white">📑 Catégories</h3>

        {/* 3. On délègue toute la partie interactive au CategoryActions existant */}
        <CategoryActions session={session} initialCategories={categories} />
      </div>
    </aside>
  );
}
