import React, { useRef, useState } from 'react';
import { X, Download, Upload, FileCode, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { Note, Folder } from '../../types';
import { CustomButton } from '../common/CustomButton';

export interface ExportImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  notes: Note[];
  folders: Folder[];
  onImportData: (notes: Note[], folders: Folder[]) => void;
  onShowToast: (msg: string) => void;
}

export const ExportImportModal: React.FC<ExportImportModalProps> = ({
  isOpen,
  onClose,
  notes,
  folders,
  onImportData,
  onShowToast,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleExportJSON = () => {
    const backupData = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      folders,
      notes,
    };
    const jsonStr = JSON.stringify(backupData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `notes_plus_backup_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    onShowToast('Notes backup downloaded! 💾');
  };

  const handleExportMarkdown = () => {
    let md = `# Notes Plus — Exported Archive\n\nExported on: ${new Date().toLocaleString()}\n\n---\n\n`;
    notes.forEach((note) => {
      const folderName = folders.find((f) => f.id === note.folderId)?.name || 'Uncategorized';
      md += `## ${note.title}\n`;
      md += `**Folder:** ${folderName} | **Date:** ${note.date} ${note.time} | **Pinned:** ${note.isPinned ? 'Yes' : 'No'}\n\n`;
      if (note.tags && note.tags.length > 0) {
        md += `*Tags:* ${note.tags.map((t) => `#${t}`).join(', ')}\n\n`;
      }
      md += `${note.content}\n\n---\n\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `notes_plus_archive_${new Date().toISOString().slice(0, 10)}.md`;
    link.click();
    URL.revokeObjectURL(url);
    onShowToast('Markdown notes archive exported! 📄');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (Array.isArray(parsed.notes)) {
          const importedFolders = Array.isArray(parsed.folders) ? parsed.folders : folders;
          onImportData(parsed.notes, importedFolders);
          setImportStatus('Backup loaded successfully! 🎉');
          onShowToast('Notes restored from backup! 🎉');
          setTimeout(() => {
            setImportStatus(null);
            onClose();
          }, 1200);
        } else {
          setImportStatus('Invalid JSON format: missing notes array');
        }
      } catch (err) {
        setImportStatus('Failed to parse JSON file');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        role="dialog"
        aria-modal="true"
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-[8px_8px_0px_0px_#000] animate-pop relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
          title="Close modal"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-11 h-11 bg-[#FFDE59] border-3 border-black rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_0px_#000] rotate-[-2deg]">
            <Download className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tight leading-none">
              Backup &amp; Export
            </h3>
            <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded-md mt-1 inline-block">
              Data Portability
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {/* EXPORT SECTION */}
          <div className="bg-gray-50 border-3 border-black rounded-2xl p-4 shadow-[2px_2px_0px_0px_#000]">
            <h4 className="font-black text-sm uppercase mb-2 flex items-center space-x-1.5">
              <Download className="w-4 h-4 stroke-[2.5]" />
              <span>Export Your Notebook</span>
            </h4>
            <p className="text-xs font-bold text-gray-600 mb-3">
              Safely download all your notes ({notes.length} total) and folders ({folders.length} total) to your device.
            </p>
            <div className="flex gap-2">
              <CustomButton
                type="button"
                variant="primary"
                size="sm"
                onClick={handleExportJSON}
                icon={<FileCode className="w-4 h-4" />}
                className="flex-1"
              >
                JSON Backup
              </CustomButton>

              <CustomButton
                type="button"
                variant="cyan"
                size="sm"
                onClick={handleExportMarkdown}
                icon={<FileText className="w-4 h-4" />}
                className="flex-1"
              >
                Markdown (.md)
              </CustomButton>
            </div>
          </div>

          {/* IMPORT SECTION */}
          <div className="bg-gray-50 border-3 border-black rounded-2xl p-4 shadow-[2px_2px_0px_0px_#000]">
            <h4 className="font-black text-sm uppercase mb-2 flex items-center space-x-1.5">
              <Upload className="w-4 h-4 stroke-[2.5]" />
              <span>Restore from Backup</span>
            </h4>
            <p className="text-xs font-bold text-gray-600 mb-3">
              Upload a previously exported Notes Plus JSON backup file.
            </p>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".json"
              className="hidden"
            />

            <CustomButton
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              icon={<Upload className="w-4 h-4" />}
              className="w-full"
            >
              Choose Backup JSON File
            </CustomButton>

            {importStatus && (
              <p className={`mt-2 text-xs font-black ${importStatus.includes('success') ? 'text-green-600' : 'text-red-600'}`}>
                {importStatus}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <CustomButton
            type="button"
            variant="secondary"
            size="md"
            onClick={onClose}
          >
            Close
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
