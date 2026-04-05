import { useState, useCallback } from 'react';
import type { ImageGenerationRequest, GenerationError } from '../types';
import { ERROR_MESSAGES } from '../types';
import { generateImage } from '../services/api';

interface UseImageGenerationReturn {
  images: string[];
  isLoading: boolean;
  error: GenerationError | null;
  generate: (apiKey: string, request: ImageGenerationRequest) => Promise<void>;
  reset: () => void;
}

export function useImageGeneration(): UseImageGenerationReturn {
  const [images, setImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<GenerationError | null>(null);

  const generate = useCallback(async (apiKey: string, request: ImageGenerationRequest) => {
    setIsLoading(true);
    setError(null);
    setImages([]);

    try {
      const response = await generateImage(apiKey, request);

      if (response.base_resp && response.base_resp.status_code !== 0) {
        setError({
          code: response.base_resp.status_code,
          message: ERROR_MESSAGES[response.base_resp.status_code] || response.base_resp.status_msg || 'Unknown error',
        });
        return;
      }

      const imageUrls = response.data.image_urls || [];
      const imageBase64 = response.data.image_base64 || [];

      if (imageUrls.length > 0) {
        setImages(imageUrls);
      } else if (imageBase64.length > 0) {
        setImages(imageBase64);
      }
    } catch (err) {
      setError({
        code: -1,
        message: err instanceof Error ? err.message : 'Network error occurred',
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setImages([]);
    setError(null);
  }, []);

  return { images, isLoading, error, generate, reset };
}
