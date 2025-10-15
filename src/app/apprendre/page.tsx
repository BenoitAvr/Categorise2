import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Apprendre - Categorise',
  description: "Section d'apprentissage avec tous les articles et ressources éducatives.",
};

export default function ApprendrePage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 backdrop-blur-lg">
        <div className="text-center">
          <h1 className="mb-4 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-4xl font-bold text-transparent">
            📚 Apprendre
          </h1>
          <p className="text-lg text-slate-300">
            Découvrez tous les articles et ressources éducatives organisées par catégories.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 backdrop-blur-lg">
        <h2 className="mb-6 text-2xl font-semibold text-slate-200">Articles récents</h2>
        <div className="grid gap-4">
          <div className="rounded-xl bg-slate-700/30 p-4 transition-all hover:bg-slate-700/50">
            <h3 className="mb-2 text-lg font-medium text-slate-200">Article exemple 1</h3>
            <p className="text-sm text-slate-400">Description de l'article éducatif...</p>
          </div>
          <div className="rounded-xl bg-slate-700/30 p-4 transition-all hover:bg-slate-700/50">
            <h3 className="mb-2 text-lg font-medium text-slate-200">Article exemple 2</h3>
            <p className="text-sm text-slate-400">Description de l'article éducatif...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
