---
name: ai-image-extender
description: "Outpaint and reframe images seamlessly across aspect ratios while matching lighting. / Mở rộng khung hình ảnh tự nhiên sang mọi tỷ lệ mà vẫn giữ đồng nhất ánh sáng."
metadata:
  title: "AI Image Extender"
  group: "Global Bilingual"
  target_users: "Designers, Marketers / Thiết kế, Nhà quảng cáo"
  menu_categories:
    - "Design"
    - "Marketing"
  version: "1.0.0"
---

# AI Image Extender

**EN:** This skill guides seamless AI outpainting and aspect-ratio reframing (e.g., 1:1 to 16:9, 4:5 to 9:16) while preserving perspective, horizon alignment, color temperature, and ad text safe-zones.
**VI:** Kỹ năng này hướng dẫn mở rộng khung hình ảnh (outpainting) sang các tỷ lệ khác nhau như 1:1 sang 16:9 hoặc 4:5 sang 9:16 mà vẫn khớp phối cảnh, đường chân trời, nhiệt độ màu và chừa vùng trống đặt chữ quảng cáo.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **EN:** Activate when a user needs to adapt a square or vertical photo into a widescreen banner (16:9, 21:9), Reels/Stories (9:16), or marketplace hero image.
- **EN:** Activate when an image is cropped too tightly and needs breathing room or clean negative space for headlines, CTAs, and logos.
- **VI:** Kích hoạt khi người dùng cần chuyển đổi tỷ lệ ảnh vuông/dọc sang banner ngang 16:9, ảnh dọc 9:16 cho TikTok/Reels hoặc ảnh bìa website.
- **VI:** Kích hoạt khi ảnh gốc bị cắt quá sát, cần mở rộng không gian trống (negative space) để chèn tiêu đề, nút CTA hoặc logo.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer the following parameters before building the outpaint plan:

1. **Source & Target Aspect Ratio (Tỷ lệ gốc & tỷ lệ đích):**
   - Common conversions: `1:1 -> 16:9` (YouTube/Web Hero), `4:5 -> 9:16` (IG/TikTok Story), `16:9 -> 1:1` (Square Feed), `3:2 -> 4:5` (Portrait Ad).
   - *Smart Default:* `1:1` source expanded horizontally to `16:9`.
2. **Anchor Position & Expansion Direction (Vị trí giữ nguyên & hướng mở rộng):**
   - Center-anchor (expand both sides), Left/Right-anchor (expand opposite side for ad copy), or Bottom-anchor (expand sky/ceiling upward).
   - *Smart Default:* Offset subject to rule-of-thirds to create a clean copy safe-zone on one side.
3. **Scene Perspective & Lighting (Phối cảnh & ánh sáng gốc):**
   - Horizon line height, vanishing point, focal length/DOF, and color temperature (warm daylight, cool studio, neon night).
   - *Smart Default:* Eye-level studio or natural daylight with soft background bokeh.
4. **Safe-Zone Requirements (Vùng an toàn đặt chữ):**
   - Whether text, UI overlays, or platform HUDs (TikTok/Reels bottom/right icons) will sit over the extended area.
   - *Smart Default:* Keep outer 15% clean and low-contrast if used for social ads.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Step 1: Canvas Math & Directional Anchor Planning (Tính toán khung hình & neo chủ thể)
- Calculate target canvas dimensions first so the original image is never downscaled unnecessarily.
- Decide whether to anchor the original image centered or off-center:
  - For **e-commerce banners / ads**, shift the product to the left or right third so the extended side forms uncluttered negative space for typography.
  - For **9:16 Stories/Reels**, avoid placing key subjects in the top 14% or bottom 20% where platform UI overlays appear.

### Step 2: Seam Overlap & Blend Zone (Vùng chồng lấn khớp biên)
- Leave a **32-64 px overlap** (or 5-8% feathering) along the border between the original image and the blank canvas.
- Never butt the outpaint mask flush against a sharp edge with zero overlap; without overlap, the model cannot sample edge gradients, resulting in a visible vertical or horizontal seam.

### Step 3: Perspective, Horizon & Lighting Continuity Prompts (Khớp phối cảnh & ánh sáng)
- Explicitly state three continuity anchors in the outpaint prompt:
  1. **Geometry/Horizon:** e.g., `"continuous flat wooden table horizon extending horizontally"`, `"matching architectural vanishing lines"`.
  2. **Lighting & Color Temp:** e.g., `"soft 5000K diffused daylight from upper left, matching warm highlights and soft falloff"`.
  3. **Depth of Field:** e.g., `"matching f/2.8 shallow depth of field, softly blurred background"`.
- For **safe-zone text expansion**, add `"minimalist uncluttered background, smooth gradient, no extra objects or people"` so the model does not invent distracting clutter in the copy area.

### Step 4: Stepwise Expansion for Extreme Ratios (Mở rộng từng bước cho tỷ lệ lớn)
- When expanding more than 2x in one dimension (e.g., `9:16 -> 16:9` or `1:1 -> 21:9`), expand in **two stages** (first to `4:3` or `3:2`, inspect, then to `16:9`/`21:9`) rather than one giant leap.
- Inspect the seam at 100% zoom for color shifts, duplicated limbs/objects, or sudden sharpness changes.

### Platform Safe-Zone Guidelines (Vùng an toàn theo nền tảng)
- **TikTok / Instagram Reels (`9:16`, `1080 x 1920 px`):** Keep subject and key text inside the central `1080 x 1250 px` zone; avoid the top `270 px` (header) and bottom `380 px` (captions, CTA, profile icons).
- **Web Hero Banner (`16:9`, `1920 x 1080 px`):** Anchor product on the right or left third (`35%` width) and extend a low-contrast, uncluttered `65%` zone for headline + button.
- **Marketplace Carousel (`1:1` / `4:5`):** Keep `10%` breathing room around all four edges so automatic thumbnail crops never clip product packaging.
- **Desktop vs. Mobile Responsive Banners:** Generate the `16:9` desktop hero first with the subject anchored slightly off-center, then verify a `4:5` center-crop still frames the product cleanly without re-shooting.
- **Sky & Floor Gradients:** When extending studio backdrops or skies, keep `denoise` high enough (`0.85-1.0`) to synthesize fresh gradient noise rather than smearing edge pixels.
- **Shadow & Reflection Continuity:** If the subject casts a shadow toward the extended side, explicitly describe the shadow tapering off smoothly in the outpaint prompt.
- **Color Profile & Grain Match:** Apply a unified `1%` fine film grain over the final composite if the extended canvas appears slightly cleaner than the original camera sensor noise.
- **Final Crop Verification:** Preview the final image inside platform aspect-ratio frames (`9:16`, `16:9`, `1:1`) before exporting.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver a complete outpainting execution plan:
1. **Canvas & Placement Specs (Thông số khung hình & vị trí đặt ảnh):** Target px, aspect ratio, anchor position, and safe-zone margins.
2. **Directional Outpaint Prompt (Prompt mở rộng theo hướng):** Tailored prompt describing geometry, lighting, DOF, and negative-space rules.
3. **Tool & Mask Settings (Thông số công cụ):** Overlap px, feathering, denoise/creativity level, and multi-stage order (if >2x expansion).
4. **Seam & Safe-Zone Check (Kiểm tra đường nối & vùng đặt chữ):** Verification points for horizon, color temperature, and contrast for overlaid text.

### Common Outpaint Pitfalls & Fixes (Lỗi mở rộng khung hình & cách sửa)
- **Visible Vertical/Horizontal Seam (Lộ đường cắt ghép):** Overlap was 0 px. Re-run with `32-64 px` overlap into the original image and `8 px` feathering.
- **Hallucinated Extra People/Props (AI tự thêm người hoặc đồ vật thừa):** Add `"uncluttered negative space, minimalist background, no extra objects"` in the positive prompt and list unwanted props in the negative prompt.
- **Horizon or Color Shift (Lệch đường chân trời hoặc lệch màu):** Lock color temperature (e.g., `5000K daylight`, `warm tungsten`) and explicitly reference the horizon height in the prompt.
- **Text Readability Failure (Chữ quảng cáo bị chìm trên nền mới):** Request a smooth low-contrast gradient in the safe-zone side so white or dark typography maintains >=4.5:1 contrast.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Verify every item before finalizing:
- [ ] Target aspect ratio and pixel dimensions are explicitly calculated with clear anchor placement.
- [ ] Overlap/feather zone (32-64 px) is specified to prevent visible seam lines.
- [ ] Prompt includes horizon/perspective, lighting color temperature, and depth-of-field matching.
- [ ] Ad/social safe-zones are kept uncluttered and contrast-friendly when text overlays are planned.
- [ ] Bilingual templates and ratio presets align with [references/templates.md](./references/templates.md).
- [ ] Multi-stage expansion is recommended whenever any single dimension grows more than 2x.
