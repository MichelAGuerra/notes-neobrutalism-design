export type ColorId = 'yellow' | 'pink' | 'cyan' | 'green' | 'purple' | 'orange';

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
}

export interface Note {
  id: string;
  folderId: string;
  title: string;
  content: string;
  color: ColorId;
  isPinned: boolean;
  isArchived: boolean;
  isTrashed: boolean;
  tags?: string[];
  date: string;
  time: string;
  createdAt: string;
}

export type NavView = 'all' | 'calendar' | 'archive' | 'trash' | string; // string can be a folderId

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
