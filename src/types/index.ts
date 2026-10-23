export type ColorId = 'yellow' | 'pink' | 'cyan' | 'green' | 'purple' | 'orange';

export type LanguageCode = 'pt-BR' | 'en' | 'es';

export interface ColorPaletteItem {
  id: ColorId;
  bg: string;
  border: string;
  name: string;
  hex: string;
}

export interface Folder {
  id: string;
  name: string;
  color: ColorId;
  createdAt: string;
  updatedAt?: string;
}

export type NoteState = 'active' | 'archived' | 'trashed';

export interface Note {
  id: string;
  folderId: string;
  title: string;
  content: string;
  searchableText?: string;
  color: ColorId;
  isPinned: boolean;
  state: NoteState;
  // Legacy compatibility fields
  isArchived?: boolean;
  isTrashed?: boolean;
  tagIds: string[];
  tags?: string[]; // Legacy tags support
  version: number;
  date: string;
  time: string;
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  id: string;
  name: string;
  color: ColorId;
  createdAt: string;
}

export interface Template {
  id: string;
  name: string;
  content: string;
  category: string;
  isCustom: boolean;
  createdAt: string;
}

export interface NoteVersion {
  id: string;
  version: number;
  title: string;
  content: string;
  createdAt: string;
}

export interface UserPreferences {
  theme: string;
  language: LanguageCode;
  reducedMotion: boolean;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  photoURL?: string;
  preferences: UserPreferences;
  updatedAt: string;
}

export type SyncStatus = 'synced' | 'syncing' | 'offline' | 'local';

export type NavView = 'all' | 'calendar' | 'archive' | 'trash' | string; // string can be a folderId or tagId

export type TimeFilter = 'All' | 'Todays' | 'This Week' | 'This Month';

export interface ToastMessage {
  id: string;
  text: string;
  type?: 'success' | 'info' | 'warning' | 'error';
  icon?: string;
}

export interface ConfirmDialogState {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'primary';
  onConfirm: () => void;
}
