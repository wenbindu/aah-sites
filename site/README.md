# SG Clock 静态官网

本地预览无需安装依赖或执行构建，可直接打开 `index.html`，或将整个 `site/` 交给静态服务器。Ubuntu 发布时，`./service.sh` 从当前 Git 提交中的 `site/` 构建官网。

页面保持原有奶油白、橘色、可可棕与绿色点缀，按四代产品组织内容：

| 代际 | 定位 |
| --- | --- |
| 0 | 深灰色方形离线提醒器，USB-C 写入音频与计划 |
| 1 | 起床闹铃后提醒静坐 5–10 分钟，期间播报新闻、戏曲等兴趣内容 |
| 2 | 夜间起夜辅助、白天动作指引，延续晨间提醒 |
| 3 | 毫米波节点与家庭 AI 网关，展示全屋覆盖和跨房间活动追踪规划 |

## 文件与交互

- `index.html`：默认中文内容、语义化区域、内联可编辑全屋 SVG 图。
- `assets/site.css`：沿用的设计变量与响应式布局；支持减少动画偏好。
- `assets/site.js`：英文内容、语言偏好记忆、URL `?lang=en` / `?lang=zh-CN`、移动导航、兴趣频道和全屋场景标签页。标签页支持方向键、Home / End、Tab；菜单支持 Escape 关闭并恢复焦点。
- `favicon.svg`：原有时钟品牌标识。
- `assets/images/` 按 `gen0`、`gen1`、`gen2` 命名。零代使用原图导出的 PNG，一代的晨起与早餐场景、二代的起夜与动作示范场景使用 JPEG。三代沿用全屋 SVG 示意图。

外观参考图与尺寸图保存在仓库的 `imgs/`。各图片的生成依据和页面位置见 [产品图片记录](../docs/plans/site-image-prompts.md)。

频道按钮切换的是文字内容示例，不播放音频。全屋图切换的是预设概念场景，不连接真实感知数据，也不采集家庭位置或行为信息。产品成熟度在对应区域与 FAQ 说明。

英文使用 Fredoka（标题）与 Nunito（正文）；中文回退到苹方、微软雅黑或 Noto Sans SC。Google Fonts 不可用时使用系统字体。关闭 JavaScript 后仍可阅读中文页面和 FAQ，各示例显示默认场景。

## 本地预览

```bash
python3 -m http.server 8768 --bind 127.0.0.1 --directory site
```

从仓库根目录运行，访问 `http://127.0.0.1:8768`。

## 部署到 Nginx

在 Ubuntu 服务器的仓库根目录拉取标签，检出目标版本后运行 `./service.sh`。脚本会备份已有官网，从选定的提交构建静态文件，切换至 `/var/www/clock` 并重新加载 Nginx。首次配置和完整命令见 [Ubuntu 发布说明](../README.md#在-ubuntu-上发布-sg-clock)。
