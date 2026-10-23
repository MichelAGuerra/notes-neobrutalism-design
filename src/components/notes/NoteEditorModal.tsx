import React, { useState, useEffect } from 'react';
import { X, Check, Tag, Sparkles, Folder as FolderIcon } from 'lucide-react';
import { Note, Folder, ColorId } from '../../types';
import { COLOR_PALETTE } from '../../constants/theme';
import { CustomInput } from '../common/CustomInput';
import { CustomSelect, SelectOption } from '../common/CustomSelect';
import { CustomTextarea } from '../common/CustomTextarea';
import { CustomButton } from '../common/CustomButton';

export interface NoteEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (noteData: {
    title: string;
    content: string;
    folderId: string;
    color: ColorId;
    tags: string[];
  }) => void;
  folders: Folder[];
  initialNote?: Note | null;
  defaultFolderId?: string;
}

export const NoteEditorModal: React.FC<NoteEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  folders,
  initialNote,
  defaultFolderId,
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [folderId, setFolderId] = useState('');
  const [color, setColor] = useState<ColorId>('yellow');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [titleError, setTitleError] = useState('');

  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title);
      setContent(initialNote.content);
      setFolderId(initialNote.folderId || '');
      setColor(initialNote.color || 'yellow');
      setTags(initialNote.tags || []);
    } else {
      setTitle('');
      setContent('');
      setFolderId(defaultFolderId || (folders[0] ? folders[0].id : ''));
      setColor('yellow');
      setTags([]);
    }
    setTitleError('');
  }, [initialNote, defaultFolderId, folders, isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAddTag = () => {
    const trimmed = tagInput.trim().replace(/^#/, '');
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setTitleError('Please enter a note title!');
      return;
    }
    onSave({
      title: title.trim(),
      content: content.trim(),
      folderId,
      color,
      tags,
    });
  };

  // Convert folders into custom options for CustomSelect
  const folderOptions: SelectOption[] = [
    { value: '', label: 'No Folder', icon: <FolderIcon className="w-4 h-4 text-gray-400" /> },
    ...folders.map((f) => ({
      value: f.id,
      label: f.name,
      colorDot: COLOR_PALETTE.find((c) => c.id === f.color)?.bg || 'bg-gray-200',
    })),
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div 
        role="dialog"
        aria-modal="true"
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-xl shadow-[8px_8px_0px_0px_#000] animate-pop relative my-6"
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 bg-rose-400 hover:bg-rose-500 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
          title="Close modal"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        {/* MODAL HEADER */}
        <div className="mb-6 flex items-center space-x-3">
          <div className="w-10 h-10 bg-[#FFDE59] border-3 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_#000] rotate-[-2deg]">
            <Sparkles className="w-5 h-5 text-black stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tight leading-none">
              {initialNote ? 'Edit Cartoon Note' : 'Create New Note'}
            </h3>
            <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded-md mt-1 inline-block">
              {initialNote ? 'Updating Existing Record' : 'Fresh Sticky Idea'}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* TITLE INPUT */}
          <CustomInput
            label="Note Title"
            required
            placeholder="e.g. Science Exam Revision or Great Ideas..."
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (titleError) setTitleError('');
            }}
            onClear={() => setTitle('')}
            error={titleError}
          />

          {/* FOLDER & COLOR ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <CustomSelect
                label="Select Folder"
                options={folderOptions}
                value={folderId}
                onChange={(val) => setFolderId(val)}
                placeholder="Choose Folder"
              />
            </div>

            <div>
              <label className="block font-black text-xs uppercase tracking-wider text-black mb-1.5">
                Note Color Palette
              </label>
              <div className="flex items-center justify-between bg-white border-3 border-black rounded-2xl p-2 shadow-[3px_3px_0px_0px_#000]">
                {COLOR_PALETTE.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setColor(c.id)}
                    className={`w-7 h-7 rounded-xl border-2 border-black ${c.bg} transition-transform flex items-center justify-center cursor-pointer ${
                      color === c.id ? 'scale-115 ring-2 ring-black shadow-[1px_1px_0px_0px_#000]' : 'hover:scale-105'
                    }`}
                    title={c.name}
                  >
                    {color === c.id && <Check className="w-4 h-4 stroke-[3]" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* TAGS INPUT */}
          <div>
            <label className="block font-black text-xs uppercase tracking-wider text-black mb-1.5">
              Tags &amp; Keywords
            </label>
            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <CustomInput
                  icon={<Tag className="w-4 h-4" />}
                  placeholder="Type a tag and press Add (e.g. Study, Ideas)"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                />
              </div>
              <CustomButton
                type="button"
                variant="secondary"
                size="md"
                onClick={handleAddTag}
              >
                Add
              </CustomButton>
            </div>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center space-x-1 text-xs font-black uppercase bg-[#70D6FF] border-2 border-black px-2.5 py-1 rounded-xl shadow-[2px_2px_0px_0px_#000]"
                  >
                    <span>#{tag}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:bg-black/10 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3 stroke-[3]" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* CONTENT TEXTAREA */}
          <CustomTextarea
            label="Note Body Content"
            placeholder="Write your brilliant ideas, tasks, exam concepts, or doodles here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={5}
          />

          {/* FOOTER ACTIONS */}
          <div className="pt-3 flex items-center justify-end space-x-3">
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
              variant="primary"
              size="md"
            >
              {initialNote ? 'Update Note ✏️' : 'Save Cartoon Note 🚀'}
            </CustomButton>
          </div>
        </form>
      </div>
    </div>
  );
};
