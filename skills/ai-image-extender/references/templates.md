# AI Image Extender - Templates & Examples

## 1. English Template: Expanding 1:1 Product Shot to 16:9 Website Hero Banner

### Canvas & Placement Spec
- **Original Image:** `1080 x 1080 px` (`1:1` - Ceramic Coffee Mug on Wood Table)
- **Target Canvas:** `1920 x 1080 px` (`16:9` Website Hero)
- **Anchor Position:** Place original `1080 x 1080 px` image on the **right side** (x = `840` to `1920`), leaving `0` to `840 px` on the left as a clean text safe-zone for headline + CTA button.
- **Overlap / Blend Zone:** Mask starts `48 px` inside the left edge of the original image (`x = 840` to `888`) with `8 px` feathering.

### Directional Outpaint Prompt
```text
Seamless horizontal continuation of a warm rustic walnut wood table and soft cream plaster wall in the background, uncluttered minimalist negative space on the left for text overlay, soft 5000K morning sunlight coming from the upper right, matching shallow depth of field f/2.8, no extra cups, no props, clean smooth gradient
```

### Negative Prompt (SD / Flux)
```text
extra mug, extra props, text, watermark, visible vertical seam, harsh color shift, sharp background clutter
```

---

## 2. Mẫu Tiếng Việt: Mở rộng ảnh 4:5 sang 9:16 cho TikTok / Reels Ads

### Thông số khung hình & vùng an toàn
- **Ảnh gốc:** `1080 x 1350 px` (`4:5` - Người mẫu mặc váy lụa chụp studio)
- **Khung hình đích:** `1080 x 1920 px` (`9:16` - Chuẩn TikTok / Instagram Reels)
- **Vị trí neo ảnh gốc:** Đặt ảnh gốc ở **khoảng giữa hơi lệch xuống dưới** (chừa `360 px` phía trên đầu để mở rộng trần/phông nền và `210 px` phía dưới để mở rộng sàn studio, tránh vùng nút bấm TikTok ở 20% dưới cùng).
- **Vùng chồng lấn khớp biên (Overlap):** Lấn vào mép trên và mép dưới ảnh gốc `40 px` để AI đọc được độ chuyển sáng của phông nền.

### Prompt mở rộng khung hình
- **Prompt dùng cho AI Outpaint:**
```text
Seamless vertical extension of a minimalist warm beige studio cyclorama wall at the top and smooth matte studio floor at the bottom, soft diffused key light from upper left, subtle floor shadow gradient, matching film grain and warm color temperature, clean uncluttered background
```
- **Ghi chú vùng an toàn (Safe-Zone):**
  - `Top 14%` (`0 - 270 px`): Giữ trơn để tránh đè vào thanh trạng thái/tìm kiếm.
  - `Bottom 20%` (`1536 - 1920 px`): Chỉ chứa sàn studio trống để không che mất caption và nút CTA quảng cáo.

---

## 3. Common Aspect Ratio Conversion Cheat Sheet

| Conversion | Target Pixels (Standard HD/Web) | Recommended Anchor | Key Risk to Watch |
| :--- | :--- | :--- | :--- |
| `1:1 -> 16:9` | `1920 x 1080 px` | Left or Right third | Horizon tilt, duplicated objects |
| `4:5 -> 9:16` | `1080 x 1920 px` | Center (leave top/bottom) | Cropped shoes/head, HUD overlap |
| `16:9 -> 1:1` | `1080 x 1080 px` | Center | Sky/floor gradient banding |
| `3:2 -> 4:5` | `1080 x 1350 px` | Center | Unnatural ceiling/floor stretch |
| `9:16 -> 16:9` | `1920 x 1080 px` | Two-stage expansion | Subject duplication at edges |

## 4. Safe-Zone & Overlap Checklist (Kiểm tra vùng an toàn & khớp biên)
- **Overlap Border:** Always include `32 - 64 px` of the original image inside the outpaint mask.
- **Ad Copy Contrast:** Keep extended text zones uncluttered with smooth tonal gradients so headlines stay legible.
- **Lighting Match:** Lock color temperature (`5000K` daylight, `3200K` warm indoor) and shadow direction across the seam.
- **Multi-Stage Rule:** For >2x expansion on one axis, expand in two smaller steps (`9:16 -> 4:5 -> 16:9`).

## 5. Quick Prompt Modifiers for Clean Negative Space (Từ khóa giữ nền sạch)
- **EN:** `"minimalist uncluttered background, smooth soft gradient, no extra objects, no text, consistent bokeh"`
- **VI:** `"nền tối giản không vật thể thừa, chuyển sắc mượt mà, giữ nguyên độ mờ hậu cảnh và hướng ánh sáng"`
