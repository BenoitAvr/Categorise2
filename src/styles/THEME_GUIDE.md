# Guide d'utilisation du système de thème

## Vue d'ensemble

Le système de thème centralisé permet de maintenir une cohérence visuelle dans toute l'application. Il est défini dans `/src/styles/theme.ts`.

## Structure du thème

### Couleurs

```typescript
theme.colors.background.primary; // Arrière-plan principal (gradient)
theme.colors.background.card; // Cartes de contenu
theme.colors.text.primary; // Texte principal (blanc)
theme.colors.text.secondary; // Texte secondaire (slate-300)
theme.colors.border.primary; // Bordures principales
```

### Composants

```typescript
theme.components.card.primary; // Carte principale
theme.components.card.secondary; // Carte secondaire
theme.components.button.primary; // Bouton de base
```

## Fonctions utilitaires

### `getButtonClasses(variant, active)`

Retourne les classes pour les boutons selon la section et l'état actif.

```typescript
// Exemples d'utilisation
getButtonClasses('apprendre', true); // Bouton actif section apprentissage
getButtonClasses('forum', false); // Bouton inactif section forum
getButtonClasses('secondary', false); // Bouton secondaire
```

### `getCardClasses(variant)`

Retourne les classes pour les cartes de contenu.

```typescript
getCardClasses('primary'); // Carte principale
getCardClasses('secondary'); // Carte secondaire
getCardClasses('sidebar'); // Carte de sidebar
```

### `getAccentClasses(section)`

Retourne les couleurs d'accent pour une section donnée.

```typescript
getAccentClasses('apprendre'); // Vert emerald/teal
getAccentClasses('classement'); // Violet/rose
getAccentClasses('forum'); // Bleu/cyan
```

## Sections et couleurs d'accent

- **Apprendre** : Emerald → Teal (vert)
- **Classement** : Purple → Pink (violet/rose)
- **Forum** : Blue → Cyan (bleu)

## Composants mis à jour

✅ **ContentWrapper** - Utilise le thème pour tous les styles
✅ **MainLayout** - Navigation par onglets avec thème
✅ **TutorialTabs** - Boutons et cartes avec thème

## Comment ajouter un nouveau composant

1. Importer le thème :

```typescript
import { getCardClasses, theme } from '@/styles/theme';
```

2. Utiliser les classes du thème :

```typescript
<div className={getCardClasses('primary')}>
  <h2 className={theme.colors.text.primary}>Titre</h2>
  <p className={theme.colors.text.secondary}>Description</p>
</div>
```

## Avantages

- **Cohérence** : Même apparence dans toute l'app
- **Maintenabilité** : Changement centralisé
- **Flexibilité** : Facile d'ajouter de nouvelles variantes
- **TypeScript** : Support complet avec autocomplétion
