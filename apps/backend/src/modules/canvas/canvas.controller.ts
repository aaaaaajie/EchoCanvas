import { Controller, Post, Get, Delete, Body, Query, Param } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger'
import { CanvasService } from './canvas.service'
import { SaveCanvasDto } from './dto/save-canvas.dto'
import { SaveCanvasResponse, LoadCanvasResponse } from '@play-go/shared'

@ApiTags('canvas')
@Controller('canvas')
export class CanvasController {
  constructor(private readonly canvasService: CanvasService) {}

  @Post('save')
  @ApiOperation({ summary: '保存画布' })
  @ApiResponse({
    status: 200,
    description: '画布保存成功',
    schema: {
      type: 'object',
      properties: {
        ok: { type: 'boolean' },
        canvasId: { type: 'string' },
      },
    },
  })
  async saveCanvas(
    @Body() saveCanvasDto: SaveCanvasDto,
  ): Promise<SaveCanvasResponse> {
    return this.canvasService.saveCanvas(saveCanvasDto)
  }

  @Get('load')
  @ApiOperation({ summary: '加载画布' })
  @ApiQuery({ name: 'canvasId', description: '画布ID', required: true })
  @ApiResponse({
    status: 200,
    description: '画布加载成功',
  })
  async loadCanvas(
    @Query('canvasId') canvasId: string,
  ): Promise<LoadCanvasResponse> {
    if (!canvasId) {
      throw new Error('Canvas ID is required')
    }
    return this.canvasService.loadCanvas(canvasId)
  }

  @Get('list')
  @ApiOperation({ summary: '获取画布列表' })
  @ApiQuery({ name: 'limit', description: '限制数量', required: false })
  @ApiQuery({ name: 'offset', description: '偏移量', required: false })
  async listCanvases(
    @Query('limit') limit: string = '10',
    @Query('offset') offset: string = '0',
  ) {
    const limitNum = parseInt(limit, 10) || 10
    const offsetNum = parseInt(offset, 10) || 0
    return this.canvasService.listCanvases(limitNum, offsetNum)
  }

  @Delete(':canvasId')
  @ApiOperation({ summary: '删除画布' })
  @ApiResponse({
    status: 200,
    description: '画布删除成功',
    schema: {
      type: 'object',
      properties: {
        ok: { type: 'boolean' },
      },
    },
  })
  async deleteCanvas(@Param('canvasId') canvasId: string) {
    return this.canvasService.deleteCanvas(canvasId)
  }
}
