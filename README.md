# 冬季内蒙古旅行攻略网页

## 本地查看

直接双击 `index.html` 即可浏览。也可以在本目录运行一个静态文件服务器：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 文件说明

- `index.html`：页面内容与结构
- `styles.css`：视觉样式与响应式布局
- `script.js`：滚动显现和移动端目录交互
- `assets/images/`：为网页生成的轻量 JPG 图片，不是原图
- `照片/`：旅行原图，保持不变
- `travel-experience.md`：旅行经历档案
- `photo-inventory.md`：照片识别与核对清单
- `agent.md`：项目目标与制作约定

## 部署

这是一个纯静态网页，可将整个目录部署至 GitHub Pages、Netlify、Vercel 或任意静态网站托管服务。
