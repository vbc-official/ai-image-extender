# AI Image Extender

> **EN:** Outpaint and reframe images seamlessly across aspect ratios while matching lighting | **VI:** Mở rộng khung hình ảnh tự nhiên sang mọi tỷ lệ mà vẫn giữ đồng nhất ánh sáng
> **Target Users / Đối tượng:** Designers, Marketers / Thiết kế, Nhà quảng cáo | **Group:** Global Bilingual | **Categories:** `Design, Marketing`

Outpaint and reframe images seamlessly across aspect ratios while matching lighting. Mở rộng khung hình ảnh tự nhiên sang mọi tỷ lệ mà vẫn giữ đồng nhất ánh sáng.

---

## When to Use / Khi nào sử dụng

- **EN:** Activate when a user needs to adapt a square or vertical photo into a widescreen banner (16:9, 21:9), Reels/Stories (9:16), or marketplace hero image.
- **EN:** Activate when an image is cropped too tightly and needs breathing room or clean negative space for headlines, CTAs, and logos.
- **VI:** Kích hoạt khi người dùng cần chuyển đổi tỷ lệ ảnh vuông/dọc sang banner ngang 16:9, ảnh dọc 9:16 cho TikTok/Reels hoặc ảnh bìa website.
- **VI:** Kích hoạt khi ảnh gốc bị cắt quá sát, cần mở rộng không gian trống (negative space) để chèn tiêu đề, nút CTA hoặc logo.

## Workflow / Quy trình thực hiện

1. Canvas Math & Directional Anchor Planning (Tính toán khung hình & neo chủ thể)
2. Seam Overlap & Blend Zone (Vùng chồng lấn khớp biên)
3. Perspective, Horizon & Lighting Continuity Prompts (Khớp phối cảnh & ánh sáng)
4. Stepwise Expansion for Extreme Ratios (Mở rộng từng bước cho tỷ lệ lớn)
5. Platform Safe-Zone Guidelines (Vùng an toàn theo nền tảng)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-image-extender/SKILL.md](./skills/ai-image-extender/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-image-extender/references/templates.md](./skills/ai-image-extender/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-image-extender.git
```

### Antigravity (Plugin)
Copy `ai-image-extender/` into your plugins directory / Chép thư mục `ai-image-extender/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-image-extender\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-image-extender/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-image-extender/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-image-extender/SKILL.md` and bilingual templates in `skills/ai-image-extender/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"EN: Activate when a user needs to adapt a square or vertical photo into a widescreen banner (16:9, 21:9), Reels/Stories (9:16), or marketplace hero image"*
- *"EN: Activate when an image is cropped too tightly and needs breathing room or clean negative space for headlines, CTAs, and logos"*
- *"VI: Kích hoạt khi người dùng cần chuyển đổi tỷ lệ ảnh vuông/dọc sang banner ngang 16:9, ảnh dọc 9:16 cho TikTok/Reels hoặc ảnh bìa website"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
