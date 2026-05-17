# 开发规则

## 技术栈
- Next.js App Router
- TypeScript
- TailwindCSS
- Supabase

## 代码规范
- 不允许使用 any
- 保持组件单文件不超过 300 行
- 优先函数组件
- 使用 async/await

## 修改规则
- 修改前先分析
- 不要删除现有功能
- 不要修改无关文件
- 先给方案再写代码

## 回复语言
- 使用中文

# Supabase
- 使用官方云端 Supabase
- 使用 @supabase/supabase-js
- Supabase client 放在 lib/supabase.ts
- 不允许硬编码 key
- 所有环境变量从 .env.local 读取
- 不允许修改 .env.local