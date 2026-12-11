import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Plus, Folder, FolderPlus, FileText, Pin, Trash2, Archive, Calendar as CalendarIcon, 
  Sparkles, Filter, Check, Clock, Tag as TagIcon, BookOpen, Settings
} from 'lucide-react';

import { 
  Note, Folder as FolderType, Tag, Template, NoteVersion, NavView, TimeFilter, 
  ToastMessage, ConfirmDialogState, ColorId, SyncStatus 
} from './types';
import { COLOR_PALETTE, getBgColorClass } from './constants/theme';

import { AuthProvider, useAuth } from './contexts/AuthContext';
import { I18nProvider, useI18n } from './contexts/I18nContext';
import { 
  NotesRepository, 
  FirestoreNotesRepository, 
  LocalStorageNotesRepository 
} from './services/repository';

import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { NoteCard } from './components/notes/NoteCard';
import { NoteEditorModal } from './components/notes/NoteEditorModal';
import { FolderModal } from './components/notes/FolderModal';
import { NoteDetailModal } from './components/notes/NoteDetailModal';
import { CalendarView } from './components/notes/CalendarView';
import { ExportImportModal } from './components/notes/ExportImportModal';
import { ProModal } from './components/pro/ProModal';

import { AuthModal } from './components/auth/AuthModal';
import { MigrationModal } from './components/migration/MigrationModal';
import { TagsModal } from './components/tags/TagsModal';
import { TemplatesModal } from './components/templates/TemplatesModal';
import { VersionHistoryModal } from './components/history/VersionHistoryModal';
import { SettingsModal } from './components/settings/SettingsModal';

import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AuthPage } from './components/auth/AuthPage';
import { RouteSkeleton } from './components/common/RouteSkeleton';
import { ConfirmDialog } from './components/common/ConfirmDialog';
import { ToastContainer } from './components/common/ToastContainer';
import { CustomButton } from './components/common/CustomButton';
import { animateCardsStagger } from './lib/gsap';

function NotesPlusWorkspace() {
  const { user, profile, loading: authLoading, isGuest } = useAuth();
  const { lang, setLang, t } = useI18n();

  // Create or switch repository based on user authentication
  const repository = useMemo<NotesRepository>(() => {
    if (user && !isGuest) {
      return new FirestoreNotesRepository(user.uid);
    }
    return new LocalStorageNotesRepository();
  }, [user, isGuest]);

  // Data states
  const [notes, setNotes] = useState<Note[]>([]);
  const [folders, setFolders] = useState<FolderType[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [customTemplates, setCustomTemplates] = useState<Template[]>([]);

  // Sync state
  const [hasPendingWrites, setHasPendingWrites] = useState(false);
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);

  // Routing & navigation
  const location = useLocation();
  const navigate = useNavigate();
  const [isRouteLoading, setIsRouteLoading] = useState(false);
  const currentPrimaryPathRef = useRef<string>('/notes');
  const routeLoadingTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Navigation and filters
  const [currentNav, setCurrentNav] = useState<NavView>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [folderTimeFilter, setFolderTimeFilter] = useState<TimeFilter>('This Week');
  const [noteTimeFilter, setNoteTimeFilter] = useState<TimeFilter>('All');

  // Modals state
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isProModalOpen, setIsProModalOpen] = useState(false);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMigrationModalOpen, setIsMigrationModalOpen] = useState(false);
  const [isTagsModalOpen, setIsTagsModalOpen] = useState(false);
  const [isTemplatesModalOpen, setIsTemplatesModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  // Active items for editing/viewing
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [viewingNote, setViewingNote] = useState<Note | null>(null);
  const [historyNote, setHistoryNote] = useState<Note | null>(null);
  const [noteVersions, setNoteVersions] = useState<NoteVersion[]>([]);
  const [editingFolder, setEditingFolder] = useState<FolderType | null>(null);
  const [defaultFolderForNewNote, setDefaultFolderForNewNote] = useState<string>('');

  // Deleting note tracking for cartoon animation
  const [deletingNoteIds, setDeletingNoteIds] = useState<string[]>([]);
  const pendingDeleteActions = useRef<Map<string, boolean>>(new Map());

  // Just saved note tracking for cartoon arrival animation
  const [justSavedNoteId, setJustSavedNoteId] = useState<string | null>(null);

  // Confirmation Dialog
  const [confirmState, setConfirmState] = useState<ConfirmDialogState>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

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

  // Online / Offline listeners
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Sync subscriptions from Repository
  useEffect(() => {
    const unsubNotes = repository.subscribeNotes((updatedNotes, pendingWrites) => {
      setNotes(updatedNotes);
      setHasPendingWrites(pendingWrites);
    });

    const unsubFolders = repository.subscribeFolders((updatedFolders) => {
      setFolders(updatedFolders);
    });

    const unsubTags = repository.subscribeTags((updatedTags) => {
      setTags(updatedTags);
    });

    const unsubTemplates = repository.subscribeTemplates((updatedTemplates) => {
      setCustomTemplates(updatedTemplates);
    });

    // Check if migration is needed for newly signed in user
    if (user && repository.hasLegacyData()) {
      setIsMigrationModalOpen(true);
    }

    return () => {
      unsubNotes();
      unsubFolders();
      unsubTags();
      unsubTemplates();
    };
  }, [repository, user]);

  // Animate cards on filter/search change
  useEffect(() => {
    if (cardsContainerRef.current) {
      animateCardsStagger(cardsContainerRef.current, profile?.preferences?.reducedMotion);
    }
  }, [currentNav, searchQuery, noteTimeFilter, profile?.preferences?.reducedMotion]);

  // Sync URL route with active view and trigger skeleton loading only on page view changes
  useEffect(() => {
    const path = location.pathname;

    // 1. Modal overlay routes: do NOT trigger skeleton loading or view reset
    if (path === '/settings') {
      setIsSettingsModalOpen(true);
      return;
    }
    if (path === '/templates') {
      setIsTemplatesModalOpen(true);
      return;
    }
    if (path === '/pro') {
      setIsProModalOpen(true);
      return;
    }

    // When on regular routes, close modals if they were open
    setIsSettingsModalOpen(false);
    setIsTemplatesModalOpen(false);
    setIsProModalOpen(false);

    // 2. Determine target nav view for primary page routes
    let targetNav: NavView = 'all';
    if (path === '/calendar') {
      targetNav = 'calendar';
    } else if (path === '/archive') {
      targetNav = 'archive';
    } else if (path === '/trash') {
      targetNav = 'trash';
    } else if (path.startsWith('/folder/')) {
      targetNav = path.replace('/folder/', '');
    } else if (path.startsWith('/tag/')) {
      targetNav = path.replace('/tag/', '');
    } else {
      targetNav = 'all';
    }

    setCurrentNav(targetNav);

    // 3. Only trigger route skeleton if moving to a genuinely new page view
    const isNewView = currentPrimaryPathRef.current !== path;
    currentPrimaryPathRef.current = path;

    if (isNewView) {
      if (routeLoadingTimerRef.current) {
        clearTimeout(routeLoadingTimerRef.current);
      }
      setIsRouteLoading(true);
      routeLoadingTimerRef.current = setTimeout(() => {
        setIsRouteLoading(false);
      }, 200);
    }

    return () => {
      if (routeLoadingTimerRef.current) {
        clearTimeout(routeLoadingTimerRef.current);
      }
    };
  }, [location.pathname]);

  // Compute sync status
  const syncStatus: SyncStatus = useMemo(() => {
    if (!isOnline) return 'offline';
    if (!user || isGuest) return 'local';
    if (hasPendingWrites) return 'syncing';
    return 'synced';
  }, [isOnline, user, isGuest, hasPendingWrites]);

  // Counts
  const activeNotesCount = notes.filter((n) => (n.state || (n.isTrashed ? 'trashed' : n.isArchived ? 'archived' : 'active')) === 'active').length;
  const archiveNotesCount = notes.filter((n) => (n.state || (n.isArchived ? 'archived' : 'active')) === 'archived').length;
  const trashNotesCount = notes.filter((n) => (n.state || (n.isTrashed ? 'trashed' : 'active')) === 'trashed').length;

  const getFolderNoteCount = (folderId: string) => {
    return notes.filter((n) => n.folderId === folderId && (n.state || 'active') === 'active' && !n.isTrashed && !n.isArchived).length;
  };

  const getTagNoteCount = (tagId: string) => {
    return notes.filter((n) => n.tagIds?.includes(tagId) && (n.state || 'active') === 'active' && !n.isTrashed && !n.isArchived).length;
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

  const handleSaveNote = async (noteData: {
    title: string;
    content: string;
    folderId: string;
    color: ColorId;
    tagIds: string[];
  }) => {
    try {
      const savedId = editingNote?.id || ('n_' + Date.now());
      await repository.saveNote({
        id: savedId,
        ...noteData,
        state: editingNote?.state || 'active',
        isPinned: editingNote?.isPinned ?? false,
      }, true);

      setJustSavedNoteId(savedId);
      setTimeout(() => {
        setJustSavedNoteId((prev) => (prev === savedId ? null : prev));
      }, 2000);

      showToast(editingNote ? 'Nota atualizada! ✏️' : 'Nova nota salva na nuvem! 🌟');
      setIsNoteModalOpen(false);
      setEditingNote(null);
    } catch (e) {
      showToast('Erro ao salvar nota.', 'error');
    }
  };

  const handleTogglePinNote = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const note = notes.find((n) => n.id === id);
    if (!note) return;
    const nextPinned = !note.isPinned;

    // Optimistic UI update so the user immediately sees the card move to/from pinned
    setNotes((prevNotes) =>
      prevNotes.map((n) => (n.id === id ? { ...n, isPinned: nextPinned } : n))
    );

    if (viewingNote && viewingNote.id === id) {
      setViewingNote({ ...viewingNote, isPinned: nextPinned });
    }

    try {
      await repository.saveNote({ ...note, isPinned: nextPinned }, false);
      showToast(
        nextPinned
          ? (lang === 'pt-BR' ? 'Nota fixada com sucesso! 📌' : lang === 'es' ? '¡Nota fijada con éxito! 📌' : 'Note pinned successfully! 📌')
          : (lang === 'pt-BR' ? 'Nota desafixada! 📌' : lang === 'es' ? '¡Nota desfijada! 📌' : 'Note unpinned! 📌'),
        'success'
      );
    } catch (err) {
      // Revert optimistic update on failure
      setNotes((prevNotes) =>
        prevNotes.map((n) => (n.id === id ? { ...n, isPinned: !nextPinned } : n))
      );
      if (viewingNote && viewingNote.id === id) {
        setViewingNote({ ...viewingNote, isPinned: !nextPinned });
      }
      showToast('Erro ao atualizar nota.', 'error');
    }
  };

  const handleToggleArchiveNote = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const note = notes.find((n) => n.id === id);
    if (!note) return;
    const nextState = note.state === 'archived' ? 'active' : 'archived';
    await repository.saveNote({ id, state: nextState, isArchived: nextState === 'archived' });
    showToast(nextState === 'archived' ? 'Nota movida para o Arquivo 📦' : 'Nota desarquivada ✨');
  };

  const handleMoveToTrash = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (isDetailModalOpen) {
      setIsDetailModalOpen(false);
      setViewingNote(null);
    }
    const note = notes.find((n) => n.id === id);
    setConfirmState({
      isOpen: true,
      title: `${t.common.delete}?`,
      message: note
        ? `Deseja mover "${note.title}" para a lixeira? Você poderá restaurá-la a qualquer momento.`
        : 'Deseja mover esta nota para a lixeira?',
      confirmLabel: t.common.delete,
      cancelLabel: t.common.cancel,
      variant: 'danger',
      onConfirm: () => {
        setConfirmState((prev) => ({ ...prev, isOpen: false }));
        // Start cartoon delete animation (card encolhe, gira e desaparece com estrelas)
        pendingDeleteActions.current.set(id, false);
        setDeletingNoteIds((prev) => [...prev, id]);
      },
    });
  };

  const handleRestoreFromTrash = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await repository.saveNote({ id, state: 'active', isTrashed: false });
    showToast('Nota restaurada da Lixeira ♻️');
  };

  const handlePermanentDelete = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (isDetailModalOpen) {
      setIsDetailModalOpen(false);
      setViewingNote(null);
    }
    const note = notes.find((n) => n.id === id);
    setConfirmState({
      isOpen: true,
      title: `${t.common.deletePermanent}?`,
      message: note
        ? `Tem certeza que deseja excluir permanentemente "${note.title}"? Esta ação cartoon não pode ser desfeita.`
        : 'Esta nota será excluída permanentemente. Esta ação cartoon não pode ser desfeita.',
      confirmLabel: t.common.deletePermanent,
      cancelLabel: t.common.cancel,
      variant: 'danger',
      onConfirm: () => {
        setConfirmState((prev) => ({ ...prev, isOpen: false }));
        // Start cartoon delete animation (card encolhe, gira e desaparece com estrelas)
        pendingDeleteActions.current.set(id, true);
        setDeletingNoteIds((prev) => [...prev, id]);
      },
    });
  };

  const handleDeleteAnimationComplete = async (id: string) => {
    const isPermanent = pendingDeleteActions.current.get(id) ?? false;
    pendingDeleteActions.current.delete(id);

    try {
      await repository.deleteNote(id, isPermanent);
      showToast(isPermanent ? 'Nota excluída permanentemente! ❌' : 'Nota movida para a Lixeira 🗑️');
    } catch (e) {
      showToast('Erro ao excluir nota.', 'error');
    } finally {
      setDeletingNoteIds((prev) => prev.filter((item) => item !== id));
    }
  };

  // Folder CRUD
  const handleSaveFolder = async (folderData: { name: string; color: ColorId }) => {
    await repository.saveFolder({
      id: editingFolder?.id,
      name: folderData.name,
      color: folderData.color,
    });
    showToast('Pasta salva com sucesso! 📁');
    setIsFolderModalOpen(false);
    setEditingFolder(null);
  };

  const handleRequestDeleteFolder = (folder: FolderType, e: React.MouseEvent) => {
    e.stopPropagation();
    setConfirmState({
      isOpen: true,
      title: 'Excluir Pasta?',
      message: `Tem certeza que deseja excluir "${folder.name}"? As notas dentro dela serão mantidas.`,
      confirmLabel: 'Sim, Excluir',
      cancelLabel: 'Cancelar',
      variant: 'danger',
      onConfirm: async () => {
        await repository.deleteFolder(folder.id);
        if (currentNav === folder.id) setCurrentNav('all');
        setConfirmState((prev) => ({ ...prev, isOpen: false }));
        showToast(`Pasta "${folder.name}" excluída! 📁`);
      },
    });
  };

  // Tags CRUD
  const handleSaveTag = async (tagData: { name: string; color: ColorId }) => {
    await repository.saveTag(tagData);
    showToast('Nova etiqueta criada! 🏷️');
  };

  const handleDeleteTag = async (tagId: string) => {
    await repository.deleteTag(tagId);
    showToast('Tag removida! 🏷️');
  };

  // History Snapshots
  const handleOpenHistory = async (note: Note) => {
    setHistoryNote(note);
    const versions = await repository.getNoteVersions(note.id);
    setNoteVersions(versions);
    setIsHistoryModalOpen(true);
  };

  const handleRestoreVersion = async (versionSnapshot: NoteVersion) => {
    if (historyNote) {
      await repository.restoreNoteVersion(historyNote.id, versionSnapshot);
      showToast(t.history.restoredSuccess);
      setIsHistoryModalOpen(false);
    }
  };

  // Template handling
  const handleSaveAsTemplate = async (name: string, content: string) => {
    await repository.saveTemplate({ name, content });
    showToast(t.templates.createdSuccess);
  };

  const handleSelectTemplate = (template: Template) => {
    setEditingNote(null);
    setDefaultFolderForNewNote('');
    setIsNoteModalOpen(true);
    // NoteEditorModal will open with template content
    setTimeout(() => {
      // Trigger new note with template preset
      handleSaveNote({
        title: template.name,
        content: template.content,
        folderId: folders[0]?.id || '',
        color: 'yellow',
        tagIds: [],
      });
    }, 50);
  };

  // Migration
  const handleConfirmMigration = async () => {
    const res = await repository.migrateLegacyData(t.conflict.conflictPrefix);
    showToast(`${res.importedNotes} notas e ${res.importedFolders} pastas migradas para a nuvem! 🚀`);
  };

  // Time filter check
  const isWithinTimeFilter = (createdAtStr: string, filter: TimeFilter) => {
    if (filter === 'All') return true;
    if (!createdAtStr) return true;

    const date = new Date(createdAtStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);

    if (filter === 'Todays') return diffHours <= 24 && date.getDate() === now.getDate();
    if (filter === 'This Week') return diffHours <= 24 * 7;
    if (filter === 'This Month') return diffHours <= 24 * 31;
    return true;
  };

  // Filtered Notes
  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const q = searchQuery.toLowerCase().trim();
      const titleMatch = note.title.toLowerCase().includes(q);
      const contentMatch = note.content.toLowerCase().includes(q);
      const tagMatch = tags.some((t) => note.tagIds?.includes(t.id) && t.name.toLowerCase().includes(q));

      if (q && !titleMatch && !contentMatch && !tagMatch) {
        return false;
      }

      const noteState = note.state || (note.isTrashed ? 'trashed' : note.isArchived ? 'archived' : 'active');

      if (currentNav === 'trash') return noteState === 'trashed';
      if (noteState === 'trashed') return false;

      if (currentNav === 'archive') return noteState === 'archived';
      if (noteState === 'archived') return false;

      if (currentNav === 'all' || currentNav === 'calendar') {
        return isWithinTimeFilter(note.createdAt, noteTimeFilter);
      }

      // Check if currentNav matches folder or tag
      const isMatchingFolder = note.folderId === currentNav;
      const isMatchingTag = note.tagIds?.includes(currentNav);

      return (isMatchingFolder || isMatchingTag) && isWithinTimeFilter(note.createdAt, noteTimeFilter);
    });
  }, [notes, searchQuery, currentNav, noteTimeFilter, tags]);

  const pinnedNotes = useMemo(() => filteredNotes.filter((n) => n.isPinned), [filteredNotes]);
  const unpinnedNotes = useMemo(() => filteredNotes.filter((n) => !n.isPinned), [filteredNotes]);

  const filteredFolders = useMemo(() => {
    if (folderTimeFilter === 'All') return folders;
    return folders.filter((f) => isWithinTimeFilter(f.createdAt, folderTimeFilter));
  }, [folders, folderTimeFilter]);

  const handleSeedPrompts = async () => {
    try {
      const res = await repository.seedPromptNotes();
      showToast(`🤖 ${res.importedNotes} Prompts de IA carregados com sucesso!`, 'success');
      setCurrentNav('f_prompts');
    } catch (err) {
      console.error(err);
      showToast('Erro ao carregar prompts de IA', 'error');
    }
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
        tags={tags}
        notesCount={{
          active: activeNotesCount,
          archive: archiveNotesCount,
          trash: trashNotesCount,
        }}
        getFolderNoteCount={getFolderNoteCount}
        getTagNoteCount={getTagNoteCount}
        onOpenAddModal={(type) => {
          if (type === 'folder') {
            setEditingFolder(null);
            setIsFolderModalOpen(true);
          } else {
            handleOpenCreateNote();
          }
        }}
        onRequestDeleteFolder={handleRequestDeleteFolder}
        onOpenTagsModal={() => setIsTagsModalOpen(true)}
        onOpenTemplatesModal={() => setIsTemplatesModalOpen(true)}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
        onOpenProModal={() => setIsProModalOpen(true)}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onSeedPrompts={handleSeedPrompts}
        isProUnlocked={true}
      />

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <Header
          currentNav={currentNav}
          folders={folders}
          tags={tags}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          syncStatus={syncStatus}
          onOpenAddModal={() => handleOpenCreateNote()}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onOpenSettings={() => setIsSettingsModalOpen(true)}
          isProUnlocked={true}
        />

        {/* ROUTE SKELETON LOADING OR ACTIVE VIEW */}
        {isRouteLoading ? (
          <RouteSkeleton
            type={
              currentNav === 'calendar'
                ? 'calendar'
                : currentNav === 'all'
                ? 'folders'
                : 'notes'
            }
          />
        ) : currentNav === 'calendar' ? (
          <CalendarView
            notes={notes}
            folders={folders}
            tags={tags}
            onPin={handleTogglePinNote}
            onArchive={handleToggleArchiveNote}
            onDelete={handleMoveToTrash}
            onEdit={handleOpenEditNote}
            onView={handleOpenViewNote}
            onOpenHistory={handleOpenHistory}
            onAddNewForDate={() => handleOpenCreateNote()}
            deletingNoteIds={deletingNoteIds}
            onDeleteAnimationComplete={handleDeleteAnimationComplete}
            reducedMotion={profile?.preferences?.reducedMotion}
          />
        ) : (
          <>
            {/* SECTION 1: RECENT FOLDERS */}
            {currentNav === 'all' && !searchQuery && (
              <section className="mb-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                  <h3 className="text-2xl font-black uppercase tracking-tight flex items-center space-x-2">
                    <span>{t.common.folders}</span>
                  </h3>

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
                        {tab === 'All' ? t.common.all : tab === 'Todays' ? t.common.todays : tab === 'This Week' ? t.common.thisWeek : t.common.thisMonth}
                      </button>
                    ))}
                  </div>
                </div>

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
                            title={t.common.delete}
                          >
                            <Trash2 className="w-3.5 h-3.5 stroke-[2.5]" />
                          </button>
                        </div>

                        <div>
                          <h4 className="font-extrabold text-xl text-black leading-tight mb-1 truncate">
                            {folder.name}
                          </h4>
                          <p className="text-xs font-black text-black/70 uppercase">
                            {count} {t.common.allNotes.toLowerCase()}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  <button
                    onClick={() => {
                      setEditingFolder(null);
                      setIsFolderModalOpen(true);
                    }}
                    className="p-5 rounded-3xl border-4 border-dashed border-black bg-white/70 hover:bg-white shadow-[4px_4px_0px_0px_#000] hover:-translate-y-1 transition-all flex flex-col items-center justify-center min-h-[140px] group cursor-pointer"
                  >
                    <div className="w-11 h-11 bg-yellow-300 border-3 border-black rounded-2xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      <FolderPlus className="w-5 h-5 text-black stroke-[2.5]" />
                    </div>
                    <span className="font-black text-sm uppercase">{t.common.newFolder}</span>
                  </button>
                </div>
              </section>
            )}

            {/* SECTION 2: NOTES SECTION */}
            <section>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-3">
                <div className="flex items-center space-x-2">
                  <h3 className="text-2xl font-black uppercase tracking-tight">
                    {currentNav === 'trash' ? t.common.trash : currentNav === 'archive' ? t.common.archive : t.common.allNotes}
                  </h3>
                  <span className="text-xs font-black bg-black text-white px-2 py-0.5 rounded-md">
                    {filteredNotes.length}
                  </span>
                </div>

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
                          {tab === 'All' ? t.common.all : tab === 'Todays' ? t.common.todays : tab === 'This Week' ? t.common.thisWeek : t.common.thisMonth}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* AI PROMPTS DIRECTORY BANNER */}
              {currentNav === 'f_prompts' && (
                <div className="mb-6 p-4 md:p-5 bg-[#FFDE59] border-4 border-black rounded-3xl shadow-[5px_5px_0px_0px_#000] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-11 h-11 bg-white border-3 border-black rounded-2xl flex items-center justify-center font-black text-xl shadow-[2px_2px_0px_0px_#000] rotate-[-4deg] shrink-0">
                      🤖
                    </div>
                    <div>
                      <h4 className="font-black text-base uppercase leading-tight text-black">
                        Guia Completo de Prompts para Recriação em IA
                      </h4>
                      <p className="text-xs font-bold text-black/80 mt-0.5">
                        Copie os prompts estruturados abaixo para recriar este app do zero no Claude 3.7, Cursor, ChatGPT ou qualquer outra IA!
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleSeedPrompts}
                    className="px-3.5 py-1.5 bg-white hover:bg-orange-100 border-3 border-black rounded-xl font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 transition-all cursor-pointer shrink-0"
                  >
                    Restaurar Prompts
                  </button>
                </div>
              )}

              {/* EMPTY STATE */}
              {filteredNotes.length === 0 && (
                <div className="bg-white border-4 border-black rounded-3xl p-10 md:p-14 text-center shadow-[6px_6px_0px_0px_#000] my-6 animate-pop">
                  <div className="w-20 h-20 bg-yellow-300 border-4 border-black rounded-3xl mx-auto flex items-center justify-center mb-4 rotate-3 shadow-[4px_4px_0px_0px_#000]">
                    <FileText className="w-10 h-10 stroke-[2.5]" />
                  </div>
                  <h4 className="text-2xl font-black uppercase mb-2">
                    {currentNav === 'trash' ? t.emptyState.trashEmpty : currentNav === 'archive' ? t.emptyState.archiveEmpty : t.emptyState.noNotes}
                  </h4>
                  <p className="font-bold text-gray-500 max-w-md mx-auto mb-6 text-sm">
                    {t.emptyState.noNotesDesc}
                  </p>

                  {currentNav === 'f_prompts' ? (
                    <CustomButton
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={handleSeedPrompts}
                      icon={<span className="text-base">🤖</span>}
                    >
                      Carregar Prompts de IA
                    </CustomButton>
                  ) : currentNav !== 'trash' && (
                    <CustomButton
                      type="button"
                      variant="primary"
                      size="md"
                      onClick={() => handleOpenCreateNote()}
                      icon={<Plus className="w-4 h-4 stroke-[3]" />}
                    >
                      {t.emptyState.createFirst}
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
                      {t.common.pinned} ({pinnedNotes.length})
                    </span>
                  </div>
                  <div ref={cardsContainerRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {pinnedNotes.map((note) => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        folderName={folders.find((f) => f.id === note.folderId)?.name}
                        allTags={tags}
                        onPin={handleTogglePinNote}
                        onArchive={handleToggleArchiveNote}
                        onDelete={handleMoveToTrash}
                        onEdit={handleOpenEditNote}
                        onView={handleOpenViewNote}
                        onOpenHistory={handleOpenHistory}
                        bgColor={getBgColorClass(note.color)}
                        isDeleting={deletingNoteIds.includes(note.id)}
                        onDeleteAnimationComplete={handleDeleteAnimationComplete}
                        isJustSaved={justSavedNoteId === note.id}
                        reducedMotion={profile?.preferences?.reducedMotion}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* OTHER NOTES GRID */}
              {(unpinnedNotes.length > 0 || currentNav === 'trash' || currentNav === 'archive') && (
                <div>
                  {pinnedNotes.length > 0 && unpinnedNotes.length > 0 && (
                    <div className="flex items-center space-x-2 mb-3.5">
                      <FileText className="w-4 h-4 stroke-[2.5]" />
                      <span className="text-xs font-black uppercase tracking-wider text-black">
                        {t.common.otherNotes} ({unpinnedNotes.length})
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {currentNav !== 'trash' && currentNav !== 'archive' && (
                      <button
                        onClick={() => handleOpenCreateNote()}
                        className="p-6 rounded-3xl border-4 border-dashed border-black bg-white/70 hover:bg-white shadow-[5px_5px_0px_0px_#000] hover:-translate-y-1 transition-all flex flex-col items-center justify-center min-h-[220px] group text-center cursor-pointer"
                      >
                        <div className="w-12 h-12 bg-[#FF91A4] border-3 border-black rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-[2px_2px_0px_0px_#000]">
                          <Plus className="w-6 h-6 text-black stroke-[3]" />
                        </div>
                        <span className="font-black text-base uppercase">{t.common.addNote}</span>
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
                        allTags={tags}
                        onPin={handleTogglePinNote}
                        onArchive={handleToggleArchiveNote}
                        onDelete={handleMoveToTrash}
                        onRestore={handleRestoreFromTrash}
                        onPermanentDelete={handlePermanentDelete}
                        onEdit={handleOpenEditNote}
                        onView={handleOpenViewNote}
                        onOpenHistory={handleOpenHistory}
                        bgColor={getBgColorClass(note.color)}
                        isTrashView={currentNav === 'trash'}
                        isDeleting={deletingNoteIds.includes(note.id)}
                        onDeleteAnimationComplete={handleDeleteAnimationComplete}
                        isJustSaved={justSavedNoteId === note.id}
                        reducedMotion={profile?.preferences?.reducedMotion}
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
        tags={tags}
        initialNote={editingNote}
        defaultFolderId={defaultFolderForNewNote}
        onOpenHistory={() => {
          if (editingNote) {
            setIsNoteModalOpen(false);
            handleOpenHistory(editingNote);
          }
        }}
        onSaveAsTemplate={handleSaveAsTemplate}
        onOpenTemplates={() => setIsTemplatesModalOpen(true)}
        reducedMotion={profile?.preferences?.reducedMotion}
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
        allTags={tags}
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
        onOpenHistory={handleOpenHistory}
      />

      {/* AUTH MODAL */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {/* MIGRATION MODAL */}
      <MigrationModal
        isOpen={isMigrationModalOpen}
        onClose={() => setIsMigrationModalOpen(false)}
        onMigrate={handleConfirmMigration}
        reducedMotion={profile?.preferences?.reducedMotion}
      />

      {/* TAGS MODAL */}
      <TagsModal
        isOpen={isTagsModalOpen}
        onClose={() => setIsTagsModalOpen(false)}
        tags={tags}
        onSaveTag={handleSaveTag}
        onDeleteTag={handleDeleteTag}
        reducedMotion={profile?.preferences?.reducedMotion}
      />

      {/* TEMPLATES MODAL */}
      <TemplatesModal
        isOpen={isTemplatesModalOpen}
        onClose={() => {
          setIsTemplatesModalOpen(false);
          if (location.pathname === '/templates') {
            navigate(currentPrimaryPathRef.current || '/notes', { replace: true });
          }
        }}
        customTemplates={customTemplates}
        onSelectTemplate={handleSelectTemplate}
        reducedMotion={profile?.preferences?.reducedMotion}
      />

      {/* VERSION HISTORY MODAL */}
      <VersionHistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => {
          setIsHistoryModalOpen(false);
          setHistoryNote(null);
        }}
        noteTitle={historyNote?.title || ''}
        versions={noteVersions}
        onRestoreVersion={handleRestoreVersion}
        reducedMotion={profile?.preferences?.reducedMotion}
      />

      {/* SETTINGS MODAL */}
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => {
          setIsSettingsModalOpen(false);
          if (location.pathname === '/settings') {
            navigate(currentPrimaryPathRef.current || '/notes', { replace: true });
          }
        }}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        reducedMotion={profile?.preferences?.reducedMotion}
      />

      {/* BACKUP & EXPORT MODAL */}
      <ExportImportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        notes={notes}
        folders={folders}
        onImportData={async (importedNotes, importedFolders) => {
          for (const f of importedFolders) {
            await repository.saveFolder(f);
          }
          for (const n of importedNotes) {
            await repository.saveNote(n);
          }
          showToast('Backup importado com sucesso! 🎉');
        }}
        onShowToast={showToast}
      />

      {/* PRO SUPERPOWERS MODAL */}
      <ProModal
        isOpen={isProModalOpen}
        onClose={() => {
          setIsProModalOpen(false);
          if (location.pathname === '/pro') {
            navigate(currentPrimaryPathRef.current || '/notes', { replace: true });
          }
        }}
        isProUnlocked={true}
        onTogglePro={() => showToast('🎉 Pro Perks ativados!')}
      />
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isGuest, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F0EA] flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          <RouteSkeleton type="notes" message="Carregando notas sincronizadas..." showHeaderMock={true} />
        </div>
      </div>
    );
  }

  if (!user && !isGuest) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <I18nProvider>
        <Routes>
          <Route path="/login" element={<AuthPage />} />
          <Route path="/criarconta" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage />} />
          <Route path="/esquecisenha" element={<AuthPage />} />
          <Route path="/forgot-password" element={<AuthPage />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <NotesPlusWorkspace />
              </ProtectedRoute>
            }
          />
        </Routes>
      </I18nProvider>
    </AuthProvider>
  );
}
