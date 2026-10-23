import React, { useState, useRef, useEffect } from 'react';
import { X, History, RotateCcw, Clock, Eye } from 'lucide-react';
import { NoteVersion } from '../../types';
import { useI18n } from '../../contexts/I18nContext';
import { CustomButton } from '../common/CustomButton';
import { animateModalEnter } from '../../lib/gsap';

export interface VersionHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  noteTitle: string;
  versions: NoteVersion[];
  onRestoreVersion: (version: NoteVersion) => Promise<void>;
  reducedMotion?: boolean;
}

export const VersionHistoryModal: React.FC<VersionHistoryModalProps> = ({
  isOpen,
  onClose,
  noteTitle,
  versions,
  onRestoreVersion,
  reducedMotion = false,
}) => {
  const { t } = useI18n();
  const modalRef = useRef<HTMLDivElement>(null);
  const [selectedVersion, setSelectedVersion] = useState<NoteVersion | null>(null);
  const [restoring, setRestoring] = useState(false);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      animateModalEnter(modalRef.current, reducedMotion);
    }
    if (versions.length > 0) {
      setSelectedVersion(versions[0]);
    } else {
      setSelectedVersion(null);
    }
  }, [isOpen, versions, reducedMotion]);

  if (!isOpen) return null;

  const handleRestore = async (v: NoteVersion) => {
    try {
      setRestoring(true);
      await onRestoreVersion(v);
      onClose();
    } finally {
      setRestoring(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-3xl shadow-[8px_8px_0px_0px_#000] relative max-h-[90vh] flex flex-col"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        <div className="flex items-center space-x-3 mb-5 shrink-0">
          <div className="w-12 h-12 bg-[#C77DFF] border-3 border-black rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_0px_#000] rotate-[-2deg]">
            <History className="w-7 h-7 text-black stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tight leading-none">
              {t.history.modalTitle}
            </h3>
            <span className="text-xs font-bold text-gray-500 mt-1 block truncate max-w-md">
              Nota: <span className="text-black font-black">{noteTitle}</span>
            </span>
          </div>
        </div>

        {versions.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center py-12 text-center">
            <Clock className="w-12 h-12 text-gray-300 mb-3" />
            <p className="font-bold text-sm text-gray-500 max-w-sm">
              {t.history.noHistory}
            </p>
          </div>
        ) : (
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 overflow-hidden">
            {/* VERSIONS LIST */}
            <div className="space-y-2 overflow-y-auto pr-1 border-r-2 border-black/10 md:pr-3">
              <span className="text-[10px] font-black uppercase tracking-wider text-gray-500">
                Snapshots ({versions.length} / 50)
              </span>
              {versions.map((v) => (
                <div
                  key={v.id}
                  onClick={() => setSelectedVersion(v)}
                  className={`p-2.5 rounded-xl border-2 border-black cursor-pointer transition-all ${
                    selectedVersion?.id === v.id
                      ? 'bg-[#FFDE59] shadow-[2px_2px_0px_0px_#000] font-black'
                      : 'bg-white hover:bg-gray-50 font-bold'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span>{t.history.version} #{v.version}</span>
                    <span className="text-[10px] text-black/60">
                      {new Date(v.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-500 truncate mt-0.5">
                    {new Date(v.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>

            {/* PREVIEW PANEL */}
            <div className="md:col-span-2 flex flex-col justify-between overflow-hidden bg-gray-50 border-3 border-black rounded-2xl p-4 shadow-[2px_2px_0px_0px_#000]">
              {selectedVersion ? (
                <>
                  <div className="flex items-center justify-between pb-2 border-b-2 border-black/10 mb-3 shrink-0">
                    <div>
                      <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded-md">
                        {t.history.version} #{selectedVersion.version}
                      </span>
                      <h4 className="font-black text-base text-black mt-1">
                        {selectedVersion.title}
                      </h4>
                    </div>
                    <span className="text-xs font-bold text-gray-500">
                      {new Date(selectedVersion.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex-1 overflow-y-auto pr-2 text-xs md:text-sm font-bold text-black/80 whitespace-pre-line leading-relaxed mb-4">
                    {selectedVersion.content || <span className="italic text-gray-400">Conteúdo vazio</span>}
                  </div>

                  <div className="flex justify-end pt-2 border-t-2 border-black/10 shrink-0">
                    <CustomButton
                      type="button"
                      variant="primary"
                      size="sm"
                      disabled={restoring}
                      onClick={() => handleRestore(selectedVersion)}
                      icon={<RotateCcw className="w-4 h-4" />}
                    >
                      {restoring ? t.common.loading : t.history.restoreVersion}
                    </CustomButton>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-full text-xs font-bold text-gray-400">
                  Selecione uma versão ao lado para visualizar
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-5 flex justify-end shrink-0 pt-3 border-t-2 border-black/15">
          <CustomButton type="button" variant="secondary" size="md" onClick={onClose}>
            {t.common.cancel}
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
