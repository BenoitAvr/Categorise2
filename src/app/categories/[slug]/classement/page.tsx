// app/categories/[slug]/classement/page.tsx
import ContentWrapper from '@/components/ContentWrapper';
import { getclassementsSortedByRating } from '@/lib/articles';
import { fetchMyList } from '@/lib/myList';
import { getSession } from '@/lib/session';
import ClientOfficialClassement from '../../../../ui/ClientOfficialClassement';

export default async function ClassementPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const categorySlug = decodeURIComponent(resolvedParams.slug || 'Action');
  const categoryName =
    categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1).replace(/-/g, ' ');
  const ratingSource = 'categorise';

  // 1. Récupérer la session UNE seule fois
  const session = await getSession();
  const userId = session?.user?.id as string | undefined;

  // 2. Passer userId directement aux fonctions
  const [officialClassement, myList] = await Promise.all([
    getclassementsSortedByRating(categorySlug, 'categorise', userId),
    userId ? fetchMyList(userId, categorySlug) : Promise.resolve([]),
  ]);

  return (
    <div className="-mt-6">
      {' '}
      {/* Compensation pour le layout parent */}
      <ContentWrapper title={`${categoryName} - Classement`}>
        <div className="-m-8">
          {' '}
          {/* Retirer les paddings internes pour le composant client */}
          <div className="rounded-xl bg-slate-50">
            <ClientOfficialClassement
              categorySlug={categorySlug}
              OfficialClassement={officialClassement}
              initialRatingSource={ratingSource}
              isAuthenticated={!!userId}
              MyList={myList}
            />
          </div>
        </div>
      </ContentWrapper>
    </div>
  );
}
