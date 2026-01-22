# 邮件发送配置说明

## 当前状态

联系表单API已正常工作，但邮件目前只记录到控制台，需要配置SMTP才能实际发送邮件到 `menarush2022@gmail.com`。

## 配置步骤

### 方法1：使用Gmail SMTP（如果账号支持）

**注意**：某些Google账号可能不支持应用专用密码。如果遇到"账号不支持此设置"错误，请使用方法2或方法3。

1. **创建 `.env.local` 文件**（在项目根目录）

2. **添加以下配置**：
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

3. **获取Gmail应用密码**（如果账号支持）：
   - 登录你的Google账号
   - 启用两步验证：https://myaccount.google.com/security
   - 尝试生成应用密码：https://myaccount.google.com/apppasswords
   - 如果显示"账号不支持"，请使用下面的替代方案

### 方法2：使用其他SMTP服务（推荐替代方案）

#### 选项A：使用Outlook/Hotmail
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASSWORD=your-password
```

#### 选项B：使用企业邮箱
```env
SMTP_HOST=smtp.你的域名.com
SMTP_PORT=587
SMTP_USER=noreply@你的域名.com
SMTP_PASSWORD=your-password
```

#### 选项C：使用SendGrid（免费额度：100封/天）
1. 注册账号：https://sendgrid.com
2. 创建API密钥
3. 配置：
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=你的SendGrid_API密钥
```

### 方法3：使用Resend（⭐ 推荐，最简单）

Resend是专为开发者设计的邮件服务，免费额度充足（每月3000封），配置最简单。

**Resend已集成到代码中，只需配置API密钥即可！**

1. **注册并获取API密钥**：
   - 访问：https://resend.com
   - 注册免费账号
   - 创建API密钥（以 `re_` 开头）

2. **配置环境变量**：
   创建 `.env.local` 文件，添加：
   ```env
   RESEND_API_KEY=re_你的API密钥
   ```

3. **重启开发服务器**：
   ```bash
   npm run dev
   ```

**完成！** 现在邮件会直接发送到 `menarush2022@gmail.com`。

## 验证配置

配置完成后，提交联系表单，你应该能在 `menarush2022@gmail.com` 收到邮件，而不是只在控制台看到日志。

## 注意事项

- `.env.local` 文件不会被提交到Git（已在.gitignore中）
- 生产环境部署时，需要在部署平台（如Vercel）设置环境变量
- 确保SMTP服务允许从你的服务器IP发送邮件
- 如果Gmail不支持，建议使用SendGrid或Resend等专业邮件服务

