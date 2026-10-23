import React, { useState, useRef, useEffect } from 'react';
import { X, Tag as TagIcon, Plus, Trash2, Check } from 'lucide-react';
import { Tag, ColorId } from '../../types';
import { COLOR_PALETTE, getBgColorClass } from '../../constants/theme';
import { useI18n } from '../../contexts/I18nContext';
import { CustomButton } from '../common/CustomButton';
import { CustomInput } from '../common/CustomInput';
import { animateModalEnter } from '../../lib/gsap';

export interface TagsModalProps {
  isOpen: boolean;
  onClose: () => void;
  tags: Tag[];
  onSaveTag: (tagData: { name: string; color: ColorId }) => Promise<void>;
  onDeleteTag: (tagId: string) => Promise<void>;
  reducedMotion?: boolean;
}

export const TagsModal: React.FC<TagsModalProps> = ({
  isOpen,
  onClose,
  tags,
  onSaveTag,
  onDeleteTag,
  reducedMotion = false,
}) => {
  const { t } = useI18n();
  const modalRef = useRef<HTMLDivElement>(null);
  const [tagName, setTagName] = useState('');
  const [tagColor, setTagColor] = useState<ColorId>('yellow');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      animateModalEnter(modalRef.current, reducedMotion);
    }
  }, [isOpen, reducedMotion]);

  if (!isOpen) return null;

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tagName.trim()) return;
    try {
      setLoading(true);
      await onSaveTag({ name: tagName.trim(), color: tagColor });
      setTagName('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-[8px_8px_0px_0px_#000] relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-[#70D6FF] border-3 border-black rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_0px_#000] rotate-[-2deg]">
            <TagIcon className="w-7 h-7 text-black stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tight leading-none">
              {t.common.tags}
            </h3>
            <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded-md mt-1 inline-block">
              Organização N:M
            </span>
          </div>
        </div>

        {/* CREATE TAG FORM */}
        <form onSubmit={handleCreate} className="space-y-4 mb-6 p-4 bg-gray-50 border-3 border-black rounded-2xl shadow-[2px_2px_0px_0px_#000]">
          <CustomInput
            label={t.tags.createTag}
            placeholder={t.tags.tagPlaceholder}
            value={tagName}
            onChange={(e) => setTagName(e.target.value)}
            required
          />

          <div>
            <label className="block font-black text-xs uppercase tracking-wider text-black mb-2">
              Cor da Tag
            </label>
            <div className="flex space-x-2.5">
              {COLOR_PALETTE.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setTagColor(c.id)}
                  className={`w-8 h-8 rounded-xl border-2 border-black ${c.bg} shadow-[2px_2px_0px_0px_#000] flex items-center justify-center cursor-pointer transition-transform ${
                    tagColor === c.id ? 'scale-110 ring-2 ring-black' : 'hover:scale-105'
                  }`}
                >
                  {tagColor === c.id && <Check className="w-4 h-4 stroke-[3]" />}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <CustomButton
              type="submit"
              variant="primary"
              size="sm"
              disabled={loading || !tagName.trim()}
              icon={<Plus className="w-4 h-4 stroke-[3]" />}
            >
              {t.tags.addTag}
            </CustomButton>
          </div>
        </form>

        {/* EXISTING TAGS LIST */}
        <div className="max-h-56 overflow-y-auto pr-1">
          <label className="block font-black text-xs uppercase tracking-wider text-gray-500 mb-2">
            Tags Existentes ({tags.length})
          </label>
          {tags.length === 0 ? (
            <p className="text-xs font-bold text-gray-400 italic text-center py-4">Nenhuma tag criada ainda</p>
          ) : (
            <div className="space-y-2">
              {tags.map((tag) => (
                <div
                  key={tag.id}
                  className={`flex items-center justify-between p-2.5 rounded-xl border-2 border-black ${getBgColorClass(tag.color)} shadow-[2px_2px_0px_0px_#000]`}
                >
                  <div className="flex items-center space-x-2 font-black text-sm">
                    <TagIcon className="w-4 h-4 stroke-[2.5]" />
                    <span>#{tag.name}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteTag(tag.id)}
                    className="p-1 rounded-lg border-2 border-black bg-white hover:bg-rose-200 transition-colors cursor-pointer"
                    title={t.common.delete}
                  >
                    <Trash2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <CustomButton type="button" variant="secondary" size="md" onClick={onClose}>
            {t.common.cancel}
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
