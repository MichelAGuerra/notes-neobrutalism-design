import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Plus, Folder, FileText, Trash2, Archive, Calendar, 
  Smile, ArrowUpRight, Download, Tag as TagIcon, BookOpen, Settings, RotateCcw, Sparkles, LogOut
} from 'lucide-react';
import { Folder as FolderType, Tag, NavView } from '../../types';
import { getBgColorClass } from '../../constants/theme';
import { useI18n } from '../../contexts/I18nContext';
import { useAuth } from '../../contexts/AuthContext';

export interface SidebarProps {
  currentNav: NavView;
  setCurrentNav: (nav: NavView) => void;
  folders: FolderType[];
  tags: Tag[];
  notesCount: {
    active: number;
    archive: number;
    trash: number;
  };
  getFolderNoteCount: (folderId: string) => number;
  getTagNoteCount: (tagId: string) => number;
  onOpenAddModal: (type?: 'note' | 'folder') => void;
  onRequestDeleteFolder: (folder: FolderType, e: React.MouseEvent) => void;
  onOpenTagsModal: () => void;
  onOpenTemplatesModal: () => void;
  onOpenSettingsModal: () => void;
  onOpenProModal: () => void;
  onOpenExportModal: () => void;
  onSeedPrompts?: () => void;
  isProUnlocked: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentNav,
  setCurrentNav,
  folders,
  tags,
  notesCount,
  getFolderNoteCount,
  getTagNoteCount,
  onOpenAddModal,
  onRequestDeleteFolder,
  onOpenTagsModal,
  onOpenTemplatesModal,
  onOpenSettingsModal,
  onOpenProModal,
  onOpenExportModal,
  onSeedPrompts,
  isProUnlocked,
}) => {
  const { t } = useI18n();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (path: string, navId: NavView) => {
    setCurrentNav(navId);
    navigate(path);
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <aside className="w-full md:w-68 lg:w-72 bg-white border-b-4 md:border-b-0 md:border-r-4 border-black p-5 flex flex-col justify-between shrink-0 shadow-[4px_0px_0px_0px_rgba(0,0,0,0.05)]">
      <div>
        {/* LOGO */}
        <div 
          onClick={() => handleNavigate('/notes', 'all')}
          className="flex items-center space-x-3 mb-6 cursor-pointer group select-none"
        >
          <div className="w-12 h-12 bg-[#FF91A4] border-4 border-black rounded-2xl shadow-[3px_3px_0px_0px_#000] flex items-center justify-center font-black text-xl rotate-[-3deg] group-hover:rotate-0 transition-transform">
            N+
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h1 className="text-2xl font-black tracking-tight leading-none uppercase">
                {t.common.appName}
              </h1>
              {isProUnlocked && (
                <span className="text-[10px] font-black bg-yellow-300 border-2 border-black px-1.5 py-0.2 rounded-md uppercase">
                  PRO
                </span>
              )}
            </div>
            <span className="text-[11px] font-black text-gray-500 tracking-wider uppercase">
              {t.common.edition}
            </span>
          </div>
        </div>

        {/* ADD NEW BUTTON */}
        <button
          onClick={() => onOpenAddModal('note')}
          className="w-full bg-[#FFDE59] hover:bg-[#ffe575] text-black border-4 border-black rounded-2xl py-3 px-4 font-black flex items-center justify-center space-x-2.5 shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none hover:-translate-y-0.5 transition-all mb-6 group cursor-pointer"
        >
          <div className="bg-black text-white p-1 rounded-lg group-hover:rotate-90 transition-transform">
            <Plus className="w-4 h-4 stroke-[3]" />
          </div>
          <span className="text-base tracking-wide uppercase">{t.common.addNote}</span>
        </button>

        {/* NAVIGATION LINKS */}
        <nav className="space-y-1.5">
          <button
            onClick={() => handleNavigate('/notes', 'all')}
            className={`w-full flex items-center justify-between p-2.5 rounded-2xl border-3 font-black text-xs md:text-sm transition-all cursor-pointer ${
              currentNav === 'all' || location.pathname === '/' || location.pathname === '/notes'
                ? 'bg-[#70D6FF] border-black shadow-[3px_3px_0px_0px_#000] translate-x-0.5'
                : 'bg-transparent border-transparent hover:border-black hover:bg-gray-100 hover:shadow-[2px_2px_0px_0px_#000]'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <FileText className="w-4 h-4 stroke-[2.5]" />
              <span>{t.common.allNotes}</span>
            </div>
            <span className="bg-black text-white px-2 py-0.5 rounded-lg text-xs font-black">
              {notesCount.active}
            </span>
          </button>

          <button
            onClick={() => handleNavigate('/calendar', 'calendar')}
            className={`w-full flex items-center justify-between p-2.5 rounded-2xl border-3 font-black text-xs md:text-sm transition-all cursor-pointer ${
              currentNav === 'calendar' || location.pathname === '/calendar'
                ? 'bg-[#C77DFF] border-black shadow-[3px_3px_0px_0px_#000] translate-x-0.5'
                : 'bg-transparent border-transparent hover:border-black hover:bg-gray-100 hover:shadow-[2px_2px_0px_0px_#000]'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <Calendar className="w-4 h-4 stroke-[2.5]" />
              <span>{t.common.calendarView}</span>
            </div>
          </button>

          <button
            onClick={() => handleNavigate('/archive', 'archive')}
            className={`w-full flex items-center justify-between p-2.5 rounded-2xl border-3 font-black text-xs md:text-sm transition-all cursor-pointer ${
              currentNav === 'archive' || location.pathname === '/archive'
                ? 'bg-[#8AC926] border-black shadow-[3px_3px_0px_0px_#000] translate-x-0.5'
                : 'bg-transparent border-transparent hover:border-black hover:bg-gray-100 hover:shadow-[2px_2px_0px_0px_#000]'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <Archive className="w-4 h-4 stroke-[2.5]" />
              <span>{t.common.archive}</span>
            </div>
            <span className="bg-black text-white px-2 py-0.5 rounded-lg text-xs font-black">
              {notesCount.archive}
            </span>
          </button>

          <button
            onClick={() => handleNavigate('/trash', 'trash')}
            className={`w-full flex items-center justify-between p-2.5 rounded-2xl border-3 font-black text-xs md:text-sm transition-all cursor-pointer ${
              currentNav === 'trash' || location.pathname === '/trash'
                ? 'bg-[#FF91A4] border-black shadow-[3px_3px_0px_0px_#000] translate-x-0.5'
                : 'bg-transparent border-transparent hover:border-black hover:bg-gray-100 hover:shadow-[2px_2px_0px_0px_#000]'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <Trash2 className="w-4 h-4 stroke-[2.5]" />
              <span>{t.common.trash}</span>
            </div>
            <span className="bg-black text-white px-2 py-0.5 rounded-lg text-xs font-black">
              {notesCount.trash}
            </span>
          </button>
        </nav>

        {/* AI PROMPTS DIRECT TRIGGER */}
        <div className="mt-3">
          <div className="flex items-center space-x-1">
            <button
              type="button"
              onClick={() => handleNavigate('/folder/f_prompts', 'f_prompts')}
              className={`flex-1 flex items-center justify-between p-2 rounded-xl border-2 border-black font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 transition-all cursor-pointer ${
                currentNav === 'f_prompts' || location.pathname === '/folder/f_prompts'
                  ? 'bg-[#FF9F1C] text-black shadow-[3px_3px_0px_0px_#000]'
                  : 'bg-orange-100 hover:bg-orange-200 text-black'
              }`}
            >
              <div className="flex items-center space-x-2 truncate">
                <span className="text-sm">🤖</span>
                <span className="truncate">Prompts de IA</span>
              </div>
              <span className="bg-black text-white text-[10px] px-1.5 py-0.5 rounded-md shrink-0">
                {getFolderNoteCount('f_prompts')}
              </span>
            </button>

            {onSeedPrompts && (
              <button
                type="button"
                onClick={onSeedPrompts}
                className="p-2 rounded-xl border-2 border-black bg-white hover:bg-yellow-200 text-black shadow-[2px_2px_0px_0px_#000] active:scale-95 transition-all cursor-pointer shrink-0"
                title="Recarregar Prompts de IA no app"
              >
                <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            )}
          </div>
        </div>

        {/* TEMPLATES TRIGGER */}
        <div className="mt-2.5">
          <button
            type="button"
            onClick={() => {
              onOpenTemplatesModal();
              navigate('/templates');
            }}
            className={`w-full flex items-center space-x-2.5 p-2 rounded-xl border-2 border-black font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 transition-all cursor-pointer ${
              location.pathname === '/templates'
                ? 'bg-yellow-300'
                : 'bg-yellow-100 hover:bg-yellow-200'
            }`}
          >
            <BookOpen className="w-4 h-4 text-black stroke-[2.5]" />
            <span>{t.templates.modalTitle}</span>
          </button>
        </div>

        {/* FOLDERS SECTION */}
        <div className="mt-5">
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="text-[11px] font-black text-gray-500 uppercase tracking-wider">
              {t.common.folders}
            </span>
            <button 
              onClick={() => onOpenAddModal('folder')}
              className="p-1 hover:bg-yellow-200 rounded-lg border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000] active:scale-95 transition-all cursor-pointer"
              title={t.common.newFolder}
            >
              <Plus className="w-3 h-3 stroke-[3]" />
            </button>
          </div>

          <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
            {folders.length === 0 ? (
              <p className="text-[11px] font-bold text-gray-400 italic py-1 text-center">Nenhuma pasta</p>
            ) : (
              folders.map((f) => {
                const count = getFolderNoteCount(f.id);
                const isSelected = currentNav === f.id || location.pathname === `/folder/${f.id}`;
                return (
                  <div
                    key={f.id}
                    onClick={() => handleNavigate(`/folder/${f.id}`, f.id)}
                    className={`w-full flex items-center justify-between p-2 rounded-xl border-2 font-black text-xs transition-all cursor-pointer group ${
                      isSelected
                        ? `${getBgColorClass(f.color)} border-black shadow-[2px_2px_0px_0px_#000]`
                        : 'bg-white border-black/15 hover:border-black hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-2 truncate">
                      <Folder className="w-3.5 h-3.5 fill-black/20 shrink-0 text-black stroke-[2.5]" />
                      <span className="truncate">{f.name}</span>
                    </div>

                    <div className="flex items-center space-x-1 shrink-0">
                      <span className="text-[10px] bg-black text-white px-1.5 py-0.2 rounded-md">
                        {count}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRequestDeleteFolder(f, e);
                        }}
                        className="p-0.5 rounded-md border border-black bg-white hover:bg-rose-200 text-black opacity-0 group-hover:opacity-100 transition-opacity"
                        title={t.common.delete}
                      >
                        <Trash2 className="w-2.5 h-2.5 stroke-[3]" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* TAGS SECTION */}
        <div className="mt-4">
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="text-[11px] font-black text-gray-500 uppercase tracking-wider">
              {t.common.tags}
            </span>
            <button 
              onClick={onOpenTagsModal}
              className="p-1 hover:bg-yellow-200 rounded-lg border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000] active:scale-95 transition-all cursor-pointer"
              title={t.tags.createTag}
            >
              <Plus className="w-3 h-3 stroke-[3]" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto pr-1">
            {tags.map((tag) => {
              const isSelected = currentNav === tag.id || location.pathname === `/tag/${tag.id}`;
              const count = getTagNoteCount(tag.id);
              return (
                <button
                  key={tag.id}
                  onClick={() => handleNavigate(`/tag/${tag.id}`, tag.id)}
                  className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-lg border-2 border-black text-[11px] font-black uppercase transition-all cursor-pointer ${
                    isSelected ? 'bg-black text-white shadow-[2px_2px_0px_0px_#FFDE59]' : `${getBgColorClass(tag.color)} hover:opacity-85 shadow-[1px_1px_0px_0px_#000]`
                  }`}
                >
                  <span>#{tag.name}</span>
                  <span className="text-[9px] opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* FOOTER ACTIONS */}
      <div className="mt-5 space-y-3">
        <div className="flex gap-2">
          <button
            onClick={onOpenExportModal}
            className="flex-1 py-1.5 px-2 bg-white hover:bg-gray-100 border-2 border-black rounded-xl font-black text-[11px] uppercase flex items-center justify-center space-x-1 shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
          >
            <Download className="w-3 h-3 stroke-[2.5]" />
            <span>Backup</span>
          </button>
          <button
            onClick={() => {
              onOpenSettingsModal();
              navigate('/settings');
            }}
            className="py-1.5 px-2 bg-white hover:bg-gray-100 border-2 border-black rounded-xl font-black text-[11px] uppercase flex items-center justify-center space-x-1 shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
            title={t.common.preferences}
          >
            <Settings className="w-3 h-3 stroke-[2.5]" />
          </button>
          <button
            onClick={handleLogout}
            className="py-1.5 px-2 bg-rose-100 hover:bg-rose-200 text-rose-800 border-2 border-black rounded-xl font-black text-[11px] uppercase flex items-center justify-center space-x-1 shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
            title="Sair / Trocar Conta"
          >
            <LogOut className="w-3 h-3 stroke-[2.5]" />
          </button>
        </div>

        {/* PRO BANNER CARTOON */}
        <div className="bg-[#FF9F1C] border-3 border-black rounded-2xl p-3 shadow-[3px_3px_0px_0px_#000] relative overflow-hidden">
          <div className="flex items-center space-x-2 mb-1.5">
            <div className="bg-white p-1 rounded-lg border-2 border-black shadow-[1px_1px_0px_0px_#000] rotate-[-4deg]">
              <Smile className="w-4 h-4 text-black stroke-[2.5]" />
            </div>
            <div>
              <p className="font-black text-xs leading-tight uppercase">
                {isProUnlocked ? 'Pro Active' : 'Notes Pro V2'}
              </p>
              <p className="text-[9px] font-black text-black/80">
                {isProUnlocked ? 'Espaço & Nuvem ilimitada' : 'Desbloqueie doodles & nuvem'}
              </p>
            </div>
          </div>
          <button 
            onClick={() => {
              onOpenProModal();
              navigate('/pro');
            }}
            className="w-full mt-1 bg-black text-white hover:bg-neutral-900 border-2 border-black rounded-lg py-1 font-black text-[10px] uppercase flex items-center justify-center space-x-1 shadow-[1px_1px_0px_0px_#FFF] active:translate-y-0.5 cursor-pointer"
          >
            <span>{isProUnlocked ? 'Ver Superpoderes' : 'Upgrade Pro'}</span>
            <ArrowUpRight className="w-3 h-3 stroke-[3]" />
          </button>
        </div>
      </div>
    </aside>
  );
};
