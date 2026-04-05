interface OptionsPanelProps {
  promptOptimizer: boolean;
  onPromptOptimizerChange: (value: boolean) => void;
  seed: string;
  onSeedChange: (value: string) => void;
  model: string;
  onModelChange: (value: string) => void;
  mode: 'text-to-image' | 'image-to-image';
}

export function OptionsPanel({
  promptOptimizer,
  onPromptOptimizerChange,
  seed,
  onSeedChange,
  model,
  onModelChange,
  mode,
}: OptionsPanelProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Model</label>
        <select
          value={model}
          onChange={(e) => onModelChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
        >
          <option value="image-01">image-01</option>
          {mode === 'image-to-image' && (
            <option value="image-01-live">image-01-live</option>
          )}
        </select>
      </div>

      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700">Prompt Optimizer</label>
        <button
          type="button"
          onClick={() => onPromptOptimizerChange(!promptOptimizer)}
          className={`relative w-11 h-6 rounded-full transition ${
            promptOptimizer ? 'bg-blue-600' : 'bg-gray-300'
          }`}
        >
          <span
            className={`absolute top-1 w-4 h-4 bg-white rounded-full transition ${
              promptOptimizer ? 'left-6' : 'left-1'
            }`}
          />
        </button>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Seed (optional)
        </label>
        <input
          type="number"
          value={seed}
          onChange={(e) => onSeedChange(e.target.value)}
          placeholder="Random seed for reproducibility"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
        />
      </div>
    </div>
  );
}
