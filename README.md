# AAH 宣传网站

本仓库维护产品宣传网站。当前站点是 SG Clock 中英文官网。

| 路径 | 用途 |
| --- | --- |
| `site/` | 编辑 SG Clock 的页面、样式、交互和图片 |
| `build/frontend/` | 本地构建产物，供预览和校验使用 |
| `docs/plans/` | 官网内容方案、图片提示词与页面验收记录 |
| `tests/test_frontend_release.py` | 检查发布文件与源码一致，并验证 Nginx 发布命令 |

## 预览与构建

在仓库根目录运行以下命令，然后打开 <http://127.0.0.1:8768/>。英文版可使用 `/?lang=en`。

```bash
python3 -m http.server 8768 --bind 127.0.0.1 --directory site
```

修改 `site/` 后，使用 Bash 和 rsync 生成发布文件，将源码与产物一起提交。安装了 pytest 的环境可运行发布检查。

```bash
./service.sh build
python3 -m pytest -q tests/test_frontend_release.py
```

## 在 Ubuntu 上发布 SG Clock

发布脚本适用于使用 systemd 管理 Nginx 的 Ubuntu 服务器。首次使用时安装依赖。

```bash
sudo apt update
sudo apt install -y git nginx rsync util-linux
```

### 首次配置 Nginx

如果已有站点，在对应的 Nginx `server` 块中将 `root` 设置为 `/var/www/clock`，沿用原来的域名和证书。原先使用 `/var/www/sg-clock` 的服务器也需要更新此项。

新站点可将下面的配置保存到 `/etc/nginx/sites-available/clock`，将 `clock.example.com` 替换为实际域名或服务器 IP。

```nginx
server {
    listen 80;
    server_name clock.example.com;
    root /var/www/clock;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

首次启用新站点时执行一次。

```bash
sudo ln -s /etc/nginx/sites-available/clock /etc/nginx/sites-enabled/clock
sudo nginx -t
sudo systemctl enable --now nginx
```

### 从 Git 标签发布

首次在服务器上克隆仓库。仓库放在站点目录之外。

```bash
git clone git@github.com:wenbindu/aah-sites.git ~/aah-sites
```

每次发布时获取标签并检出选定的版本。把下方的 `clock-v1.0.0` 换成要发布的实际标签。检出成功后运行 `./service.sh`，脚本会在需要时调用 sudo。

```bash
cd ~/aah-sites
git fetch origin --tags &&
  git checkout --detach refs/tags/clock-v1.0.0 &&
  ./service.sh
```

脚本会输出各阶段的结果。构建过程中旧站仍可访问。

1. 检查发布锁和 Nginx 配置，显示当前检出的标签与提交哈希。提交没有标签时显示短哈希。
2. 将旧站完整复制到 `/var/backups/clock/<时间戳和随机后缀>/clock/`，显示备份路径、文件数和大小。首次发布跳过备份。
3. 从该提交提取 `site/`，过滤说明文档和系统文件，设置静态文件权限并校验首页、CSS 和 JS。构建只使用该提交里的源码，服务器工作区的临时文件和 `build/frontend/` 均不参与。
4. 在同一文件系统内切换到 `/var/www/clock`，显示发布目录、文件数和大小。
5. 执行 `systemctl reload nginx`，确认服务为 `active`，输出最终版本和站点路径。

切换、reload 或状态检查失败时，脚本会恢复原站点并再次尝试 reload，命令以失败状态退出。每次备份独立保留，Nginx 配置由服务器单独管理。需要主动回退版本时，可检出包含本发布脚本的旧标签，再执行 `./service.sh`。

`./service.sh prod deploy`、`./service.sh prod deploy-frontend` 和 `./site-deploy.sh` 也可执行完整发布。本地仅构建时运行 `./service.sh build`。

## 历史归档

整理前的完整 Git 版本为标签 `pre-sites-cleanup-20261211`。`archive.tar.gz` 按仓库原路径保存移出的后台、设备固件、小程序、工具、旧资料和素材，以及调整前的项目说明与脚本。查看目录或解压到单独的目录：

```bash
tar -tzf archive.tar.gz
mkdir -p /tmp/aah-sites-history
tar -xzf archive.tar.gz -C /tmp/aah-sites-history
```
