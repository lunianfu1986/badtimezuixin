# 🎮 Bad Time Simulator - Multi-Game Collection

![Version](https://img.shields.io/badge/version-2.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)
![Games](https://img.shields.io/badge/Games-5-green)

完整的 Undertale 粉丝游戏合集网站！包含游戏切换、搜索功能、响应式设计和完整的 SEO 优化。

---

## ✨ 新功能（v2.0）

### 🎮 游戏系统
- ✅ **5个游戏可选择**
  - Bad Time Simulator (原版)
  - Bad Time Trio (三人战)
  - FNF vs Undertale (节奏游戏)
  - Undertale Last Breath (多阶段)
  - Bullet Hell (纯弹幕)

- ✅ **游戏切换**
  - 左右侧边栏展示所有游戏
  - 点击缩略图即刻切换
  - URL 自动更新（可分享）
  - 平滑过渡动画

### 🔍 搜索功能
- ✅ 实时游戏搜索
- ✅ 支持游戏名称搜索
- ✅ 支持标签搜索（sans, rhythm, trio等）
- ✅ 搜索结果卡片展示
- ✅ 单个结果自动跳转

### 📱 用户体验
- ✅ 三栏响应式布局
- ✅ 动态内容切换
- ✅ 难度标签显示
- ✅ 游戏标签系统
- ✅ 当前游戏高亮

### 📈 SEO 优化
- ✅ 每个游戏独立 Meta 标签
- ✅ 动态标题和描述
- ✅ 游戏集合结构化数据
- ✅ 搜索功能 Schema
- ✅ 社交分享优化

---

## 🎮 游戏列表

| 游戏 | 难度 | 类型 | 链接 |
|------|------|------|------|
| **Bad Time Simulator** | Extreme | Boss Fight | [Play](/?game=bad-time-simulator) |
| **Bad Time Trio** | Extreme | Multi-Boss | [Play](/?game=bad-time-trio) |
| **FNF vs Undertale** | Medium | Rhythm | [Play](/?game=fnf-undertale) |
| **Undertale Last Breath** | Extreme | Multi-Phase | [Play](/?game=last-breath) |
| **Bullet Hell** | Hard | Arcade | [Play](/?game=bullet-hell) |

---

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
# 访问 http://localhost:3000
```

### 生产构建
```bash
npm run build
npm run start
```

### 部署到 Vercel
```bash
vercel
```

---

## 📂 项目结构

```
multi-game-project/
├── app/
│   ├── components/
│   │   ├── Navigation.tsx        # 导航栏（带搜索）
│   │   ├── GameContainer.tsx     # 游戏容器
│   │   ├── GameSidebar.tsx       # 游戏侧边栏
│   │   ├── GameInfo.tsx          # 游戏信息
│   │   └── Footer.tsx            # 页脚
│   │
│   ├── utils/
│   │   └── gamesData.ts          # 游戏数据配置
│   │
│   ├── layout.tsx                # 根布局（SEO）
│   ├── page.tsx                  # 主页（游戏切换）
│   └── globals.css               # 全局样式
│
├── public/
│   ├── images/                   # 游戏缩略图
│   │   ├── bad-time-simulator.jpg
│   │   ├── bad-time-trio.jpg
│   │   ├── fnf-undertale.jpg
│   │   ├── last-breath.jpg
│   │   └── bullet-hell.jpg
│   │
│   ├── favicon.ico
│   ├── manifest.json
│   ├── robots.txt
│   └── sitemap.xml
│
├── package.json
├── next.config.js
├── tsconfig.json
│
├── README.md                     # 本文件
├── GAME-FEATURES.md              # 功能说明
└── IMAGE-GUIDE.md                # 图片准备指南
```

---

## 🖼️ 图片准备

### 需要的缩略图（可选）

在 `public/images/` 目录放置以下图片：

- `bad-time-simulator.jpg` (400x300)
- `bad-time-trio.jpg` (400x300)
- `fnf-undertale.jpg` (400x300)
- `last-breath.jpg` (400x300)
- `bullet-hell.jpg` (400x300)

**没有图片？** 不用担心！网站会使用渐变背景占位符，所有功能正常工作。

详细指南请查看 [IMAGE-GUIDE.md](IMAGE-GUIDE.md)

---

## 🔧 配置

### 1. Google Analytics（可选）

编辑 `app/layout.tsx`，替换 `G-XXXXXXXXXX`：

```typescript
// 第 123 行和第 129 行
<Script src="https://www.googletagmanager.com/gtag/js?id=G-YOUR-ID" />
gtag('config', 'G-YOUR-ID');
```

### 2. 网站 URL（如果使用自定义域名）

编辑 `app/layout.tsx` 第 11 行：
```typescript
metadataBase: new URL('https://your-domain.com'),
```

### 3. 添加新游戏

编辑 `app/utils/gamesData.ts`，添加游戏对象：

```typescript
{
  id: 'new-game',
  name: 'New Game Name',
  slug: 'new-game',
  url: 'https://game-url.com',
  thumbnail: '/images/new-game.jpg',
  description: '游戏描述...',
  features: ['特性1', '特性2'],
  controls: [
    { title: '按键', description: '说明' }
  ],
  tips: ['提示1', '提示2'],
  difficulty: 'Hard', // Easy | Medium | Hard | Extreme
  tags: ['tag1', 'tag2']
}
```

---

## 🎯 功能特性

### 游戏切换
- 点击侧边栏缩略图切换游戏
- URL 自动更新为 `/?game=游戏slug`
- 可分享特定游戏链接
- 当前游戏高亮显示

### 搜索功能
搜索示例：
- `"sans"` - 所有包含 Sans 的游戏
- `"trio"` - Bad Time Trio
- `"rhythm"` - FNF vs Undertale
- `"extreme"` - 所有极难游戏

### 动态内容
切换游戏时自动更新：
- 游戏标题和难度
- 游戏介绍
- 控制说明
- 游戏提示
- 特性列表
- 标签

---

## 📱 响应式设计

### 桌面端（>1200px）
- 三栏布局
- 左侧：游戏列表
- 中间：游戏和信息
- 右侧：推荐游戏

### 平板端（768px-1200px）
- 单栏布局
- 游戏列表横向滚动

### 移动端（<768px）
- 垂直布局
- 优化触摸操作
- 游戏列表可展开

---

## 🔍 SEO 优化

### 已实现
- ✅ 动态 Meta 标签
- ✅ Open Graph 完整配置
- ✅ Twitter Cards
- ✅ 结构化数据（游戏集合）
- ✅ 搜索功能 Schema
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ 语义化 HTML
- ✅ 图片 Alt 文本

### 测试工具
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)

---

## 🐛 常见问题

### Q: 游戏缩略图不显示？
**A:** 确保图片在 `public/images/` 目录，文件名与配置匹配。没有图片也能正常运行。

### Q: 搜索不工作？
**A:** 检查是否正确输入搜索词，尝试游戏名称或标签（sans, trio, rhythm）。

### Q: 游戏切换后加载失败？
**A:** 检查游戏 URL 是否正确，点击"Reload Game"按钮重试。

### Q: 如何添加第6个游戏？
**A:** 编辑 `app/utils/gamesData.ts`，按照现有格式添加新游戏对象。

---

## 📊 性能指标

### 目标
- Lighthouse Performance: > 90
- SEO Score: 100
- Accessibility: > 95
- Best Practices: 100

### 优化
- ✅ 图片懒加载
- ✅ 组件代码分割
- ✅ CSS 动画优化
- ✅ iframe 预加载
- ✅ 字体优化

---

## 🔒 安全性

- ✅ XSS 防护
- ✅ CSP 头部配置
- ✅ iframe 安全策略
- ✅ 输入验证
- ✅ HTTPS 强制

---

## 🚀 部署

### Vercel（推荐）
```bash
# 方法 1：CLI
vercel

# 方法 2：GitHub
# 推送到 GitHub → Vercel 导入仓库
```

### Netlify
```bash
netlify deploy --prod --dir=.next
```

### 其他平台
支持任何 Next.js 托管平台（Cloudflare Pages, Railway等）

---

## 📝 更新日志

### v2.0.0 (2024-11-23)
- ✨ 添加 4 个新游戏
- ✨ 实现游戏切换系统
- ✨ 添加搜索功能
- ✨ 重构为三栏布局
- ✨ 动态内容系统
- ✨ SEO 全面优化

### v1.0.0
- 🎮 Bad Time Simulator 基础版本

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## 📄 许可证

本项目是 Undertale 的粉丝作品，仅供学习和娱乐使用。
Undertale © Toby Fox

---

## 🔗 相关链接

- [游戏功能说明](GAME-FEATURES.md)
- [图片准备指南](IMAGE-GUIDE.md)
- [Next.js 文档](https://nextjs.org/docs)
- [Vercel 部署](https://vercel.com/docs)

---

## 💬 联系方式

如有问题，欢迎通过以下方式联系：
- GitHub Issues
- Email: support@badtimesimulator.com

---

**Made with ❤️ for Undertale fans**

🎮 Are you ready for a bad time?

---

## 快速命令参考

```bash
# 安装
npm install

# 开发
npm run dev

# 构建
npm run build

# 启动
npm run start

# 部署
vercel

# 检查类型
npm run type-check

# 代码检查
npm run lint
```

---

**版本：** 2.0.0  
**最后更新：** 2024-11-23  
**游戏数量：** 5 (可扩展)
