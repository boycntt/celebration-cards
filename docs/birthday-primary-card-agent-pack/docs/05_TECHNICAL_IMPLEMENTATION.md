# 05 — Technical Implementation Specification (3D Christmas Tree & Hanging Cards)

## 1. Nguyên tắc nền tảng & Công nghệ mục tiêu

**Audit before architecture. Reuse before replacement.**

Dựa trên cấu trúc repository `celebration_cards` hiện tại (**React 19 + TypeScript 5.7 + Vite 6 + Tailwind CSS 4 + Lucide React + Canvas Confetti + Express 5**), kiến trúc kỹ thuật cho trải nghiệm **Sinh nhật Phan Kim Ngân (`@pkngn.25` — 24/12)** trên sân khấu **Cây thông Noel 3D phủ tuyết & Bộ thiệp treo** được thiết kế như sau:

- **3D WebGL Engine:** Sử dụng **`three` (Three.js)** kết hợp `OrbitControls` để render sân khấu cây thông Noel 3D, ánh sáng, hạt tuyết và các tấm thiệp treo.
  - *Lưu ý kỹ thuật React 19:* Nếu dùng `@react-three/fiber`, cần kiểm tra tương thích peer-dependency với React 19 (hoặc dùng `three` trực tiếp thông qua một `ThreeSceneController` bọc trong `useRef` + `useEffect` để kiểm soát 100% lifecycle, disposal và không bị vướng xung đột phiên bản React).
- **Card Reader & HUD Overlay:** Dùng **React + Tailwind CSS** (kèm CSS 3D transitions / paper-craft styling) để render nội dung chữ tiếng Việt có dấu sắc nét, ảnh kỷ niệm, nút điều khiển âm thanh và modal đọc thiệp.
- **Fallback 2D/CSS3D:** Nếu thiết bị không hỗ trợ WebGL (`!window.WebGLRenderingContext` hoặc context lost), render component `FallbackTree2D` giữ nguyên bố cục cây thông, danh sách thiệp và cao trào Ngôi sao.

---

## 2. Kiến trúc Scene 3D (Scene Graph & Hierarchy)

Toàn bộ không gian 3D được tổ chức gọn gàng thành 4 nhóm chính:

```text
Scene (Warm Midnight / Cozy Winter Fog)
├── LightingRig
│   ├── AmbientLight (warm soft ivory/blush, intensity ~0.65)
│   ├── DirectionalLight (warm champagne-gold key light + soft shadows)
│   ├── RimLight (soft blush-lavender rim từ phía sau để tách khối tán thông phủ tuyết)
│   └── TreeCorePointLight (1-2 PointLight vàng ấm ở tâm cây & đỉnh sao)
├── ChristmasTreeGroup
│   ├── TrunkMesh & SnowBase (đế tuyết tròn phát sáng dịu)
│   ├── SnowFlockedFoliageTiers (4-5 tầng tán thông xanh trầm phủ tuyết trắng mềm mại)
│   ├── CrimsonVelvetBows (các nơ nhung đỏ crimson điểm xuyết trên tán cây)
│   ├── FairyLightsInstanced (InstancedMesh các bóng đèn vàng champagne quấn xoắn ốc)
│   └── StarTopperGroup (Ngôi sao 3D trên đỉnh + Halo Sprite phát sáng)
├── HangingCardsGroup
│   └── OrnamentCardNode[0..5] (6 tấm thiệp kỷ niệm của Phan Kim Ngân 24/12)
│       ├── RibbonMesh (dây ruy-băng nhung đỏ/vàng gắn vào cành)
│       ├── CardVisualMesh (phong bì kem-hồng / polaroid / tag ngôi sao / quả châu thiệp)
│       ├── GlowRing / UnreadIndicator (viền phát sáng nhẹ khi chưa mở)
│       └── HitProxySphere (Sphere vô hình bán kính lớn hơn để dễ chạm trên mobile)
└── AtmosphereParticles
    ├── SnowPoints (THREE.Points ~150-280 hạt tuyết rơi chậm)
    └── StarlightDust (hạt bụi sao vàng champagne lơ lửng quanh cây)
```

> **Quy tắc hiệu năng ánh sáng:** Tuyệt đối **không** tạo `PointLight` cho từng bóng đèn fairy light (sẽ gây quá tải shader trên mobile). Thay vào đó dùng `InstancedMesh` với `MeshStandardMaterial` có `emissive` nhấp nháy theo hàm sin trong animation loop.

---

## 3. Chuyển động Camera & State Machine khi mở thiệp

Hệ thống điều khiển góc nhìn (`CameraRig`) hoạt động theo state machine 5 trạng thái rõ ràng, tránh xung đột giữa thao tác tay người dùng và animation tự động:

1. **`IDLE_ORBIT`**:
   - `OrbitControls` bật (`enableDamping = true`, `dampingFactor = 0.06`).
   - Giới hạn góc đứng `minPolarAngle = 0.35 rad`, `maxPolarAngle = Math.PI / 2 - 0.05` (không cho camera chui xuống dưới sàn).
   - Giới hạn khoảng cách `minDistance = 4.5`, `maxDistance = 11.5`.
   - Khi người dùng không chạm trong `3.5s`, bật `autoRotate = true` ở tốc độ rất chậm (`autoRotateSpeed = 0.45`).
2. **`FOCUSING_CARD`**:
   - Khóa tạm `OrbitControls` để tránh giật hình.
   - Lưu lại `savedCameraPos` và `savedTarget` hiện tại.
   - Tính toán điểm đích `focusPos` nằm dọc theo vector pháp tuyến phía trước tấm thiệp được chọn (cách thiệp ~`2.2` đơn vị).
   - Nội suy mượt (`THREE.MathUtils.damp` / cubic-out) cả `camera.position` và `controls.target` trong `~650ms` (hoặc `0ms` nếu `reducedMotion = true`).
3. **`CARD_OPEN`**:
   - Kích hoạt React overlay `CardReaderModal` hiển thị thiệp giấy của Kim Ngân với animation bung phong bì / lật thiệp.
   - Nền 3D phía sau giữ nguyên góc focus hoặc làm mờ nhẹ (`backdrop-blur-[2px]`) để giữ cảm giác đang đứng ngay trước cành thông.
4. **`RETURNING`**:
   - Khi đóng thiệp, nội suy camera quay lại `savedCameraPos` và `savedTarget`, sau đó mở khóa `OrbitControls` về lại `IDLE_ORBIT`.
5. **`STAR_CLIMAX`**:
   - Khi Kim Ngân bấm Ngôi sao đỉnh cây: camera lướt lên ngắm đỉnh sao, tăng cường độ sáng `StarTopperGroup`, kích hoạt `canvas-confetti` / burst hạt vàng 3D, và mở `StarClimaxModal` chứa bức thư cuối 24/12.

---

## 4. Hiệu ứng hạt, Vật liệu & Micro-interactions

- **Tuyết rơi (`SnowPoints`):** Dùng `BufferGeometry` với texture tròn mờ (radial gradient canvas texture), rơi theo trục Y kèm dao động ngang `Math.sin(time + phase)` để tạo cảm giác tuyết bay bồng bềnh. Tự động giảm mật độ 50% trên mobile và tắt hẳn khi bật `reducedMotion`.
- **Thiệp treo đung đưa:** Mỗi `OrnamentCardNode` dao động nhẹ quanh trục Z/X với `phase` khác nhau (`rotation.z = Math.sin(t * 1.2 + phase) * 0.04`) tạo cảm giác cây thông đang sống động.
- **Tương tác đọc thiệp:** Khi mở thiệp, hỗ trợ micro-interaction nhẹ trong DOM (hạt tim/sao bay lên, lật mặt sau xem ảnh kỷ niệm, hoặc hiệu ứng tem bưu chính `24/12 - KIM NGÂN`).

---

## 5. Hệ thống Âm thanh (Audio / BGM & SFX)

Tạo module `AudioController` quản lý độc lập:
- **Unlock Policy:** Chỉ khởi tạo/phát `AudioContext` và `<audio>` sau thao tác chạm đầu tiên của người dùng (ví dụ nút *"Thắp sáng cây thông 24/12"* ở màn hình chào hoặc nút Loa trên HUD).
- **Kênh âm thanh:**
  - `bgm`: Nhạc nền Giáng sinh/hộp nhạc lặp vô tận (`loop = true`, âm lượng dịu `0.25 - 0.35`, fade-in `1.2s`).
  - `sfx`: Các âm thanh ngắn nhẹ (`hoverChime`, `cardOpen`, `cardClose`, `starClimax`).
- **Lifecycle:** Lắng nghe `document.visibilitychange` để tự động pause nhạc khi người dùng ẩn tab/khóa màn hình điện thoại và resume khi quay lại (nếu trước đó đang bật).

---

## 6. Ngân sách hiệu năng (Performance Budgets)

| Chỉ số | Mục tiêu Desktop | Mục tiêu Mobile |
|---|---|---|
| Frame Rate | **60 FPS** ổn định | **≥ 30 FPS** ổn định |
| Device Pixel Ratio (`dpr`) | Tối đa `2.0` (`Math.min(dpr, 2)`) | Tối đa `1.75` hoặc `2.0` |
| Tổng số Draw Calls | ≤ 60 draw calls | ≤ 45 draw calls |
| Tổng số Triangles | ≤ 80,000 tris | ≤ 50,000 tris |
| Dung lượng tải ban đầu (JS + 3D + Font) | ≤ 3.5 MB | ≤ 3.0 MB |
| Dung lượng ảnh kỷ niệm trên thiệp | Lazy-load khi mở thiệp (≤ 400 KB/ảnh, WebP/JPEG) | Lazy-load khi mở thiệp |

- **Quản lý bộ nhớ WebGL:** Khi component unmount, bắt buộc duyệt qua scene để gọi `.dispose()` cho mọi `BufferGeometry`, `Material` và `Texture`, đồng thời hủy `requestAnimationFrame` để tránh rò rỉ bộ nhớ.

---

## 7. Công thái học Mobile & Khả năng truy cập (Touch & A11y)

- **Chống chạm nhầm khi xoay cây:**
  - Ghi nhận tọa độ `pointerdown (x0, y0)`.
  - Tại `pointerup (x1, y1)`, chỉ kích hoạt raycast mở thiệp nếu khoảng cách di chuyển `hypot(x1 - x0, y1 - y0) < 8px`.
  - Gắn `touch-action: none` trên `<canvas>` để trình duyệt không cuộn trang khi đang xoay cây thông.
- **Vùng chạm rộng:** Mỗi tấm thiệp có `HitProxySphere` vô hình lớn hơn 1.4x–1.6x kích thước thật của thiệp để ngón tay trên màn hình nhỏ dễ bấm trúng.
- **Hỗ trợ bàn phím & Screen Reader:**
  - Nút **"Mở danh sách thiệp"** trên HUD mở ra khay chọn nhanh tất cả các thiệp của Kim Ngân (dùng được bằng `Tab` / `Enter` / `Esc`).
  - Mọi nút điều khiển (Reset góc nhìn, Âm thanh, Giảm hiệu ứng, Danh sách thiệp) đều là `<button>` semantic có `aria-label` tiếng Việt rõ ràng.

---

## 8. Cấu trúc Module đề xuất

```text
src/
├── features/
│   └── kim-ngan-tree/
│       ├── data/
│       │   └── kimNgan2412.ts          # Dữ liệu cấu hình theo schema ở 06
│       ├── three/
│       │   ├── TreeSceneCanvas.tsx     # Canvas wrapper + lifecycle + WebGL fallback
│       │   ├── buildChristmasTree.ts   # Dựng cây thông, fairy lights, ngôi sao
│       │   ├── buildHangingCards.ts    # Dựng các ornament thiệp + hit proxies
│       │   ├── createSnowSystem.ts     # Hệ thống hạt tuyết & bụi sao
│       │   └── CameraRig.ts            # State machine orbit & focus transition
│       ├── audio/
│       │   └── useTreeAudio.ts         # Quản lý BGM + SFX + mute/visibility
│       ├── components/
│       │   ├── WelcomeOverlay.tsx      # Màn chào Sinh nhật 24/12 + Hero Avatar Badge Phan Kim Ngân
│       │   ├── TreeHUD.tsx             # Birthday-first header, bộ đếm 6 thiệp, nút Loa, Motion, Reset, Drawer
│       │   ├── CardReaderModal.tsx     # Thiệp giấy thủ công khi mở một ornament
│       │   ├── CardDrawer.tsx          # Danh sách thiệp hỗ trợ A11y & chọn nhanh
│       │   ├── StarClimaxModal.tsx     # Cao trào Ngôi sao đỉnh cây & thư cuối 24/12
│       │   └── FallbackTree2D.tsx      # Giao diện 2D an toàn khi không có WebGL
│       └── KimNganTreePage.tsx         # Composition root
```

---

## 9. Ma trận kiểm thử Responsive & Trình duyệt

Kiểm thử tối thiểu trên các viewport và điều kiện sau:
- **Mobile dọc:** `320 × 568`, `375 × 667`, `390 × 844`, `414 × 896` (kiểm tra safe-area, không che cây, thao tác xoay mượt).
- **Tablet & Desktop:** `768 × 1024`, `1366 × 768`, `1440 × 900`.
- **Kiểm tra trạng thái đặc biệt:** `prefers-reduced-motion: reduce`, WebGL disabled fallback, ảnh ở trạng thái `pending-user-upload` hoặc lỗi 404.
