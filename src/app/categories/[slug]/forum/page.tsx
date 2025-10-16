import Link from 'next/link';
import React from 'react';
import ContentWrapper from '@/components/ContentWrapper';
import { getDiscussions } from '@/lib/articles';

export default async function ForumPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const name = decodeURIComponent(resolvedParams.slug);
  const categoryName = name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, ' ');

  const discussions = await getDiscussions(name);

  return (
    <ContentWrapper title={`${categoryName} - Forum de discussion`}>
      <div className="space-y-4">
        {discussions.map((discussion) => (
          <div
            key={discussion.id}
            className="rounded-xl border border-slate-600/30 bg-slate-700/30 p-4 transition-all duration-200 hover:bg-slate-700/50"
          >
            <Link
              href={`/categories/${name}/forum/${discussion.id}`}
              className="mb-1 block font-medium text-emerald-400 hover:text-emerald-300"
            >
              {discussion.title}
            </Link>
            {discussion.createdAt && (
              <div className="text-sm text-slate-400">
                Créé le {new Date(discussion.createdAt).toLocaleDateString()}
              </div>
            )}
          </div>
        ))}
        {discussions.length === 0 && (
          <div className="rounded-xl border border-slate-600/30 bg-slate-700/20 p-6 text-center">
            <p className="mb-3 text-slate-300">Aucune discussion n&apos;a encore été créée.</p>
          </div>
        )}
        <Link
          href={`/categories/${name}/create-article?type=forum`}
          className="inline-block rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-4 py-2 text-white transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/30"
        >
          Créer une nouvelle discussion
        </Link>
      </div>
    </ContentWrapper>
  );
}
