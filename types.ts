export interface ImageState {
  file: File | null;
  previewUrl: string | null;
  base64Data: string | null;
  mimeType: string | null;
}

export interface EditResult {
  imageUrl: string;
  timestamp: number;
}

export enum AppStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}