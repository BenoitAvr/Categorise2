import { Metadata } from 'next';
import ContentWrapper from '@/components/ContentWrapper';
import { getAccentClasses, getCardClasses, theme } from '@/styles/theme';

export const metadata: Metadata = {
  title: 'Apprendre - Categorise',
  description: "Section d'apprentissage avec tous les articles et ressources éducatives.",
};

export default function ApprendrePage() {
  return (
    <ContentWrapper
      title="📚 Apprendre"
      subtitle="Découvrez tous les articles et ressources éducatives organisées par catégories"
    >
      <div className="space-y-6">
        <div className={`${theme.colors.text.secondary} text-lg leading-relaxed`}>
          <p className="mb-6">
            Bienvenue dans la section apprentissage ! Ici vous trouverez tous les contenus éducatifs
            organisés par catégories pour faciliter votre progression et découverte.
          </p>
        </div>

        <div className="mt-8">
          <h2 className={`mb-6 text-2xl font-semibold ${theme.colors.text.primary}`}>
            Articles récents
          </h2>
          <div className="grid gap-4">
            <div
              className={`${getCardClasses('secondary')} bg-gradient-to-r ${getAccentClasses('apprendre').background} border ${getAccentClasses('apprendre').border}`}
            >
              <h3 className={`mb-2 text-lg font-medium ${theme.colors.text.primary}`}>
                Introduction aux bases
              </h3>
              <p className={`text-sm ${theme.colors.text.muted}`}>
                Découvrez les concepts fondamentaux pour bien commencer votre apprentissage.
              </p>
              <div className="mt-3">
                <span className="inline-flex items-center rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                  Débutant
                </span>
              </div>
            </div>
            <div className={getCardClasses('secondary')}>
              <h3 className={`mb-2 text-lg font-medium ${theme.colors.text.primary}`}>
                Techniques avancées
              </h3>
              <p className={`text-sm ${theme.colors.text.muted}`}>
                Approfondissez vos connaissances avec des techniques plus poussées.
              </p>
              <div className="mt-3">
                <span className="inline-flex items-center rounded-full bg-purple-500/20 px-2.5 py-0.5 text-xs font-medium text-purple-400">
                  Avancé
                </span>
              </div>
            </div>
            <div className={getCardClasses('secondary')}>
              <h3 className={`mb-2 text-lg font-medium ${theme.colors.text.primary}`}>
                Études de cas pratiques
              </h3>
              <p className={`text-sm ${theme.colors.text.muted}`}>
                Analysez des exemples concrets pour mieux comprendre les applications.
              </p>
              <div className="mt-3">
                <span className="inline-flex items-center rounded-full bg-blue-500/20 px-2.5 py-0.5 text-xs font-medium text-blue-400">
                  Pratique
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
}
