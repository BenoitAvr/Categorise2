import { Metadata } from 'next';
import ContentWrapper from '@/components/ContentWrapper';
import { getAccentClasses, getCardClasses, theme } from '@/styles/theme';

export const metadata: Metadata = {
  title: 'Forum - Categorise',
  description: "Forum de discussion et d'échanges communautaires.",
};

export default function ForumPage() {
  return (
    <ContentWrapper
      title="💬 Forum"
      subtitle="Participez aux discussions et échangez avec la communauté"
    >
      <div className="space-y-6">
        <div className={`${theme.colors.text.secondary} text-lg leading-relaxed`}>
          <p className="mb-6">
            Découvrez les discussions les plus actives et participez aux échanges avec la
            communauté.
          </p>
        </div>

        <div className="mt-8">
          <h2 className={`mb-6 text-2xl font-semibold ${theme.colors.text.primary}`}>
            Discussions récentes
          </h2>
          <div className="space-y-4">
            <div
              className={`${getCardClasses('secondary')} bg-gradient-to-r ${getAccentClasses('forum').background} border ${getAccentClasses('forum').border}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className={`mb-2 text-lg font-medium ${theme.colors.text.primary}`}>
                    🔥 Discussion populaire du jour
                  </h3>
                  <p className={`mb-2 text-sm ${theme.colors.text.muted}`}>
                    Que pensez-vous de la nouvelle organisation des catégories ?
                  </p>
                  <div className={`flex items-center gap-4 text-xs ${theme.colors.text.muted}`}>
                    <span>👤 15 participants</span>
                    <span>💬 42 messages</span>
                    <span>🕒 Il y a 2h</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={getCardClasses('secondary')}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className={`mb-2 text-lg font-medium ${theme.colors.text.primary}`}>
                    ❓ Question technique
                  </h3>
                  <p className={`mb-2 text-sm ${theme.colors.text.muted}`}>
                    Comment optimiser la recherche dans les articles ?
                  </p>
                  <div className={`flex items-center gap-4 text-xs ${theme.colors.text.muted}`}>
                    <span>👤 7 participants</span>
                    <span>💬 18 messages</span>
                    <span>🕒 Il y a 5h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
}
