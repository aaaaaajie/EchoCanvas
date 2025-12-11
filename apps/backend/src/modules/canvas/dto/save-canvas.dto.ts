import { IsNotEmpty, IsString, IsObject } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class SaveCanvasDto {
  @ApiProperty({
    description: '画布ID',
    example: 'canvas_1702345678',
  })
  @IsNotEmpty()
  @IsString()
  canvasId: string

  @ApiProperty({
    description: '画布数据',
    example: {
      blocks: [],
      meta: {
        title: '我的画布',
        createdAt: '2023-12-11T10:00:00Z',
        updatedAt: '2023-12-11T10:00:00Z'
      }
    },
  })
  @IsNotEmpty()
  @IsObject()
  canvas: any
}
