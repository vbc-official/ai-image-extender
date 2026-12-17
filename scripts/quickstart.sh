#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-image-extender"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. EN: Activate when a user needs to adapt a square or vertical photo into a widescreen banner (16:9, 21:9), Reels/Stories (9:16), or marketplace hero image"
  printf '%s\n' "2. EN: Activate when an image is cropped too tightly and needs breathing room or clean negative space for headlines, CTAs, and logos"
  printf '%s\n' "3. VI: Kích hoạt khi người dùng cần chuyển đổi tỷ lệ ảnh vuông/dọc sang banner ngang 16:9, ảnh dọc 9:16 cho TikTok/Reels hoặc ảnh bìa website"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
