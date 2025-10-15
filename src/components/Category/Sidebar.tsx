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
    // 2. Le conteneur principal reste un composant serveur
    <div className="h-full w-64 overflow-y-auto border-r bg-gray-50 p-4">
      <h2 className="mb-4 text-xl font-semibold">Catégories</h2>

      {/* 3. On délègue toute la partie interactive au Client Component */}
      <CategoryActions session={session} initialCategories={categories} />
    </div>
  );
}
