import { create } from 'zustand'
import { Block, Canvas } from '@play-go/shared'

interface CanvasState {
  // 画布状态
  canvas: Canvas | null
  blocks: Block[]
  
  // UI状态
  isRecording: boolean
  isProcessing: boolean
  
  // 操作方法
  addBlock: (block: Block) => void
  updateBlock: (id: string, updates: Partial<Block>) => void
  deleteBlock: (id: string) => void
  setBlocks: (blocks: Block[]) => void
  
  // 录音状态
  setIsRecording: (recording: boolean) => void
  setIsProcessing: (processing: boolean) => void
  
  // 画布操作
  saveCanvas: () => Promise<void>
  loadCanvas: (canvasId: string) => Promise<void>
  createNewCanvas: () => void
}

export const useCanvasStore = create<CanvasState>((set, get) => ({
  canvas: null,
  blocks: [],
  isRecording: false,
  isProcessing: false,

  addBlock: (block) => {
    set((state) => ({
      blocks: [...state.blocks, block]
    }))
  },

  updateBlock: (id: string, updates: Partial<Block>) => {
    set((state) => ({
      blocks: state.blocks.map((block) =>
        block.id === id ? { ...block, ...updates } as Block : block
      )
    }))
  },

  deleteBlock: (id) => {
    set((state) => ({
      blocks: state.blocks.filter((block) => block.id !== id)
    }))
  },

  setBlocks: (blocks) => {
    set({ blocks })
  },

  setIsRecording: (recording) => {
    set({ isRecording: recording })
  },

  setIsProcessing: (processing) => {
    set({ isProcessing: processing })
  },

  saveCanvas: async () => {
    const { canvas, blocks } = get()
    if (!canvas) return

    try {
      // 这里调用API保存画布
      console.log('Saving canvas:', { canvas, blocks })
    } catch (error) {
      console.error('Failed to save canvas:', error)
    }
  },

  loadCanvas: async (canvasId) => {
    try {
      // 这里调用API加载画布
      console.log('Loading canvas:', canvasId)
    } catch (error) {
      console.error('Failed to load canvas:', error)
    }
  },

  createNewCanvas: () => {
    const now = new Date().toISOString()
    const newCanvas: Canvas = {
      id: '',
      canvasId: `canvas_${Date.now()}`,
      blocks: [],
      meta: {
        createdAt: now,
        updatedAt: now
      }
    }
    set({ canvas: newCanvas, blocks: [] })
  }
}))
