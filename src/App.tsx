import { useState } from 'react';
import type { GenerationMode, AspectRatio, ImageGenerationRequest } from './types';
import { useImageGeneration } from './hooks/useImageGeneration';
import { ApiKeyInput } from './components/ApiKeyInput';
import { ModeToggle } from './components/ModeToggle';
import { PromptInput } from './components/PromptInput';
import { ImageUploader } from './components/ImageUploader';
import { AspectRatioSelector } from './components/AspectRatioSelector';
import { ImageCountSelector } from './components/ImageCountSelector';
import { OptionsPanel } from './components/OptionsPanel';
import { GenerateButton } from './components/GenerateButton';
import { ImageGallery } from './components/ImageGallery';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [mode, setMode] = useState<GenerationMode>('text-to-image');
  const [prompt, setPrompt] = useState('');
  const [subjectImage, setSubjectImage] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [imageCount, setImageCount] = useState(1);
  const [promptOptimizer, setPromptOptimizer] = useState(false);
  const [seed, setSeed] = useState('');
  const [model, setModel] = useState('image-01');

  const { images, isLoading, error, generate } = useImageGeneration();

  const canGenerate = apiKey.trim() !== '' && prompt.trim() !== '' && 
    (mode === 'text-to-image' || subjectImage !== '');

  const handleGenerate = async () => {
    const request: ImageGenerationRequest = {
      model: model as 'image-01' | 'image-01-live',
      prompt,
      aspect_ratio: aspectRatio,
      n: imageCount,
      prompt_optimizer: promptOptimizer,
      response_format: 'url',
    };

    if (seed) {
      request.seed = parseInt(seed);
    }

    if (mode === 'image-to-image' && subjectImage) {
      request.subject_reference = [
        {
          type: 'character',
          image_file: subjectImage,
        },
      ];
    }

    await generate(apiKey, request);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">MiniMax Image Generation</h1>
          <p className="text-gray-600 mt-2">Create stunning images with AI</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
          <ApiKeyInput value={apiKey} onChange={setApiKey} />
          <ModeToggle mode={mode} onChange={setMode} />
          <PromptInput value={prompt} onChange={setPrompt} />
          
          {mode === 'image-to-image' && (
            <ImageUploader 
              onImageSelected={setSubjectImage}
              imagePreview={subjectImage}
            />
          )}

          <AspectRatioSelector value={aspectRatio} onChange={setAspectRatio} />
          <ImageCountSelector value={imageCount} onChange={setImageCount} />
          
          <div className="border-t pt-6">
            <OptionsPanel
              promptOptimizer={promptOptimizer}
              onPromptOptimizerChange={setPromptOptimizer}
              seed={seed}
              onSeedChange={setSeed}
              model={model}
              onModelChange={setModel}
              mode={mode}
            />
          </div>

          <GenerateButton
            onClick={handleGenerate}
            isLoading={isLoading}
            disabled={!canGenerate}
          />

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 font-medium">Error: {error.message}</p>
              <p className="text-red-600 text-sm mt-1">Code: {error.code}</p>
            </div>
          )}
        </div>

        {images.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <ImageGallery images={images} />
          </div>
        )}

        <footer className="text-center text-gray-500 text-sm">
          Powered by MiniMax API
        </footer>
      </div>
    </div>
  );
}

export default App;
