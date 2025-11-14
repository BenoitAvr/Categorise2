import { notFound } from 'next/navigation';
import React from 'react';
import ArticleCreationForm from '@/components/article/ArticleCreationForm';
import { getCategoryBySlug } from '@/lib/categories';

export default async function CreateArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const name = decodeURIComponent(resolvedParams.slug);
  const category = await getCategoryBySlug(name);

  console.log('create dans ' + category?.name);

  if (!category) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Créer un article pour {category.slug}</h1>
      <ArticleCreationForm categoryId={category.id.toString()} categorySlug={category.slug!} />
    </div>
  );
}
