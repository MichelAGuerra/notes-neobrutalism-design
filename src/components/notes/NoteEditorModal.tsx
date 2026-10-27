import React, { useState, useEffect, useRef } from 'react';
import { X, Check, Tag as TagIcon, Sparkles, Folder as FolderIcon, History, BookmarkPlus, BookOpen } from 'lucide-react';
import { Note, Folder, Tag, ColorId, Template } from '../../types';
import { COLOR_PALETTE } from '../../constants/theme';
import { useI18n } from '../../contexts/I18nContext';
import { CustomInput } from '../common/CustomInput';
import { CustomSelect, SelectOption } from '../common/CustomSelect';
import { CustomTextarea } from '../common/CustomTextarea';
import { CustomButton } from '../common/CustomButton';
import { CartoonStarBurst } from './CartoonStarBurst';
import { animateModalEnter, animateCartoonSave } from '../../lib/gsap';

export interface NoteEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (noteData: {
    title: string;
    content: string;
    folderId: string;
    color: ColorId;
    tagIds: string[];
  }) => void;
  folders: Folder[];
  tags: Tag[];
  initialNote?: Note | null;
  defaultFolderId?: string;
  onOpenHistory?: () => void;
  onSaveAsTemplate?: (name: string, content: string) => Promise<void>;
  onOpenTemplates?: () => void;
  reducedMotion?: boolean;
}

export const NoteEditorModal: React.FC<NoteEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  folders,
  tags,
  initialNote,
  defaultFolderId,
  onOpenHistory,
  onSaveAsTemplate,
  onOpenTemplates,
  reducedMotion = false,
}) => {
  const { t, lang } = useI18n();
  const modalRef = useRef<HTMLDivElement>(null);
  const saveButtonRef = useRef<HTMLButtonElement>(null);
  const saveStampRef = useRef<HTMLDivElement>(null);
  const saveBurstRef = useRef<HTMLDivElement>(null);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [folderId, setFolderId] = useState('');
  const [color, setColor] = useState<ColorId>('yellow');
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [titleError, setTitleError] = useState('');
  const [isSavingTemplate, setIsSavingTemplate] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // 5-minute auto-snapshot timer tracking
  const autoSnapshotTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title);
      setContent(initialNote.content);
      setFolderId(initialNote.folderId || '');
      setColor(initialNote.color || 'yellow');
      setSelectedTagIds(initialNote.tagIds || []);
    } else {
      setTitle('');
      setContent('');
      setFolderId(defaultFolderId || (folders[0] ? folders[0].id : ''));
      setColor('yellow');
      setSelectedTagIds([]);
    }
    setTitleError('');
    setIsSavingTemplate(false);
    setIsSaving(false);

    if (isOpen && modalRef.current) {
      animateModalEnter(modalRef.current, reducedMotion);
    }

    // Auto-save snapshot every 5 minutes during continuous active editing
    if (isOpen && initialNote) {
      autoSnapshotTimer.current = setInterval(() => {
        if (title.trim()) {
          onSave({
            title: title.trim(),
            content: content.trim(),
            folderId,
            color,
            tagIds: selectedTagIds,
          });
        }
      }, 5 * 60 * 1000);
    }

    return () => {
      if (autoSnapshotTimer.current) {
        clearInterval(autoSnapshotTimer.current);
      }
    };
  }, [initialNote, defaultFolderId, folders, isOpen, reducedMotion]);

  // Cartoon Save Animation trigger
  useEffect(() => {
    if (isSaving) {
      animateCartoonSave({
        modalElement: modalRef.current,
        buttonElement: saveButtonRef.current,
        stampElement: saveStampRef.current,
        particlesContainer: saveBurstRef.current,
        reducedMotion,
        onComplete: () => {
          onSave({
            title: title.trim(),
            content: content.trim(),
            folderId,
            color,
            tagIds: selectedTagIds,
          });
          setIsSaving(false);
        },
      });
    }
  }, [isSaving]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !isSaving) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSaving, onClose]);

  if (!isOpen) return null;

  const toggleTag = (tagId: string) => {
    if (selectedTagIds.includes(tagId)) {
      setSelectedTagIds(selectedTagIds.filter((id) => id !== tagId));
    } else {
      setSelectedTagIds([...selectedTagIds, tagId]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setTitleError(
        lang === 'pt-BR'
          ? 'Por favor, informe o título da nota!'
          : lang === 'es'
          ? '¡Por favor, ingrese el título de la nota!'
          : 'Please enter the note title!'
      );
      return;
    }
    if (isSaving) return;
    setIsSaving(true);
  };

  const handleCreateTemplate = async () => {
    if (!title.trim() && !templateName.trim()) return;
    if (onSaveAsTemplate) {
      await onSaveAsTemplate(templateName.trim() || title.trim(), content);
      setIsSavingTemplate(false);
      setTemplateName('');
    }
  };

  const folderOptions: SelectOption[] = [
    { value: '', label: 'Sem Pasta / No Folder', icon: <FolderIcon className="w-4 h-4 text-gray-400" /> },
    ...folders.map((f) => ({
      value: f.id,
      label: f.name,
      colorDot: COLOR_PALETTE.find((c) => c.id === f.color)?.bg || 'bg-gray-200',
    })),
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div 
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-2xl shadow-[8px_8px_0px_0px_#000] relative my-6 max-h-[92vh] flex flex-col overflow-visible"
        style={{ willChange: 'transform, opacity' }}
      >
        {/* CARTOON SAVE STAMP & STAR BURST ANIMATION */}
        {isSaving && (
          <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center overflow-visible">
            <CartoonStarBurst containerRef={saveBurstRef} />
            <div
              ref={saveStampRef}
              className="px-6 py-4 bg-[#FFDE59] border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_#000] flex items-center space-x-3 select-none z-50"
              style={{ willChange: 'transform, opacity' }}
            >
              <div className="w-10 h-10 bg-white border-3 border-black rounded-2xl flex items-center justify-center shadow-[2px_2px_0px_0px_#000]">
                <Sparkles className="w-6 h-6 text-black stroke-[3] fill-yellow-400" />
              </div>
              <span className="font-black text-xl md:text-2xl text-black uppercase tracking-wider">
                {initialNote
                  ? (lang === 'pt-BR' ? 'ATUALIZADA! ✏️' : lang === 'es' ? '¡ACTUALIZADA! ✏️' : 'UPDATED! ✏️')
                  : (lang === 'pt-BR' ? 'NOTA SALVA! 🚀' : lang === 'es' ? '¡NOTA GUARDADA! 🚀' : 'NOTE SAVED! 🚀')}
              </span>
            </div>
          </div>
        )}

        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={onClose}
          disabled={isSaving}
          className="absolute top-4 right-4 bg-rose-400 hover:bg-rose-500 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer disabled:opacity-40"
          title={t.common.cancel}
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        {/* MODAL HEADER */}
        <div className="mb-5 flex items-center justify-between shrink-0 pr-8">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#FFDE59] border-3 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_#000] rotate-[-2deg]">
              <Sparkles className="w-5 h-5 text-black stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight leading-none">
                {initialNote ? t.common.edit : t.common.addNote}
              </h3>
              <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded-md mt-1 inline-block">
                {initialNote ? `Versão #${initialNote.version}` : 'Novo Documento'}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {onOpenTemplates && !initialNote && (
              <button
                type="button"
                onClick={onOpenTemplates}
                className="flex items-center space-x-1 px-2.5 py-1.5 bg-yellow-100 hover:bg-yellow-200 border-2 border-black rounded-xl font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000] active:scale-95 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 stroke-[2.5]" />
                <span className="hidden sm:inline">{t.templates.modalTitle}</span>
              </button>
            )}

            {initialNote && onOpenHistory && (
              <button
                type="button"
                onClick={onOpenHistory}
                className="flex items-center space-x-1 px-2.5 py-1.5 bg-purple-100 hover:bg-purple-200 border-2 border-black rounded-xl font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000] active:scale-95 cursor-pointer"
                title={t.history.modalTitle}
              >
                <History className="w-3.5 h-3.5 stroke-[2.5]" />
                <span className="hidden sm:inline">{t.history.modalTitle}</span>
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto space-y-4 pr-1">
          {/* TITLE INPUT */}
          <CustomInput
            label="Título da Nota"
            required
            placeholder="Ex: Resumo de Química, Pauta da Reunião..."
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
                label={t.common.folders}
                options={folderOptions}
                value={folderId}
                onChange={(val) => setFolderId(val)}
                placeholder="Escolher Pasta"
              />
            </div>

            <div>
              <label className="block font-black text-xs uppercase tracking-wider text-black mb-1.5">
                Cor da Nota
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

          {/* TAGS (N:M ASSIGNMENT) */}
          <div>
            <label className="block font-black text-xs uppercase tracking-wider text-black mb-1.5">
              Etiquetas / Tags ({selectedTagIds.length} selecionadas)
            </label>
            {tags.length === 0 ? (
              <p className="text-xs font-bold text-gray-400 italic">Nenhuma tag cadastrada ainda. Crie tags na barra lateral!</p>
            ) : (
              <div className="flex flex-wrap gap-1.5 p-2.5 bg-gray-50 border-3 border-black rounded-2xl shadow-[2px_2px_0px_0px_#000]">
                {tags.map((tag) => {
                  const isChecked = selectedTagIds.includes(tag.id);
                  return (
                    <button
                      key={tag.id}
                      type="button"
                      onClick={() => toggleTag(tag.id)}
                      className={`px-2.5 py-1 rounded-xl border-2 border-black text-xs font-black uppercase transition-all cursor-pointer flex items-center space-x-1 ${
                        isChecked
                          ? 'bg-black text-white shadow-[2px_2px_0px_0px_#FFDE59]'
                          : 'bg-white hover:bg-yellow-100 text-black'
                      }`}
                    >
                      <span>#{tag.name}</span>
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3] text-yellow-300" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* CONTENT TEXTAREA */}
          <CustomTextarea
            label="Conteúdo da Nota"
            placeholder="Escreva seus pensamentos brilhantes, checklists, tabelas ou código..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={7}
          />

          {/* SAVE AS TEMPLATE DRAWER */}
          {isSavingTemplate ? (
            <div className="p-3 bg-yellow-50 border-2 border-black rounded-2xl shadow-[2px_2px_0px_0px_#000] flex items-center space-x-2 animate-pop">
              <input
                type="text"
                placeholder={t.templates.templateName}
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                className="flex-1 bg-white border-2 border-black rounded-xl px-3 py-1.5 text-xs font-bold"
              />
              <CustomButton
                type="button"
                variant="primary"
                size="sm"
                onClick={handleCreateTemplate}
              >
                Salvar Modelo
              </CustomButton>
              <button
                type="button"
                onClick={() => setIsSavingTemplate(false)}
                className="p-1 hover:bg-gray-200 rounded-lg text-xs font-black"
              >
                ✕
              </button>
            </div>
          ) : (
            <div className="flex justify-between items-center text-xs">
              <button
                type="button"
                onClick={() => {
                  setIsSavingTemplate(true);
                  setTemplateName(title);
                }}
                className="font-black text-black hover:underline inline-flex items-center space-x-1 cursor-pointer"
              >
                <BookmarkPlus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>{t.templates.saveAsTemplate}</span>
              </button>
            </div>
          )}

          {/* FOOTER ACTIONS */}
          <div className="pt-3 flex items-center justify-end space-x-3 border-t-2 border-black/15">
            <CustomButton
              type="button"
              variant="secondary"
              size="md"
              onClick={onClose}
              disabled={isSaving}
            >
              {t.common.cancel}
            </CustomButton>
            <CustomButton
              ref={saveButtonRef}
              type="submit"
              variant="primary"
              size="md"
              disabled={isSaving}
            >
              {isSaving ? (
                <span className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-black animate-spin" />
                  <span>
                    {initialNote
                      ? (lang === 'pt-BR' ? 'Atualizando...' : lang === 'es' ? 'Actualizando...' : 'Updating...')
                      : (lang === 'pt-BR' ? 'Salvando...' : lang === 'es' ? 'Guardando...' : 'Saving...')}
                  </span>
                </span>
              ) : (
                initialNote
                  ? (lang === 'pt-BR' ? 'Atualizar Nota ✏️' : lang === 'es' ? 'Actualizar Nota ✏️' : 'Update Note ✏️')
                  : (lang === 'pt-BR' ? 'Salvar Nota 🚀' : lang === 'es' ? 'Guardar Nota 🚀' : 'Save Note 🚀')
              )}
            </CustomButton>
          </div>
        </form>
      </div>
    </div>
  );
};
