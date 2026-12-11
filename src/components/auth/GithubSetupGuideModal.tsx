import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, HelpCircle, AlertTriangle } from 'lucide-react';
import { CustomButton } from '../common/CustomButton';
import firebaseConfig from '../../../firebase-applet-config.json';

export type GithubGuideErrorReason = 'invalid-credential' | 'not-enabled' | 'unauthorized-domain' | null;

interface GithubSetupGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  errorReason?: GithubGuideErrorReason;
}

export const GithubSetupGuideModal: React.FC<GithubSetupGuideModalProps> = ({
  isOpen,
  onClose,
  errorReason = null,
}) => {
  const [copiedCallback, setCopiedCallback] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState(false);

  if (!isOpen) return null;

  const callbackUrl = `https://${firebaseConfig.authDomain || `${firebaseConfig.projectId}.firebaseapp.com`}/__/auth/handler`;
  const currentHost = typeof window !== 'undefined' ? window.location.hostname : '';

  const handleCopyCallback = () => {
    navigator.clipboard.writeText(callbackUrl);
    setCopiedCallback(true);
    setTimeout(() => setCopiedCallback(false), 3000);
  };

  const handleCopyDomain = () => {
    if (!currentHost) return;
    navigator.clipboard.writeText(currentHost);
    setCopiedDomain(true);
    setTimeout(() => setCopiedDomain(false), 3000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#F4F0EA] border-4 border-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0px_0px_#000] relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 w-9 h-9 bg-white hover:bg-rose-200 border-3 border-black rounded-xl flex items-center justify-center shadow-[2px_2px_0px_0px_#000] active:scale-95 transition-all cursor-pointer"
          title="Fechar"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-black text-white border-3 border-black rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_0px_#FFDE59] rotate-[-3deg]">
            <HelpCircle className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-black uppercase text-black leading-tight">
              Como Ativar o Login com GitHub
            </h3>
            <p className="text-xs font-bold text-gray-600">
              Passo a passo rápido para configurar no Firebase &amp; GitHub
            </p>
          </div>
        </div>

        {/* Specific Diagnostic Callout for auth/invalid-credential */}
        {errorReason === 'invalid-credential' && (
          <div className="mb-4 p-4 bg-rose-100 border-3 border-black rounded-2xl shadow-[3px_3px_0px_0px_#000]">
            <div className="flex items-start space-x-2.5">
              <AlertTriangle className="w-5 h-5 text-rose-700 stroke-[2.5] shrink-0 mt-0.5" />
              <div className="text-xs text-rose-950 space-y-1.5">
                <p className="font-black uppercase text-rose-800">
                  Erro detectado: auth/invalid-credential (Resposta OAuth inválida do GitHub)
                </p>
                <p className="font-bold leading-snug">
                  O Firebase conseguiu abrir o GitHub, mas a troca de credenciais falhou. Isso acontece quase sempre por um destes motivos:
                </p>
                <ul className="list-disc list-inside space-y-1 font-bold">
                  <li>
                    <strong>Client Secret incorreto, revogado ou com espaço extra</strong> no Firebase Console — gere um <em>novo Client Secret</em> no GitHub e cole novamente no Firebase.
                  </li>
                  <li>
                    <strong>Tipo de app errado no GitHub:</strong> use a aba <strong>OAuth Apps</strong> (não use <em>GitHub Apps</em>).
                  </li>
                  <li>
                    <strong>Authorization callback URL divergente:</strong> deve ser exatamente a URL do Passo 2 abaixo.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {errorReason === 'unauthorized-domain' && currentHost && (
          <div className="mb-4 p-4 bg-amber-100 border-3 border-black rounded-2xl shadow-[3px_3px_0px_0px_#000]">
            <div className="flex items-start space-x-2.5">
              <AlertTriangle className="w-5 h-5 text-amber-800 stroke-[2.5] shrink-0 mt-0.5" />
              <div className="text-xs text-amber-950 space-y-2 flex-1">
                <p className="font-black uppercase">
                  Domínio não autorizado no Firebase Auth
                </p>
                <p className="font-bold">
                  Adicione o domínio abaixo em <strong>Authentication &rarr; Settings &rarr; Authorized domains</strong> no Firebase Console:
                </p>
                <div className="flex items-center space-x-2 bg-white border-2 border-black rounded-xl p-2">
                  <code className="text-xs font-mono text-black font-black truncate flex-1 select-all">
                    {currentHost}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyDomain}
                    className="px-2.5 py-1 bg-[#8AC926] hover:bg-lime-400 border-2 border-black rounded-lg font-black text-xs uppercase flex items-center space-x-1 shadow-[1px_1px_0px_0px_#000] active:scale-95 transition-all cursor-pointer"
                  >
                    {copiedDomain ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Copy className="w-3.5 h-3.5 stroke-[2.5]" />}
                    <span>{copiedDomain ? 'Copiado!' : 'Copiar'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Steps Container */}
        <div className="space-y-4 my-5 text-sm font-bold text-black">
          {/* Step 1 */}
          <div className="bg-white border-3 border-black rounded-2xl p-4 shadow-[3px_3px_0px_0px_#000]">
            <div className="flex items-center space-x-2 mb-1.5 text-[#FF9F1C]">
              <span className="w-6 h-6 bg-[#FF9F1C] text-black border-2 border-black rounded-lg flex items-center justify-center font-black text-xs">
                1
              </span>
              <span className="font-black uppercase text-xs text-black">Crie um OAuth App no GitHub (não GitHub App)</span>
            </div>
            <p className="text-xs text-gray-700 mb-2">
              Acesse o painel de desenvolvedores do GitHub na aba <strong>OAuth Apps</strong> e registre ou edite seu app:
            </p>
            <a
              href="https://github.com/settings/developers"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-3 py-1 bg-yellow-200 hover:bg-yellow-300 border-2 border-black rounded-xl text-xs font-black shadow-[2px_2px_0px_0px_#000] mb-2"
            >
              <span>Abrir GitHub OAuth Apps</span>
              <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
            </a>
            <ul className="text-xs text-gray-600 list-disc list-inside space-y-1">
              <li><strong>Application name:</strong> Notes+ Cartoon</li>
              <li><strong>Homepage URL:</strong> {typeof window !== 'undefined' ? window.location.origin : ''}</li>
            </ul>
          </div>

          {/* Step 2 */}
          <div className="bg-[#E2F5FF] border-3 border-black rounded-2xl p-4 shadow-[3px_3px_0px_0px_#000]">
            <div className="flex items-center space-x-2 mb-1.5">
              <span className="w-6 h-6 bg-[#70D6FF] text-black border-2 border-black rounded-lg flex items-center justify-center font-black text-xs">
                2
              </span>
              <span className="font-black uppercase text-xs text-black">Cole a URL de Callback (Redirecionamento)</span>
            </div>
            <p className="text-xs text-gray-700 mb-2">
              No campo <strong>Authorization callback URL</strong> do GitHub, cole exatamente esta URL:
            </p>
            <div className="flex items-center space-x-2 bg-white border-2 border-black rounded-xl p-2">
              <code className="text-xs font-mono text-black font-black truncate flex-1 select-all">
                {callbackUrl}
              </code>
              <button
                type="button"
                onClick={handleCopyCallback}
                className="px-2.5 py-1 bg-[#8AC926] hover:bg-lime-400 border-2 border-black rounded-lg font-black text-xs uppercase flex items-center space-x-1 shadow-[1px_1px_0px_0px_#000] active:scale-95 transition-all cursor-pointer"
              >
                {copiedCallback ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Copy className="w-3.5 h-3.5 stroke-[2.5]" />}
                <span>{copiedCallback ? 'Copiado!' : 'Copiar'}</span>
              </button>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-[#FFF4BF] border-3 border-black rounded-2xl p-4 shadow-[3px_3px_0px_0px_#000]">
            <div className="flex items-center space-x-2 mb-1.5">
              <span className="w-6 h-6 bg-[#FFDE59] text-black border-2 border-black rounded-lg flex items-center justify-center font-black text-xs">
                3
              </span>
              <span className="font-black uppercase text-xs text-black">Gere o Client Secret e Salve no Firebase</span>
            </div>
            <p className="text-xs text-gray-700 mb-2">
              No GitHub, clique em <strong>Generate a new client secret</strong>, copie o valor completo e salve no projeto <strong>{firebaseConfig.projectId}</strong>:
            </p>
            <a
              href={`https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/providers`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-3 py-1 bg-white hover:bg-gray-100 border-2 border-black rounded-xl text-xs font-black shadow-[2px_2px_0px_0px_#000] mb-2"
            >
              <span>Abrir Firebase Console (Provedores)</span>
              <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
            </a>
            <ol className="text-xs text-gray-700 list-decimal list-inside space-y-1">
              <li>Abra o provedor <strong>GitHub</strong> e verifique se a chave está <strong>Ativada</strong>.</li>
              <li>Cole o <strong>Client ID</strong> e o novo <strong>Client Secret</strong> (sem espaços extras).</li>
              <li>Clique em <strong>Salvar</strong> no Firebase e atualize o OAuth App no GitHub.</li>
            </ol>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-2">
          <CustomButton variant="primary" size="md" onClick={onClose}>
            Entendi, Tudo Pronto!
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
