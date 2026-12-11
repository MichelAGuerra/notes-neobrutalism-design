import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  LogIn, UserPlus, Sparkles, AlertCircle, CheckCircle, 
  ArrowRight, KeyRound, Mail, User as UserIcon, Lock, HelpCircle,
  ShieldCheck, Globe, Star
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useI18n } from '../../contexts/I18nContext';
import { CustomButton } from '../common/CustomButton';
import { GithubSetupGuideModal, GithubGuideErrorReason } from './GithubSetupGuideModal';
import { LanguageCode } from '../../types';

export const AuthPage: React.FC = () => {
  const { 
    user, 
    isGuest, 
    signInWithGoogle, 
    signInWithGithub, 
    signInWithEmail, 
    signUpWithEmail, 
    resetPassword,
    continueAsGuest 
  } = useAuth();
  const { lang, setLang, t } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();

  // Mode based on pathname
  const isRegister = location.pathname === '/criarconta' || location.pathname === '/register';
  const isForgot = location.pathname === '/esquecisenha' || location.pathname === '/forgot-password';

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // UI status
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isGithubGuideOpen, setIsGithubGuideOpen] = useState(false);
  const [githubErrorReason, setGithubErrorReason] = useState<GithubGuideErrorReason>(null);

  // If already logged in, redirect to home
  React.useEffect(() => {
    if (user || isGuest) {
      navigate('/', { replace: true });
    }
  }, [user, isGuest, navigate]);

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      await signInWithGoogle();
      navigate('/');
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      if (code === 'auth/popup-blocked') {
        setErrorMsg('O popup de login foi bloqueado pelo navegador. Permita popups para este site e tente novamente.');
      } else if (code === 'auth/unauthorized-domain') {
        setErrorMsg('Este domínio ainda não está autorizado no Firebase Auth (Authentication → Settings → Authorized domains).');
      } else {
        setErrorMsg('Falha ao autenticar com o Google. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGithubLogin = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      setGithubErrorReason(null);
      await signInWithGithub();
      navigate('/');
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      if (code === 'auth/invalid-credential') {
        setGithubErrorReason('invalid-credential');
        setIsGithubGuideOpen(true);
        setErrorMsg(
          'O GitHub rejeitou as credenciais OAuth configuradas no Firebase (auth/invalid-credential). Verifique o Client ID, gere um novo Client Secret no GitHub OAuth App e salve novamente no Firebase Console.'
        );
      } else if (
        code === 'auth/operation-not-allowed' ||
        code === 'auth/configuration-not-found' ||
        String(err).includes('operation-not-allowed')
      ) {
        setGithubErrorReason('not-enabled');
        setIsGithubGuideOpen(true);
        setErrorMsg('O provedor GitHub ainda precisa ser ativado no Firebase Console! Veja o passo a passo no guia.');
      } else if (code === 'auth/unauthorized-domain') {
        setGithubErrorReason('unauthorized-domain');
        setIsGithubGuideOpen(true);
        setErrorMsg('Este domínio ainda não está listado nos Domínios Autorizados do Firebase Auth.');
      } else if (code === 'auth/account-exists-with-different-credential') {
        setErrorMsg('Já existe uma conta cadastrada com este mesmo e-mail usando outro método (Google ou E-mail/Senha). Entre usando o método original.');
      } else if (code === 'auth/popup-blocked') {
        setErrorMsg('O popup de login do GitHub foi bloqueado pelo navegador. Permita popups e tente novamente.');
      } else {
        setErrorMsg('Erro ao autenticar com o GitHub. Clique no botão "?" ao lado para conferir a configuração do OAuth App.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email) {
      setErrorMsg('Por favor, informe seu email.');
      return;
    }

    if (isForgot) {
      try {
        setLoading(true);
        await resetPassword(email);
        setSuccessMsg('Email de recuperação enviado com sucesso! Verifique sua caixa de entrada.');
      } catch {
        setErrorMsg('Não foi possível enviar o email de recuperação. Verifique o email digitado.');
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!password) {
      setErrorMsg('Por favor, informe sua senha.');
      return;
    }

    if (isRegister) {
      if (password !== confirmPassword) {
        setErrorMsg('As senhas digitadas não coincidem.');
        return;
      }
      if (password.length < 6) {
        setErrorMsg('A senha deve conter no mínimo 6 caracteres.');
        return;
      }
      try {
        setLoading(true);
        await signUpWithEmail(email, password, name || 'Cartoon Doodler');
        navigate('/');
      } catch (err: unknown) {
        const code = (err as { code?: string })?.code;
        if (code === 'auth/email-already-in-use') {
          setErrorMsg('Este email já está cadastrado. Faça login ou use outro email.');
        } else {
          setErrorMsg('Erro ao criar conta. Verifique os dados digitados.');
        }
      } finally {
        setLoading(false);
      }
    } else {
      // Normal Login
      try {
        setLoading(true);
        await signInWithEmail(email, password);
        navigate('/');
      } catch {
        setErrorMsg('Email ou senha incorretos.');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleGuestMode = () => {
    continueAsGuest();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F4F0EA] flex flex-col justify-center items-center p-4 relative selection:bg-yellow-300">
      {/* BACKGROUND DECORATIONS (Cartoon shapes) */}
      <div className="absolute top-6 left-8 hidden lg:block rotate-[-12deg] select-none pointer-events-none">
        <div className="bg-[#FF91A4] border-4 border-black rounded-3xl p-4 shadow-[5px_5px_0px_0px_#000] text-black font-black text-sm">
          ✏️ Suas notas sincronizadas!
        </div>
      </div>
      <div className="absolute bottom-10 right-10 hidden lg:block rotate-[8deg] select-none pointer-events-none">
        <div className="bg-[#8AC926] border-4 border-black rounded-3xl p-4 shadow-[5px_5px_0px_0px_#000] text-black font-black text-sm">
          🚀 100% Offline-First &amp; Cloud!
        </div>
      </div>

      {/* TOP BAR / LANGUAGE */}
      <div className="w-full max-w-md flex justify-between items-center mb-4">
        {/* Logo / Brand */}
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-[#FF91A4] border-3 border-black rounded-2xl flex items-center justify-center font-black text-lg shadow-[3px_3px_0px_0px_#000] rotate-[-4deg]">
            N+
          </div>
          <span className="font-black text-xl uppercase tracking-tight">
            Notes+
          </span>
        </div>

        {/* Quick Language Toggle */}
        <div className="flex bg-white border-3 border-black rounded-xl p-0.5 shadow-[2px_2px_0px_0px_#000]">
          {(['pt-BR', 'en', 'es'] as LanguageCode[]).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-2 py-0.5 text-xs font-black rounded-lg transition-all cursor-pointer ${
                lang === l ? 'bg-[#70D6FF] border border-black shadow-[1px_1px_0px_0px_#000]' : 'text-gray-500 hover:text-black'
              }`}
            >
              {l === 'pt-BR' ? '🇧🇷 PT' : l === 'en' ? '🇺🇸 EN' : '🇪🇸 ES'}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN AUTH CARD */}
      <div className="w-full max-w-md bg-white border-4 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0px_0px_#000] relative">
        {/* Floating Cartoon Stamp */}
        <div className="absolute -top-4 -right-3 bg-[#FFDE59] border-3 border-black rounded-xl px-2.5 py-1 font-black text-[10px] uppercase tracking-wider rotate-[6deg] shadow-[2px_2px_0px_0px_#000]">
          Cartoon Edition 🎨
        </div>

        {/* TITLE & TABS */}
        <div className="text-center mb-6">
          <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-black leading-tight">
            {isForgot ? 'Recuperar Senha' : isRegister ? 'Criar Sua Conta' : 'Acesse o Notes+'}
          </h1>
          <p className="text-xs font-bold text-gray-500 mt-1">
            {isForgot
              ? 'Digite seu email cadastrado para redefinir o acesso'
              : isRegister
              ? 'Cadastre-se para sincronizar notas em todos os seus aparelhos'
              : 'Entre para manter suas anotações seguras e sincronizadas'}
          </p>
        </div>

        {/* TAB SWITCH (ENTRAR / CRIAR CONTA) */}
        {!isForgot && (
          <div className="grid grid-cols-2 gap-2 p-1 bg-[#F4F0EA] border-3 border-black rounded-2xl mb-6 shadow-[2px_2px_0px_0px_#000]">
            <Link
              to="/login"
              className={`py-2 text-center rounded-xl font-black text-xs uppercase transition-all cursor-pointer ${
                !isRegister
                  ? 'bg-[#FFDE59] border-2 border-black text-black shadow-[2px_2px_0px_0px_#000]'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Entrar
            </Link>
            <Link
              to="/criarconta"
              className={`py-2 text-center rounded-xl font-black text-xs uppercase transition-all cursor-pointer ${
                isRegister
                  ? 'bg-[#FF91A4] border-2 border-black text-black shadow-[2px_2px_0px_0px_#000]'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Criar Conta
            </Link>
          </div>
        )}

        {/* MESSAGES */}
        {errorMsg && (
          <div className="mb-4 p-3 bg-rose-100 border-3 border-black rounded-2xl shadow-[3px_3px_0px_0px_#FF6B6B] flex items-start space-x-2 text-xs font-black text-rose-900">
            <AlertCircle className="w-4 h-4 stroke-[3] shrink-0 mt-0.5 text-rose-600" />
            <div className="flex-1 leading-snug space-y-2">
              <p>{errorMsg}</p>
              {githubErrorReason && (
                <button
                  type="button"
                  onClick={() => setIsGithubGuideOpen(true)}
                  className="inline-flex items-center space-x-1 px-2.5 py-1 bg-[#FFDE59] hover:bg-yellow-300 text-black border-2 border-black rounded-xl text-[11px] font-black uppercase shadow-[2px_2px_0px_0px_#000] cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Abrir Guia de Correção do GitHub</span>
                </button>
              )}
            </div>
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 bg-emerald-100 border-3 border-black rounded-2xl shadow-[3px_3px_0px_0px_#8AC926] flex items-start space-x-2 text-xs font-black text-emerald-900">
            <CheckCircle className="w-4 h-4 stroke-[3] shrink-0 mt-0.5 text-emerald-600" />
            <div className="flex-1 leading-snug">{successMsg}</div>
          </div>
        )}

        {/* SOCIAL AUTH BUTTONS (GOOGLE & GITHUB) */}
        {!isForgot && (
          <div className="space-y-3 mb-6">
            {/* GOOGLE BUTTON */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center space-x-3 bg-white hover:bg-yellow-50 border-3 border-black rounded-2xl py-2.5 px-4 font-black text-xs md:text-sm uppercase shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer disabled:opacity-50"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Continuar com Google</span>
            </button>

            {/* GITHUB BUTTON */}
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={handleGithubLogin}
                disabled={loading}
                className="flex-1 flex items-center justify-center space-x-3 bg-black hover:bg-neutral-800 text-white border-3 border-black rounded-2xl py-2.5 px-4 font-black text-xs md:text-sm uppercase shadow-[4px_4px_0px_0px_#FFDE59] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer disabled:opacity-50"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>Continuar com GitHub</span>
              </button>

              {/* GITHUB SETUP GUIDE HELP BUTTON */}
              <button
                type="button"
                onClick={() => setIsGithubGuideOpen(true)}
                className="p-2.5 bg-yellow-200 hover:bg-yellow-300 border-3 border-black rounded-2xl shadow-[3px_3px_0px_0px_#000] active:scale-95 transition-all cursor-pointer"
                title="Como ativar o login com GitHub no Firebase?"
              >
                <HelpCircle className="w-5 h-5 text-black stroke-[2.5]" />
              </button>
            </div>

            {/* SEPARATOR */}
            <div className="relative flex items-center justify-center my-4">
              <div className="border-t-2 border-black w-full"></div>
              <span className="bg-white px-3 font-black text-[11px] uppercase tracking-wider text-gray-500 absolute">
                ou com email
              </span>
            </div>
          </div>
        )}

        {/* EMAIL & PASSWORD FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs font-black uppercase text-black mb-1">
                Seu Nome ou Apelido
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Pedro Quadrinhos"
                  className="w-full bg-[#F4F0EA] border-3 border-black rounded-2xl py-2.5 pl-10 pr-4 font-bold text-sm text-black placeholder:text-gray-400 shadow-[3px_3px_0px_0px_#000] focus:outline-none focus:bg-white"
                />
                <UserIcon className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-700 stroke-[2.5]" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-black uppercase text-black mb-1">
              Email
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu.email@exemplo.com"
                required
                className="w-full bg-[#F4F0EA] border-3 border-black rounded-2xl py-2.5 pl-10 pr-4 font-bold text-sm text-black placeholder:text-gray-400 shadow-[3px_3px_0px_0px_#000] focus:outline-none focus:bg-white"
              />
              <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-700 stroke-[2.5]" />
            </div>
          </div>

          {!isForgot && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-black uppercase text-black">
                  Senha
                </label>
                {!isRegister && (
                  <Link
                    to="/esquecisenha"
                    className="text-[11px] font-black text-blue-600 hover:underline"
                  >
                    Esqueceu?
                  </Link>
                )}
              </div>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-[#F4F0EA] border-3 border-black rounded-2xl py-2.5 pl-10 pr-4 font-bold text-sm text-black placeholder:text-gray-400 shadow-[3px_3px_0px_0px_#000] focus:outline-none focus:bg-white"
                />
                <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-700 stroke-[2.5]" />
              </div>
            </div>
          )}

          {isRegister && (
            <div>
              <label className="block text-xs font-black uppercase text-black mb-1">
                Confirmar Senha
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-[#F4F0EA] border-3 border-black rounded-2xl py-2.5 pl-10 pr-4 font-bold text-sm text-black placeholder:text-gray-400 shadow-[3px_3px_0px_0px_#000] focus:outline-none focus:bg-white"
                />
                <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-700 stroke-[2.5]" />
              </div>
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 px-4 rounded-2xl border-3 border-black font-black text-sm uppercase shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 ${
              isRegister
                ? 'bg-[#FF91A4] hover:bg-[#ff758f]'
                : isForgot
                ? 'bg-[#70D6FF] hover:bg-[#52c9fc]'
                : 'bg-[#FFDE59] hover:bg-[#ffd633]'
            }`}
          >
            {loading ? (
              <span className="inline-block animate-spin mr-2">⏳</span>
            ) : isRegister ? (
              <UserPlus className="w-4 h-4 stroke-[3]" />
            ) : isForgot ? (
              <Mail className="w-4 h-4 stroke-[3]" />
            ) : (
              <LogIn className="w-4 h-4 stroke-[3]" />
            )}
            <span>
              {isForgot
                ? 'Enviar Link de Redefinição'
                : isRegister
                ? 'Criar Minha Conta'
                : 'Entrar no Notes+'}
            </span>
          </button>
        </form>

        {/* FORGOT PASSWORD BACK LINK */}
        {isForgot && (
          <div className="text-center mt-4">
            <Link
              to="/login"
              className="text-xs font-black text-black hover:underline uppercase"
            >
              ← Voltar para o Login
            </Link>
          </div>
        )}

        {/* GUEST MODE TRIGGER */}
        <div className="mt-6 pt-5 border-t-3 border-dashed border-black/30 text-center">
          <p className="text-xs font-bold text-gray-500 mb-2">
            Quer testar primeiro sem criar conta?
          </p>
          <button
            type="button"
            onClick={handleGuestMode}
            className="w-full py-2.5 px-4 bg-[#70D6FF] hover:bg-[#57c9fc] text-black border-3 border-black rounded-2xl font-black text-xs uppercase shadow-[3px_3px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Continuar como Convidado (Modo Local)</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>
      </div>

      {/* FOOTER BADGE */}
      <div className="mt-6 flex items-center space-x-2 text-xs font-black text-black/60 uppercase">
        <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
        <span>Firebase Cloud Sync &amp; LocalStorage Híbrido</span>
      </div>

      {/* GITHUB SETUP MODAL */}
      <GithubSetupGuideModal
        isOpen={isGithubGuideOpen}
        onClose={() => setIsGithubGuideOpen(false)}
        errorReason={githubErrorReason}
      />
    </div>
  );
};
