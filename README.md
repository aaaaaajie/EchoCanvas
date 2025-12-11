# Play-Go: 语音转画布应用

一句话：按住说话 → 自动生成文本/图片块到画布，块可拖拽并保存为 JSON。

## 技术架构

- **前端**: Vite + React + TypeScript + Antd
- **后端**: NestJS + TypeScript + PostgreSQL + Prisma
- **状态管理**: Zustand
- **拖拽功能**: @dnd-kit/core
- **数据库**: PostgreSQL

## 项目结构

```
play-go/
├── apps/
│   ├── frontend/          # React应用
│   └── backend/           # NestJS API
├── packages/
│   └── shared/            # 共享类型定义
├── docker-compose.yml     # PostgreSQL本地环境
└── package.json           # Workspace配置
```

## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 启动数据库
```bash
docker-compose up -d
```

### 3. 初始化数据库
```bash
npm run db:push
```

### 4. 启动开发服务器
```bash
npm run dev
```

- 前端: http://localhost:5173
- 后端: http://localhost:3000
- API文档: http://localhost:3000/api

## 开发指南

### 前端开发
```bash
cd apps/frontend
npm run dev
```

### 后端开发
```bash
cd apps/backend
npm run start:dev
```

### 数据库管理
```bash
npm run db:studio  # 打开Prisma Studio
```

## MVP功能

- ✅ 语音录制与ASR转文本
- ✅ 关键词触发图像生成
- ✅ 拖拽式画布块管理
- ✅ 画布保存与加载
- ✅ 自动布局排列

## API接口

- `POST /api/asr` - 语音转文本
- `POST /api/generate-image` - 文本转图像
- `POST /api/canvas/save` - 保存画布
- `GET /api/canvas/load` - 加载画布
