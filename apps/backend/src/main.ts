import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: true, // 允许跨域
  })

  // 全局验证管道
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  )

  // API前缀
  app.setGlobalPrefix('api')

  // Swagger文档配置
  const config = new DocumentBuilder()
    .setTitle('Play-Go API')
    .setDescription('语音转画布应用 API')
    .setVersion('1.0')
    .addTag('asr', '语音识别')
    .addTag('image', '图像生成')
    .addTag('canvas', '画布管理')
    .build()

  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api', app, document)

  const port = process.env.PORT || 3000
  await app.listen(port)
  
  console.log(`🚀 Backend server is running on: http://localhost:${port}`)
  console.log(`📚 API Documentation: http://localhost:${port}/api`)
}

bootstrap()
