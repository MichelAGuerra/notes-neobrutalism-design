import React, { useRef, useEffect } from 'react';
import { 
  Pin, Trash2, Archive, Clock, Edit3, RotateCcw, X, Copy, CopyCheck, History, Tag as TagIcon
} from 'lucide-react';
import { Note, Tag } from '../../types';
import { useI18n } from '../../contexts/I18nContext';
import { getBgColorClass } from '../../constants/theme';
import { CartoonStarBurst } from './CartoonStarBurst';
import { animateCartoonDelete, animateCardSaved } from '../../lib/gsap';

export interface NoteCardProps {
  note: Note;
  folderName?: string;
  allTags?: Tag[];
  onPin: (id: string, e: React.MouseEvent) => void;
  onArchive: (id: string, e: React.MouseEvent) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onRestore?: (id: string, e: React.MouseEvent) => void;
  onPermanentDelete?: (id: string, e: React.MouseEvent) => void;
  onEdit: (note: Note) => void;
  onView?: (note: Note) => void;
  onOpenHistory?: (note: Note, e: React.MouseEvent) => void;
  bgColor: string;
  isTrashView?: boolean;
  isDeleting?: boolean;
  onDeleteAnimationComplete?: (noteId: string) => void;
  isJustSaved?: boolean;
  reducedMotion?: boolean;
}

export const NoteCard: React.FC<NoteCardProps> = ({
  note,
  folderName,
  allTags = [],
  onPin,
  onArchive,
  onDelete,
  onRestore,
  onPermanentDelete,
  onEdit,
  onView,
  onOpenHistory,
  bgColor,
  isTrashView = false,
  isDeleting = false,
  onDeleteAnimationComplete,
  isJustSaved = false,
  reducedMotion = false,
}) => {
  const { t } = useI18n();
  const [copied, setCopied] = React.useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  // Trigger arrival bounce animation when card is newly saved or updated
  useEffect(() => {
    if (isJustSaved && cardRef.current) {
      animateCardSaved(cardRef.current, reducedMotion);
    }
  }, [isJustSaved, reducedMotion]);

  // Trigger cartoon delete animation when isDeleting becomes true
  useEffect(() => {
    if (isDeleting && cardRef.current) {
      animateCartoonDelete({
        cardElement: cardRef.current,
        particlesContainer: particlesRef.current,
        reducedMotion,
        onComplete: () => {
          if (onDeleteAnimationComplete) {
            onDeleteAnimationComplete(note.id);
          }
        },
      });
    }
  }, [isDeleting, note.id, onDeleteAnimationComplete, reducedMotion]);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${note.title}\n\n${note.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Resolve assigned tags from tagIds
  const assignedTags = allTags.filter((t) => note.tagIds?.includes(t.id));

  return (
    <div className="note-grid-cell relative w-full h-full min-h-[220px]">
      {/* Cartoon Stars Burst overlay */}
      {isDeleting && <CartoonStarBurst containerRef={particlesRef} />}

      {/* Cartoon Pushpin Sticker at top center when pinned */}
      {note.isPinned && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none drop-shadow-[2px_2px_0px_#000]">
          <div className="w-7 h-7 bg-red-500 border-3 border-black rounded-full flex items-center justify-center shadow-[2px_2px_0px_0px_#000] relative rotate-[-12deg]">
            <div className="w-2.5 h-2.5 bg-red-200 rounded-full border border-black/30" />
            <div className="absolute -bottom-1.5 w-1 h-2 bg-gray-400 border-x border-black" />
          </div>
        </div>
      )}

      <div
        ref={cardRef}
        onClick={() => {
          if (!isTrashView && !isDeleting) {
            if (onView) onView(note);
            else onEdit(note);
          }
        }}
        className={`
          note-card-item p-5 rounded-3xl border-4 border-black ${bgColor}
          ${note.isPinned ? 'shadow-[7px_7px_0px_0px_#000] ring-2 ring-black/80' : 'shadow-[5px_5px_0px_0px_#000]'}
          hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#000]
          transition-all cursor-pointer relative flex flex-col justify-between group min-h-[220px] select-none h-full
          ${isDeleting ? 'pointer-events-none' : ''}
        `}
        style={{ willChange: 'transform, opacity' }}
      >
        <div>
          {/* CARD TOP BAR */}
          <div className="flex items-center justify-between mb-3 gap-1 flex-wrap">
            <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
              {/* VISUAL PINNED BADGE ON NOTE */}
              {note.isPinned && (
                <span className="text-[10px] font-black uppercase tracking-wider bg-[#FFDE59] text-black border-2 border-black px-2 py-0.5 rounded-md flex items-center space-x-1 shadow-[2px_2px_0px_0px_#000] rotate-[-2deg]">
                  <Pin className="w-3 h-3 fill-black stroke-[3]" />
                  <span>{t.common.pinned}</span>
                </span>
              )}
              <span className="text-[10px] font-black uppercase tracking-wider bg-black text-white px-2 py-0.5 rounded-md">
                {note.date}
              </span>
              {folderName && (
                <span className="text-[10px] font-black uppercase bg-white border-2 border-black px-1.5 py-0.5 rounded-md truncate max-w-[100px] shadow-[1px_1px_0px_0px_#000]">
                  {folderName}
                </span>
              )}
              {note.version > 1 && (
                <span className="text-[9px] font-black uppercase bg-white/70 border border-black/40 px-1 rounded-sm">
                  v{note.version}
                </span>
              )}
            </div>

            {/* ACTION BUTTONS */}
            {!isTrashView ? (
              <div className="flex items-center space-x-1">
                <button
                  type="button"
                  onClick={(e) => onPin(note.id, e)}
                  className={`p-1.5 rounded-xl border-2 border-black transition-all active:scale-75 cursor-pointer flex items-center space-x-1 ${
                    note.isPinned
                      ? 'bg-[#FFDE59] text-black shadow-[3px_3px_0px_0px_#000] scale-105 rotate-[-10deg]'
                      : 'bg-white hover:bg-yellow-200 text-black/70 hover:text-black opacity-85 group-hover:opacity-100 hover:scale-105'
                  }`}
                  title={note.isPinned ? t.common.unpin : t.common.pin}
                  aria-label={note.isPinned ? t.common.unpin : t.common.pin}
                >
                  <Pin className={`w-3.5 h-3.5 stroke-[3] ${note.isPinned ? 'fill-black' : ''}`} />
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-1.5 rounded-xl border-2 border-black bg-white hover:bg-cyan-200 transition-all active:scale-90 opacity-0 group-hover:opacity-100 cursor-pointer"
                  title={t.common.copy}
                >
                  {copied ? <CopyCheck className="w-3.5 h-3.5 stroke-[3] text-green-700" /> : <Copy className="w-3.5 h-3.5 stroke-[3]" />}
                </button>

                {onOpenHistory && (
                  <button
                    type="button"
                    onClick={(e) => onOpenHistory(note, e)}
                    className="p-1.5 rounded-xl border-2 border-black bg-white hover:bg-purple-200 transition-all active:scale-90 opacity-0 group-hover:opacity-100 cursor-pointer"
                    title={t.history.modalTitle}
                  >
                    <History className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={(e) => onArchive(note.id, e)}
                  className="p-1.5 rounded-xl border-2 border-black bg-white hover:bg-emerald-200 transition-all active:scale-90 opacity-0 group-hover:opacity-100 cursor-pointer"
                  title={t.common.archive}
                >
                  <Archive className="w-3.5 h-3.5 stroke-[3]" />
                </button>

                <button
                  type="button"
                  onClick={(e) => onDelete(note.id, e)}
                  className="p-1.5 rounded-xl border-2 border-black bg-white hover:bg-rose-200 transition-all active:scale-90 opacity-0 group-hover:opacity-100 cursor-pointer"
                  title={t.common.delete}
                >
                  <Trash2 className="w-3.5 h-3.5 stroke-[3]" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-1.5">
                <button
                  type="button"
                  onClick={(e) => onRestore && onRestore(note.id, e)}
                  className="p-1.5 rounded-xl border-2 border-black bg-white hover:bg-emerald-200 transition-all active:scale-90 cursor-pointer"
                  title={t.common.restore}
                >
                  <RotateCcw className="w-3.5 h-3.5 stroke-[3]" />
                </button>
                <button
                  type="button"
                  onClick={(e) => onPermanentDelete && onPermanentDelete(note.id, e)}
                  className="p-1.5 rounded-xl border-2 border-black bg-rose-500 hover:bg-rose-600 text-white transition-all active:scale-90 cursor-pointer"
                  title={t.common.deletePermanent}
                >
                  <X className="w-3.5 h-3.5 stroke-[3]" />
                </button>
              </div>
            )}
          </div>

          {/* TITLE & CONTENT */}
          <h4 className="font-black text-lg text-black leading-snug mb-2 line-clamp-2">
            {note.title}
          </h4>
          <p className="text-xs font-bold text-black/85 line-clamp-4 leading-relaxed whitespace-pre-line">
            {note.content}
          </p>

          {/* TAGS (N:M ASSIGNED) */}
          {assignedTags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {assignedTags.map((tag) => (
                <span
                  key={tag.id}
                  className={`text-[9px] font-black uppercase border border-black/40 px-1.5 py-0.5 rounded-md ${getBgColorClass(tag.color)}`}
                >
                  #{tag.name}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* CARD FOOTER */}
        <div className="mt-4 pt-2.5 border-t-2 border-black/20 flex items-center justify-between text-[11px] font-black text-black/75">
          <div className="flex items-center space-x-1.5">
            <Clock className="w-3 h-3 stroke-[3]" />
            <span>{note.time}</span>
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(note);
              }}
              className="p-1 rounded-md hover:bg-black/10 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
              title={t.common.edit}
            >
              <Edit3 className="w-3.5 h-3.5 stroke-[3]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
