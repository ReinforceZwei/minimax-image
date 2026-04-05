import type { GenerationMode } from '../types';

interface ModeToggleProps {
  mode: GenerationMode;
  onChange: (mode: GenerationMode) => void;
}

export function ModeToggle({ mode, onChange }: ModeToggleProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">Generation Mode</label>
      <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
        <button
          type="button"
          onClick={() => onChange('text-to-image')}
          className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition ${
            mode === 'text-to-image'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Text to Image
        </button>
        <button
          type="button"
          onClick={() => onChange('image-to-image')}
          className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition ${
            mode === 'image-to-image'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Image to Image
        </button>
      </div>
    </div>
  );
}
