import { IsNotEmpty } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class AsrUploadDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: '音频文件',
  })
  @IsNotEmpty()
  file: any
}
