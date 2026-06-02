# 五行穿搭 PWA

这是一个可以安装到 iPhone 主屏幕的 PWA 版本。它会根据所选日期的日干显示适合穿搭的颜色，支持前后切换日期、点击日历选日期，并带有离线缓存。

## 本地预览

```bash
python3 -m http.server 4173
```

然后打开：

```text
http://localhost:4173/outputs/WuxingWearColorsPWA/
```

## 安装到 iPhone 主屏幕

把整个 `WuxingWearColorsPWA` 文件夹上传到支持 HTTPS 的静态网站托管服务，比如 GitHub Pages、Cloudflare Pages、Netlify 或 Vercel。

iPhone 上用 Safari 打开网址，然后点分享按钮，选择“添加到主屏幕”。
