#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET_ROOT="${HOME}/.gemini/config/plugins"

if [ "$#" -eq 0 ]; then
  PACKS=("core")
elif [ "$1" = "all" ]; then
  PACKS=("core" "gamedev" "blender")
else
  PACKS=("$@")
fi

mkdir -p "$TARGET_ROOT"

for pack in "${PACKS[@]}"; do
  case "$pack" in
    core|gamedev|blender) dir_name="seikoagy-${pack}" ;;
    seikoagy-*) dir_name="$pack" ;;
    *) echo "[ERROR] Unknown pack: $pack (expected core, gamedev, blender, or all)" >&2; exit 1 ;;
  esac

  src="${SCRIPT_DIR}/${dir_name}"
  if [ ! -d "$src" ]; then
    echo "[ERROR] Pack directory not found: $src" >&2
    exit 1
  fi

  if command -v agy >/dev/null 2>&1; then
    echo "[INSTALL] agy plugin install $src"
    agy plugin install "$src"
  else
    dest="${TARGET_ROOT}/${dir_name}"
    rm -rf "$dest"
    cp -R "$src" "$dest"
    echo "[INSTALL] Installed ${dir_name} -> ${dest}"
  fi
done
