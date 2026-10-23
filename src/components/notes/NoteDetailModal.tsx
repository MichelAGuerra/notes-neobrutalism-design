import React, { useState } from 'react';
import { 
  X, Pin, Archive, Trash2, Edit3, Copy, CopyCheck, Clock, Folder as FolderIcon, Tag as TagIcon, History
} from 'lucide-react';
import { Note, Folder, Tag } from '../../types';
import { getBgColorClass } from '../../constants/theme';
import { useI18n } from '../../contexts/I18nContext';
import { CustomButton } from '../common/CustomButton';

export interface NoteDetailModalProps {
  note: Note | null;
  folder?: Folder;
  allTags?: Tag[];
  isOpen: boolean;
  onClose: () => void;
  onEdit: (note: Note) => void;
  onPin: (id: string, e: React.MouseEvent) => void;
  onArchive: (id: string, e: React.MouseEvent) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onOpenHistory?: (note: Note) => void;
}

export const NoteDetailModal: React.FC<NoteDetailModalProps> = ({
  note,
  folder,
  allTags = [],
  isOpen,
  onClose,
  onEdit,
  onPin,
  onArchive,
  onDelete,
  onOpenHistory,
}) => {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  if (!isOpen || !note) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${note.title}\n\n${note.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const wordCount = note.content.trim() ? note.content.trim().split(/\s+/).length : 0;
  const charCount = note.content.length;
  const assignedTags = allTags.filter((t) => note.tagIds?.includes(t.id));

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div 
        role="dialog"
        aria-modal="true"
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-2xl shadow-[8px_8px_0px_0px_#000] animate-pop relative my-6"
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
          title={t.common.cancel}
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        {/* TOP ACCENT BAR */}
        <div className="flex items-center space-x-2 mb-4 flex-wrap gap-y-2 pr-8">
          <span className={`px-3 py-1 rounded-xl border-2 border-black font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000] ${getBgColorClass(note.color)}`}>
            {note.date}
          </span>
          {folder && (
            <span className="flex items-center space-x-1.5 bg-white border-2 border-black px-2.5 py-1 rounded-xl font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000]">
              <FolderIcon className="w-3.5 h-3.5" />
              <span>{folder.name}</span>
            </span>
          )}
          {note.version > 1 && (
            <span className="flex items-center space-x-1 bg-purple-100 border-2 border-black px-2 py-0.5 rounded-xl font-black text-xs uppercase">
              v{note.version}
            </span>
          )}
          {note.isPinned && (
            <span className="flex items-center space-x-1 bg-[#FFDE59] border-2 border-black px-2.5 py-1 rounded-xl font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000]">
              <Pin className="w-3.5 h-3.5 fill-black" />
              <span>{t.common.pinned}</span>
            </span>
          )}
        </div>

        {/* TITLE */}
        <h2 className="text-2xl md:text-3xl font-black text-black leading-tight mb-4 pr-10">
          {note.title}
        </h2>

        {/* METADATA BAR */}
        <div className="flex items-center space-x-4 text-xs font-bold text-gray-500 pb-4 border-b-2 border-black/15 mb-5 flex-wrap gap-y-1">
          <span className="flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{note.time}</span>
          </span>
          <span>·</span>
          <span>{wordCount} {t.common.words}</span>
          <span>·</span>
          <span>{charCount} {t.common.characters}</span>
        </div>

        {/* NOTE BODY */}
        <div className="min-h-[160px] max-h-[380px] overflow-y-auto pr-2 mb-6">
          <p className="text-sm md:text-base font-bold text-black/90 whitespace-pre-line leading-relaxed selection:bg-yellow-300">
            {note.content || <span className="italic text-gray-400">Nota sem conteúdo</span>}
          </p>

          {/* TAGS */}
          {assignedTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t-2 border-black/10">
              {assignedTags.map((tag) => (
                <span
                  key={tag.id}
                  className={`inline-flex items-center space-x-1 text-xs font-black uppercase border-2 border-black px-2.5 py-0.5 rounded-lg shadow-[1px_1px_0px_0px_#000] ${getBgColorClass(tag.color)}`}
                >
                  <TagIcon className="w-3 h-3 stroke-[2.5]" />
                  <span>#{tag.name}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-3 border-black">
          <div className="flex items-center space-x-2">
            <CustomButton
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleCopy}
              icon={copied ? <CopyCheck className="w-4 h-4 text-green-700 stroke-[3]" /> : <Copy className="w-4 h-4 stroke-[2.5]" />}
            >
              {copied ? t.common.copied : t.common.copy}
            </CustomButton>

            {onOpenHistory && (
              <CustomButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  onClose();
                  onOpenHistory(note);
                }}
                icon={<History className="w-4 h-4 stroke-[2.5]" />}
              >
                Histórico
              </CustomButton>
            )}

            <CustomButton
              type="button"
              variant={note.isPinned ? 'primary' : 'secondary'}
              size="sm"
              onClick={(e) => onPin(note.id, e)}
              icon={<Pin className={`w-4 h-4 stroke-[2.5] ${note.isPinned ? 'fill-black' : ''}`} />}
            >
              {note.isPinned ? t.common.unpin : t.common.pin}
            </CustomButton>

            <CustomButton
              type="button"
              variant="secondary"
              size="sm"
              onClick={(e) => {
                onArchive(note.id, e);
                onClose();
              }}
              icon={<Archive className="w-4 h-4 stroke-[2.5]" />}
            >
              {note.state === 'archived' ? 'Desarquivar' : t.common.archive}
            </CustomButton>
          </div>

          <div className="flex items-center space-x-2">
            <CustomButton
              type="button"
              variant="danger"
              size="sm"
              onClick={(e) => {
                onDelete(note.id, e);
                onClose();
              }}
              icon={<Trash2 className="w-4 h-4 stroke-[2.5]" />}
            >
              {t.common.delete}
            </CustomButton>

            <CustomButton
              type="button"
              variant="primary"
              size="sm"
              onClick={() => {
                onClose();
                onEdit(note);
              }}
              icon={<Edit3 className="w-4 h-4 stroke-[2.5]" />}
            >
              {t.common.edit}
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};
