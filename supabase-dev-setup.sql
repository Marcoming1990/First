-- =====================================================
-- Supabase 开发环境 OTP 设置
-- 在 Supabase Dashboard → SQL Editor 中执行以下内容
-- =====================================================

-- 1. 创建 OTP 存储表
create table if not exists public.dev_otps (
  phone text not null,
  otp text not null,
  created_at timestamptz default now()
);

-- 允许匿名用户读取 OTP（仅开发环境需要）
grant select on public.dev_otps to anon;

-- 2. 创建 Send SMS Hook 函数
-- 这个函数会拦截短信发送，把验证码存到 dev_otps 表里
create or replace function public.hook_send_sms(event jsonb)
returns jsonb
language plpgsql
security definer
as $$
begin
  insert into public.dev_otps (phone, otp)
  values (
    event->'user'->>'phone',
    event->'sms'->>'otp'
  );

  return event;

exception when others then
  -- 不阻塞 OTP 流程
  return event;
end;
$$;

-- 3. 配置完成后，到 Dashboard 启用 Hook：
-- Authentication → Hooks → Hook (Send SMS)
-- → 选择 Database Function → public.hook_send_sms
