import type { ImageGenerationRequest, ImageGenerationResponse } from '../types';

const API_BASE_URL = 'https://api.minimax.io';

export async function generateImage(
  apiKey: string,
  request: ImageGenerationRequest
): Promise<ImageGenerationResponse> {
  const response = await fetch(`${API_BASE_URL}/v1/image_generation`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: ImageGenerationResponse = await response.json();
  return data;
}
