# MENARUSH TECHNOLOGY Website

A clean, minimal, and professional website for MENARUSH TECHNOLOGY, an Egypt-registered technology company specializing in software engineering, digital platforms, and local operational support for international businesses.

## Features

- **Clean Design**: Minimal, professional design focused on clarity and compliance
- **Responsive**: Fully responsive layout that works on all devices
- **Professional Tone**: Calm, professional, compliance-focused content without marketing hype
- **Clear Service Boundaries**: Transparent communication about services and limitations
- **Contact Form**: Functional contact form with email sending capability

## Pages

- **Home**: Overview of the company and services
- **Solutions**: Software & SaaS development, digital platforms, data solutions, and local operations
- **Industries**: Technology support for e-commerce, gaming, and social platforms
- **Capabilities**: Full-stack engineering, cloud integration, and local operations
- **Compliance & Trust**: Information about licensing, data protection, and regulatory compliance
- **About**: Company information and philosophy
- **Contact**: Contact form and information

## Technology Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React**: UI library
- **Nodemailer**: Email sending functionality

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
Create a `.env.local` file in the root directory with the following:

```env
# SMTP Configuration for Email Sending
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

**For Gmail:**
- Enable 2-Step Verification in your Google Account
- Generate an App Password (not your regular password)
- Use the App Password in `SMTP_PASSWORD`

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Email Configuration

The contact form sends emails to `menarush2022@gmail.com`. 

**当前状态**：API已正常工作，但需要配置SMTP才能实际发送邮件。

**配置步骤**：

1. 在项目根目录创建 `.env.local` 文件
2. 添加以下配置：
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

3. **Gmail配置**：
   - 启用两步验证：https://myaccount.google.com/security
   - 生成应用密码：https://myaccount.google.com/apppasswords
   - 将生成的16位密码填入 `SMTP_PASSWORD`

4. 重启开发服务器：`npm run dev`

**注意**：未配置SMTP时，邮件会记录到控制台但不实际发送。详细说明请查看 `EMAIL_SETUP.md`

## Project Structure

```
menarush2026/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── contact/       # Contact form API
│   ├── page.tsx           # Home page
│   ├── solutions/         # Solutions page
│   ├── industries/        # Industries page
│   ├── capabilities/      # Capabilities page
│   ├── compliance/        # Compliance & Trust page
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Logo.tsx          # Logo component
│   ├── Navigation.tsx    # Navigation component
│   └── Footer.tsx        # Footer component
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## Design Principles

- **No Marketing Hype**: Content is factual and straightforward
- **Clear Boundaries**: Services and limitations are clearly communicated
- **Compliance-Focused**: Emphasis on regulatory adherence and licensing
- **Professional Standards**: All content reflects professional service delivery
- **Dark Theme**: Professional dark UI with orange accent color

## License

This project is proprietary to MENARUSH TECHNOLOGY.
