import axios from 'axios'
import { AsrResponse, GenerateImageResponse, SaveCanvasRequest, SaveCanvasResponse, LoadCanvasResponse } from '@play-go/shared'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
})

// ASR - 语音转文本
export const uploadAudio = async (audioBlob: Blob): Promise<AsrResponse> => {
  const formData = new FormData()
  formData.append('file', audioBlob, 'recording.webm')

  const response = await api.post<AsrResponse>('/asr', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

  return response.data
}

// 图像生成
export const generateImage = async (prompt: string): Promise<GenerateImageResponse> => {
  const response = await api.post<GenerateImageResponse>('/generate-image', { prompt })
  return response.data
}

// 保存画布
export const saveCanvas = async (data: SaveCanvasRequest): Promise<SaveCanvasResponse> => {
  const response = await api.post<SaveCanvasResponse>('/canvas/save', data)
  return response.data
}

// 加载画布
export const loadCanvas = async (canvasId: string): Promise<LoadCanvasResponse> => {
  const response = await api.get<LoadCanvasResponse>(`/canvas/load?canvasId=${canvasId}`)
  return response.data
}

// 检查关键词是否触发图像生成
export const shouldGenerateImage = (text: string): boolean => {
  const imageKeywords = ['画', '生成', '图片', '来一张', '画一个', '生成图片', '来张图']
  return imageKeywords.some(keyword => text.includes(keyword))
}

// 提取图像生成的提示词
export const extractImagePrompt = (text: string): string => {
  // 简单的提示词提取逻辑，可以根据需要优化
  const cleanText = text
    .replace(/画|生成|图片|来一张|画一个|生成图片|来张图/g, '')
    .trim()
  
  return cleanText || '随机图片'
}
