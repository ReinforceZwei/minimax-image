export type AspectRatio = '1:1' | '16:9' | '4:3' | '3:2' | '2:3' | '3:4' | '9:16' | '21:9';

export type ResponseFormat = 'url' | 'base64';

export type GenerationMode = 'text-to-image' | 'image-to-image';

export interface ImageSubjectReference {
  type: 'character';
  image_file: string;
}

export interface ImageGenerationRequest {
  model: 'image-01' | 'image-01-live';
  prompt: string;
  subject_reference?: ImageSubjectReference[];
  aspect_ratio?: AspectRatio;
  width?: number;
  height?: number;
  response_format?: ResponseFormat;
  seed?: number;
  n?: number;
  prompt_optimizer?: boolean;
}

export interface GenerationMetadata {
  success_count: number;
  failed_count: number;
}

export interface ImageGenerationResponse {
  data: {
    image_urls?: string[];
    image_base64?: string[];
  };
  metadata?: GenerationMetadata;
  id?: string;
  base_resp?: {
    status_code: number;
    status_msg?: string;
  };
}

export interface GenerationError {
  code: number;
  message: string;
}

export const ERROR_MESSAGES: Record<number, string> = {
  0: 'Success',
  1002: 'Rate limit triggered, please try again later',
  1004: 'Account authentication failed, please check if the API Key is correct',
  1008: 'Insufficient account balance',
  1026: 'Sensitive content detected in prompt',
  2013: 'Invalid input parameters, please check if the parameters are filled in as required',
  2049: 'Invalid API key',
};

export const ASPECT_RATIOS: { value: AspectRatio; label: string; dimensions: string }[] = [
  { value: '1:1', label: '1:1', dimensions: '1024x1024' },
  { value: '16:9', label: '16:9', dimensions: '1280x720' },
  { value: '4:3', label: '4:3', dimensions: '1152x864' },
  { value: '3:2', label: '3:2', dimensions: '1248x832' },
  { value: '2:3', label: '2:3', dimensions: '832x1248' },
  { value: '3:4', label: '3:4', dimensions: '864x1152' },
  { value: '9:16', label: '9:16', dimensions: '720x1280' },
  { value: '21:9', label: '21:9', dimensions: '1344x576' },
];
