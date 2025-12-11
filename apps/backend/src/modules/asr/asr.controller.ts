import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  HttpException,
  HttpStatus,
} from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import { ApiTags, ApiConsumes, ApiBody, ApiResponse } from '@nestjs/swagger'
import { AsrService } from './asr.service'
import { AsrUploadDto } from './dto/asr-upload.dto'
import { AsrResponse } from '@play-go/shared'

@ApiTags('asr')
@Controller('asr')
export class AsrController {
  constructor(private readonly asrService: AsrService) {}

  @Post()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: '音频文件上传',
    type: AsrUploadDto,
  })
  @ApiResponse({
    status: 200,
    description: '语音识别成功',
    schema: {
      type: 'object',
      properties: {
        text: { type: 'string', description: '识别的文本' },
        confidence: { type: 'number', description: '识别置信度' },
      },
    },
  })
  @UseInterceptors(
    FileInterceptor('file', {
      limits: {
        fileSize: 10 * 1024 * 1024, // 10MB
      },
      fileFilter: (req, file, callback) => {
        if (file.mimetype.startsWith('audio/')) {
          callback(null, true)
        } else {
          callback(new Error('Only audio files are allowed!'), false)
        }
      },
    }),
  )
  async uploadAudio(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<AsrResponse> {
    if (!file) {
      throw new HttpException('No audio file provided', HttpStatus.BAD_REQUEST)
    }

    try {
      const result = await this.asrService.processAudio(file.buffer)
      return result
    } catch (error) {
      console.error('ASR processing error:', error)
      throw new HttpException(
        'Audio processing failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      )
    }
  }
}
