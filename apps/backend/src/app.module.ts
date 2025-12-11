import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { ServeStaticModule } from '@nestjs/serve-static'
import { join } from 'path'
import { AsrModule } from './modules/asr/asr.module'
import { ImageModule } from './modules/image/image.module'
import { CanvasModule } from './modules/canvas/canvas.module'
import { PrismaModule } from './database/prisma.module'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/static',
    }),
    PrismaModule,
    AsrModule,
    ImageModule,
    CanvasModule,
  ],
})
export class AppModule {}
