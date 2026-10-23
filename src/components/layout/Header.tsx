import React from 'react';
import { Search, X, User, Sparkles, Plus } from 'lucide-react';
import { NavView, Folder } from '../../types';

export interface HeaderProps {
  currentNav: NavView;
  folders: Folder[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenAddModal: (type?: 'note' | 'folder') => void;
  onOpenProModal: () => void;
  isProUnlocked: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentNav,
  folders,
  searchQuery,
  setSearchQuery,
  onOpenAddModal,
  onOpenProModal,
  isProUnlocked,
}) => {
  const getNavTitle = () => {
    if (currentNav === 'all') return 'All Notes';
    if (currentNav === 'calendar') return 'Calendar View';
    if (currentNav === 'archive') return 'Archived Notes';
    if (currentNav === 'trash') return 'Trash Bin';
    const folder = folders.find((f) => f.id === currentNav);
    return folder ? `Folder: ${folder.name}` : 'My Notes';
  };

  return (
    <header className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-7">
      <div>
        <div className="flex items-center space-x-2.5 flex-wrap gap-y-2">
          <h2 className="text-3xl font-black uppercase tracking-tight text-black flex items-center space-x-2">
            <span>MY NOTES</span>
          </h2>
          <span className="text-xs font-black uppercase bg-black text-white px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#FFDE59]">
            {getNavTitle()}
          </span>
          {isProUnlocked && (
            <span className="text-[10px] font-black uppercase bg-[#8AC926] border-2 border-black text-black px-2 py-0.5 rounded-lg flex items-center space-x-1 shadow-[2px_2px_0px_0px_#000]">
              <Sparkles className="w-3 h-3" />
              <span>Pro Member</span>
            </span>
          )}
        </div>
        <p className="text-xs md:text-sm font-bold text-gray-600 mt-1">
          Organize your thoughts with cartoon superpowers &amp; pure Neubrutalism!
        </p>
      </div>

      <div className="flex items-center space-x-3">
        {/* SEARCH INPUT */}
        <div className="relative flex-1 md:w-80">
          <input
            type="text"
            placeholder="Search notes, tags, or content..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border-3 md:border-4 border-black rounded-2xl py-2.5 pl-10 pr-9 font-bold text-sm text-black placeholder:text-gray-400 placeholder:font-medium shadow-[3px_3px_0px_0px_#000] focus:outline-none focus:ring-2 focus:ring-black"
          />
          <Search className="w-5 h-5 absolute left-3 top-3 text-black stroke-[3]" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-2.5 bg-black text-white rounded-full p-1 hover:scale-110 transition-transform cursor-pointer"
              title="Clear search"
            >
              <X className="w-3 h-3 stroke-[3]" />
            </button>
          )}
        </div>

        {/* MOBILE ADD BUTTON */}
        <button
          onClick={() => onOpenAddModal('note')}
          className="md:hidden bg-[#FFDE59] border-3 border-black p-2.5 rounded-2xl shadow-[3px_3px_0px_0px_#000] active:scale-95 cursor-pointer"
          title="Create note"
        >
          <Plus className="w-5 h-5 stroke-[3]" />
        </button>

        {/* USER PROFILE PILL */}
        <div 
          onClick={onOpenProModal}
          className="flex items-center space-x-2 bg-white border-3 md:border-4 border-black rounded-2xl p-1.5 shadow-[3px_3px_0px_0px_#000] cursor-pointer hover:bg-yellow-50 transition-colors select-none"
          title="Profile & Pro Settings"
        >
          <div className="w-9 h-9 bg-[#70D6FF] border-2 border-black rounded-xl flex items-center justify-center font-black rotate-[-2deg]">
            <User className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="font-black text-xs md:text-sm pr-2 hidden sm:inline">
            Sayef M.
          </span>
        </div>
      </div>
    </header>
  );
};
