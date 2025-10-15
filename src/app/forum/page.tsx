import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Forum - Categorise',
  description: "Forum de discussion et d'échanges communautaires.",
};

export default function ForumPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 backdrop-blur-lg">
        <div className="text-center">
          <h1 className="mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-4xl font-bold text-transparent">
            💬 Forum
          </h1>
          <p className="text-lg text-slate-300">
            Participez aux discussions et échangez avec la communauté.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 backdrop-blur-lg">
        <h2 className="mb-6 text-2xl font-semibold text-slate-200">Discussions récentes</h2>
        <div className="space-y-4">
          <div className="rounded-xl bg-slate-700/30 p-4 transition-all hover:bg-slate-700/50">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="mb-2 text-lg font-medium text-slate-200">
                  🔥 Discussion populaire du jour
                </h3>
                <p className="mb-2 text-sm text-slate-400">
                  Que pensez-vous de la nouvelle organisation des catégories ?
                </p>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span>👤 15 participants</span>
                  <span>💬 42 messages</span>
                  <span>🕒 Il y a 2h</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-700/30 p-4 transition-all hover:bg-slate-700/50">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="mb-2 text-lg font-medium text-slate-200">❓ Question technique</h3>
                <p className="mb-2 text-sm text-slate-400">
                  Comment optimiser la recherche dans les articles ?
                </p>
                <div className="flex items-center gap-4 text-xs text-slate-500">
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
  );
}
