#!/usr/bin/env bash
set -Eeuo pipefail
umask 022

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
target_dir=/var/www/clock
backup_root=/var/backups/clock

log() {
  printf '[%s] %s\n' "$phase" "$*"
}

fail() {
  log "失败 · $*" >&2
  exit 1
}

summary() {
  local count size
  count="$(find "$1" -type f | wc -l)"
  size="$(du -sh "$1" | cut -f1)"
  printf '%d 个文件，%s' "$count" "$size"
}

reload_nginx() {
  systemctl reload nginx && systemctl is-active --quiet nginx
}

finish() {
  local status=$?
  if (( status != 0 )); then
    log "发布中止，退出码 $status" >&2
    if [[ -d "$stage/previous" || ( "$installing" == true && ! -d "$stage/new" ) ]]; then
      phase=回滚
      if [[ -d "$target_dir" ]]; then
        mv "$target_dir" "$stage/failed" || fail "无法移出新站，请检查 $target_dir"
      fi
      if [[ -d "$stage/previous" ]]; then
        mv "$stage/previous" "$target_dir" || fail "无法恢复旧站，备份位于 $backup"
        log "已恢复旧站 $target_dir"
      else
        log "首次发布失败，已撤回新站"
      fi
      reload_nginx || log "再次 reload 失败，请检查 systemctl status nginx" >&2
    fi
  fi
  rm -rf -- "$stage"
  exit "$status"
}

phase="1/5 发布检查"
[[ $# == 0 ]] || fail "用法：./service.sh"
if [[ $EUID -ne 0 ]]; then
  exec sudo -- bash "$script_dir/site-deploy.sh"
fi

export PATH="/usr/sbin:/usr/bin:/sbin:/bin:$PATH"
for command in git tar rsync nginx systemctl flock; do
  command -v "$command" >/dev/null || fail "缺少命令 $command"
done

exec 9>/run/lock/clock-deploy.lock
flock -n 9 || fail "另一项官网发布正在执行"
[[ ! -L "$target_dir" ]] || fail "目标目录是符号链接 $target_dir"
[[ ! -e "$target_dir" || -d "$target_dir" ]] || fail "目标路径已被文件占用 $target_dir"
[[ "$script_dir/" != "$target_dir/"* ]] || fail "请把仓库放在 $target_dir 之外"

cd "$script_dir"
revision="$(git rev-parse --verify HEAD)" || fail "请在已检出的 Git 仓库运行"
version="$(git describe --tags --exact-match "$revision" 2>/dev/null || git rev-parse --short "$revision")"
nginx -t || fail "Nginx 配置检查未通过"
log "成功 · $version ($revision)，Nginx 配置有效"

mkdir -p /var/www
stage="$(mktemp -d /var/www/.clock-deploy.XXXXXXXX)"
backup=""
installing=false
trap finish EXIT
trap 'exit 130' INT
trap 'exit 143' TERM HUP

phase="2/5 备份旧站"
if [[ -d "$target_dir" ]]; then
  install -d -m 0700 "$backup_root"
  backup_dir="$(mktemp -d "$backup_root/$(date +%Y%m%d-%H%M%S)-XXXXXX")"
  backup="$backup_dir/clock"
  cp -a "$target_dir" "$backup"
  log "成功 · $backup · $(summary "$backup")"
else
  log "首次发布，跳过备份"
fi

phase="3/5 构建官网"
# Pin the source to the selected commit, independent of local files and build/frontend.
git archive "$revision" site | tar -xf - -C "$stage"
rsync -rtp --chmod=Du=rwx,Dgo=rx,Fu=rw,Fgo=r --exclude=.DS_Store --exclude=README.md \
  "$stage/site/" "$stage/new/"
for file in index.html assets/site.css assets/site.js; do
  [[ -s "$stage/new/$file" ]] || fail "缺少发布文件 $file"
done
log "成功 · $version 的 site/ · $(summary "$stage/new")"

phase="4/5 切换站点"
if [[ -d "$target_dir" ]]; then
  mv "$target_dir" "$stage/previous"
fi
installing=true
mv "$stage/new" "$target_dir"
log "成功 · $target_dir · $(summary "$target_dir")"

phase="5/5 Nginx"
reload_nginx || fail "Nginx reload 或服务状态检查失败"
log "成功 · 已 reload，服务状态 active"
printf '发布完成 · %s → %s\n' "$version" "$target_dir"
