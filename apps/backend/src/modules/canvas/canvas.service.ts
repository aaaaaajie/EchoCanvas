import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../database/prisma.service'
import { SaveCanvasResponse, LoadCanvasResponse, Canvas } from '@play-go/shared'
import { SaveCanvasDto } from './dto/save-canvas.dto'

@Injectable()
export class CanvasService {
  constructor(private readonly prisma: PrismaService) {}

  async saveCanvas(saveCanvasDto: SaveCanvasDto): Promise<SaveCanvasResponse> {
    const { canvasId, canvas } = saveCanvasDto

    try {
      await this.prisma.canvas.upsert({
        where: { canvasId },
        create: {
          canvasId,
          data: canvas,
        },
        update: {
          data: canvas,
        },
      })

      return {
        ok: true,
        canvasId,
      }
    } catch (error) {
      console.error('Failed to save canvas:', error)
      throw new Error('Canvas save failed')
    }
  }

  async loadCanvas(canvasId: string): Promise<LoadCanvasResponse> {
    try {
      const canvasRecord = await this.prisma.canvas.findUnique({
        where: { canvasId },
      })

      if (!canvasRecord) {
        throw new Error('Canvas not found')
      }

      const canvas: Canvas = {
        id: canvasRecord.id,
        canvasId: canvasRecord.canvasId,
        blocks: (canvasRecord.data as any)?.blocks || [],
        meta: {
          ...(canvasRecord.data as any)?.meta || {},
          createdAt: canvasRecord.createdAt.toISOString(),
          updatedAt: canvasRecord.updatedAt.toISOString(),
        },
      }

      return { canvas }
    } catch (error) {
      console.error('Failed to load canvas:', error)
      throw new Error('Canvas load failed')
    }
  }

  async listCanvases(limit: number = 10, offset: number = 0) {
    try {
      const canvases = await this.prisma.canvas.findMany({
        select: {
          id: true,
          canvasId: true,
          createdAt: true,
          updatedAt: true,
          data: true,
        },
        orderBy: { updatedAt: 'desc' },
        take: limit,
        skip: offset,
      })

      return canvases.map(canvas => ({
        id: canvas.id,
        canvasId: canvas.canvasId,
        title: (canvas.data as any)?.meta?.title || '未命名画布',
        createdAt: canvas.createdAt,
        updatedAt: canvas.updatedAt,
        blockCount: (canvas.data as any)?.blocks?.length || 0,
      }))
    } catch (error) {
      console.error('Failed to list canvases:', error)
      throw new Error('Canvas list failed')
    }
  }

  async deleteCanvas(canvasId: string): Promise<{ ok: boolean }> {
    try {
      await this.prisma.canvas.delete({
        where: { canvasId },
      })

      return { ok: true }
    } catch (error) {
      console.error('Failed to delete canvas:', error)
      throw new Error('Canvas delete failed')
    }
  }
}
