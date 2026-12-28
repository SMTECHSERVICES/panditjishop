import { useStore } from '../context/StoreContext';

export default function TirthDarshan() {
  const { tirths } = useStore();

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-6 min-h-[70vh]">
      <h1 className="text-2xl font-extrabold text-[#1E2952] mb-5">🛕 भारत के प्रमुख तीर्थ स्थल</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tirths.map((place) => (
          <div key={place.id} className="app-card tile-3d rounded-2xl overflow-hidden flex flex-col">
            <img
              src={place.image}
              alt={place.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = '/pandit-ji-mart-logo.png';
              }}
              className="w-full h-44 object-cover"
            />
            <div className="p-4 flex flex-col flex-1 gap-1">
              <h2 className="text-base font-extrabold text-[#1E2952]">{place.name}</h2>
              <p className="text-xs text-gray-600">📍 {place.location}</p>
              <p className="text-xs text-gray-700">🏨 रहने की सुविधा: {place.stay}</p>
              <p className="text-xs text-gray-700">📞 संपर्क: {place.contact}</p>
              {place.mapLink && (
                <a
                  href={place.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-2 text-xs font-bold text-[#7C1D1D] hover:underline"
                >
                  🗺️ रास्ता देखें (Google Maps) →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
