import React, { useState, useEffect, useMemo } from 'react';
import { 
  Plus, Folder, FolderPlus, FileText, Pin, Trash2, Archive, Calendar as CalendarIcon, 
  Sparkles, Filter, Check, Clock
} from 'lucide-react';

import { Note, Folder as FolderType, NavView, TimeFilter, ToastMessage, ConfirmDialogState, ColorId } from './types';
import { COLOR_PALETTE, INITIAL_FOLDERS, INITIAL_NOTES, getBgColorClass } from './constants/theme';

import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { NoteCard } from './components/notes/NoteCard';
import { NoteEditorModal } from './components/notes/NoteEditorModal';
import { FolderModal } from './components/notes/FolderModal';
import { NoteDetailModal } from './components/notes/NoteDetailModal';
import { CalendarView } from './components/notes/CalendarView';
import { ExportImportModal } from './components/notes/ExportImportModal';
import { ProModal } from './components/pro/ProModal';

import { ConfirmDialog } from './components/common/ConfirmDialog';
import { ToastContainer } from './components/common/ToastContainer';
import { CustomButton } from './components/common/CustomButton';

export default function App() {
  // LocalStorage state with fallbacks
  const [folders, setFolders] = useState<FolderType[]>(() => {
    try {
      const saved = localStorage.getItem('notes_plus_folders');
      return saved ? JSON.parse(saved) : INITIAL_FOLDERS;
    } catch {
      return INITIAL_FOLDERS;
    }
  });

  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const saved = localStorage.getItem('notes_plus_notes');
      return saved ? JSON.parse(saved) : INITIAL_NOTES;
    } catch {
      return INITIAL_NOTES;
    }
  });

  const [isProUnlocked, setIsProUnlocked] = useState<boolean>(() => {
    return localStorage.getItem('notes_plus_pro') === 'true';
  });

  // UI state
  const [currentNav, setCurrentNav] = useState<NavView>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [folderTimeFilter, setFolderTimeFilter] = useState<TimeFilter>('This Week');
  const [noteTimeFilter, setNoteTimeFilter] = useState<TimeFilter>('All');

  // Modals
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isProModalOpen, setIsProModalOpen] = useState(false);

  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [viewingNote, setViewingNote] = useState<Note | null>(null);
  const [editingFolder, setEditingFolder] = useState<FolderType | null>(null);
  const [defaultFolderForNewNote, setDefaultFolderForNewNote] = useState<string>('');

  // Confirmation Dialog
  const [confirmState, setConfirmState] = useState<ConfirmDialogState>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (text: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = 'toast_' + Date.now() + Math.random().toString(36).substring(2, 5);
    const newToast: ToastMessage = { id, text, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('notes_plus_folders', JSON.stringify(folders));
  }, [folders]);

  useEffect(() => {
    localStorage.setItem('notes_plus_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('notes_plus_pro', String(isProUnlocked));
  }, [isProUnlocked]);

  // Folder note counts
  const getFolderNoteCount = (folderId: string) => {
    return notes.filter((n) => n.folderId === folderId && !n.isTrashed && !n.isArchived).length;
  };

  const activeNotesCount = notes.filter((n) => !n.isTrashed && !n.isArchived).length;
  const archiveNotesCount = notes.filter((n) => n.isArchived && !n.isTrashed).length;
  const trashNotesCount = notes.filter((n) => n.isTrashed).length;

  // Folder CRUD
  const handleOpenAddFolder = () => {
    setEditingFolder(null);
    setIsFolderModalOpen(true);
  };

  const handleSaveFolder = (folderData: { name: string; color: ColorId }) => {
    if (editingFolder) {
      setFolders(folders.map((f) => f.id === editingFolder.id ? { ...f, ...folderData } : f));
      showToast('Folder updated! 📁');
    } else {
      const newFolder: FolderType = {
        id: 'f_' + Date.now(),
        name: folderData.name,
        color: folderData.color,
        createdAt: new Date().toISOString(),
      };
      setFolders([...folders, newFolder]);
      showToast('Folder created with success! 📁');
    }
    setIsFolderModalOpen(false);
    setEditingFolder(null);
  };

  const handleRequestDeleteFolder = (folder: FolderType, e: React.MouseEvent) => {
    e.stopPropagation();
    setConfirmState({
      isOpen: true,
      title: 'Delete Folder?',
      message: `Are you sure you want to delete "${folder.name}"? Notes inside will remain safe and be moved to uncategorized.`,
      confirmLabel: 'Yes, Delete',
      cancelLabel: 'Keep Folder',
      variant: 'danger',
      onConfirm: () => {
        setFolders(folders.filter((f) => f.id !== folder.id));
        if (currentNav === folder.id) {
          setCurrentNav('all');
        }
        setConfirmState((prev) => ({ ...prev, isOpen: false }));
        showToast(`Folder "${folder.name}" deleted! 📁`);
      },
    });
  };

  // Note CRUD
  const handleOpenCreateNote = (folderIdOverride?: string) => {
    setEditingNote(null);
    setDefaultFolderForNewNote(folderIdOverride || (currentNav !== 'all' && currentNav !== 'calendar' && currentNav !== 'archive' && currentNav !== 'trash' ? currentNav : ''));
    setIsNoteModalOpen(true);
  };

  const handleOpenEditNote = (note: Note) => {
    setEditingNote(note);
    setIsNoteModalOpen(true);
  };

  const handleOpenViewNote = (note: Note) => {
    setViewingNote(note);
    setIsDetailModalOpen(true);
  };

  const handleSaveNote = (noteData: {
    title: string;
    content: string;
    folderId: string;
    color: ColorId;
    tags: string[];
  }) => {
    const now = new Date();
    const formattedDate = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + 
      ', ' + now.toLocaleDateString('en-US', { weekday: 'long' });

    if (editingNote) {
      setNotes(notes.map((n) => n.id === editingNote.id ? {
        ...n,
        title: noteData.title,
        content: noteData.content,
        folderId: noteData.folderId,
        color: noteData.color,
        tags: noteData.tags,
        date: formattedDate,
        time: formattedTime,
      } : n));
      showToast('Note updated! ✏️');
    } else {
      const newNote: Note = {
        id: 'n_' + Date.now(),
        folderId: noteData.folderId || (folders[0] ? folders[0].id : ''),
        title: noteData.title,
        content: noteData.content,
        color: noteData.color,
        isPinned: false,
        isArchived: false,
        isTrashed: false,
        tags: noteData.tags,
        date: formattedDate,
        time: formattedTime,
        createdAt: now.toISOString(),
      };
      setNotes([newNote, ...notes]);
      showToast('New cartoon note created! 🌟');
    }

    setIsNoteModalOpen(false);
    setEditingNote(null);
  };

  const handleTogglePinNote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotes(notes.map((n) => {
      if (n.id === id) {
        const nextPinned = !n.isPinned;
        showToast(nextPinned ? 'Note pinned to top! 📌' : 'Note unpinned! 📌');
        return { ...n, isPinned: nextPinned };
      }
      return n;
    }));
  };

  const handleToggleArchiveNote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotes(notes.map((n) => {
      if (n.id === id) {
        const nextArchived = !n.isArchived;
        showToast(nextArchived ? 'Note moved to Archive 📦' : 'Note restored from Archive ✨');
        return { ...n, isArchived: nextArchived };
      }
      return n;
    }));
  };

  const handleMoveToTrash = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotes(notes.map((n) => (n.id === id ? { ...n, isTrashed: true } : n)));
    showToast('Note moved to Trash 🗑️');
  };

  const handleRestoreFromTrash = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotes(notes.map((n) => (n.id === id ? { ...n, isTrashed: false } : n)));
    showToast('Note restored from Trash ♻️');
  };

  const handlePermanentDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConfirmState({
      isOpen: true,
      title: 'Permanently Delete Note?',
      message: 'This note will be permanently removed from your device. This cartoon action cannot be undone.',
      confirmLabel: 'Delete Forever',
      cancelLabel: 'Cancel',
      variant: 'danger',
      onConfirm: () => {
        setNotes(notes.filter((n) => n.id !== id));
        setConfirmState((prev) => ({ ...prev, isOpen: false }));
        showToast('Note permanently deleted! ❌');
      },
    });
  };

  // Time filter check
  const isWithinTimeFilter = (createdAtStr: string, filter: TimeFilter) => {
    if (filter === 'All') return true;
    if (!createdAtStr) return true;

    const date = new Date(createdAtStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);

    if (filter === 'Todays') {
      return diffHours <= 24 && date.getDate() === now.getDate();
    }
    if (filter === 'This Week') {
      return diffHours <= 24 * 7;
    }
    if (filter === 'This Month') {
      return diffHours <= 24 * 31;
    }
    return true;
  };

  // Filtered Notes
  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      // Search filter
      const matchesSearch = 
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (note.tags && note.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));

      if (!matchesSearch) return false;

      // Nav View Filter
      if (currentNav === 'trash') {
        return note.isTrashed;
      }

      if (note.isTrashed) return false;

      if (currentNav === 'archive') {
        return note.isArchived;
      }

      if (note.isArchived) return false;

      if (currentNav === 'all' || currentNav === 'calendar') {
        return isWithinTimeFilter(note.createdAt, noteTimeFilter);
      }

      // Specific folder filter
      return note.folderId === currentNav && isWithinTimeFilter(note.createdAt, noteTimeFilter);
    });
  }, [notes, searchQuery, currentNav, noteTimeFilter]);

  // Pinned and unpinned
  const pinnedNotes = useMemo(() => filteredNotes.filter((n) => n.isPinned), [filteredNotes]);
  const unpinnedNotes = useMemo(() => filteredNotes.filter((n) => !n.isPinned), [filteredNotes]);

  // Filtered Folders for Recent Folders section
  const filteredFolders = useMemo(() => {
    if (folderTimeFilter === 'All') return folders;
    return folders.filter((f) => isWithinTimeFilter(f.createdAt, folderTimeFilter));
  }, [folders, folderTimeFilter]);

  const handleTogglePro = () => {
    const nextPro = !isProUnlocked;
    setIsProUnlocked(nextPro);
    showToast(nextPro ? '🎉 Notes Pro Unlocked! Enjoy all perks!' : 'Pro status reset.');
  };

  const handleImportBackup = (importedNotes: Note[], importedFolders: FolderType[]) => {
    setNotes(importedNotes);
    setFolders(importedFolders);
  };

  return (
    <div className="min-h-screen bg-[#F4F0EA] text-black font-sans flex flex-col md:flex-row antialiased selection:bg-yellow-300">
      {/* TOAST CONTAINER */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* CONFIRM DIALOG */}
      <ConfirmDialog
        isOpen={confirmState.isOpen}
        title={confirmState.title}
        message={confirmState.message}
        confirmLabel={confirmState.confirmLabel}
        cancelLabel={confirmState.cancelLabel}
        variant={confirmState.variant}
        onConfirm={confirmState.onConfirm}
        onCancel={() => setConfirmState((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* SIDEBAR */}
      <Sidebar
        currentNav={currentNav}
        setCurrentNav={setCurrentNav}
        folders={folders}
        notesCount={{
          active: activeNotesCount,
          archive: archiveNotesCount,
          trash: trashNotesCount,
        }}
        getFolderNoteCount={getFolderNoteCount}
        onOpenAddModal={(type) => {
          if (type === 'folder') handleOpenAddFolder();
          else handleOpenCreateNote();
        }}
        onRequestDeleteFolder={handleRequestDeleteFolder}
        onOpenProModal={() => setIsProModalOpen(true)}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        isProUnlocked={isProUnlocked}
      />

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {/* HEADER */}
        <Header
          currentNav={currentNav}
          folders={folders}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onOpenAddModal={() => handleOpenCreateNote()}
          onOpenProModal={() => setIsProModalOpen(true)}
          isProUnlocked={isProUnlocked}
        />

        {/* CALENDAR VIEW MODE */}
        {currentNav === 'calendar' ? (
          <CalendarView
            notes={notes}
            folders={folders}
            onPin={handleTogglePinNote}
            onArchive={handleToggleArchiveNote}
            onDelete={handleMoveToTrash}
            onEdit={handleOpenEditNote}
            onView={handleOpenViewNote}
            onAddNewForDate={(dateStr) => {
              handleOpenCreateNote();
            }}
          />
        ) : (
          <>
            {/* SECTION 1: RECENT FOLDERS (Visible on 'all' view when no search query) */}
            {currentNav === 'all' && !searchQuery && (
              <section className="mb-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                  <h3 className="text-2xl font-black uppercase tracking-tight flex items-center space-x-2">
                    <span>Recent Folders</span>
                  </h3>

                  {/* Time Filter Tabs */}
                  <div className="flex bg-white border-3 border-black p-1 rounded-2xl shadow-[3px_3px_0px_0px_#000] self-start sm:self-auto">
                    {(['All', 'Todays', 'This Week', 'This Month'] as TimeFilter[]).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setFolderTimeFilter(tab)}
                        className={`px-3 py-1 rounded-xl text-xs font-black transition-all cursor-pointer ${
                          folderTimeFilter === tab
                            ? 'bg-black text-white'
                            : 'text-black hover:bg-gray-100'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* FOLDERS GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredFolders.map((folder) => {
                    const count = getFolderNoteCount(folder.id);
                    return (
                      <div
                        key={folder.id}
                        onClick={() => setCurrentNav(folder.id)}
                        className={`
                          p-5 rounded-3xl border-4 border-black ${getBgColorClass(folder.color)}
                          shadow-[5px_5px_0px_0px_#000] hover:-translate-y-1 hover:shadow-[7px_7px_0px_0px_#000]
                          transition-all cursor-pointer relative group flex flex-col justify-between min-h-[140px]
                        `}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-10 h-10 bg-white border-3 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_#000]">
                            <Folder className="w-5 h-5 text-black stroke-[2.5] fill-black/10" />
                          </div>
                          <button 
                            type="button"
                            onClick={(e) => handleRequestDeleteFolder(folder, e)}
                            className="p-1.5 rounded-xl border-2 border-black bg-white hover:bg-rose-200 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                            title="Delete Folder"
                          >
                            <Trash2 className="w-3.5 h-3.5 stroke-[2.5]" />
                          </button>
                        </div>

                        <div>
                          <h4 className="font-extrabold text-xl text-black leading-tight mb-1 truncate">
                            {folder.name}
                          </h4>
                          <p className="text-xs font-black text-black/70 uppercase">
                            {count} {count === 1 ? 'Note' : 'Notes'}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  {/* NEW FOLDER BUTTON CARD */}
                  <button
                    onClick={handleOpenAddFolder}
                    className="p-5 rounded-3xl border-4 border-dashed border-black bg-white/70 hover:bg-white shadow-[4px_4px_0px_0px_#000] hover:-translate-y-1 transition-all flex flex-col items-center justify-center min-h-[140px] group cursor-pointer"
                  >
                    <div className="w-11 h-11 bg-yellow-300 border-3 border-black rounded-2xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <FolderPlus className="w-5 h-5 text-black stroke-[2.5]" />
                    </div>
                    <span className="font-black text-sm uppercase">New Folder</span>
                  </button>
                </div>
              </section>
            )}

            {/* SECTION 2: NOTES SECTION */}
            <section>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-3">
                <div className="flex items-center space-x-2">
                  <h3 className="text-2xl font-black uppercase tracking-tight">
                    {currentNav === 'trash' ? 'Trash Notes' : currentNav === 'archive' ? 'Archived Notes' : 'My Notes'}
                  </h3>
                  <span className="text-xs font-black bg-black text-white px-2 py-0.5 rounded-md">
                    {filteredNotes.length}
                  </span>
                </div>

                {/* Filter Tabs */}
                {currentNav !== 'trash' && currentNav !== 'archive' && (
                  <div className="flex items-center space-x-2">
                    <div className="flex bg-white border-3 border-black p-1 rounded-2xl shadow-[3px_3px_0px_0px_#000]">
                      {(['All', 'Todays', 'This Week', 'This Month'] as TimeFilter[]).map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setNoteTimeFilter(tab)}
                          className={`px-3 py-1 rounded-xl text-xs font-black transition-all cursor-pointer ${
                            noteTimeFilter === tab
                              ? 'bg-black text-white'
                              : 'text-black hover:bg-gray-100'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* EMPTY STATE */}
              {filteredNotes.length === 0 && (
                <div className="bg-white border-4 border-black rounded-3xl p-10 md:p-14 text-center shadow-[6px_6px_0px_0px_#000] my-6 animate-pop">
                  <div className="w-20 h-20 bg-yellow-300 border-4 border-black rounded-3xl mx-auto flex items-center justify-center mb-4 rotate-3 shadow-[4px_4px_0px_0px_#000]">
                    <FileText className="w-10 h-10 stroke-[2.5]" />
                  </div>
                  <h4 className="text-2xl font-black uppercase mb-2">
                    {searchQuery ? 'No Matching Notes!' : currentNav === 'trash' ? 'Trash is Empty!' : currentNav === 'archive' ? 'No Archived Notes' : 'Your Notebook is Empty!'}
                  </h4>
                  <p className="font-bold text-gray-500 max-w-md mx-auto mb-6 text-sm">
                    {searchQuery 
                      ? `No results matching "${searchQuery}". Try a different keyword or reset search.`
                      : currentNav === 'trash'
                      ? 'Deleted notes will appear here. You can restore them or purge them anytime.'
                      : currentNav === 'archive'
                      ? 'Notes you archive to keep your desk tidy will be safely stored here.'
                      : "Start typing your brilliant thoughts, exam summaries, or doodles!"}
                  </p>

                  {currentNav !== 'trash' && (
                    <CustomButton
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={() => handleOpenCreateNote()}
                      icon={<Plus className="w-4 h-4 stroke-[3]" />}
                    >
                      Create First Note ✏️
                    </CustomButton>
                  )}
                </div>
              )}

              {/* PINNED NOTES SECTION */}
              {pinnedNotes.length > 0 && currentNav !== 'trash' && currentNav !== 'archive' && (
                <div className="mb-9">
                  <div className="flex items-center space-x-2 mb-3.5">
                    <div className="w-6 h-6 bg-[#FFDE59] border-2 border-black rounded-lg flex items-center justify-center rotate-[-6deg]">
                      <Pin className="w-3.5 h-3.5 fill-black stroke-[2.5]" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-wider text-black">
                      Pinned Notes ({pinnedNotes.length})
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {pinnedNotes.map((note) => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        folderName={folders.find((f) => f.id === note.folderId)?.name}
                        onPin={handleTogglePinNote}
                        onArchive={handleToggleArchiveNote}
                        onDelete={handleMoveToTrash}
                        onEdit={handleOpenEditNote}
                        onView={handleOpenViewNote}
                        bgColor={getBgColorClass(note.color)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* OTHER / ALL NOTES GRID */}
              {(unpinnedNotes.length > 0 || currentNav === 'trash' || currentNav === 'archive') && (
                <div>
                  {pinnedNotes.length > 0 && unpinnedNotes.length > 0 && (
                    <div className="flex items-center space-x-2 mb-3.5">
                      <FileText className="w-4 h-4 stroke-[2.5]" />
                      <span className="text-xs font-black uppercase tracking-wider text-black">
                        Other Notes ({unpinnedNotes.length})
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {/* NEW NOTE DASHED CARD */}
                    {currentNav !== 'trash' && currentNav !== 'archive' && (
                      <button
                        onClick={() => handleOpenCreateNote()}
                        className="p-6 rounded-3xl border-4 border-dashed border-black bg-white/70 hover:bg-white shadow-[5px_5px_0px_0px_#000] hover:-translate-y-1 transition-all flex flex-col items-center justify-center min-h-[220px] group text-center cursor-pointer"
                      >
                        <div className="w-12 h-12 bg-[#FF91A4] border-3 border-black rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-[2px_2px_0px_0px_#000]">
                          <Plus className="w-6 h-6 text-black stroke-[3]" />
                        </div>
                        <span className="font-black text-base uppercase">New Note</span>
                        <span className="text-xs font-bold text-gray-500 mt-1">
                          Click to create cartoon note
                        </span>
                      </button>
                    )}

                    {(currentNav === 'trash' || currentNav === 'archive' ? filteredNotes : unpinnedNotes).map((note) => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        folderName={folders.find((f) => f.id === note.folderId)?.name}
                        onPin={handleTogglePinNote}
                        onArchive={handleToggleArchiveNote}
                        onDelete={handleMoveToTrash}
                        onRestore={handleRestoreFromTrash}
                        onPermanentDelete={handlePermanentDelete}
                        onEdit={handleOpenEditNote}
                        onView={handleOpenViewNote}
                        bgColor={getBgColorClass(note.color)}
                        isTrashView={currentNav === 'trash'}
                      />
                    ))}
                  </div>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {/* CREATE / EDIT NOTE MODAL */}
      <NoteEditorModal
        isOpen={isNoteModalOpen}
        onClose={() => {
          setIsNoteModalOpen(false);
          setEditingNote(null);
        }}
        onSave={handleSaveNote}
        folders={folders}
        initialNote={editingNote}
        defaultFolderId={defaultFolderForNewNote}
      />

      {/* CREATE / EDIT FOLDER MODAL */}
      <FolderModal
        isOpen={isFolderModalOpen}
        onClose={() => {
          setIsFolderModalOpen(false);
          setEditingFolder(null);
        }}
        onSave={handleSaveFolder}
        initialFolder={editingFolder}
      />

      {/* NOTE DETAIL READER MODAL */}
      <NoteDetailModal
        note={viewingNote}
        folder={folders.find((f) => f.id === viewingNote?.folderId)}
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setViewingNote(null);
        }}
        onEdit={(note) => {
          setIsDetailModalOpen(false);
          handleOpenEditNote(note);
        }}
        onPin={handleTogglePinNote}
        onArchive={handleToggleArchiveNote}
        onDelete={handleMoveToTrash}
      />

      {/* BACKUP & EXPORT MODAL */}
      <ExportImportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        notes={notes}
        folders={folders}
        onImportData={handleImportBackup}
        onShowToast={showToast}
      />

      {/* PRO SUPERPOWERS MODAL */}
      <ProModal
        isOpen={isProModalOpen}
        onClose={() => setIsProModalOpen(false)}
        isProUnlocked={isProUnlocked}
        onTogglePro={handleTogglePro}
      />
    </div>
  );
}
