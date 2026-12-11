import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, User, Sparkles, Plus, Cloud, CloudOff, RefreshCw, Globe, Settings as SettingsIcon, LogIn } from 'lucide-react';
import { NavView, Folder, Tag, SyncStatus, LanguageCode } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useI18n } from '../../contexts/I18nContext';

export interface HeaderProps {
  currentNav: NavView;
  folders: Folder[];
  tags: Tag[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  syncStatus: SyncStatus;
  onOpenAddModal: (type?: 'note' | 'folder') => void;
  onOpenAuth: () => void;
  onOpenSettings: () => void;
  isProUnlocked: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentNav,
  folders,
  tags,
  searchQuery,
  setSearchQuery,
  syncStatus,
  onOpenAddModal,
  onOpenAuth,
  onOpenSettings,
  isProUnlocked,
}) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { lang, setLang, t } = useI18n();

  const getNavTitle = () => {
    if (currentNav === 'all') return t.common.allNotes;
    if (currentNav === 'calendar') return t.common.calendarView;
    if (currentNav === 'archive') return t.common.archive;
    if (currentNav === 'trash') return t.common.trash;

    const folder = folders.find((f) => f.id === currentNav);
    if (folder) return `${t.common.folders}: ${folder.name}`;

    const tag = tags.find((t) => t.id === currentNav);
    if (tag) return `#${tag.name}`;

    return t.common.allNotes;
  };

  const getSyncBadge = () => {
    switch (syncStatus) {
      case 'synced':
        return (
          <span className="inline-flex items-center space-x-1 text-[10px] font-black uppercase bg-[#8AC926] border-2 border-black px-2 py-0.5 rounded-lg shadow-[1px_1px_0px_0px_#000]">
            <Cloud className="w-3 h-3 stroke-[3]" />
            <span className="hidden sm:inline">{t.sync.synced}</span>
          </span>
        );
      case 'syncing':
        return (
          <span className="inline-flex items-center space-x-1 text-[10px] font-black uppercase bg-[#FFDE59] border-2 border-black px-2 py-0.5 rounded-lg shadow-[1px_1px_0px_0px_#000]">
            <RefreshCw className="w-3 h-3 stroke-[3] animate-spin" />
            <span className="hidden sm:inline">{t.sync.syncing}</span>
          </span>
        );
      case 'offline':
        return (
          <span className="inline-flex items-center space-x-1 text-[10px] font-black uppercase bg-gray-200 border-2 border-black px-2 py-0.5 rounded-lg shadow-[1px_1px_0px_0px_#000]">
            <CloudOff className="w-3 h-3 stroke-[3]" />
            <span className="hidden sm:inline">{t.sync.offline}</span>
          </span>
        );
      case 'local':
      default:
        return (
          <span 
            onClick={onOpenAuth}
            className="inline-flex items-center space-x-1 text-[10px] font-black uppercase bg-[#FF9F1C] border-2 border-black px-2 py-0.5 rounded-lg shadow-[1px_1px_0px_0px_#000] cursor-pointer hover:bg-yellow-400"
            title={t.auth.connectAccount}
          >
            <CloudOff className="w-3 h-3 stroke-[3]" />
            <span className="hidden sm:inline">{t.sync.savedLocally}</span>
          </span>
        );
    }
  };

  return (
    <header className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-7">
      <div>
        <div className="flex items-center space-x-2.5 flex-wrap gap-y-2">
          <h2 className="text-3xl font-black uppercase tracking-tight text-black flex items-center space-x-2">
            <span>{t.common.appName}</span>
          </h2>
          <span className="text-xs font-black uppercase bg-black text-white px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#FFDE59]">
            {getNavTitle()}
          </span>

          {/* SYNC STATUS BADGE */}
          {getSyncBadge()}

          {isProUnlocked && (
            <span className="text-[10px] font-black uppercase bg-[#8AC926] border-2 border-black text-black px-2 py-0.5 rounded-lg flex items-center space-x-1 shadow-[2px_2px_0px_0px_#000]">
              <Sparkles className="w-3 h-3" />
              <span>PRO</span>
            </span>
          )}
        </div>
        <p className="text-xs md:text-sm font-bold text-gray-600 mt-1">
          {t.common.edition} · Offline-First &amp; Multi-Dispositivo
        </p>
      </div>

      <div className="flex items-center space-x-2.5 flex-wrap">
        {/* SEARCH INPUT */}
        <div className="relative flex-1 md:w-72">
          <input
            type="text"
            placeholder={t.common.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border-3 md:border-4 border-black rounded-2xl py-2 pl-9 pr-8 font-bold text-sm text-black placeholder:text-gray-400 placeholder:font-medium shadow-[3px_3px_0px_0px_#000] focus:outline-none focus:ring-2 focus:ring-black"
          />
          <Search className="w-4 h-4 absolute left-3 top-3 text-black stroke-[3]" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-2.5 bg-black text-white rounded-full p-0.5 hover:scale-110 transition-transform cursor-pointer"
              title={t.common.clearSearch}
            >
              <X className="w-3 h-3 stroke-[3]" />
            </button>
          )}
        </div>

        {/* QUICK LANGUAGE SELECTOR */}
        <div className="flex bg-white border-3 border-black rounded-xl p-0.5 shadow-[2px_2px_0px_0px_#000]">
          {(['pt-BR', 'en', 'es'] as LanguageCode[]).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-1.5 py-0.5 text-[10px] font-black rounded-lg transition-all cursor-pointer ${
                lang === l ? 'bg-[#70D6FF] border border-black shadow-[1px_1px_0px_0px_#000]' : 'text-gray-500 hover:text-black'
              }`}
            >
              {l === 'pt-BR' ? '🇧🇷 PT' : l === 'en' ? '🇺🇸 EN' : '🇪🇸 ES'}
            </button>
          ))}
        </div>

        {/* SETTINGS BUTTON */}
        <button
          onClick={() => {
            onOpenSettings();
            navigate('/settings');
          }}
          className="p-2 bg-white hover:bg-gray-100 border-3 border-black rounded-xl shadow-[2px_2px_0px_0px_#000] active:scale-95 transition-all cursor-pointer"
          title={t.common.preferences}
        >
          <SettingsIcon className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* USER PROFILE OR SIGN IN BUTTON */}
        {user ? (
          <div
            onClick={() => {
              onOpenSettings();
              navigate('/settings');
            }}
            className="flex items-center space-x-1.5 bg-white border-3 border-black rounded-xl p-1 shadow-[2px_2px_0px_0px_#000] cursor-pointer hover:bg-yellow-50 select-none"
            title={user.email || user.displayName || 'User'}
          >
            <div className="w-7 h-7 bg-[#70D6FF] border-2 border-black rounded-lg flex items-center justify-center font-black">
              <User className="w-4 h-4 stroke-[2.5]" />
            </div>
            <span className="font-black text-xs pr-1 hidden sm:inline max-w-[80px] truncate">
              {user.displayName?.split(' ')[0] || user.email?.split('@')[0]}
            </span>
          </div>
        ) : (
          <button
            onClick={() => {
              onOpenAuth();
              navigate('/login');
            }}
            className="flex items-center space-x-1 bg-[#FFDE59] hover:bg-[#ffe575] border-3 border-black rounded-xl py-1.5 px-2.5 font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5 stroke-[3]" />
            <span>{t.auth.signIn}</span>
          </button>
        )}
      </div>
    </header>
  );
};
