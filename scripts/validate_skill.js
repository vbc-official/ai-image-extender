#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
