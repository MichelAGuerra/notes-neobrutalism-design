import React from 'react';
import { 
  Pin, Trash2, Archive, Clock, Edit3, RotateCcw, X, Copy, Eye, CopyCheck
} from 'lucide-react';
import { Note } from '../../types';

export interface NoteCardProps {
  note: Note;
  folderName?: string;
  onPin: (id: string, e: React.MouseEvent) => void;
  onArchive: (id: string, e: React.MouseEvent) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onRestore?: (id: string, e: React.MouseEvent) => void;
  onPermanentDelete?: (id: string, e: React.MouseEvent) => void;
  onEdit: (note: Note) => void;
  onView?: (note: Note) => void;
  onDuplicate?: (note: Note, e: React.MouseEvent) => void;
  bgColor: string;
  isTrashView?: boolean;
}

export const NoteCard: React.FC<NoteCardProps> = ({
  note,
  folderName,
  onPin,
  onArchive,
  onDelete,
  onRestore,
  onPermanentDelete,
  onEdit,
  onView,
  onDuplicate,
  bgColor,
  isTrashView = false,
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${note.title}\n\n${note.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      onClick={() => {
        if (!isTrashView) {
          if (onView) onView(note);
          else onEdit(note);
        }
      }}
      className={`
        p-5 rounded-3xl border-4 border-black ${bgColor}
        shadow-[5px_5px_0px_0px_#000] hover:-translate-y-1 hover:shadow-[7px_7px_0px_0px_#000]
        transition-all cursor-pointer relative flex flex-col justify-between group min-h-[220px] select-none
      `}
    >
      <div>
        {/* CARD TOP BAR */}
        <div className="flex items-center justify-between mb-3 gap-1 flex-wrap">
          <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider bg-black text-white px-2 py-0.5 rounded-md">
              {note.date}
            </span>
            {folderName && (
              <span className="text-[10px] font-black uppercase bg-white border-2 border-black px-1.5 py-0.5 rounded-md truncate max-w-[110px] shadow-[1px_1px_0px_0px_#000]">
                {folderName}
              </span>
            )}
          </div>

          {/* ACTION BUTTONS */}
          {!isTrashView ? (
            <div className="flex items-center space-x-1">
              <button
                type="button"
                onClick={(e) => onPin(note.id, e)}
                className={`p-1.5 rounded-xl border-2 border-black bg-white hover:bg-yellow-200 transition-all active:scale-90 cursor-pointer ${
                  note.isPinned ? 'rotate-[-12deg] bg-[#FFDE59] shadow-[2px_2px_0px_0px_#000]' : 'opacity-85 group-hover:opacity-100'
                }`}
                title={note.isPinned ? 'Unpin Note' : 'Pin Note'}
              >
                <Pin className={`w-3.5 h-3.5 stroke-[3] ${note.isPinned ? 'fill-black' : ''}`} />
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="p-1.5 rounded-xl border-2 border-black bg-white hover:bg-cyan-200 transition-all active:scale-90 opacity-0 group-hover:opacity-100 cursor-pointer"
                title="Copy note content"
              >
                {copied ? <CopyCheck className="w-3.5 h-3.5 stroke-[3] text-green-700" /> : <Copy className="w-3.5 h-3.5 stroke-[3]" />}
              </button>

              <button
                type="button"
                onClick={(e) => onArchive(note.id, e)}
                className="p-1.5 rounded-xl border-2 border-black bg-white hover:bg-emerald-200 transition-all active:scale-90 opacity-0 group-hover:opacity-100 cursor-pointer"
                title="Archive Note"
              >
                <Archive className="w-3.5 h-3.5 stroke-[3]" />
              </button>

              <button
                type="button"
                onClick={(e) => onDelete(note.id, e)}
                className="p-1.5 rounded-xl border-2 border-black bg-white hover:bg-rose-200 transition-all active:scale-90 opacity-0 group-hover:opacity-100 cursor-pointer"
                title="Move to Trash"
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
                title="Restore Note"
              >
                <RotateCcw className="w-3.5 h-3.5 stroke-[3]" />
              </button>
              <button
                type="button"
                onClick={(e) => onPermanentDelete && onPermanentDelete(note.id, e)}
                className="p-1.5 rounded-xl border-2 border-black bg-rose-500 hover:bg-rose-600 text-white transition-all active:scale-90 cursor-pointer"
                title="Delete Permanently"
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

        {/* TAGS */}
        {note.tags && note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-black uppercase bg-black/10 border border-black/30 px-1.5 py-0.5 rounded-md"
              >
                #{tag}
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
            title="Edit Note"
          >
            <Edit3 className="w-3.5 h-3.5 stroke-[3]" />
          </button>
        </div>
      </div>
    </div>
  );
};
