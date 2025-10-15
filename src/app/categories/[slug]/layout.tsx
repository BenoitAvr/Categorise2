// app/categories/[name]/layout.tsx
import React, { Suspense } from 'react';

async function ContentLoader({ children }: { children: React.ReactNode }) {
  // Simule un petit délai pour le contenu principal
  await new Promise((resolve) => setTimeout(resolve, 200));
  return <>{children}</>;
}

export default async function CategoryLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const resolvedParams = await params;
  const slug = decodeURIComponent(resolvedParams.slug);

  return (
    <div className="ml-4 w-[800px]">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-6 text-3xl font-bold">{slug}</h1>

        <Suspense
          fallback={
            <div className="mb-4 h-[56px] animate-pulse rounded-lg bg-gray-50">
              Chargement de la navigation...
            </div>
          }
        ></Suspense>

        <Suspense
          fallback={
            <div className="mt-4 min-h-[400px] animate-pulse rounded-lg bg-gray-50">
              Chargement du contenu...
            </div>
          }
        >
          <ContentLoader>{children}</ContentLoader>
        </Suspense>
      </div>
    </div>
  );
}
