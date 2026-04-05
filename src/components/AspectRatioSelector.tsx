import type { AspectRatio } from '../types';
import { ASPECT_RATIOS } from '../types';

interface AspectRatioSelectorProps {
  value: AspectRatio;
  onChange: (value: AspectRatio) => void;
}

export function AspectRatioSelector({ value, onChange }: AspectRatioSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">Aspect Ratio</label>
      <div className="grid grid-cols-4 gap-2">
        {ASPECT_RATIOS.map((ratio) => (
          <button
            key={ratio.value}
            type="button"
            onClick={() => onChange(ratio.value)}
            className={`px-3 py-2 text-sm rounded-lg border transition ${
              value === ratio.value
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 hover:border-gray-400 text-gray-700'
            }`}
            title={ratio.dimensions}
          >
            {ratio.label}
          </button>
        ))}
      </div>
    </div>
  );
}
