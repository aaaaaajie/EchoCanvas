// Block类型定义
export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface BaseBlock {
  id: string;
  type: 'text' | 'image';
  position: Position;
  size: Size;
  createdAt: string;
  updatedAt: string;
}

export interface TextBlock extends BaseBlock {
  type: 'text';
  content: string;
  fontSize?: number;
  color?: string;
}

export interface ImageBlock extends BaseBlock {
  type: 'image';
  imageUrl: string;
  prompt?: string;
  alt?: string;
}

export type Block = TextBlock | ImageBlock;

// Canvas类型定义
export interface Canvas {
  id: string;
  canvasId: string;
  blocks: Block[];
  meta: {
    title?: string;
    description?: string;
    createdAt: string;
    updatedAt: string;
  };
}

// API请求/响应类型
export interface AsrRequest {
  file: any; // 文件类型，前端为File，后端为Buffer
}

export interface AsrResponse {
  text: string;
  confidence?: number;
}

export interface GenerateImageRequest {
  prompt: string;
}

export interface GenerateImageResponse {
  imageUrl: string;
}

export interface SaveCanvasRequest {
  canvasId: string;
  canvas: Omit<Canvas, 'id'>;
}

export interface SaveCanvasResponse {
  ok: boolean;
  canvasId: string;
}

export interface LoadCanvasResponse {
  canvas: Canvas;
}

// 错误响应类型
export interface ErrorResponse {
  message: string;
  statusCode: number;
  timestamp: string;
  path: string;
}
