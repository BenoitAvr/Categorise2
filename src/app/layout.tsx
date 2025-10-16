// app/layout.tsx
import { Inter } from 'next/font/google';
import '../utils/globals.css';
import AppContent from '@/components/AppContent';
import { getSession } from '@/lib/session';
import SessionProviderWrapper from '../components/sessionWrapper';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Categorise - Renseignez-vous sur tous les sujets',
  description: 'Une plateforme pour explorer, apprendre et classer des sujets.',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Récupérer la session UNE seule fois dans le layout
  const session = await getSession();

  return (
    <html lang="fr" className="h-full">
      <body
        className={`${inter.className} min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900`}
      >
        <SessionProviderWrapper session={session}>
          <AppContent session={session}>{children}</AppContent>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
