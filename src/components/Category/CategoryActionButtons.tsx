'use client';

import { PencilIcon, TrashIcon } from 'lucide-react';
import React from 'react';

interface CategoryActionButtonsProps {
  categoryId: string;
  onEdit: (e: React.MouseEvent, categoryId: string) => void;
  onDelete: (e: React.MouseEvent, categoryId: string) => void;
  isReadOnly?: boolean;
}

const CategoryActionButtons: React.FC<CategoryActionButtonsProps> = ({
  categoryId,
  onEdit,
  onDelete,
  isReadOnly = false,
}) => {
  if (isReadOnly) {
    return null;
  }

  return (
    <div className="flex space-x-2">
      <button
        onClick={(e) => onEdit(e, categoryId)}
        className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-gray-200"
        title="Éditer"
      >
        <PencilIcon className="h-4 w-4 text-gray-600" />
      </button>
      <button
        onClick={(e) => onDelete(e, categoryId)}
        className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-gray-200"
        title="Supprimer"
      >
        <TrashIcon className="h-4 w-4 text-red-500" />
      </button>
    </div>
  );
};

export default CategoryActionButtons;
