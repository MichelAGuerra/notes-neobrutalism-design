import React, { useState, useRef, useEffect } from 'react';
import { X, FileCode, Plus, Sparkles, BookOpen, Check } from 'lucide-react';
import { Template } from '../../types';
import { useI18n } from '../../contexts/I18nContext';
import { getNativeTemplates } from '../../i18n/nativeTemplates';
import { CustomButton } from '../common/CustomButton';
import { animateModalEnter } from '../../lib/gsap';

export interface TemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  customTemplates: Template[];
  onSelectTemplate: (template: Template) => void;
  reducedMotion?: boolean;
}

export const TemplatesModal: React.FC<TemplatesModalProps> = ({
  isOpen,
  onClose,
  customTemplates,
  onSelectTemplate,
  reducedMotion = false,
}) => {
  const { lang, t } = useI18n();
  const modalRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'native' | 'custom'>('native');

  const nativeTemplates = getNativeTemplates(lang);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      animateModalEnter(modalRef.current, reducedMotion);
    }
  }, [isOpen, reducedMotion]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-2xl shadow-[8px_8px_0px_0px_#000] relative max-h-[90vh] flex flex-col"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        <div className="flex items-center space-x-3 mb-5 shrink-0">
          <div className="w-12 h-12 bg-[#FF9F1C] border-3 border-black rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_0px_#000] rotate-[-2deg]">
            <BookOpen className="w-7 h-7 text-black stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tight leading-none">
              {t.templates.modalTitle}
            </h3>
            <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded-md mt-1 inline-block">
              {t.templates.chooseTemplate}
            </span>
          </div>
        </div>

        {/* TAB TOGGLE */}
        <div className="flex bg-gray-100 border-3 border-black rounded-2xl p-1 mb-5 shrink-0 shadow-[2px_2px_0px_0px_#000]">
          <button
            type="button"
            onClick={() => setActiveTab('native')}
            className={`flex-1 py-2 font-black text-xs uppercase rounded-xl transition-all cursor-pointer ${
              activeTab === 'native' ? 'bg-[#FFDE59] border-2 border-black shadow-[2px_2px_0px_0px_#000]' : 'text-gray-600 hover:text-black'
            }`}
          >
            {t.templates.nativeCategory} ({nativeTemplates.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('custom')}
            className={`flex-1 py-2 font-black text-xs uppercase rounded-xl transition-all cursor-pointer ${
              activeTab === 'custom' ? 'bg-[#70D6FF] border-2 border-black shadow-[2px_2px_0px_0px_#000]' : 'text-gray-600 hover:text-black'
            }`}
          >
            {t.templates.customCategory} ({customTemplates.length})
          </button>
        </div>

        {/* TEMPLATES LIST */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-3.5">
          {(activeTab === 'native' ? nativeTemplates : customTemplates).map((tpl) => (
            <div
              key={tpl.id}
              className="p-4 rounded-2xl border-3 border-black bg-white shadow-[3px_3px_0px_0px_#000] hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_#000] transition-all flex flex-col justify-between"
            >
              <div className="mb-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-black uppercase bg-[#C77DFF] border border-black px-2 py-0.5 rounded-md">
                    {tpl.category}
                  </span>
                </div>
                <h4 className="font-black text-base text-black leading-tight">{tpl.name}</h4>
                <p className="text-xs font-bold text-gray-500 line-clamp-2 mt-1">
                  {tpl.content.replace(/[#*`[\]]/g, '').trim()}
                </p>
              </div>

              <div className="flex justify-end pt-2 border-t-2 border-black/10">
                <CustomButton
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    onSelectTemplate(tpl);
                    onClose();
                  }}
                  icon={<Sparkles className="w-3.5 h-3.5" />}
                >
                  {t.templates.useTemplate}
                </CustomButton>
              </div>
            </div>
          ))}

          {activeTab === 'custom' && customTemplates.length === 0 && (
            <div className="text-center py-8 bg-gray-50 border-2 border-dashed border-black/30 rounded-2xl p-6">
              <p className="font-bold text-xs text-gray-500">
                Você ainda não salvou nenhum modelo customizado. No editor de notas, clique em &ldquo;Salvar como Modelo&rdquo; para reutilizar suas anotações!
              </p>
            </div>
          )}
        </div>

        <div className="mt-5 flex justify-end shrink-0 pt-3 border-t-2 border-black/15">
          <CustomButton type="button" variant="secondary" size="md" onClick={onClose}>
            {t.common.cancel}
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
