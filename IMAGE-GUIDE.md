# 🖼️ 游戏缩略图准备指南

## 📝 需要的图片

在 `public/images/` 目录中需要以下5张游戏缩略图：

### 1. bad-time-simulator.jpg
- **推荐尺寸**: 400x300 或 16:9 比例
- **内容**: Sans 骷髅战斗场景
- **来源建议**: 
  - 游戏截图
  - Sans 官方图片
  - Undertale 战斗场景

### 2. bad-time-trio.jpg
- **推荐尺寸**: 400x300 或 16:9 比例
- **内容**: 三个骷髅（Sans, Papyrus, Chara）
- **来源建议**: 游戏开始界面截图

### 3. fnf-undertale.jpg
- **推荐尺寸**: 400x300 或 16:9 比例
- **内容**: FNF 节奏游戏界面
- **来源建议**: FNF 游戏截图，显示箭头

### 4. last-breath.jpg
- **推荐尺寸**: 400x300 或 16:9 比例
- **内容**: Last Breath Sans（通常有特殊效果）
- **来源建议**: Last Breath AU 图片

### 5. bullet-hell.jpg
- **推荐尺寸**: 400x300 或 16:9 比例
- **内容**: 弹幕场景
- **来源建议**: 游戏中的弹幕截图

---

## 🔍 图片获取方法

### 方法 1：游戏截图（推荐）⭐
```
1. 打开每个游戏
2. 按 F12 打开开发者工具
3. 截取游戏精彩画面
4. 使用图片编辑工具裁剪为 16:9
5. 保存为 jpg 格式
```

### 方法 2：在线搜索
```
1. Google 图片搜索对应游戏名称
2. 添加 "screenshot" 或"gameplay"
3. 选择高质量图片
4. 确保有使用权限
```

### 方法 3：AI 生成
```
使用 DALL-E, Midjourney 等工具
提示词示例：
"Sans from Undertale fighting scene, pixel art style"
"Three skeleton characters, undertale style"
```

### 方法 4：使用占位图（临时）
如果暂时没有图片，可以使用占位图服务：

```bash
# 下载占位图（需要网络）
curl "https://placehold.co/400x300/1a1a2e/00e5ff?text=Bad+Time+Simulator" -o public/images/bad-time-simulator.jpg
curl "https://placehold.co/400x300/1a1a2e/00e5ff?text=Bad+Time+Trio" -o public/images/bad-time-trio.jpg
curl "https://placehold.co/400x300/1a1a2e/00e5ff?text=FNF+Undertale" -o public/images/fnf-undertale.jpg
curl "https://placehold.co/400x300/1a1a2e/00e5ff?text=Last+Breath" -o public/images/last-breath.jpg
curl "https://placehold.co/400x300/1a1a2e/00e5ff?text=Bullet+Hell" -o public/images/bullet-hell.jpg
```

---

## 🎨 图片优化建议

### 使用 ImageMagick 优化（如果已安装）
```bash
# 调整尺寸
convert input.jpg -resize 400x300^ -gravity center -extent 400x300 output.jpg

# 压缩质量
convert input.jpg -quality 85 output.jpg

# 批量处理
for img in *.png; do
  convert "$img" -resize 400x300^ -gravity center -extent 400x300 -quality 85 "${img%.png}.jpg"
done
```

### 使用在线工具
- **TinyPNG**: https://tinypng.com/ (压缩)
- **Squoosh**: https://squoosh.app/ (压缩和格式转换)
- **Remove.bg**: https://remove.bg/ (如需去除背景)

---

## 📂 文件结构

完成后应该是这样：

```
public/
├── images/
│   ├── bad-time-simulator.jpg  ✅
│   ├── bad-time-trio.jpg       ✅
│   ├── fnf-undertale.jpg       ✅
│   ├── last-breath.jpg         ✅
│   └── bullet-hell.jpg         ✅
├── favicon.ico
├── og-image.png
├── manifest.json
├── robots.txt
└── sitemap.xml
```

---

## ⚠️ 重要提示

### 没有图片怎么办？
**不用担心！** 即使暂时没有图片，网站也能正常运行：

1. CSS 会显示一个渐变背景作为占位符
2. 游戏名称会清晰显示
3. 所有功能正常工作
4. 可以稍后再添加图片

### 版权注意
- 确保使用的图片有适当的授权
- 游戏截图通常可以合理使用
- 如果用于商业用途，请获得授权

---

## 🚀 快速测试

添加图片后，测试是否正确：

```bash
# 启动开发服务器
npm run dev

# 打开浏览器
# 检查左右侧边栏的游戏缩略图是否显示
# 如果没有显示，检查：
# 1. 文件名是否正确
# 2. 文件路径是否正确
# 3. 浏览器控制台是否有错误
```

---

## 💡 临时快速方案

如果你想**立即测试**而不想现在准备图片：

1. **跳过这一步**，直接运行项目
2. 使用 CSS 的渐变背景占位符
3. 游戏名称会作为文字显示
4. 稍后有时间再添加真实图片

或者使用这个快速脚本创建纯色占位符：

```bash
# 创建纯色占位图（需要 ImageMagick）
cd public/images/

convert -size 400x300 -background "#1a1a2e" \
  -fill "#00e5ff" -pointsize 32 -gravity center \
  label:"Bad Time\nSimulator" bad-time-simulator.jpg

convert -size 400x300 -background "#1a1a2e" \
  -fill "#00e5ff" -pointsize 32 -gravity center \
  label:"Bad Time\nTrio" bad-time-trio.jpg

convert -size 400x300 -background "#1a1a2e" \
  -fill "#00e5ff" -pointsize 32 -gravity center \
  label:"FNF\nUndertale" fnf-undertale.jpg

convert -size 400x300 -background "#1a1a2e" \
  -fill "#00e5ff" -pointsize 32 -gravity center \
  label:"Last\nBreath" last-breath.jpg

convert -size 400x300 -background "#1a1a2e" \
  -fill "#00e5ff" -pointsize 32 -gravity center \
  label:"Bullet\nHell" bullet-hell.jpg
```

---

**建议优先级：**
1. ✅ 先让项目运行起来（可以没有图片）
2. ✅ 测试所有功能是否正常
3. ✅ 部署到线上
4. ✅ 慢慢添加和优化图片

图片是锦上添花，不是必需品！
