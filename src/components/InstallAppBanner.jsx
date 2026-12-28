import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';

export default function InstallAppBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (!deferredPrompt || dismissed) return null;

  const handleInstall = async () => {
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  return (
    <div className="mx-3 sm:mx-auto max-w-2xl mt-3 mb-1 p-3 rounded-2xl bg-[#1E2952] text-white shadow-lg border border-[#D49B27]/50 flex items-center gap-3 animate-slide-up">
      <img
        src="/pandit-ji-mart-logo.png"
        alt="Pandit Ji Mart App"
        className="w-11 h-11 rounded-full object-contain bg-white/10 shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-[#F6D57A] truncate">Pandit Ji Mart ऐप इंस्टॉल करें</p>
        <p className="text-[11px] text-white/80 truncate">तेज़ और आसान मोबाइल अनुभव पाएं</p>
      </div>
      <button
        onClick={handleInstall}
        className="px-3 py-1.5 rounded-full bg-[#D49B27] text-[#1E2952] text-xs font-bold flex items-center gap-1 shrink-0 tap-scale"
      >
        <Download size={14} /> इंस्टॉल
      </button>
      <button
        onClick={() => setDismissed(true)}
        aria-label="बंद करें"
        className="p-1 text-white/70 hover:text-white"
      >
        <X size={16} />
      </button>
    </div>
  );
}
