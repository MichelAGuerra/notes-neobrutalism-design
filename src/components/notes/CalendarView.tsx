import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Plus } from 'lucide-react';
import { Note, Folder, Tag } from '../../types';
import { getBgColorClass } from '../../constants/theme';
import { useI18n } from '../../contexts/I18nContext';
import { NoteCard } from './NoteCard';
import { CustomButton } from '../common/CustomButton';

export interface CalendarViewProps {
  notes: Note[];
  folders: Folder[];
  tags?: Tag[];
  onPin: (id: string, e: React.MouseEvent) => void;
  onArchive: (id: string, e: React.MouseEvent) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onEdit: (note: Note) => void;
  onView: (note: Note) => void;
  onOpenHistory?: (note: Note) => void;
  onAddNewForDate: (dateStr: string) => void;
  deletingNoteIds?: string[];
  onDeleteAnimationComplete?: (id: string) => void;
  reducedMotion?: boolean;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  notes,
  folders,
  tags = [],
  onPin,
  onArchive,
  onDelete,
  onEdit,
  onView,
  onOpenHistory,
  onAddNewForDate,
  deletingNoteIds = [],
  onDeleteAnimationComplete,
  reducedMotion = false,
}) => {
  const { lang, t } = useI18n();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDayDate, setSelectedDayDate] = useState<string | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const locale = lang === 'pt-BR' ? 'pt-BR' : lang === 'es' ? 'es-ES' : 'en-US';

  const monthName = new Intl.DateTimeFormat(locale, { month: 'long' }).format(currentDate);

  const daysOfWeek = useMemo(() => {
    const baseDate = new Date(2026, 9, 18); // Sunday
    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);
      return new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(d);
    });
  }, [locale]);

  // Calculate calendar days
  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const days = [];

    // Prev month padding
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({
        dayNumber: prevMonthDays - i,
        isCurrentMonth: false,
        date: new Date(year, month - 1, prevMonthDays - i),
      });
    }

    // Current month days
    for (let i = 1; i <= totalDays; i++) {
      days.push({
        dayNumber: i,
        isCurrentMonth: true,
        date: new Date(year, month, i),
      });
    }

    // Next month padding to fill grid
    const remaining = (7 - (days.length % 7)) % 7;
    for (let i = 1; i <= remaining; i++) {
      days.push({
        dayNumber: i,
        isCurrentMonth: false,
        date: new Date(year, month + 1, i),
      });
    }

    return days;
  }, [year, month]);

  // Map notes to YYYY-MM-DD
  const notesByDateMap = useMemo(() => {
    const map = new Map<string, Note[]>();
    notes.forEach((note) => {
      if (note.state === 'trashed' || note.state === 'archived' || note.isTrashed || note.isArchived) return;

      let noteDateKey = '';
      if (note.createdAt) {
        const d = new Date(note.createdAt);
        if (!isNaN(d.getTime())) {
          noteDateKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        }
      }
      if (!noteDateKey && note.date) {
        const parts = note.date.split('/');
        if (parts.length === 3) {
          noteDateKey = `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
        }
      }

      if (noteDateKey) {
        const existing = map.get(noteDateKey) || [];
        existing.push(note);
        map.set(noteDateKey, existing);
      }
    });
    return map;
  }, [notes]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDayDate(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDayDate(null);
  };

  const handleToday = () => {
    const now = new Date();
    setCurrentDate(now);
    const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    setSelectedDayDate(todayKey);
  };

  const selectedDayNotes = useMemo(() => {
    if (!selectedDayDate) return [];
    return notesByDateMap.get(selectedDayDate) || [];
  }, [selectedDayDate, notesByDateMap]);

  return (
    <div className="space-y-6">
      {/* CALENDAR HEADER CARD */}
      <div className="bg-white border-4 border-black rounded-3xl p-5 md:p-6 shadow-[6px_6px_0px_0px_#000]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-[#C77DFF] border-3 border-black rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_0px_#000] rotate-[-2deg]">
              <CalendarIcon className="w-6 h-6 text-black stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight leading-none capitalize">
                {monthName} {year}
              </h3>
              <p className="text-xs font-bold text-gray-500 mt-1">
                {t.common.calendarView} · {notes.filter(n => n.state === 'active').length} {t.common.allNotes.toLowerCase()}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 self-start sm:self-auto">
            <CustomButton
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleToday}
            >
              {t.common.todays}
            </CustomButton>

            <button
              onClick={handlePrevMonth}
              className="p-2 bg-white hover:bg-yellow-200 border-3 border-black rounded-xl shadow-[2px_2px_0px_0px_#000] active:scale-95 transition-all cursor-pointer"
              title="Mês Anterior"
            >
              <ChevronLeft className="w-5 h-5 stroke-[3]" />
            </button>

            <button
              onClick={handleNextMonth}
              className="p-2 bg-white hover:bg-yellow-200 border-3 border-black rounded-xl shadow-[2px_2px_0px_0px_#000] active:scale-95 transition-all cursor-pointer"
              title="Próximo Mês"
            >
              <ChevronRight className="w-5 h-5 stroke-[3]" />
            </button>
          </div>
        </div>

        {/* DAYS OF WEEK */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {daysOfWeek.map((day, i) => (
            <div
              key={i}
              className="text-center font-black text-xs uppercase py-2 bg-gray-100 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_#000] capitalize"
            >
              {day}
            </div>
          ))}
        </div>

        {/* CALENDAR GRID */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((item, index) => {
            const dateKey = `${item.date.getFullYear()}-${String(item.date.getMonth() + 1).padStart(2, '0')}-${String(item.date.getDate()).padStart(2, '0')}`;
            const dayNotes = notesByDateMap.get(dateKey) || [];
            const isSelected = selectedDayDate === dateKey;
            const isToday = new Date().toDateString() === item.date.toDateString();

            return (
              <div
                key={index}
                onClick={() => setSelectedDayDate(dateKey)}
                className={`
                  min-h-[75px] md:min-h-[90px] p-2 rounded-2xl border-3 border-black transition-all cursor-pointer flex flex-col justify-between
                  ${!item.isCurrentMonth ? 'opacity-40 bg-gray-50' : 'bg-white hover:bg-yellow-50'}
                  ${isSelected ? 'bg-yellow-200 ring-3 ring-black shadow-[4px_4px_0px_0px_#000] -translate-y-0.5' : 'shadow-[2px_2px_0px_0px_#000]'}
                  ${isToday && !isSelected ? 'border-dashed border-black bg-cyan-50' : ''}
                `}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs md:text-sm font-black ${
                      isToday
                        ? 'bg-black text-white px-1.5 py-0.5 rounded-lg'
                        : 'text-black'
                    }`}
                  >
                    {item.dayNumber}
                  </span>

                  {dayNotes.length > 0 && (
                    <span className="text-[10px] font-black bg-[#FFDE59] border-2 border-black px-1.5 py-0.2 rounded-md shadow-[1px_1px_0px_0px_#000]">
                      {dayNotes.length}
                    </span>
                  )}
                </div>

                {/* NOTE DOTS */}
                <div className="flex flex-wrap gap-1 mt-1">
                  {dayNotes.slice(0, 3).map((n) => (
                    <span
                      key={n.id}
                      className={`w-2.5 h-2.5 rounded-full border border-black ${getBgColorClass(n.color)}`}
                      title={n.title}
                    />
                  ))}
                  {dayNotes.length > 3 && (
                    <span className="text-[9px] font-black text-gray-500">
                      +{dayNotes.length - 3}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SELECTED DAY SECTION */}
      {selectedDayDate && (
        <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_#000] animate-pop">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b-3 border-black">
            <div>
              <span className="text-xs font-black uppercase text-gray-500 tracking-wider">
                {t.common.calendarView}
              </span>
              <h4 className="text-2xl font-black uppercase tracking-tight capitalize">
                {new Date(selectedDayDate + 'T00:00:00').toLocaleDateString(locale, {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </h4>
            </div>

            <CustomButton
              type="button"
              variant="primary"
              size="md"
              onClick={() => onAddNewForDate(selectedDayDate)}
              icon={<Plus className="w-4 h-4 stroke-[3]" />}
            >
              {t.common.addNote}
            </CustomButton>
          </div>

          {selectedDayNotes.length === 0 ? (
            <div className="text-center py-8">
              <p className="font-bold text-gray-500 mb-3">
                {t.emptyState.noNotesDesc}
              </p>
              <CustomButton
                type="button"
                variant="cyan"
                size="sm"
                onClick={() => onAddNewForDate(selectedDayDate)}
              >
                {t.emptyState.createFirst}
              </CustomButton>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedDayNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  folderName={folders.find((f) => f.id === note.folderId)?.name}
                  allTags={tags}
                  onPin={onPin}
                  onArchive={onArchive}
                  onDelete={onDelete}
                  onEdit={onEdit}
                  onView={onView}
                  onOpenHistory={onOpenHistory}
                  bgColor={getBgColorClass(note.color)}
                  isDeleting={deletingNoteIds.includes(note.id)}
                  onDeleteAnimationComplete={onDeleteAnimationComplete}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
