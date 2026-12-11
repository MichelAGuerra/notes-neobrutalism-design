import { 
  collection, 
  doc, 
  onSnapshot, 
  setDoc, 
  deleteDoc, 
  getDoc, 
  getDocs, 
  query, 
  orderBy, 
  limit, 
  serverTimestamp,
  writeBatch
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Note, Folder, Tag, Template, NoteVersion, NoteState } from '../types';
import { INITIAL_FOLDERS, INITIAL_NOTES } from '../constants/theme';

export interface NotesRepository {
  subscribeNotes(callback: (notes: Note[], hasPendingWrites: boolean) => void): () => void;
  subscribeFolders(callback: (folders: Folder[]) => void): () => void;
  subscribeTags(callback: (tags: Tag[]) => void): () => void;
  subscribeTemplates(callback: (templates: Template[]) => void): () => void;

  saveNote(noteData: Partial<Note> & { id?: string }, createSnapshot?: boolean): Promise<Note>;
  deleteNote(noteId: string, permanent?: boolean): Promise<void>;

  saveFolder(folderData: Partial<Folder> & { id?: string }): Promise<Folder>;
  deleteFolder(folderId: string): Promise<void>;

  saveTag(tagData: Partial<Tag> & { id?: string }): Promise<Tag>;
  deleteTag(tagId: string): Promise<void>;

  saveTemplate(templateData: Partial<Template> & { id?: string }): Promise<Template>;
  deleteTemplate(templateId: string): Promise<void>;

  getNoteVersions(noteId: string): Promise<NoteVersion[]>;
  restoreNoteVersion(noteId: string, versionSnapshot: NoteVersion): Promise<void>;

  hasLegacyData(): boolean;
  migrateLegacyData(conflictPrefix: string): Promise<{ importedNotes: number; importedFolders: number }>;
  seedPromptNotes(): Promise<{ importedNotes: number }>;
}

/**
 * FIRESTORE IMPLEMENTATION (Authenticated Mode)
 */
export class FirestoreNotesRepository implements NotesRepository {
  private userId: string;

  constructor(userId: string) {
    this.userId = userId;
  }

  private notesPath() {
    return `users/${this.userId}/notes`;
  }

  private foldersPath() {
    return `users/${this.userId}/folders`;
  }

  private tagsPath() {
    return `users/${this.userId}/tags`;
  }

  private templatesPath() {
    return `users/${this.userId}/templates`;
  }

  private versionsPath(noteId: string) {
    return `users/${this.userId}/notes/${noteId}/versions`;
  }

  subscribeNotes(callback: (notes: Note[], hasPendingWrites: boolean) => void): () => void {
    const q = query(collection(db, this.notesPath()));
    return onSnapshot(
      q,
      (snapshot) => {
        const notes: Note[] = [];
        snapshot.forEach((d) => {
          const data = d.data();
          const isNotePinned = data.pinned !== undefined ? !!data.pinned : (data.isPinned !== undefined ? !!data.isPinned : false);
          notes.push({
            id: d.id,
            folderId: data.folderId || '',
            title: data.title || '',
            content: data.content || '',
            searchableText: data.searchableText || '',
            color: data.color || 'yellow',
            isPinned: isNotePinned,
            state: (data.state as NoteState) || (data.isTrashed ? 'trashed' : data.isArchived ? 'archived' : 'active'),
            isArchived: data.state === 'archived' || !!data.isArchived,
            isTrashed: data.state === 'trashed' || !!data.isTrashed,
            tagIds: Array.isArray(data.tagIds) ? data.tagIds : [],
            tags: Array.isArray(data.tags) ? data.tags : [],
            version: data.version || 1,
            date: data.date || '',
            time: data.time || '',
            createdAt: data.createdAt || new Date().toISOString(),
            updatedAt: data.updatedAt || new Date().toISOString(),
          });
        });
        callback(notes, snapshot.metadata.hasPendingWrites);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, this.notesPath());
      }
    );
  }

  subscribeFolders(callback: (folders: Folder[]) => void): () => void {
    const q = query(collection(db, this.foldersPath()));
    return onSnapshot(
      q,
      (snapshot) => {
        const folders: Folder[] = [];
        snapshot.forEach((d) => {
          const data = d.data();
          folders.push({
            id: d.id,
            name: data.name || '',
            color: data.color || 'cyan',
            createdAt: data.createdAt || new Date().toISOString(),
            updatedAt: data.updatedAt,
          });
        });
        callback(folders);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, this.foldersPath());
      }
    );
  }

  subscribeTags(callback: (tags: Tag[]) => void): () => void {
    const q = query(collection(db, this.tagsPath()));
    return onSnapshot(
      q,
      (snapshot) => {
        const tags: Tag[] = [];
        snapshot.forEach((d) => {
          const data = d.data();
          tags.push({
            id: d.id,
            name: data.name || '',
            color: data.color || 'yellow',
            createdAt: data.createdAt || new Date().toISOString(),
          });
        });
        callback(tags);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, this.tagsPath());
      }
    );
  }

  subscribeTemplates(callback: (templates: Template[]) => void): () => void {
    const q = query(collection(db, this.templatesPath()));
    return onSnapshot(
      q,
      (snapshot) => {
        const templates: Template[] = [];
        snapshot.forEach((d) => {
          const data = d.data();
          templates.push({
            id: d.id,
            name: data.name || '',
            content: data.content || '',
            category: data.category || 'Custom',
            isCustom: true,
            createdAt: data.createdAt || new Date().toISOString(),
          });
        });
        callback(templates);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, this.templatesPath());
      }
    );
  }

  async saveNote(noteData: Partial<Note> & { id?: string }, createSnapshot = false): Promise<Note> {
    const noteId = noteData.id || 'n_' + Date.now();
    const noteRef = doc(db, this.notesPath(), noteId);

    // Fetch existing document to check for version concurrency & preserve existing fields
    let currentVersion = 1;
    let existingDocData: any = null;

    try {
      const snap = await getDoc(noteRef);
      if (snap.exists()) {
        existingDocData = snap.data();
        currentVersion = createSnapshot ? ((existingDocData.version || 1) + 1) : (existingDocData.version || 1);
      }
    } catch (e) {
      // Offline read from cache
    }

    const now = new Date();
    const formattedDate = noteData.date || existingDocData?.date || `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
    const formattedTime = noteData.time || existingDocData?.time || (now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', ' + now.toLocaleDateString('en-US', { weekday: 'long' }));

    const resolvedPinned = noteData.isPinned !== undefined
      ? !!noteData.isPinned
      : (existingDocData?.pinned !== undefined ? !!existingDocData.pinned : (existingDocData?.isPinned !== undefined ? !!existingDocData.isPinned : false));

    const updatedNote: any = {
      id: noteId,
      folderId: noteData.folderId !== undefined ? noteData.folderId : (existingDocData?.folderId || ''),
      title: noteData.title !== undefined ? noteData.title : (existingDocData?.title || 'Untitled Note'),
      content: noteData.content !== undefined ? noteData.content : (existingDocData?.content || ''),
      searchableText: `${noteData.title ?? existingDocData?.title ?? ''} ${noteData.content ?? existingDocData?.content ?? ''}`.toLowerCase(),
      color: noteData.color !== undefined ? noteData.color : (existingDocData?.color || 'yellow'),
      isPinned: resolvedPinned,
      pinned: resolvedPinned,
      state: noteData.state !== undefined ? noteData.state : (existingDocData?.state || 'active'),
      isArchived: (noteData.state ?? existingDocData?.state) === 'archived',
      isTrashed: (noteData.state ?? existingDocData?.state) === 'trashed',
      tagIds: noteData.tagIds !== undefined ? noteData.tagIds : (existingDocData?.tagIds || []),
      tags: noteData.tags !== undefined ? noteData.tags : (existingDocData?.tags || []),
      version: currentVersion,
      date: formattedDate,
      time: formattedTime,
      createdAt: noteData.createdAt || existingDocData?.createdAt || now.toISOString(),
      updatedAt: now.toISOString(),
    };

    try {
      await setDoc(noteRef, updatedNote, { merge: true });

      // Save historical snapshot if requested or significant update
      if (createSnapshot) {
        await this.addVersionSnapshot(noteId, updatedNote.title, updatedNote.content, currentVersion);
      }

      return updatedNote;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${this.notesPath()}/${noteId}`);
      throw error;
    }
  }

  private async addVersionSnapshot(noteId: string, title: string, content: string, version: number) {
    try {
      const versionsCol = collection(db, this.versionsPath(noteId));
      const versionDocRef = doc(versionsCol, `v_${version}_${Date.now()}`);
      await setDoc(versionDocRef, {
        version,
        title,
        content,
        createdAt: new Date().toISOString(),
      });

      // Maintain max 50 versions constraint
      const versionsSnap = await getDocs(query(versionsCol, orderBy('version', 'asc')));
      if (versionsSnap.size > 50) {
        const excess = versionsSnap.size - 50;
        const toDelete = versionsSnap.docs.slice(0, excess);
        for (const docSnap of toDelete) {
          await deleteDoc(docSnap.ref);
        }
      }
    } catch (err) {
      console.warn('Could not record snapshot:', err);
    }
  }

  async deleteNote(noteId: string, permanent = false): Promise<void> {
    const noteRef = doc(db, this.notesPath(), noteId);
    try {
      if (permanent) {
        await deleteDoc(noteRef);
      } else {
        await setDoc(noteRef, { state: 'trashed', isTrashed: true, updatedAt: new Date().toISOString() }, { merge: true });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${this.notesPath()}/${noteId}`);
    }
  }

  async saveFolder(folderData: Partial<Folder> & { id?: string }): Promise<Folder> {
    const folderId = folderData.id || 'f_' + Date.now();
    const folderRef = doc(db, this.foldersPath(), folderId);
    const folder: Folder = {
      id: folderId,
      name: folderData.name || 'New Folder',
      color: folderData.color || 'cyan',
      createdAt: folderData.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      await setDoc(folderRef, folder, { merge: true });
      return folder;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${this.foldersPath()}/${folderId}`);
      throw error;
    }
  }

  async deleteFolder(folderId: string): Promise<void> {
    try {
      await deleteDoc(doc(db, this.foldersPath(), folderId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${this.foldersPath()}/${folderId}`);
    }
  }

  async saveTag(tagData: Partial<Tag> & { id?: string }): Promise<Tag> {
    const tagId = tagData.id || 't_' + Date.now();
    const tagRef = doc(db, this.tagsPath(), tagId);
    const tag: Tag = {
      id: tagId,
      name: tagData.name || 'Tag',
      color: tagData.color || 'yellow',
      createdAt: tagData.createdAt || new Date().toISOString(),
    };

    try {
      await setDoc(tagRef, tag, { merge: true });
      return tag;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${this.tagsPath()}/${tagId}`);
      throw error;
    }
  }

  async deleteTag(tagId: string): Promise<void> {
    try {
      await deleteDoc(doc(db, this.tagsPath(), tagId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${this.tagsPath()}/${tagId}`);
    }
  }

  async saveTemplate(templateData: Partial<Template> & { id?: string }): Promise<Template> {
    const templateId = templateData.id || 'tpl_' + Date.now();
    const templateRef = doc(db, this.templatesPath(), templateId);
    const template: Template = {
      id: templateId,
      name: templateData.name || 'My Template',
      content: templateData.content || '',
      category: templateData.category || 'Custom',
      isCustom: true,
      createdAt: templateData.createdAt || new Date().toISOString(),
    };

    try {
      await setDoc(templateRef, template, { merge: true });
      return template;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `${this.templatesPath()}/${templateId}`);
      throw error;
    }
  }

  async deleteTemplate(templateId: string): Promise<void> {
    try {
      await deleteDoc(doc(db, this.templatesPath(), templateId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${this.templatesPath()}/${templateId}`);
    }
  }

  async getNoteVersions(noteId: string): Promise<NoteVersion[]> {
    try {
      const versionsCol = collection(db, this.versionsPath(noteId));
      const snap = await getDocs(query(versionsCol, orderBy('version', 'desc'), limit(50)));
      return snap.docs.map((d) => ({
        id: d.id,
        version: d.data().version,
        title: d.data().title,
        content: d.data().content,
        createdAt: d.data().createdAt,
      }));
    } catch (err) {
      return [];
    }
  }

  async restoreNoteVersion(noteId: string, versionSnapshot: NoteVersion): Promise<void> {
    await this.saveNote({
      id: noteId,
      title: versionSnapshot.title,
      content: versionSnapshot.content,
    }, true);
  }

  hasLegacyData(): boolean {
    const rawNotes = localStorage.getItem('notes_plus_notes');
    const migratedKey = `notes_plus_migrated_${this.userId}`;
    return !!rawNotes && !localStorage.getItem(migratedKey);
  }

  async migrateLegacyData(conflictPrefix: string): Promise<{ importedNotes: number; importedFolders: number }> {
    const rawNotes = localStorage.getItem('notes_plus_notes');
    const rawFolders = localStorage.getItem('notes_plus_folders');
    let importedNotes = 0;
    let importedFolders = 0;

    const batch = writeBatch(db);

    if (rawFolders) {
      try {
        const foldersList: Folder[] = JSON.parse(rawFolders);
        for (const f of foldersList) {
          const ref = doc(db, this.foldersPath(), f.id);
          batch.set(ref, {
            name: f.name,
            color: f.color || 'cyan',
            createdAt: f.createdAt || new Date().toISOString(),
          }, { merge: true });
          importedFolders++;
        }
      } catch (e) {
        console.error('Error migrating folders:', e);
      }
    }

    if (rawNotes) {
      try {
        const notesList: Note[] = JSON.parse(rawNotes);
        for (const n of notesList) {
          const ref = doc(db, this.notesPath(), n.id);
          batch.set(ref, {
            folderId: n.folderId || '',
            title: n.title,
            content: n.content,
            searchableText: `${n.title} ${n.content}`.toLowerCase(),
            color: n.color || 'yellow',
            pinned: !!n.isPinned,
            state: n.isTrashed ? 'trashed' : n.isArchived ? 'archived' : 'active',
            tagIds: n.tagIds || [],
            tags: n.tags || [],
            version: n.version || 1,
            date: n.date,
            time: n.time,
            createdAt: n.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }, { merge: true });
          importedNotes++;
        }
      } catch (e) {
        console.error('Error migrating notes:', e);
      }
    }

    await batch.commit();
    localStorage.setItem(`notes_plus_migrated_${this.userId}`, 'true');

    return { importedNotes, importedFolders };
  }

  async seedPromptNotes(): Promise<{ importedNotes: number }> {
    const batch = writeBatch(db);
    let importedNotes = 0;

    // Ensure prompt folder
    const promptFolder = INITIAL_FOLDERS.find((f) => f.id === 'f_prompts');
    if (promptFolder) {
      const folderRef = doc(db, this.foldersPath(), promptFolder.id);
      batch.set(folderRef, {
        name: promptFolder.name,
        color: promptFolder.color,
        createdAt: promptFolder.createdAt || new Date().toISOString(),
      }, { merge: true });
    }

    // Ensure prompt tag
    const tagRef = doc(db, this.tagsPath(), 't_prompts');
    batch.set(tagRef, {
      name: 'Prompts IA',
      color: 'orange',
      createdAt: new Date().toISOString(),
    }, { merge: true });

    // Seed prompt notes
    const promptNotes = INITIAL_NOTES.filter((n) => n.id.startsWith('prompt_'));
    for (const n of promptNotes) {
      const ref = doc(db, this.notesPath(), n.id);
      batch.set(ref, {
        folderId: n.folderId,
        title: n.title,
        content: n.content,
        searchableText: `${n.title} ${n.content}`.toLowerCase(),
        color: n.color,
        pinned: !!n.isPinned,
        isPinned: !!n.isPinned,
        state: n.state || 'active',
        tagIds: n.tagIds || ['t_prompts'],
        tags: n.tags || ['Prompts IA'],
        version: n.version || 1,
        date: n.date,
        time: n.time,
        createdAt: n.createdAt,
        updatedAt: n.updatedAt,
      }, { merge: true });
      importedNotes++;
    }

    await batch.commit();
    return { importedNotes };
  }
}

/**
 * LOCALSTORAGE IMPLEMENTATION (Guest / Offline Mode)
 */
export class LocalStorageNotesRepository implements NotesRepository {
  private notesKey = 'notes_plus_notes';
  private foldersKey = 'notes_plus_folders';
  private tagsKey = 'notes_plus_tags';
  private templatesKey = 'notes_plus_templates';
  private versionsKey = 'notes_plus_versions';

  private listeners: {
    notes: ((notes: Note[], hasPendingWrites: boolean) => void)[];
    folders: ((folders: Folder[]) => void)[];
    tags: ((tags: Tag[]) => void)[];
    templates: ((templates: Template[]) => void)[];
  } = {
    notes: [],
    folders: [],
    tags: [],
    templates: [],
  };

  constructor() {
    // Seed initial data if empty
    if (!localStorage.getItem(this.notesKey)) {
      const seededNotes: Note[] = INITIAL_NOTES.map(n => ({
        ...n,
        state: n.isTrashed ? 'trashed' : n.isArchived ? 'archived' : 'active',
        tagIds: n.tagIds || [],
        version: 1,
        updatedAt: n.createdAt,
      }));
      localStorage.setItem(this.notesKey, JSON.stringify(seededNotes));
    } else {
      // Auto-merge prompt notes into existing local storage if missing
      try {
        const raw = localStorage.getItem(this.notesKey);
        const existing: Note[] = raw ? JSON.parse(raw) : [];
        const hasPromptNotes = existing.some(n => n.id.startsWith('prompt_'));
        if (!hasPromptNotes) {
          const promptNotes = INITIAL_NOTES.filter(n => n.id.startsWith('prompt_')).map(n => ({
            ...n,
            state: 'active' as NoteState,
            tagIds: n.tagIds || ['t_prompts'],
            version: 1,
            updatedAt: n.createdAt,
          }));
          const merged = [...promptNotes, ...existing];
          localStorage.setItem(this.notesKey, JSON.stringify(merged));
        }
      } catch (err) {
        console.warn('Error auto-merging prompt notes in local storage', err);
      }
    }

    if (!localStorage.getItem(this.foldersKey)) {
      localStorage.setItem(this.foldersKey, JSON.stringify(INITIAL_FOLDERS));
    } else {
      // Ensure f_prompts folder exists
      try {
        const rawFolders = localStorage.getItem(this.foldersKey);
        const existingFolders: Folder[] = rawFolders ? JSON.parse(rawFolders) : [];
        if (!existingFolders.some(f => f.id === 'f_prompts')) {
          const promptFolder = INITIAL_FOLDERS.find(f => f.id === 'f_prompts');
          if (promptFolder) {
            existingFolders.unshift(promptFolder);
            localStorage.setItem(this.foldersKey, JSON.stringify(existingFolders));
          }
        }
      } catch (err) {
        console.warn('Error auto-merging prompt folder in local storage', err);
      }
    }

    if (!localStorage.getItem(this.tagsKey)) {
      localStorage.setItem(this.tagsKey, JSON.stringify([
        { id: 't_prompts', name: 'Prompts IA', color: 'orange', createdAt: new Date().toISOString() },
        { id: 't1', name: 'Study', color: 'yellow', createdAt: new Date().toISOString() },
        { id: 't2', name: 'Work', color: 'cyan', createdAt: new Date().toISOString() },
        { id: 't3', name: 'Ideas', color: 'pink', createdAt: new Date().toISOString() },
      ]));
    } else {
      // Ensure t_prompts tag exists
      try {
        const rawTags = localStorage.getItem(this.tagsKey);
        const existingTags: Tag[] = rawTags ? JSON.parse(rawTags) : [];
        if (!existingTags.some(t => t.id === 't_prompts')) {
          existingTags.unshift({ id: 't_prompts', name: 'Prompts IA', color: 'orange', createdAt: new Date().toISOString() });
          localStorage.setItem(this.tagsKey, JSON.stringify(existingTags));
        }
      } catch (err) {
        console.warn('Error auto-merging prompt tag in local storage', err);
      }
    }
  }

  private notifyNotes() {
    const raw = localStorage.getItem(this.notesKey);
    const list: Note[] = raw ? JSON.parse(raw) : [];
    this.listeners.notes.forEach((cb) => cb(list, false));
  }

  private notifyFolders() {
    const raw = localStorage.getItem(this.foldersKey);
    const list: Folder[] = raw ? JSON.parse(raw) : [];
    this.listeners.folders.forEach((cb) => cb(list));
  }

  private notifyTags() {
    const raw = localStorage.getItem(this.tagsKey);
    const list: Tag[] = raw ? JSON.parse(raw) : [];
    this.listeners.tags.forEach((cb) => cb(list));
  }

  private notifyTemplates() {
    const raw = localStorage.getItem(this.templatesKey);
    const list: Template[] = raw ? JSON.parse(raw) : [];
    this.listeners.templates.forEach((cb) => cb(list));
  }

  subscribeNotes(callback: (notes: Note[], hasPendingWrites: boolean) => void): () => void {
    this.listeners.notes.push(callback);
    this.notifyNotes();
    return () => {
      this.listeners.notes = this.listeners.notes.filter((cb) => cb !== callback);
    };
  }

  subscribeFolders(callback: (folders: Folder[]) => void): () => void {
    this.listeners.folders.push(callback);
    this.notifyFolders();
    return () => {
      this.listeners.folders = this.listeners.folders.filter((cb) => cb !== callback);
    };
  }

  subscribeTags(callback: (tags: Tag[]) => void): () => void {
    this.listeners.tags.push(callback);
    this.notifyTags();
    return () => {
      this.listeners.tags = this.listeners.tags.filter((cb) => cb !== callback);
    };
  }

  subscribeTemplates(callback: (templates: Template[]) => void): () => void {
    this.listeners.templates.push(callback);
    this.notifyTemplates();
    return () => {
      this.listeners.templates = this.listeners.templates.filter((cb) => cb !== callback);
    };
  }

  async saveNote(noteData: Partial<Note> & { id?: string }, createSnapshot = false): Promise<Note> {
    const raw = localStorage.getItem(this.notesKey);
    let list: Note[] = raw ? JSON.parse(raw) : [];

    const now = new Date();
    const formattedDate = noteData.date || `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
    const formattedTime = noteData.time || (now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', ' + now.toLocaleDateString('en-US', { weekday: 'long' }));

    const existingIndex = list.findIndex((n) => n.id === noteData.id);
    let targetNote: Note;

    if (existingIndex >= 0) {
      const existing = list[existingIndex];
      const resolvedPinned = noteData.isPinned !== undefined ? !!noteData.isPinned : existing.isPinned;
      targetNote = {
        ...existing,
        ...noteData,
        isPinned: resolvedPinned,
        searchableText: `${noteData.title ?? existing.title} ${noteData.content ?? existing.content}`.toLowerCase(),
        version: createSnapshot ? ((existing.version || 1) + 1) : (existing.version || 1),
        date: formattedDate,
        time: formattedTime,
        updatedAt: now.toISOString(),
      };
      list[existingIndex] = targetNote;
    } else {
      targetNote = {
        id: noteData.id || 'n_' + Date.now(),
        folderId: noteData.folderId || '',
        title: noteData.title || 'Untitled Note',
        content: noteData.content || '',
        searchableText: `${noteData.title || ''} ${noteData.content || ''}`.toLowerCase(),
        color: noteData.color || 'yellow',
        isPinned: !!noteData.isPinned,
        state: noteData.state || 'active',
        isArchived: noteData.state === 'archived',
        isTrashed: noteData.state === 'trashed',
        tagIds: noteData.tagIds || [],
        tags: noteData.tags || [],
        version: 1,
        date: formattedDate,
        time: formattedTime,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
      };
      list.unshift(targetNote);
    }

    localStorage.setItem(this.notesKey, JSON.stringify(list));
    this.notifyNotes();

    if (createSnapshot) {
      this.addVersionSnapshot(targetNote.id, targetNote.title, targetNote.content, targetNote.version);
    }

    return targetNote;
  }

  private addVersionSnapshot(noteId: string, title: string, content: string, version: number) {
    const raw = localStorage.getItem(`${this.versionsKey}_${noteId}`);
    let list: NoteVersion[] = raw ? JSON.parse(raw) : [];
    list.unshift({
      id: `v_${version}_${Date.now()}`,
      version,
      title,
      content,
      createdAt: new Date().toISOString(),
    });
    if (list.length > 50) list = list.slice(0, 50);
    localStorage.setItem(`${this.versionsKey}_${noteId}`, JSON.stringify(list));
  }

  async deleteNote(noteId: string, permanent = false): Promise<void> {
    const raw = localStorage.getItem(this.notesKey);
    let list: Note[] = raw ? JSON.parse(raw) : [];
    if (permanent) {
      list = list.filter((n) => n.id !== noteId);
    } else {
      list = list.map((n) => (n.id === noteId ? { ...n, state: 'trashed' as NoteState, isTrashed: true } : n));
    }
    localStorage.setItem(this.notesKey, JSON.stringify(list));
    this.notifyNotes();
  }

  async saveFolder(folderData: Partial<Folder> & { id?: string }): Promise<Folder> {
    const raw = localStorage.getItem(this.foldersKey);
    let list: Folder[] = raw ? JSON.parse(raw) : [];

    const existingIndex = list.findIndex((f) => f.id === folderData.id);
    let targetFolder: Folder;

    if (existingIndex >= 0) {
      targetFolder = {
        ...list[existingIndex],
        ...folderData,
        updatedAt: new Date().toISOString(),
      } as Folder;
      list[existingIndex] = targetFolder;
    } else {
      targetFolder = {
        id: folderData.id || 'f_' + Date.now(),
        name: folderData.name || 'New Folder',
        color: folderData.color || 'cyan',
        createdAt: new Date().toISOString(),
      };
      list.push(targetFolder);
    }

    localStorage.setItem(this.foldersKey, JSON.stringify(list));
    this.notifyFolders();
    return targetFolder;
  }

  async deleteFolder(folderId: string): Promise<void> {
    const raw = localStorage.getItem(this.foldersKey);
    let list: Folder[] = raw ? JSON.parse(raw) : [];
    list = list.filter((f) => f.id !== folderId);
    localStorage.setItem(this.foldersKey, JSON.stringify(list));
    this.notifyFolders();
  }

  async saveTag(tagData: Partial<Tag> & { id?: string }): Promise<Tag> {
    const raw = localStorage.getItem(this.tagsKey);
    let list: Tag[] = raw ? JSON.parse(raw) : [];

    const existingIndex = list.findIndex((t) => t.id === tagData.id);
    let targetTag: Tag;

    if (existingIndex >= 0) {
      targetTag = {
        ...list[existingIndex],
        ...tagData,
      } as Tag;
      list[existingIndex] = targetTag;
    } else {
      targetTag = {
        id: tagData.id || 't_' + Date.now(),
        name: tagData.name || 'Tag',
        color: tagData.color || 'yellow',
        createdAt: new Date().toISOString(),
      };
      list.push(targetTag);
    }

    localStorage.setItem(this.tagsKey, JSON.stringify(list));
    this.notifyTags();
    return targetTag;
  }

  async deleteTag(tagId: string): Promise<void> {
    const raw = localStorage.getItem(this.tagsKey);
    let list: Tag[] = raw ? JSON.parse(raw) : [];
    list = list.filter((t) => t.id !== tagId);
    localStorage.setItem(this.tagsKey, JSON.stringify(list));
    this.notifyTags();
  }

  async saveTemplate(templateData: Partial<Template> & { id?: string }): Promise<Template> {
    const raw = localStorage.getItem(this.templatesKey);
    let list: Template[] = raw ? JSON.parse(raw) : [];

    const targetTemplate: Template = {
      id: templateData.id || 'tpl_' + Date.now(),
      name: templateData.name || 'Custom Template',
      content: templateData.content || '',
      category: templateData.category || 'Custom',
      isCustom: true,
      createdAt: new Date().toISOString(),
    };

    list.push(targetTemplate);
    localStorage.setItem(this.templatesKey, JSON.stringify(list));
    this.notifyTemplates();
    return targetTemplate;
  }

  async deleteTemplate(templateId: string): Promise<void> {
    const raw = localStorage.getItem(this.templatesKey);
    let list: Template[] = raw ? JSON.parse(raw) : [];
    list = list.filter((tpl) => tpl.id !== templateId);
    localStorage.setItem(this.templatesKey, JSON.stringify(list));
    this.notifyTemplates();
  }

  async getNoteVersions(noteId: string): Promise<NoteVersion[]> {
    const raw = localStorage.getItem(`${this.versionsKey}_${noteId}`);
    return raw ? JSON.parse(raw) : [];
  }

  async restoreNoteVersion(noteId: string, versionSnapshot: NoteVersion): Promise<void> {
    await this.saveNote({
      id: noteId,
      title: versionSnapshot.title,
      content: versionSnapshot.content,
    }, true);
  }

  hasLegacyData(): boolean {
    return false;
  }

  async migrateLegacyData(): Promise<{ importedNotes: number; importedFolders: number }> {
    return { importedNotes: 0, importedFolders: 0 };
  }

  async seedPromptNotes(): Promise<{ importedNotes: number }> {
    // 1. Folder
    const rawFolders = localStorage.getItem(this.foldersKey);
    let folders: Folder[] = rawFolders ? JSON.parse(rawFolders) : [];
    if (!folders.some((f) => f.id === 'f_prompts')) {
      const promptFolder = INITIAL_FOLDERS.find((f) => f.id === 'f_prompts');
      if (promptFolder) folders.unshift(promptFolder);
      localStorage.setItem(this.foldersKey, JSON.stringify(folders));
      this.notifyFolders();
    }

    // 2. Tag
    const rawTags = localStorage.getItem(this.tagsKey);
    let tags: Tag[] = rawTags ? JSON.parse(rawTags) : [];
    if (!tags.some((t) => t.id === 't_prompts')) {
      tags.unshift({ id: 't_prompts', name: 'Prompts IA', color: 'orange', createdAt: new Date().toISOString() });
      localStorage.setItem(this.tagsKey, JSON.stringify(tags));
      this.notifyTags();
    }

    // 3. Notes
    const rawNotes = localStorage.getItem(this.notesKey);
    let notes: Note[] = rawNotes ? JSON.parse(rawNotes) : [];
    const promptNotes = INITIAL_NOTES.filter((n) => n.id.startsWith('prompt_'));
    let importedNotes = 0;

    for (const pn of promptNotes) {
      const existingIdx = notes.findIndex((n) => n.id === pn.id);
      if (existingIdx >= 0) {
        notes[existingIdx] = { ...pn };
      } else {
        notes.unshift({ ...pn });
      }
      importedNotes++;
    }

    localStorage.setItem(this.notesKey, JSON.stringify(notes));
    this.notifyNotes();

    return { importedNotes };
  }
}
