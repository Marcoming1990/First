const errorMessages: Record<string, string> = {
  "Invalid login credentials": "邮箱或密码错误",
  "Email not confirmed": "邮箱尚未验证，请查收确认邮件",
  "User already registered": "该邮箱已被注册",
  "Password should be at least 6 characters": "密码至少需要 6 个字符",
  "Signup requires a valid password": "请设置有效的密码",
  "Email rate limit exceeded": "发送过于频繁，请稍后再试",
  "Invalid email": "邮箱格式无效",
  "auth_callback_error": "登录验证失败，请重试",
  "confirm_error": "邮箱确认失败，请重试",
  "Unauthorized": "请先登录",
  "Invalid phone number": "手机号格式不正确",
  "Phone number required": "请输入手机号",
  "SMS rate limit exceeded": "短信发送过于频繁，请稍后再试",
  "Phone sign up requires a phone number": "请输入手机号",
  "Token has expired or is invalid": "验证码已过期或无效，请重新发送",
  "SMS code required": "请输入验证码",
  "sign_up_disabled": "手机注册暂未开放",
};

export function getAuthErrorMessage(message: string): string {
  return errorMessages[message] ?? message;
}
