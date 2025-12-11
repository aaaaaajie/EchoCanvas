#!/bin/bash

echo "🔍 Checking Play-Go project setup..."

# 检查依赖
echo "📦 Checking dependencies..."

# 检查主项目依赖
if [ -f "package.json" ]; then
    echo "✅ Root package.json exists"
else
    echo "❌ Root package.json missing"
    exit 1
fi

# 检查共享包
if [ -f "packages/shared/package.json" ]; then
    echo "✅ Shared package exists"
    cd packages/shared
    if npm run build; then
        echo "✅ Shared package builds successfully"
    else
        echo "❌ Shared package build failed"
        exit 1
    fi
    cd ../..
else
    echo "❌ Shared package missing"
    exit 1
fi

# 检查前端
if [ -f "apps/frontend/package.json" ]; then
    echo "✅ Frontend package exists"
    cd apps/frontend
    if npx tsc --noEmit; then
        echo "✅ Frontend TypeScript check passed"
    else
        echo "❌ Frontend TypeScript check failed"
        exit 1
    fi
    cd ../..
else
    echo "❌ Frontend package missing"
    exit 1
fi

# 检查后端
if [ -f "apps/backend/package.json" ]; then
    echo "✅ Backend package exists"
    cd apps/backend
    if npx tsc --noEmit; then
        echo "✅ Backend TypeScript check passed"
    else
        echo "❌ Backend TypeScript check failed"
        exit 1
    fi
    cd ../..
else
    echo "❌ Backend package missing"
    exit 1
fi

# 检查Docker配置
if [ -f "docker-compose.yml" ]; then
    echo "✅ Docker Compose configuration exists"
else
    echo "❌ Docker Compose configuration missing"
fi

echo ""
echo "🎉 Project setup verification complete!"
echo ""
echo "Ready to start development:"
echo "1. Start database: docker-compose up -d"
echo "2. Initialize database: cd apps/backend && npm run db:push"
echo "3. Start dev servers: npm run dev"
