'use client';

// app/categories/[slug]/classement/ClientOfficialClassement.tsx
import { Users, Eye } from 'lucide-react';
import { useState } from 'react';
import MyListContent from '@/components/myList/MyListContent';
import ArticleClassementCard from '@/components/ranking/articleClassementCard';
import { theme } from '@/styles/theme';
import { articleClassement, articleClassementInMyList } from '@/types/types';
import SimpleTab from '@/ui/tab/SimpleTab';

interface ClassementClientPageProps {
  OfficialClassement: articleClassement[];
  categorySlug: string;
  initialRatingSource: 'imdb' | 'categorise';
  isAuthenticated: boolean;
  MyList: articleClassementInMyList[];
}

export default function PageClassementContent({
  OfficialClassement,
  categorySlug,
  initialRatingSource,
  isAuthenticated: initialIsAuthenticated,
  MyList,
}: ClassementClientPageProps) {
  const [ratingSource, setRatingSource] = useState<'imdb' | 'categorise'>(initialRatingSource);
  const [officialClassement] = useState<articleClassement[]>(OfficialClassement);
  const [myList, setMyList] = useState<articleClassement[]>(MyList);
  const [isAuthenticated] = useState<boolean>(initialIsAuthenticated);
  const [activeTab, setActiveTab] = useState<'official' | 'mylist'>('official');

  return (
    <div className={`min-h-screen ${theme.colors.background.primary}`}>
      {/* Navigation Tabs */}
      <div
        className={`border-b ${theme.colors.border.primary} ${theme.colors.background.card} ${theme.effects.backdrop}`}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:gap-0">
            <div className="flex gap-2">
              <SimpleTab
                id="official"
                label="Classement officiel"
                icon={Eye}
                isActive={activeTab === 'official'}
                onActivate={() => setActiveTab('official')}
              />
              {myList.length > 0 && (
                <SimpleTab
                  id="mylist"
                  label={`Mon classement (${myList.length})`}
                  icon={Users}
                  isActive={activeTab === 'mylist'}
                  onActivate={() => setActiveTab('mylist')}
                />
              )}
            </div>

            {/* Sélecteur de source de notation */}
            <div className="flex gap-2">
              <SimpleTab
                id="categorise"
                label="Catégorisé"
                isActive={ratingSource === 'categorise'}
                onActivate={() => setRatingSource('categorise')}
              />
              <SimpleTab
                id="imdb"
                label="IMDB"
                isActive={ratingSource === 'imdb'}
                onActivate={() => setRatingSource('imdb')}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === 'official' && (
          <div className="space-y-4">
            <div className="flex flex-col items-center gap-8">
              {officialClassement.map(
                (articleOfficialClassement: articleClassement, index: number) => (
                  <ArticleClassementCard
                    key={articleOfficialClassement.id}
                    articleOfficialClassement={articleOfficialClassement}
                    ratingSource={ratingSource}
                    onShowMyList={() => setActiveTab('mylist')}
                    IsInMyList={myList.some(
                      (f: articleClassement) => f.id === articleOfficialClassement.id,
                    )}
                    categorySlug={categorySlug}
                    rank={index + 1}
                  />
                ),
              )}
            </div>
          </div>
        )}

        {activeTab === 'mylist' && myList.length > 0 && (
          <div className="space-y-4">
            <div className="mb-6 flex items-center justify-between">
              <h2 className={`text-2xl font-bold ${theme.colors.text.primary}`}>
                Mon classement personnel
              </h2>
              <div className={`text-sm ${theme.colors.text.muted}`}>
                {myList.length} élément{myList.length > 1 ? 's' : ''} dans votre liste
              </div>
            </div>
            <MyListContent
              myList={myList}
              categorySlug={categorySlug}
              isAuthenticated={isAuthenticated}
              onUpdateMyList={setMyList}
            />
          </div>
        )}
      </div>
    </div>
  );
}
