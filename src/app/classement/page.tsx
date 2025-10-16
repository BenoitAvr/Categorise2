import { Metadata } from 'next';
import ContentWrapper from '@/components/ContentWrapper';
import { getAccentClasses, getCardClasses, theme } from '@/styles/theme';

export const metadata: Metadata = {
  title: 'Classement - Categorise',
  description: 'Système de classement et de notation des articles.',
};

export default function ClassementPage() {
  return (
    <ContentWrapper
      title="🏆 Classement"
      subtitle="Consultez les classements et les évaluations des articles"
    >
      <div className="space-y-6">
        <div className={`${theme.colors.text.secondary} text-lg leading-relaxed`}>
          <p className="mb-6">
            Découvrez les contenus les mieux notés par la communauté à travers toutes les
            catégories.
          </p>
        </div>

        <div className="mt-8">
          <h2 className={`mb-6 text-2xl font-semibold ${theme.colors.text.primary}`}>
            Top des articles
          </h2>
          <div className="space-y-4">
            <div
              className={`${getCardClasses('secondary')} bg-gradient-to-r ${getAccentClasses('classement').background} border ${getAccentClasses('classement').border}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className={`mb-1 text-lg font-medium ${theme.colors.text.primary}`}>
                    🥇 Article le mieux noté
                  </h3>
                  <p className={`text-sm ${theme.colors.text.muted}`}>Score: 4.9/5 • 127 votes</p>
                </div>
                <div className="text-2xl">⭐</div>
              </div>
            </div>
            <div className={getCardClasses('secondary')}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className={`mb-1 text-lg font-medium ${theme.colors.text.primary}`}>
                    🥈 Deuxième place
                  </h3>
                  <p className={`text-sm ${theme.colors.text.muted}`}>Score: 4.7/5 • 89 votes</p>
                </div>
                <div className="text-2xl">🌟</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
}
