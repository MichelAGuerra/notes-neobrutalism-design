import React, { useState, useEffect } from 'react';
import { X, Check, FolderPlus, Folder as FolderIcon } from 'lucide-react';
import { ColorId, Folder } from '../../types';
import { COLOR_PALETTE } from '../../constants/theme';
import { CustomInput } from '../common/CustomInput';
import { CustomButton } from '../common/CustomButton';

export interface FolderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (folderData: { name: string; color: ColorId }) => void;
  initialFolder?: Folder | null;
}

export const FolderModal: React.FC<FolderModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialFolder,
}) => {
  const [name, setName] = useState('');
  const [color, setColor] = useState<ColorId>('cyan');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialFolder) {
      setName(initialFolder.name);
      setColor(initialFolder.color);
    } else {
      setName('');
      setColor('cyan');
    }
    setError('');
  }, [initialFolder, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please provide a folder name');
      return;
    }
    onSave({ name: name.trim(), color });
    setName('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        role="dialog"
        aria-modal="true"
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-md shadow-[8px_8px_0px_0px_#000] animate-pop relative"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 bg-rose-400 hover:bg-rose-500 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
          title="Close modal"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-11 h-11 bg-[#70D6FF] border-3 border-black rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_0px_#000] rotate-[-2deg]">
            <FolderPlus className="w-6 h-6 text-black stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tight leading-none">
              {initialFolder ? 'Edit Folder' : 'New Folder'}
            </h3>
            <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded-md mt-1 inline-block">
              Category Box
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <CustomInput
            label="Folder Name"
            placeholder="e.g. Cinema Reviews, Coding, Brainstorms..."
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            onClear={() => setName('')}
            error={error}
          />

          <div>
            <label className="block font-black text-xs uppercase tracking-wider text-black mb-2">
              Folder Theme Color
            </label>
            <div className="grid grid-cols-6 gap-2">
              {COLOR_PALETTE.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setColor(c.id)}
                  className={`h-10 rounded-xl border-3 border-black ${c.bg} shadow-[2px_2px_0px_0px_#000] flex items-center justify-center transition-transform cursor-pointer ${
                    color === c.id ? 'scale-110 ring-3 ring-black' : 'hover:scale-105'
                  }`}
                  title={c.name}
                >
                  {color === c.id && <Check className="w-5 h-5 stroke-[3]" />}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 flex items-center justify-end space-x-3">
            <CustomButton
              type="button"
              variant="secondary"
              size="md"
              onClick={onClose}
            >
              Cancel
            </CustomButton>
            <CustomButton
              type="submit"
              variant="cyan"
              size="md"
            >
              {initialFolder ? 'Update Folder' : 'Create Folder 📁'}
            </CustomButton>
          </div>
        </form>
      </div>
    </div>
  );
};
