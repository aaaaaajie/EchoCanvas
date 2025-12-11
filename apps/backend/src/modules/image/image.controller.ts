import { Controller, Post, Body } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger'
import { ImageService } from './image.service'
import { GenerateImageDto } from './dto/generate-image.dto'
import { GenerateImageResponse } from '@play-go/shared'

@ApiTags('image')
@Controller('generate-image')
export class ImageController {
  constructor(private readonly imageService: ImageService) {}

  @Post()
  @ApiOperation({ summary: '生成图片' })
  @ApiResponse({
    status: 200,
    description: '图片生成成功',
    schema: {
      type: 'object',
      properties: {
        imageUrl: { type: 'string', description: '图片URL' },
      },
    },
  })
  async generateImage(
    @Body() generateImageDto: GenerateImageDto,
  ): Promise<GenerateImageResponse> {
    return this.imageService.generateImage(generateImageDto.prompt)
  }
}
