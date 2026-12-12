#!/usr/bin/env bash
set -Eeuo pipefail

root_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
source_dir="${root_dir}/site"
build_dir="${root_dir}/build/frontend"

usage() {
  printf '%s\n' \
    './service.sh                      在 Ubuntu 上发布当前 Git 版本' \
    './service.sh build                只构建本地 build/frontend' \
    './service.sh prod deploy          同 ./service.sh' \
    './service.sh prod deploy-frontend 同 ./service.sh'
}

if [[ $# == 0 ]] || [[ $# == 2 && $1 == prod && ( $2 == deploy-frontend || $2 == deploy ) ]]; then
  exec bash "${root_dir}/site-deploy.sh"
elif [[ $# == 1 && $1 == build ]] || [[ $# == 2 && $1 == local && $2 == build ]]; then
  for file in index.html assets/site.css assets/site.js; do
    if [[ ! -s "${source_dir}/${file}" ]]; then
      printf '缺少官网文件 %s\n' "${source_dir}/${file}" >&2
      exit 1
    fi
  done
  mkdir -p "${build_dir}"
  rsync -rlt --delete --checksum --exclude=.DS_Store --exclude=README.md \
    "${source_dir}/" "${build_dir}/"
  printf '官网已构建至 %s\n' "${build_dir}"
elif [[ $# == 1 && ( $1 == help || $1 == --help ) ]]; then
  usage
else
  usage >&2
  exit 1
fi
