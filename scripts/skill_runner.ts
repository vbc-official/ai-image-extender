import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-image-extender",
  "title": "AI Image Extender - Outpaint and reframe images seamlessly across aspect ratios while matching lighting | Mở rộng khung hình ảnh tự nhiên sang mọi tỷ lệ mà vẫn giữ đồng nhất ánh sáng",
  "description": "Outpaint and reframe images seamlessly across aspect ratios while matching lighting. Mở rộng khung hình ảnh tự nhiên sang mọi tỷ lệ mà vẫn giữ đồng nhất ánh sáng. Target: Designers, Marketers / Thiết kế, Nhà quảng cáo.",
  "prompts": [
    "EN: Activate when a user needs to adapt a square or vertical photo into a widescreen banner (16:9, 21:9), Reels/Stories (9:16), or marketplace hero image",
    "EN: Activate when an image is cropped too tightly and needs breathing room or clean negative space for headlines, CTAs, and logos",
    "VI: Kích hoạt khi người dùng cần chuyển đổi tỷ lệ ảnh vuông/dọc sang banner ngang 16:9, ảnh dọc 9:16 cho TikTok/Reels hoặc ảnh bìa website"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
