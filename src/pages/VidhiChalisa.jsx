import { useStore } from '../context/StoreContext';

export default function VidhiChalisa() {
  const { vidhis } = useStore();

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-6 min-h-[70vh]">
      <h1 className="text-2xl font-extrabold text-center text-[#1E2952] mb-6">
        📖 पूजन विधि और चालीसा
      </h1>

      <div className="space-y-4">
        {vidhis.map((pooja) => (
          <div key={pooja.id} className="app-card rounded-2xl p-5">
            <h2 className="text-lg font-extrabold text-[#7C1D1D] mb-2">{pooja.name}</h2>
            <p className="text-xs sm:text-sm text-gray-700 whitespace-pre-line mb-3">
              📜 <strong>विधि:</strong> {pooja.vidhi}
            </p>

            {pooja.pdf && (
              <a
                href={pooja.pdf}
                download
                className="inline-block mb-3 px-3 py-1.5 rounded-lg bg-[#FFF3DB] text-xs font-bold text-[#1E2952] hover:bg-[#D49B27]"
              >
                ⬇️ विधि PDF डाउनलोड करें
              </a>
            )}

            {pooja.chalisaText && (
              <div className="bg-[#FFF8EC] border border-[#D49B27]/25 p-3.5 rounded-xl mb-3">
                <h3 className="text-xs font-bold text-[#1E2952] mb-1">🕉 चालीसा / पाठ:</h3>
                <p className="text-xs sm:text-sm text-gray-700 whitespace-pre-line">{pooja.chalisaText}</p>
              </div>
            )}

            {pooja.audio && (
              <audio controls className="mt-1 w-full">
                <source src={pooja.audio} type="audio/mp3" />
                आपका ब्राउज़र ऑडियो प्लेयर सपोर्ट नहीं करता।
              </audio>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
