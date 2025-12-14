"use client";

import { karnatakaCities } from "@/data/cities";

interface Props {
  open: boolean;
  onClose: () => void;
  onSelect: (city: string) => void;
}

export default function LocationModal({ open, onClose, onSelect }: Props) {
  if (!open) return null;

  const availableCities = karnatakaCities.filter(c => c.enabled);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-4 sm:p-6 rounded-xl w-full max-w-sm sm:max-w-md max-h-[80vh] overflow-y-auto">
        <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Select Location</h2>

        {availableCities.length === 0 && (
          <p className="text-gray-600 text-sm sm:text-base">No cities enabled.</p>
        )}

        <div className="flex flex-col gap-2">
          {availableCities.map(city => (
            <button
              key={city.name}
              className="px-4 py-2.5 sm:py-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors text-sm sm:text-base font-medium text-left"
              onClick={() => {
                onSelect(city.name);
                onClose();
              }}
            >
              {city.name}
            </button>
          ))}
        </div>

        <button
          className="mt-4 text-red-500 underline text-sm sm:text-base font-medium"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}
