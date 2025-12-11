#!/bin/bash

echo "🚀 Setting up Play-Go development environment..."

# 检查Docker是否运行
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# 安装依赖
echo "📦 Installing dependencies..."
npm install

# 启动数据库
echo "🐘 Starting PostgreSQL database..."
docker-compose up -d postgres

# 等待数据库启动
echo "⏳ Waiting for database to be ready..."
sleep 10

# 生成Prisma客户端
echo "🔧 Generating Prisma client..."
cd apps/backend
npm run db:generate

# 推送数据库schema
echo "🗄️ Setting up database schema..."
npm run db:push

cd ../..

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update API keys in apps/backend/.env"
echo "2. Run 'npm run dev' to start development servers"
echo ""
echo "URLs:"
echo "- Frontend: http://localhost:5173"
echo "- Backend API: http://localhost:3000"
echo "- API Documentation: http://localhost:3000/api"
echo "- Prisma Studio: npm run db:studio"
