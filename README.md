# Nuxt 3 + Electron 模板

一个使用 Nuxt 3 和 Electron 构建桌面应用的模板项目，包含登录功能示例。

## 📁 项目结构

```
nuxt3-electron/
├── app/
│   ├── app.vue                  # 根组件
│   ├── router.options.ts        # Vue Router 配置 (Hash 模式)
│   ├── composables/
│   │   └── useAuth.ts           # 认证状态管理
│   ├── middleware/
│   │   └── auth.ts              # 路由守卫中间件
│   └── pages/
│       ├── login.vue            # 登录页面
│       └── index.vue            # 主页面（仪表盘）
├── electron/
│   ├── main.cjs                 # Electron 主进程
│   └── preload.cjs              # 预加载脚本
├── .output/                     # Nuxt 构建输出
├── dist_electron/               # Electron 打包输出
│   └── win-unpacked/            # Windows 可执行文件
├── nuxt.config.ts               # Nuxt 配置
└── package.json
```

## 🚀 可用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 仅启动 Nuxt 开发服务器 |
| `npm run dev:electron` | 启动 Nuxt + Electron 开发模式 |
| `npm run build:electron` | 构建生产版本 (Windows x64) |

## 🔐 功能特性

### 登录系统
- **登录页面** (`/login`) - 用户名和密码登录表单
- **模拟验证** - 输入任意用户名和密码即可登录
- **路由守卫** - 未登录用户自动跳转到登录页

### 主页面
- **顶部导航** - 显示用户名和退出按钮
- **仪表盘** - 欢迎卡片和统计数据展示

## ⚙️ 技术栈

- **Nuxt 4.2.1** (SPA 模式)
- **Electron 39.2.5**
- **Vue 3.5.25**
- **electron-builder** 用于打包

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发模式
npm run dev:electron

# 构建生产版本
npm run build:electron
```

构建完成后，可执行文件位于 `dist_electron/win-unpacked/Nuxt3Electron.exe`。

## 🔧 自定义开发

### 添加新页面
在 `app/pages/` 目录下创建 `.vue` 文件即可自动生成路由。

### 添加路由守卫
1. 在 `app/middleware/` 下创建中间件
2. 在页面中使用 `definePageMeta({ middleware: 'xxx' })` 引用

### 修改认证逻辑
编辑 `app/composables/useAuth.ts` 文件，可对接真实的后端 API。
