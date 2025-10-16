// app/categories/[name]/apprentissage/page.tsx
import React from 'react';
import ContentWrapper from '@/components/ContentWrapper';
import { getTutorialsByCategoryGroupedByLevel } from '@/lib/articles';
import PageApprentissageContent from './PageApprentissageContent';

export default async function ApprentissagePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const categorySlug = decodeURIComponent(resolvedParams.slug);
  const categoryName =
    categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1).replace(/-/g, ' ');
  const tutorialsByLevel = await getTutorialsByCategoryGroupedByLevel(categorySlug);

  return (
    <ContentWrapper title={`${categoryName} - Ressources d'apprentissage`}>
      <PageApprentissageContent tutorialsByLevel={tutorialsByLevel} />
    </ContentWrapper>
  );
}
