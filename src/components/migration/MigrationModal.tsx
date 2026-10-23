import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, CheckCircle2, AlertTriangle, X } from 'lucide-react';
import { useI18n } from '../../contexts/I18nContext';
import { CustomButton } from '../common/CustomButton';
import { animateModalEnter } from '../../lib/gsap';

export interface MigrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onMigrate: () => Promise<void>;
  reducedMotion?: boolean;
}

export const MigrationModal: React.FC<MigrationModalProps> = ({
  isOpen,
  onClose,
  onMigrate,
  reducedMotion = false,
}) => {
  const { t } = useI18n();
  const modalRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [backupSaved, setBackupSaved] = useState(false);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      animateModalEnter(modalRef.current, reducedMotion);
    }
  }, [isOpen, reducedMotion]);

  if (!isOpen) return null;

  const handleDownloadBackupFirst = () => {
    const rawNotes = localStorage.getItem('notes_plus_notes') || '[]';
    const rawFolders = localStorage.getItem('notes_plus_folders') || '[]';
    const backupObj = {
      backupDate: new Date().toISOString(),
      notes: JSON.parse(rawNotes),
      folders: JSON.parse(rawFolders),
    };
    const blob = new Blob([JSON.stringify(backupObj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `notes_plus_pre_migration_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupSaved(true);
  };

  const handleConfirmMigration = async () => {
    try {
      setLoading(true);
      // Ensure backup is always generated prior to migration
      handleDownloadBackupFirst();
      await onMigrate();
      onClose();
    } catch (e) {
      console.error('Migration failed:', e);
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
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-[8px_8px_0px_0px_#000] relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-[#FFDE59] border-3 border-black rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_0px_#000] rotate-[-2deg]">
            <Upload className="w-7 h-7 text-black stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tight leading-none">
              {t.migration.title}
            </h3>
            <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded-md mt-1 inline-block">
              Notes Plus V1 → V2 Cloud
            </span>
          </div>
        </div>

        <p className="text-sm font-bold text-gray-700 leading-relaxed mb-6">
          {t.migration.description}
        </p>

        <div className="bg-yellow-50 border-3 border-black rounded-2xl p-4 shadow-[2px_2px_0px_0px_#000] mb-6 flex items-start space-x-3">
          <Download className="w-5 h-5 text-black shrink-0 mt-0.5" />
          <div className="text-xs font-bold text-gray-800">
            <span className="font-black uppercase block mb-0.5">Segurança em Primeiro Lugar:</span>
            Um arquivo JSON de backup será automaticamente baixado antes do envio para a nuvem.
          </div>
        </div>

        <div className="flex gap-3">
          <CustomButton
            type="button"
            variant="secondary"
            size="md"
            onClick={onClose}
            className="flex-1"
          >
            {t.migration.skipButton}
          </CustomButton>

          <CustomButton
            type="button"
            variant="primary"
            size="md"
            disabled={loading}
            onClick={handleConfirmMigration}
            className="flex-1"
          >
            {loading ? t.common.loading : t.migration.importButton}
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
