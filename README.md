# AI Fashion Generator

## 目录结构

- `frontend/`: Next.js 前端，包含登录页、生成工作台、历史记录页、任务详情弹窗。
- `backend/`: NestJS 后端，包含认证、任务、队列、存储、AI Provider 占位实现。

## 技术栈

- Frontend: Next.js + TypeScript + Tailwind CSS
- Backend: NestJS
- Database: Supabase Postgres + Prisma
- Auth: Supabase Auth + backend JWT
- Storage: Supabase Storage
- Queue: Redis + BullMQ

## 环境变量

根目录的 `.env.example` 已列出关键变量，实际运行时建议拆分到前后端各自的 `.env.local` / `.env`。

前端至少需要：

- `NEXT_PUBLIC_API_BASE_URL`

后端至少需要：

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_JWT_SECRET`
- `SUPABASE_DB_URL`
- `REDIS_HOST`
- `REDIS_PORT`
- `AI_PROVIDER`
- `AI_BASE_URL`
- `AI_API_KEY`

## 启动步骤

1. 安装依赖：`npm install --legacy-peer-deps`
2. 生成 Prisma Client：`npm run prisma:generate --workspace backend`
3. 配置数据库迁移：`npm run prisma:migrate --workspace backend`
4. 启动后端：`npm run dev:backend`
5. 启动前端：`npm run dev:frontend`

## 当前实现状态

- 已完成项目结构与主要页面/接口骨架。
- AI 图像生成已预留 Provider 适配层，目前使用占位 SVG 结果，便于你后续补 Nano Banana 的 API 和 URL。
- 由于本机磁盘可用空间不足，依赖安装和本地编译验证尚未完成。
