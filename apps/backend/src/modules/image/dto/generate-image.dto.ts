import { IsNotEmpty, IsString } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class GenerateImageDto {
  @ApiProperty({
    description: '图像生成提示词',
    example: '北京天坛手绘风格草图',
  })
  @IsNotEmpty()
  @IsString()
  prompt: string
}
