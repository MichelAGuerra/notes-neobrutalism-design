import React, { useRef, useEffect } from 'react';
import { X, Settings, Globe, EyeOff, Shield, Cloud, LogIn, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useI18n } from '../../contexts/I18nContext';
import { LanguageCode } from '../../types';
import { CustomButton } from '../common/CustomButton';
import { animateModalEnter } from '../../lib/gsap';

export interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAuth: () => void;
  reducedMotion?: boolean;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onOpenAuth,
  reducedMotion = false,
}) => {
  const { user, profile, updatePreferences, signOut } = useAuth();
  const { lang, setLang, t } = useI18n();
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      animateModalEnter(modalRef.current, reducedMotion);
    }
  }, [isOpen, reducedMotion]);

  if (!isOpen) return null;

  const handleLanguageChange = async (newLang: LanguageCode) => {
    setLang(newLang);
    await updatePreferences({ language: newLang });
  };

  const handleToggleReducedMotion = async () => {
    const nextMotion = !(profile?.preferences?.reducedMotion ?? false);
    await updatePreferences({ reducedMotion: nextMotion });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-[8px_8px_0px_0px_#000] relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-[#FFDE59] border-3 border-black rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_0px_#000] rotate-[-2deg]">
            <Settings className="w-7 h-7 text-black stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tight leading-none">
              {t.settings.modalTitle}
            </h3>
            <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded-md mt-1 inline-block">
              {t.common.preferences}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {/* LANGUAGE SETTING */}
          <div className="p-4 bg-gray-50 border-3 border-black rounded-2xl shadow-[2px_2px_0px_0px_#000]">
            <div className="flex items-center space-x-2 mb-2 font-black text-sm uppercase">
              <Globe className="w-4 h-4 stroke-[2.5]" />
              <span>{t.settings.language}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { code: 'pt-BR' as LanguageCode, label: 'Português', flag: '🇧🇷' },
                { code: 'en' as LanguageCode, label: 'English', flag: '🇺🇸' },
                { code: 'es' as LanguageCode, label: 'Español', flag: '🇪🇸' },
              ].map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleLanguageChange(item.code)}
                  className={`py-2 px-3 rounded-xl border-2 border-black font-black text-xs transition-all flex flex-col items-center cursor-pointer ${
                    lang === item.code
                      ? 'bg-[#70D6FF] shadow-[2px_2px_0px_0px_#000] scale-102'
                      : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  <span className="text-base">{item.flag}</span>
                  <span className="mt-0.5">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* REDUCED MOTION SETTING */}
          <div className="p-4 bg-gray-50 border-3 border-black rounded-2xl shadow-[2px_2px_0px_0px_#000]">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-2 font-black text-sm uppercase">
                <EyeOff className="w-4 h-4 stroke-[2.5]" />
                <span>{t.settings.reducedMotion}</span>
              </div>
              <button
                type="button"
                onClick={handleToggleReducedMotion}
                className={`w-12 h-6 rounded-full border-2 border-black transition-colors p-0.5 cursor-pointer ${
                  profile?.preferences?.reducedMotion ? 'bg-[#8AC926]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white border border-black transition-transform ${
                    profile?.preferences?.reducedMotion ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
            <p className="text-xs font-bold text-gray-500">
              {t.settings.reducedMotionDesc}
            </p>
          </div>

          {/* ACCOUNT & CLOUD STATUS */}
          <div className="p-4 bg-gray-50 border-3 border-black rounded-2xl shadow-[2px_2px_0px_0px_#000]">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-1.5 font-black text-sm uppercase">
                  <Cloud className="w-4 h-4 stroke-[2.5]" />
                  <span>Conta &amp; Sincronização</span>
                </div>
                <p className="text-xs font-bold text-gray-600 mt-0.5">
                  {user ? `Logado como: ${user.email || user.displayName}` : 'Operando em modo local (sem conta)'}
                </p>
              </div>

              {user ? (
                <CustomButton
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={() => signOut()}
                >
                  {t.auth.signOut}
                </CustomButton>
              ) : (
                <CustomButton
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    onClose();
                    onOpenAuth();
                  }}
                >
                  {t.auth.signIn}
                </CustomButton>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <CustomButton type="button" variant="secondary" size="md" onClick={onClose}>
            {t.common.cancel}
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
