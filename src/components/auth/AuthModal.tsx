import React, { useState, useRef, useEffect } from 'react';
import { X, Mail, CheckCircle2, AlertCircle, Sparkles, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useI18n } from '../../contexts/I18nContext';
import { CustomButton } from '../common/CustomButton';
import { CustomInput } from '../common/CustomInput';
import { animateModalEnter } from '../../lib/gsap';

export interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { user, profile, isGuest, signInWithGoogle, sendEmailLink, signOut, continueAsGuest } = useAuth();
  const { t } = useI18n();
  const modalRef = useRef<HTMLDivElement>(null);

  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      animateModalEnter(modalRef.current, profile?.preferences?.reducedMotion);
    }
  }, [isOpen, profile?.preferences?.reducedMotion]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      setError(null);
      await signInWithGoogle();
      onClose();
    } catch (err) {
      setError('Falha ao autenticar com Google. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendEmailLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    try {
      setLoading(true);
      setError(null);
      await sendEmailLink(email.trim());
      setEmailSent(true);
    } catch (err: any) {
      setError(err?.message || 'Erro ao enviar link por e-mail.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-md shadow-[8px_8px_0px_0px_#000] relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
          title={t.common.cancel}
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        {user ? (
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-[#8AC926] border-3 border-black rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_0px_#000] rotate-[-2deg]">
                <ShieldCheck className="w-7 h-7 text-black stroke-[2.5]" />
              </div>
              <div>
                <h3 className="text-2xl font-black uppercase tracking-tight leading-none">
                  {t.auth.connectedAs}
                </h3>
                <span className="text-xs font-black uppercase bg-[#70D6FF] border border-black px-2 py-0.5 rounded-md mt-1 inline-block">
                  {user.displayName || user.email}
                </span>
              </div>
            </div>

            <div className="bg-gray-50 border-3 border-black rounded-2xl p-4 shadow-[2px_2px_0px_0px_#000] mb-6">
              <p className="text-xs font-bold text-gray-700 leading-relaxed mb-2">
                Suas notas estão sendo sincronizadas automaticamente no Firestore com suporte offline multi-dispositivo.
              </p>
              <div className="text-[11px] font-black text-gray-500">
                UID: <span className="font-mono text-black">{user.uid.slice(0, 12)}...</span>
              </div>
            </div>

            <div className="flex gap-3">
              <CustomButton
                type="button"
                variant="danger"
                size="md"
                onClick={async () => {
                  await signOut();
                  onClose();
                }}
                className="flex-1"
              >
                {t.auth.signOut}
              </CustomButton>

              <CustomButton
                type="button"
                variant="secondary"
                size="md"
                onClick={onClose}
                className="flex-1"
              >
                Fechar
              </CustomButton>
            </div>
          </div>
        ) : (
          <div>
            {/* LOGO & TITLE */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-[#FFDE59] border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_#000] mb-3 rotate-[-3deg]">
                <Sparkles className="w-7 h-7 text-black stroke-[2.5]" />
              </div>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight leading-tight">
                {t.auth.modalTitle}
              </h3>
              <p className="text-xs font-bold text-gray-600 mt-1 max-w-xs mx-auto">
                {t.auth.modalSubtitle}
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-100 border-2 border-black rounded-xl text-xs font-black text-red-700 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* GOOGLE SIGN IN */}
            <div className="space-y-4">
              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleSignIn}
                className="w-full bg-white hover:bg-yellow-50 text-black border-3 border-black rounded-2xl py-3 px-4 font-black flex items-center justify-center space-x-3 shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className="text-sm uppercase tracking-wide">{t.auth.googleSignIn}</span>
              </button>

              <div className="flex items-center my-3">
                <div className="flex-1 border-t-2 border-black/20" />
                <span className="px-3 text-xs font-black uppercase text-gray-500">ou</span>
                <div className="flex-1 border-t-2 border-black/20" />
              </div>

              {/* EMAIL LINK (PASSWORDLESS) */}
              {emailSent ? (
                <div className="bg-[#8AC926]/20 border-3 border-black rounded-2xl p-4 shadow-[2px_2px_0px_0px_#000] text-center animate-pop">
                  <CheckCircle2 className="w-8 h-8 text-green-700 mx-auto mb-2" />
                  <h4 className="font-black text-sm uppercase">{t.auth.linkSent}</h4>
                  <p className="text-xs font-bold text-gray-700 mt-1">{t.auth.linkSentDesc}</p>
                </div>
              ) : (
                <form onSubmit={handleSendEmailLink} className="space-y-3">
                  <CustomInput
                    icon={<Mail className="w-4 h-4" />}
                    placeholder={t.auth.enterEmail}
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <CustomButton
                    type="submit"
                    variant="cyan"
                    size="md"
                    disabled={loading}
                    className="w-full"
                  >
                    {t.auth.sendLink}
                  </CustomButton>
                </form>
              )}

              {/* CONTINUE AS GUEST */}
              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => {
                    continueAsGuest();
                    onClose();
                  }}
                  className="text-xs font-black uppercase text-gray-600 hover:text-black underline underline-offset-4 cursor-pointer"
                >
                  {t.auth.continueWithoutAccount}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
