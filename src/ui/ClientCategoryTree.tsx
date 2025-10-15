'use client';

import Link from 'next/link';
import React from 'react';
import { useSectionContext } from '@/contexts/SectionContext';
import { CategoryTreeItem } from '@/types/types';
import CategoryActionButtons from './CategoryActionButtons';
import CategoryEditForm from './CategoryEditForm';

interface CategoryTreeProps {
  categories: CategoryTreeItem[];
  level?: number;
  expandedCategories: { [key: string]: boolean };
  editingCategoryId: string | null;
  isReadOnly?: boolean;
  onToggleExpand: (categoryId: string) => void;
  onEdit: (categoryId: string) => void;
  onCancelEdit: () => void;
  onSaveEdit: (categoryId: string, newName: string) => void;
  onDelete: (categoryId: string) => void;
}

const ClientCategoryTree: React.FC<CategoryTreeProps> = ({
  categories,
  level = 0,
  expandedCategories,
  editingCategoryId,
  isReadOnly = false,
  onToggleExpand,
  onEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
}) => {
  const { activeSection } = useSectionContext();

  // Mapper la section vers le nom de la route
  const getSectionRoute = (section: string) => {
    switch (section) {
      case 'apprendre':
        return 'apprentissage';
      case 'classement':
        return 'classement';
      case 'forum':
        return 'forum';
      default:
        return 'apprentissage';
    }
  };

  const handleEdit = (e: React.MouseEvent, categoryId: string) => {
    e.preventDefault();
    e.stopPropagation();
    onEdit(categoryId);
  };

  const handleDelete = (e: React.MouseEvent, categoryId: string) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(categoryId);
  };

  return (
    <nav className={`space-y-1 ${level > 0 ? 'ml-4' : ''}`}>
      {categories.map((category) => (
        <div key={category.id}>
          <div className="flex items-center">
            {category.subcategories.length > 0 && (
              <button
                onClick={() => onToggleExpand(category.id)}
                className="p-1 text-slate-400 transition-colors hover:text-white"
              >
                <svg
                  className={`h-4 w-4 transition-transform duration-200 ${
                    expandedCategories[category.id] ? 'rotate-90' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            )}

            {editingCategoryId === category.id ? (
              <div
                className="flex-1"
                style={{ marginLeft: `${category.subcategories.length === 0 ? '1.25rem' : '0'}` }}
              >
                <CategoryEditForm
                  categoryId={category.id}
                  initialName={category.slug}
                  onSave={onSaveEdit}
                  onCancel={onCancelEdit}
                />
              </div>
            ) : (
              <div className="group flex flex-1 items-center">
                <Link
                  href={`/categories/${category.slug}/${getSectionRoute(activeSection)}`}
                  className={`flex flex-1 items-center gap-3 rounded-xl px-4 py-2.5 text-left transition-all duration-200 ${
                    category.subcategories.length === 0 ? 'ml-5' : ''
                  } ${
                    // Vous pouvez ajouter ici la logique pour détecter si c'est la catégorie active
                    false // TODO: ajouter logique pour isSelected
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30'
                      : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                  }`}
                  style={{ marginLeft: `${level * 1}rem` }}
                >
                  <span className="text-lg">📁</span>
                  <span className="text-sm font-medium">{category.name}</span>
                </Link>

                {/* Boutons d'action (edit/delete) - visible au hover si l'utilisateur a les droits */}
                {!isReadOnly && (
                  <div className="opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <CategoryActionButtons
                      categoryId={category.id}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      isReadOnly={isReadOnly}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {expandedCategories[category.id] && category.subcategories.length > 0 && (
            <div className="mt-1 space-y-1">
              <ClientCategoryTree
                categories={category.subcategories}
                level={level + 1}
                expandedCategories={expandedCategories}
                editingCategoryId={editingCategoryId}
                isReadOnly={isReadOnly}
                onToggleExpand={onToggleExpand}
                onEdit={onEdit}
                onCancelEdit={onCancelEdit}
                onSaveEdit={onSaveEdit}
                onDelete={onDelete}
              />
            </div>
          )}
        </div>
      ))}
    </nav>
  );
};

export default ClientCategoryTree;
