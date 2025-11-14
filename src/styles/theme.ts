// Système de thème global pour l'application
export const theme = {
  // Couleurs de base
  colors: {
    // Arrière-plans principaux
    background: {
      primary: 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900',
      secondary: 'bg-slate-900/80',
      card: 'bg-slate-800/30',
      cardHover: 'bg-slate-700/50',
      sidebar: 'bg-slate-800/50',
      input: 'bg-slate-700/30',
    },

    // Couleurs de texte
    text: {
      primary: 'text-white',
      secondary: 'text-slate-300',
      muted: 'text-slate-400',
      accent: 'text-emerald-400',
    },

    // Bordures et séparateurs
    border: {
      primary: 'border-slate-700/50',
      secondary: 'border-slate-600/30',
      accent: 'border-emerald-500/30',
    },

    button: {
      primary: 'from-blue-500 to-cyan-500',
      secondary: 'from-emerald-500 to-teal-500',
    },

    // Couleurs d'accentuation par section
    accent: {
      apprendre: {
        primary: 'from-emerald-500 to-teal-500',
        hover: 'hover:shadow-emerald-500/30',
        background: 'from-emerald-500/20 to-teal-500/20',
        border: 'border-emerald-500/30',
      },
      classement: {
        primary: 'from-purple-500 to-pink-500',
        hover: 'hover:shadow-purple-500/30',
        background: 'from-purple-500/20 to-pink-500/20',
        border: 'border-purple-500/30',
      },
      forum: {
        primary: 'from-blue-500 to-cyan-500',
        hover: 'hover:shadow-blue-500/30',
        background: 'from-blue-500/20 to-cyan-500/20',
        border: 'border-blue-500/30',
      },
    },
  },

  // Effets et styles
  effects: {
    backdrop: 'backdrop-blur-lg',
    shadow: {
      card: 'shadow-xl',
      button: 'shadow-lg',
    },
    transition: 'transition-all duration-200',
    roundedCard: 'rounded-2xl',
    roundedButton: 'rounded-xl',
  },

  // Composants réutilisables
  components: {
    // Bouton principal
    button: {
      primary: 'px-6 py-3 font-semibold transition-all duration-300 rounded-xl',
      apprendre:
        'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/50',
      classement:
        'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50',
      forum: 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/50',
      secondary: 'bg-slate-700/30 text-slate-300 hover:bg-slate-700/50 hover:text-white',
    },

    // Cartes de contenu
    card: {
      primary:
        'rounded-2xl border border-slate-700/50 bg-slate-800/30 p-8 shadow-xl backdrop-blur-lg',
      secondary:
        'rounded-xl border border-slate-600/30 bg-slate-700/30 p-6 hover:bg-slate-700/50 transition-all duration-200',
      sidebar:
        'rounded-2xl border border-slate-700/50 bg-slate-800/50 p-4 shadow-xl backdrop-blur-lg',
    },

    // Navigation par onglets
    tabs: {
      container:
        'rounded-2xl border border-slate-700/50 bg-slate-800/50 p-2 shadow-2xl backdrop-blur-lg',
      button: 'flex-1 rounded-xl px-6 py-3 text-base font-semibold transition-all duration-300',
    },

    // Formulaires
    input: {
      primary:
        'w-full rounded-xl border border-slate-600/30 bg-slate-700/30 px-4 py-3 text-white placeholder-slate-400 focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20',
    },
  },
} as const;

// Fonctions utilitaires pour le thème
export const getButtonClasses = (
  variant: 'apprendre' | 'classement' | 'forum' | 'secondary',
  active = false,
) => {
  const baseClasses = theme.components.tabs.button; // Utilise les classes de tabs qui incluent flex-1

  if (active) {
    return `${baseClasses} ${theme.components.button[variant]}`;
  }

  return `${baseClasses} ${theme.components.button.secondary}`;
};

export const getAccentClasses = (section: 'apprendre' | 'classement' | 'forum') => {
  return theme.colors.accent[section];
};

export const getCardClasses = (variant: 'primary' | 'secondary' | 'sidebar' = 'primary') => {
  return theme.components.card[variant];
};
