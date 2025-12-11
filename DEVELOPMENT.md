# Play-Go 开发指南

## 项目概述

Play-Go 是一个语音转画布应用，用户可以通过语音输入快速生成文本和图像块，并在画布上进行拖拽排列。

## 技术栈

### 前端
- **框架**: Vite + React 18 + TypeScript
- **UI库**: Antd 5.x
- **状态管理**: Zustand
- **拖拽功能**: @dnd-kit/core
- **HTTP客户端**: Axios

### 后端
- **框架**: NestJS + TypeScript
- **数据库**: PostgreSQL + Prisma ORM
- **文档**: Swagger/OpenAPI
- **文件处理**: Multer

### 数据库设计

```sql
-- 画布表
CREATE TABLE canvas (
  id UUID PRIMARY KEY,
  canvas_id VARCHAR(255) UNIQUE,
  data JSONB,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);

-- 可选：独立的块表
CREATE TABLE blocks (
  id UUID PRIMARY KEY,
  canvas_id VARCHAR(255),
  type VARCHAR(50),
  content JSONB,
  position JSONB,
  size JSONB,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

## 开发流程

### 1. 环境准备

```bash
# 克隆项目
git clone <your-repo-url>
cd play-go

# 运行自动化setup脚本
./setup.sh

# 或者手动setup
npm install
docker-compose up -d
cd apps/backend
npm run db:generate
npm run db:push
cd ../..
```

### 2. 开发服务器

```bash
# 启动所有服务 (推荐)
npm run dev

# 或者分别启动
npm run dev:frontend  # 前端: http://localhost:5173
npm run dev:backend   # 后端: http://localhost:3000
```

### 3. 数据库管理

```bash
# 打开Prisma Studio (数据库可视化工具)
npm run db:studio

# 生成数据库客户端
npm run db:generate

# 推送schema变更
npm run db:push

# 创建迁移文件
cd apps/backend && npm run db:migrate
```

## 核心功能实现

### 1. 语音录制 (前端)

```typescript
// hooks/useAudioRecorder.ts
const useAudioRecorder = () => {
  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    const mediaRecorder = new MediaRecorder(stream)
    // ... 录制逻辑
  }
}
```

### 2. 语音识别 (后端)

```typescript
// ASR集成示例 - Azure Speech Service
const processAudioWithAzure = async (audioBuffer: Buffer) => {
  const speechConfig = sdk.SpeechConfig.fromSubscription(
    process.env.AZURE_SPEECH_KEY,
    process.env.AZURE_SPEECH_REGION
  )
  // ... ASR逻辑
}
```

### 3. 图像生成 (后端)

```typescript
// 图像生成示例 - OpenAI DALL-E
const generateImageWithDALLE = async (prompt: string) => {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  const response = await openai.images.generate({
    model: "dall-e-3",
    prompt: prompt,
    size: "1024x1024"
  })
  // ... 图像处理逻辑
}
```

### 4. 画布拖拽 (前端)

```typescript
// 使用@dnd-kit实现拖拽
const Canvas = () => {
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event
    updateBlock(active.id, {
      position: {
        x: block.position.x + delta.x,
        y: block.position.y + delta.y
      }
    })
  }
}
```

## API接口文档

### ASR 接口
```
POST /api/asr
Content-Type: multipart/form-data
Body: { file: audioFile }
Response: { text: string, confidence: number }
```

### 图像生成接口
```
POST /api/generate-image
Content-Type: application/json
Body: { prompt: string }
Response: { imageUrl: string }
```

### 画布管理接口
```
POST /api/canvas/save
Body: { canvasId: string, canvas: object }

GET /api/canvas/load?canvasId=xxx
Response: { canvas: object }
```

## 关键词触发逻辑

```typescript
// 检测图像生成关键词
const imageKeywords = ['画', '生成', '图片', '来一张', '画一个']
const shouldGenerateImage = (text: string) => 
  imageKeywords.some(keyword => text.includes(keyword))

// 提取提示词
const extractImagePrompt = (text: string) =>
  text.replace(/画|生成|图片|来一张/g, '').trim()
```

## 部署配置

### 环境变量设置

```bash
# apps/backend/.env
DATABASE_URL="postgresql://user:password@localhost:5432/play_go"
OPENAI_API_KEY="your_openai_key"
AZURE_SPEECH_KEY="your_azure_key"
AZURE_SPEECH_REGION="your_region"
```

### 生产部署

```bash
# 构建项目
npm run build

# 使用Docker部署
docker-compose -f docker-compose.prod.yml up -d
```

## 测试策略

### 前端测试
```bash
cd apps/frontend
npm run test          # 单元测试
npm run test:e2e      # E2E测试
```

### 后端测试
```bash
cd apps/backend
npm run test          # 单元测试
npm run test:e2e      # 集成测试
```

## 性能优化

1. **前端优化**
   - React.memo() 避免不必要重渲染
   - 虚拟化长列表 (react-window)
   - 图片懒加载
   - Bundle分析和代码分割

2. **后端优化**
   - 数据库连接池配置
   - API响应缓存
   - 文件上传大小限制
   - 请求频率限制

3. **数据库优化**
   - 索引优化 (canvas_id, created_at)
   - JSON字段查询优化
   - 连接池配置

## 常见问题

### 1. 录音权限问题
```javascript
// 检查浏览器支持和权限
if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
  alert('您的浏览器不支持录音功能')
}
```

### 2. 跨域问题
```typescript
// Vite代理配置 (vite.config.ts)
export default defineConfig({
  server: {
    proxy: {
      '/api': 'http://localhost:3000'
    }
  }
})
```

### 3. 文件上传大小限制
```typescript
// NestJS配置
@UseInterceptors(FileInterceptor('file', {
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
}))
```

## 扩展功能

### 1. 实时协作
- 集成Socket.IO
- 多用户画布同步
- 冲突解决策略

### 2. 云存储
- AWS S3 / 阿里云OSS
- 图片CDN加速
- 备份策略

### 3. 用户系统
- JWT认证
- 权限管理
- 画布分享

### 4. 高级功能
- 画布模板
- 版本历史
- 导出PDF/图片
- 语音情绪分析

## 贡献指南

1. Fork项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送分支 (`git push origin feature/AmazingFeature`)
5. 创建Pull Request

## 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件
