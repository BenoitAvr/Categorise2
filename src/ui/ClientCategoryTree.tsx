'use client';

import { FolderIcon, ChevronRightIcon, ChevronDownIcon } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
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
    <ul className={`space-y-1 ${level > 0 ? 'ml-4' : ''}`}>
      {categories.map((category) => (
        <li key={category.id}>
          <div className="flex items-center rounded px-2 py-1 hover:bg-gray-100">
            <span className="flex h-4 w-4 items-center justify-center">
              {category.subcategories.length > 0 ? (
                <button
                  onClick={() => onToggleExpand(category.id)}
                  className="focus:outline-hidden"
                >
                  {expandedCategories[category.id] ? (
                    <ChevronDownIcon className="h-4 w-4 text-gray-500" />
                  ) : (
                    <ChevronRightIcon className="h-4 w-4 text-gray-500" />
                  )}
                </button>
              ) : (
                <span className="h-4 w-4" />
              )}
            </span>
            <FolderIcon className="mr-2 h-4 w-4 text-blue-500" />

            {editingCategoryId === category.id ? (
              <CategoryEditForm
                categoryId={category.id}
                initialName={category.slug}
                onSave={onSaveEdit}
                onCancel={onCancelEdit}
              />
            ) : (
              <>
                <Link
                  href={`/categories/${category.slug}/apprentissage`}
                  className="flex-1 text-sm hover:text-blue-500"
                >
                  {category.name}
                </Link>

                <CategoryActionButtons
                  categoryId={category.id}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  isReadOnly={isReadOnly}
                />
              </>
            )}
          </div>
          {expandedCategories[category.id] && category.subcategories.length > 0 && (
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
          )}
        </li>
      ))}
    </ul>
  );
};

export default ClientCategoryTree;
