// components/Modal.jsx
import React from 'react';
import { X } from 'lucide-react';
import './Modal.css'; // You'll need to create this CSS file for styling

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="bg-opacity-70 fixed inset-0 z-50 flex items-center justify-center bg-black p-4">
      <div className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-lg border border-slate-600/30 bg-slate-800 shadow-2xl">
        {/* Header du modal */}
        <div className="flex items-center justify-between border-b border-slate-600/50 bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
          <h2 className="text-2xl font-bold">{title}</h2>
          <button
            onClick={onClose}
            className="hover:bg-opacity-20 rounded-full p-2 transition hover:bg-white"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Contenu du modal */}
        <div className="max-h-[calc(90vh-120px)] overflow-y-auto">{children}</div>

        {/* Footer du modal (optionnel, mais utile si vous avez des actions globales) */}
        {/* Vous pouvez ajouter un footer ici si nécessaire, ou le laisser gérer par le contenu spécifique */}
      </div>
    </div>
  );
};

export default Modal;
