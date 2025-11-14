// app/categories/[name]/[discussionId]/page.tsx

import type { SerializedLexicalNode } from 'lexical';
import Link from 'next/link';
import React from 'react';
import LexicalViewer from '@/components/article/lexical/LexicalViewer';
import { getDiscussionWithComments } from '@/lib/articles';
import CommentForm from './CommentForm';
import CommentThread from './CommentThread';

export type SerializedEditorState = {
  root: {
    children: SerializedLexicalNode[];
    direction?: string;
    format?: string;
    indent?: number;
    type: 'root';
    version: number;
  };
};

export default async function DiscussionDetailPage({
  params,
}: {
  params: Promise<{ slug: string; discussionId: string }>;
}) {
  const { slug, discussionId } = await params;

  const discussion = await getDiscussionWithComments(discussionId);

  if (!discussion) {
    return <div className="p-6 text-center text-gray-600">Discussion introuvable.</div>;
  }

  return (
    <div className="mt-6 space-y-6">
      <Link href={`/categories/${slug}/forum`} className="text-blue-500 hover:underline">
        ← Retour
      </Link>

      <article className="rounded bg-white p-6 shadow">
        <h1 className="mb-2 text-2xl font-bold">{discussion.title}</h1>
        {discussion.contentJson ? (
          <LexicalViewer initialJson={discussion.contentJson as SerializedEditorState} />
        ) : (
          <p className="text-gray-500 italic">Aucun contenu</p>
        )}
        <div className="mt-4 text-sm text-gray-400">
          Publié le {new Date(discussion.createdAt).toLocaleDateString()}
        </div>
      </article>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Commentaires</h2>

        {/* Formulaire pour nouveau commentaire principal */}
        <div className="mb-6">
          <CommentForm discussionId={discussion.id} categorySlug={slug} />
        </div>

        <div className="space-y-4">
          {discussion.comments.length === 0 && (
            <p className="text-gray-500">Aucun commentaire pour le moment.</p>
          )}

          {discussion.comments.map((comment) => (
            <CommentThread
              key={comment.id}
              comment={comment}
              discussionId={discussion.id}
              categorySlug={slug}
              level={0}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
