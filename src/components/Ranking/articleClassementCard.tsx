// components/Ranking/ArticleClassementCard.tsx
import { Star, Heart, Plus, ChevronDown, ChevronUp, List, Trash2, Trophy, Tag } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { articleClassement } from '@/types/types';
import { toggleLikeArticle, handleRateSlider, AddToMyList, RemoveFromMyList } from './actions';

interface ArticleClassementCardProps {
  articleOfficialClassement: articleClassement;
  ratingSource: 'imdb' | 'categorise';
  onShowMyList?: () => void;
  onWatched?: (articleid: string, watched: boolean) => void;
  IsInMyList?: boolean;
  categorySlug: string;
  rank?: number;
}

export default function ArticleClassementCard({
  articleOfficialClassement,
  ratingSource,
  onShowMyList,
  IsInMyList = false,
  categorySlug,
  rank,
}: ArticleClassementCardProps) {
  const [isInMyList, setIsInMyList] = useState(IsInMyList);
  const [liked, setLiked] = useState(articleOfficialClassement.liked);
  const [rating, setRating] = useState(articleOfficialClassement.rating ?? 0);
  const [showRatingTool, setShowRatingTool] = useState(false);
  const [confirmedRating, setConfirmedRating] = useState<number | null>(
    articleOfficialClassement.rating ? articleOfficialClassement.rating : null,
  );
  const [showConfirmRemove, setShowConfirmRemove] = useState(false);

  useEffect(() => {
    setIsInMyList(IsInMyList);
  }, [IsInMyList]);

  function getRatingLabel(score: number): string {
    if (score < 20) return 'Décevant';
    if (score < 40) return 'Moyen';
    if (score < 60) return 'Correct';
    if (score < 75) return 'Bon';
    if (score < 90) return 'Excellent';
    return 'Parfait';
  }

  function getRatingColor(score: number): string {
    if (score < 40) return 'text-rose-600';
    if (score < 60) return 'text-amber-600';
    if (score < 75) return 'text-blue-600';
    if (score < 90) return 'text-emerald-600';
    return 'text-slate-800';
  }

  const handleLike = async () => {
    try {
      await toggleLikeArticle(articleOfficialClassement.id, !liked);
      setLiked(!liked);
    } catch (error: unknown) {
      console.error('Erreur lors du like:', error);
    }
  };

  const handleSliderChange = (value: number) => {
    setRating(value);
  };

  const handleConfirmRating = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setConfirmedRating(rating);
    setShowRatingTool(false);

    try {
      await handleRateSlider(articleOfficialClassement.id, rating);
    } catch (error: unknown) {
      setShowRatingTool(true);
      console.error('Erreur lors de la notation:', error);
    }
  };

  const handleAddToMyList = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isInMyList && onShowMyList) {
      onShowMyList();
    } else {
      try {
        await AddToMyList(articleOfficialClassement.id, categorySlug);
        setIsInMyList(true);
      } catch (error: unknown) {
        console.error("Erreur lors de l'ajout à la liste :", error);
      }
    }
  };

  const handleRemoveFromList = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      await RemoveFromMyList(articleOfficialClassement.id, categorySlug);
      setIsInMyList(false);
      setShowConfirmRemove(false);
    } catch (error: unknown) {
      console.error('Erreur lors de la suppression de la liste :', error);
    }
  };

  const handleToggleRatingTool = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowRatingTool(!showRatingTool);
  };

  const currentRating =
    ratingSource === 'imdb'
      ? articleOfficialClassement.averageRatingIMDB
      : articleOfficialClassement.scoreCategorise;
  const currentVotes = ratingSource === 'imdb' ? articleOfficialClassement.numVotesIMDB : null;
  const currentRank =
    ratingSource === 'categorise' ? articleOfficialClassement.rankCategorise : null;

  return (
    <div className="group relative w-full max-w-4xl rounded-xl border border-slate-600/30 bg-slate-700/30 shadow-sm transition-all duration-300 hover:shadow-md">
      <div className="p-3 sm:p-4 md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:gap-6">
          <div className="relative mx-auto h-48 w-32 shrink-0 sm:h-28 sm:w-20 md:mx-0 md:h-32 md:w-24">
            {articleOfficialClassement.image_url ? (
              <Image
                src={articleOfficialClassement.image_url}
                alt={
                  articleOfficialClassement.titre_fr ||
                  articleOfficialClassement.titre_en ||
                  'classement'
                }
                fill
                className="rounded-lg object-cover shadow-sm transition-all duration-300 group-hover:shadow-md"
                sizes="80px"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-lg bg-slate-600/50 shadow-sm">
                <span className="text-xs font-medium text-slate-300">No image</span>
              </div>
            )}

            {/* Badge de rang Catégorisé */}
            {ratingSource === 'categorise' && currentRank && (
              <div className="absolute -top-1 -right-1 flex items-center gap-1 rounded-full bg-blue-600 px-1.5 py-0.5 text-xs font-bold text-white shadow-md">
                <Trophy size={10} />#{currentRank}
              </div>
            )}

            {/* Badge de rang général */}
            {rank && (
              <div className="absolute -top-1 -left-1 rounded-full bg-slate-600 px-1.5 py-0.5 text-xs font-bold text-white shadow-md">
                #{rank}
              </div>
            )}
          </div>

          <div className="relative flex min-w-0 flex-1 flex-col items-center text-center md:items-start md:text-left">
            <div className="flex w-full flex-col items-center justify-between gap-4 md:flex-row md:items-start">
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div>
                  <h3 className="line-clamp-2 text-lg font-bold text-slate-200 transition-colors duration-200 group-hover:text-purple-400 sm:text-xl md:text-2xl">
                    {articleOfficialClassement.titre_fr ||
                      articleOfficialClassement.titre_en ||
                      'Titre non disponible'}
                  </h3>
                  {articleOfficialClassement.titre_en &&
                    articleOfficialClassement.titre_fr &&
                    articleOfficialClassement.titre_en !== articleOfficialClassement.titre_fr && (
                      <p className="mt-1 text-xs text-slate-400 italic sm:text-sm">
                        {articleOfficialClassement.titre_en}
                      </p>
                    )}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
                  {/* Note IMDB/Catégorisé */}
                  {currentRating !== null && (
                    <div className="flex items-center gap-2 rounded-lg border border-slate-600/30 bg-slate-600/30 px-2 py-1">
                      <Star
                        className={`h-4 w-4 fill-current ${ratingSource === 'imdb' ? 'text-amber-500' : 'text-purple-400'}`}
                      />
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-200 sm:text-sm">
                          {ratingSource === 'imdb'
                            ? currentRating.toFixed(1)
                            : `${Number(currentRating)}/10`}
                        </span>
                        <span className="text-xs text-slate-400">
                          {ratingSource === 'imdb'
                            ? currentVotes
                              ? `${currentVotes.toLocaleString()} votes`
                              : 'IMDB'
                            : 'Catégorisé'}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-1 rounded-lg bg-slate-600/50 px-2 py-1">
                    <Tag size={12} className="text-slate-300" />
                    <span className="text-xs text-slate-300 capitalize">{categorySlug}</span>
                  </div>

                  {/* Statut dans ma liste */}
                  {isInMyList && (
                    <div className="flex items-center gap-1 rounded-lg border border-purple-500/30 bg-purple-500/20 px-2 py-1 text-xs font-medium text-purple-300">
                      <div className="h-1.5 w-1.5 rounded-full bg-purple-400"></div>
                      Dans ma liste
                    </div>
                  )}
                </div>
              </div>

              <div className="relative mt-4 flex shrink-0 flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3 md:mt-0 md:justify-end">
                {/* Bouton Like */}
                <button
                  type="button"
                  onClick={handleLike}
                  className={`group/like shrink-0 rounded-lg p-2 transition-all duration-200 ${
                    liked
                      ? 'bg-rose-500 text-white shadow-md'
                      : 'bg-slate-600/30 text-slate-300 hover:bg-slate-600/50 hover:text-rose-400'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 transition-transform group-hover/like:scale-110 ${liked ? 'fill-current' : ''}`}
                  />
                </button>

                {/* Bouton Ma note */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={handleToggleRatingTool}
                    className="group/rating flex shrink-0 items-center gap-1 rounded-lg border border-slate-600/30 bg-slate-600/30 px-2 py-1 text-xs font-medium whitespace-nowrap text-slate-300 transition-all duration-200 hover:border-slate-500/50 hover:bg-slate-600/50"
                  >
                    <Star className="h-3 w-3 shrink-0 text-amber-500 transition-colors group-hover/rating:text-amber-600" />
                    <span className="hidden sm:inline">Ma note</span>
                    {confirmedRating !== null && (
                      <span className={`font-bold ${getRatingColor(confirmedRating * 10)}`}>
                        ({confirmedRating})
                      </span>
                    )}
                    {showRatingTool ? (
                      <ChevronUp className="h-3 w-3 shrink-0 transition-transform" />
                    ) : (
                      <ChevronDown className="h-3 w-3 shrink-0 transition-transform" />
                    )}
                  </button>

                  {/* Outil de notation */}
                  {showRatingTool && (
                    <div className="absolute top-full right-0 z-50 mt-2 w-72 scale-100 transform rounded-xl border border-slate-600/30 bg-slate-800 p-4 opacity-100 shadow-xl transition-all duration-300 ease-out">
                      <div className="mb-3 flex flex-col items-center">
                        <span className="mb-1 text-3xl font-bold text-slate-200">
                          {rating}
                          <span className="text-lg text-slate-400">/10</span>
                        </span>
                        <span className={`text-sm font-semibold ${getRatingColor(rating * 10)}`}>
                          {getRatingLabel(rating * 10)}
                        </span>
                      </div>

                      <div className="relative mb-3">
                        <div className="h-2 w-full rounded-full bg-gradient-to-r from-slate-200 via-amber-400 to-emerald-400 shadow-inner" />
                        <input
                          type="range"
                          min="0"
                          max="10"
                          step="0.1"
                          value={rating}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            handleSliderChange(Number(e.target.value))
                          }
                          className="custom-slider-thumb absolute top-0 h-2 w-full cursor-pointer appearance-none bg-transparent"
                        />
                      </div>

                      <div className="mb-3 flex justify-between text-xs text-slate-400">
                        <span>0</span>
                        <span>5</span>
                        <span>10</span>
                      </div>

                      <button
                        type="button"
                        onClick={handleConfirmRating}
                        className="w-full rounded-lg bg-purple-600 px-3 py-2 text-xs font-bold text-white shadow-md transition-all duration-200 hover:bg-purple-700 hover:shadow-lg"
                      >
                        Valider la note
                      </button>
                    </div>
                  )}
                </div>

                {/* Actions principales */}
                {isInMyList ? (
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={(e: React.MouseEvent) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (onShowMyList) onShowMyList();
                      }}
                      className="flex items-center gap-1 rounded-lg bg-purple-600 px-3 py-2 text-xs font-medium whitespace-nowrap text-white shadow-sm transition-all duration-200 hover:bg-purple-700 hover:shadow-md"
                    >
                      <List className="h-3 w-3 shrink-0" />
                      <span className="hidden lg:inline">Mon classement</span>
                    </button>

                    {!showConfirmRemove ? (
                      <button
                        type="button"
                        onClick={(e: React.MouseEvent) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowConfirmRemove(true);
                        }}
                        className="flex items-center gap-1 rounded-lg border border-slate-600/30 bg-slate-600/30 px-2 py-2 text-xs font-medium text-slate-300 transition-all duration-200 hover:bg-slate-600/50"
                      >
                        <Trash2 className="h-3 w-3 shrink-0" />
                      </button>
                    ) : (
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={handleRemoveFromList}
                          className="rounded-lg bg-rose-500 px-2 py-2 text-xs font-medium text-white transition-all duration-200 hover:bg-rose-600"
                        >
                          ✓
                        </button>
                        <button
                          type="button"
                          onClick={(e: React.MouseEvent) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setShowConfirmRemove(false);
                          }}
                          className="rounded-lg bg-slate-600/30 px-2 py-2 text-xs font-medium text-slate-300 transition-all duration-200 hover:bg-slate-600/50"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleAddToMyList}
                    className="flex items-center gap-1 rounded-lg bg-purple-500 px-3 py-2 text-xs font-medium whitespace-nowrap text-white shadow-sm transition-all duration-200 hover:bg-purple-600 hover:shadow-md"
                  >
                    <Plus className="h-3 w-3 shrink-0" />
                    <span>Ajouter</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
