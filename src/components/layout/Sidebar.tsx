import React from 'react';
import { 
  Plus, Folder, FileText, Trash2, Archive, Calendar, 
  Smile, ArrowUpRight, Download, Upload
} from 'lucide-react';
import { Folder as FolderType, NavView } from '../../types';
import { getBgColorClass } from '../../constants/theme';

export interface SidebarProps {
  currentNav: NavView;
  setCurrentNav: (nav: NavView) => void;
  folders: FolderType[];
  notesCount: {
    active: number;
    archive: number;
    trash: number;
  };
  getFolderNoteCount: (folderId: string) => number;
  onOpenAddModal: (type?: 'note' | 'folder') => void;
  onRequestDeleteFolder: (folder: FolderType, e: React.MouseEvent) => void;
  onOpenProModal: () => void;
  onOpenExportModal: () => void;
  isProUnlocked: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentNav,
  setCurrentNav,
  folders,
  notesCount,
  getFolderNoteCount,
  onOpenAddModal,
  onRequestDeleteFolder,
  onOpenProModal,
  onOpenExportModal,
  isProUnlocked,
}) => {
  return (
    <aside className="w-full md:w-68 lg:w-72 bg-white border-b-4 md:border-b-0 md:border-r-4 border-black p-5 flex flex-col justify-between shrink-0 shadow-[4px_0px_0px_0px_rgba(0,0,0,0.05)]">
      <div>
        {/* LOGO */}
        <div className="flex items-center space-x-3 mb-7">
          <div className="w-12 h-12 bg-[#FF91A4] border-4 border-black rounded-2xl shadow-[3px_3px_0px_0px_#000] flex items-center justify-center font-black text-xl rotate-[-3deg] select-none">
            N+
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h1 className="text-2xl font-black tracking-tight leading-none uppercase">Notes Plus</h1>
              {isProUnlocked && (
                <span className="text-[10px] font-black bg-yellow-300 border-2 border-black px-1.5 py-0.2 rounded-md uppercase">
                  PRO
                </span>
              )}
            </div>
            <span className="text-[11px] font-black text-gray-500 tracking-wider uppercase">Cartoon Edition</span>
          </div>
        </div>

        {/* ADD NEW BUTTON */}
        <button
          onClick={() => onOpenAddModal('note')}
          className="w-full bg-[#FFDE59] hover:bg-[#ffe575] text-black border-4 border-black rounded-2xl py-3 px-4 font-black flex items-center justify-center space-x-2.5 shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none hover:-translate-y-0.5 transition-all mb-7 group cursor-pointer"
        >
          <div className="bg-black text-white p-1 rounded-lg group-hover:rotate-90 transition-transform">
            <Plus className="w-4 h-4 stroke-[3]" />
          </div>
          <span className="text-base tracking-wide uppercase">Add New Note</span>
        </button>

        {/* NAVIGATION LINKS */}
        <nav className="space-y-2">
          <button
            onClick={() => setCurrentNav('all')}
            className={`w-full flex items-center justify-between p-3 rounded-2xl border-3 font-black text-sm transition-all cursor-pointer ${
              currentNav === 'all'
                ? 'bg-[#70D6FF] border-black shadow-[3px_3px_0px_0px_#000] translate-x-0.5'
                : 'bg-transparent border-transparent hover:border-black hover:bg-gray-100 hover:shadow-[2px_2px_0px_0px_#000]'
            }`}
          >
            <div className="flex items-center space-x-3">
              <FileText className="w-5 h-5 stroke-[2.5]" />
              <span>All Notes</span>
            </div>
            <span className="bg-black text-white px-2 py-0.5 rounded-lg text-xs font-black">
              {notesCount.active}
            </span>
          </button>

          <button
            onClick={() => setCurrentNav('calendar')}
            className={`w-full flex items-center justify-between p-3 rounded-2xl border-3 font-black text-sm transition-all cursor-pointer ${
              currentNav === 'calendar'
                ? 'bg-[#C77DFF] border-black shadow-[3px_3px_0px_0px_#000] translate-x-0.5'
                : 'bg-transparent border-transparent hover:border-black hover:bg-gray-100 hover:shadow-[2px_2px_0px_0px_#000]'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 stroke-[2.5]" />
              <span>Calendar View</span>
            </div>
            <span className="text-[10px] uppercase font-black bg-white border-2 border-black px-1.5 py-0.5 rounded-md">
              Live
            </span>
          </button>

          <button
            onClick={() => setCurrentNav('archive')}
            className={`w-full flex items-center justify-between p-3 rounded-2xl border-3 font-black text-sm transition-all cursor-pointer ${
              currentNav === 'archive'
                ? 'bg-[#8AC926] border-black shadow-[3px_3px_0px_0px_#000] translate-x-0.5'
                : 'bg-transparent border-transparent hover:border-black hover:bg-gray-100 hover:shadow-[2px_2px_0px_0px_#000]'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Archive className="w-5 h-5 stroke-[2.5]" />
              <span>Archive</span>
            </div>
            <span className="bg-black text-white px-2 py-0.5 rounded-lg text-xs font-black">
              {notesCount.archive}
            </span>
          </button>

          <button
            onClick={() => setCurrentNav('trash')}
            className={`w-full flex items-center justify-between p-3 rounded-2xl border-3 font-black text-sm transition-all cursor-pointer ${
              currentNav === 'trash'
                ? 'bg-[#FF91A4] border-black shadow-[3px_3px_0px_0px_#000] translate-x-0.5'
                : 'bg-transparent border-transparent hover:border-black hover:bg-gray-100 hover:shadow-[2px_2px_0px_0px_#000]'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Trash2 className="w-5 h-5 stroke-[2.5]" />
              <span>Trash</span>
            </div>
            <span className="bg-black text-white px-2 py-0.5 rounded-lg text-xs font-black">
              {notesCount.trash}
            </span>
          </button>
        </nav>

        {/* FOLDERS SECTION */}
        <div className="mt-7">
          <div className="flex items-center justify-between px-1 mb-2.5">
            <span className="text-xs font-black text-gray-500 uppercase tracking-wider">Folders</span>
            <button 
              onClick={() => onOpenAddModal('folder')}
              className="p-1 hover:bg-yellow-200 rounded-lg border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000] active:scale-95 transition-all cursor-pointer"
              title="Add New Folder"
            >
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
            </button>
          </div>

          <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
            {folders.length === 0 ? (
              <p className="text-xs font-bold text-gray-400 italic py-2 text-center">No folders yet</p>
            ) : (
              folders.map((f) => {
                const count = getFolderNoteCount(f.id);
                const isSelected = currentNav === f.id;
                return (
                  <div
                    key={f.id}
                    onClick={() => setCurrentNav(f.id)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl border-3 font-black text-sm transition-all cursor-pointer group ${
                      isSelected
                        ? `${getBgColorClass(f.color)} border-black shadow-[3px_3px_0px_0px_#000]`
                        : 'bg-white border-black/15 hover:border-black hover:bg-gray-50 hover:shadow-[2px_2px_0px_0px_#000]'
                    }`}
                  >
                    <div className="flex items-center space-x-2 truncate">
                      <Folder className="w-4 h-4 fill-black/20 shrink-0 text-black stroke-[2.5]" />
                      <span className="truncate">{f.name}</span>
                    </div>

                    <div className="flex items-center space-x-1.5 shrink-0">
                      <span className="text-[11px] bg-black text-white px-2 py-0.5 rounded-md">
                        {count}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => onRequestDeleteFolder(f, e)}
                        className="p-1 rounded-md border-2 border-black bg-white hover:bg-rose-200 text-black opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete folder"
                      >
                        <Trash2 className="w-3 h-3 stroke-[3]" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* FOOTER ACTIONS & PRO BANNER */}
      <div className="mt-6 space-y-4">
        {/* Backup & Restore Action */}
        <button
          onClick={onOpenExportModal}
          className="w-full py-2 px-3 bg-white hover:bg-gray-100 border-2 border-black rounded-xl font-black text-xs uppercase flex items-center justify-center space-x-2 shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Backup & Export</span>
        </button>

        {/* PRO BANNER CARTOON */}
        <div className="bg-[#FF9F1C] border-4 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_#000] relative overflow-hidden">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-white p-2 rounded-xl border-3 border-black shadow-[2px_2px_0px_0px_#000] rotate-[-4deg]">
              <Smile className="w-6 h-6 text-black stroke-[2.5]" />
            </div>
            <div>
              <p className="font-black text-sm leading-tight uppercase">
                {isProUnlocked ? 'Notes Pro Active' : 'Unlock Notes Pro!'}
              </p>
              <p className="text-[10px] font-black text-black/80">
                {isProUnlocked ? 'All Superpowers Unlocked!' : 'Unlimited space & doodles'}
              </p>
            </div>
          </div>
          <button 
            onClick={onOpenProModal}
            className="w-full mt-2 bg-black text-white hover:bg-neutral-900 border-2 border-black rounded-xl py-2 font-black text-xs uppercase flex items-center justify-center space-x-1.5 shadow-[2px_2px_0px_0px_#FFF] active:translate-y-0.5 cursor-pointer"
          >
            <span>{isProUnlocked ? 'View Pro Perks' : 'Upgrade Pro'}</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
          </button>
        </div>
      </div>
    </aside>
  );
};
