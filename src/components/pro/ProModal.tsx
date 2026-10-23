import React from 'react';
import { X, Sparkles, Check, Smile, Zap, Shield, Cloud, Palette, Star } from 'lucide-react';
import { CustomButton } from '../common/CustomButton';

export interface ProModalProps {
  isOpen: boolean;
  onClose: () => void;
  isProUnlocked: boolean;
  onTogglePro: () => void;
}

export const ProModal: React.FC<ProModalProps> = ({
  isOpen,
  onClose,
  isProUnlocked,
  onTogglePro,
}) => {
  if (!isOpen) return null;

  const perks = [
    { title: 'Unlimited Cartoon Folders', desc: 'Create infinite categorized decks with custom swatches', icon: <Palette className="w-5 h-5 text-black" /> },
    { title: 'Lightning Instant Search', desc: 'Deep full-text filtering across all folders and archives', icon: <Zap className="w-5 h-5 text-black" /> },
    { title: 'Cloud & Offline Sync', desc: 'Seamlessly works in offline mode with complete LocalStorage encryption', icon: <Cloud className="w-5 h-5 text-black" /> },
    { title: 'Private Pin Protection', desc: 'Lock sensitive notes with a comic cartoon passkey badge', icon: <Shield className="w-5 h-5 text-black" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        role="dialog"
        aria-modal="true"
        className="bg-white border-4 border-black rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-[8px_8px_0px_0px_#000] animate-pop relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-rose-400 hover:bg-rose-500 border-2 border-black p-1.5 rounded-xl shadow-[2px_2px_0px_0px_#000] active:translate-y-0.5 cursor-pointer"
          title="Close modal"
        >
          <X className="w-5 h-5 stroke-[3]" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FF9F1C] border-4 border-black rounded-3xl shadow-[4px_4px_0px_0px_#000] mb-3 rotate-[-3deg]">
            <Smile className="w-9 h-9 text-black stroke-[2.5]" />
          </div>
          <h3 className="text-3xl font-black uppercase tracking-tight leading-tight">
            {isProUnlocked ? 'Notes Pro Active!' : 'Unlock Notes Pro!'}
          </h3>
          <p className="text-xs md:text-sm font-bold text-gray-600 mt-1">
            Supercharge your creative thought flow with cartoon superpowers.
          </p>
        </div>

        <div className="space-y-3 mb-6">
          {perks.map((perk, i) => (
            <div
              key={i}
              className="flex items-start space-x-3 p-3 bg-gray-50 border-3 border-black rounded-2xl shadow-[2px_2px_0px_0px_#000]"
            >
              <div className="p-2 bg-yellow-300 border-2 border-black rounded-xl shrink-0 shadow-[1px_1px_0px_0px_#000]">
                {perk.icon}
              </div>
              <div>
                <h4 className="font-black text-sm uppercase leading-tight">{perk.title}</h4>
                <p className="text-xs font-bold text-gray-500 mt-0.5">{perk.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#70D6FF] border-3 border-black rounded-2xl p-4 shadow-[3px_3px_0px_0px_#000] mb-6 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded-md">
              Special Pass
            </span>
            <div className="text-xl font-black mt-1">$0 / Free Forever</div>
            <p className="text-[11px] font-bold text-black/80">Cartoon community edition license</p>
          </div>
          <div className="w-10 h-10 bg-white border-2 border-black rounded-xl flex items-center justify-center rotate-6 shadow-[2px_2px_0px_0px_#000]">
            <Star className="w-6 h-6 text-black fill-yellow-300" />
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
            Close
          </CustomButton>

          <CustomButton
            type="button"
            variant={isProUnlocked ? 'green' : 'primary'}
            size="md"
            onClick={() => {
              onTogglePro();
              onClose();
            }}
            icon={<Sparkles className="w-4 h-4 stroke-[2.5]" />}
            className="flex-1"
          >
            {isProUnlocked ? 'Revert to Standard' : 'Activate Pro Now 🚀'}
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
