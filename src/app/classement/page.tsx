import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Classement - Categorise',
  description: 'Système de classement et de notation des articles.',
};

export default function ClassementPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 backdrop-blur-lg">
        <div className="text-center">
          <h1 className="mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-4xl font-bold text-transparent">
            🏆 Classement
          </h1>
          <p className="text-lg text-slate-300">
            Consultez les classements et les évaluations des articles.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 backdrop-blur-lg">
        <h2 className="mb-6 text-2xl font-semibold text-slate-200">Top des articles</h2>
        <div className="space-y-4">
          <div className="rounded-xl border border-purple-500/30 bg-gradient-to-r from-purple-500/20 to-pink-500/20 p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="mb-1 text-lg font-medium text-slate-200">
                  🥇 Article le mieux noté
                </h3>
                <p className="text-sm text-slate-400">Score: 4.9/5 • 127 votes</p>
              </div>
              <div className="text-2xl">⭐</div>
            </div>
          </div>
          <div className="rounded-xl bg-slate-700/30 p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="mb-1 text-lg font-medium text-slate-200">🥈 Deuxième place</h3>
                <p className="text-sm text-slate-400">Score: 4.7/5 • 89 votes</p>
              </div>
              <div className="text-2xl">🌟</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
