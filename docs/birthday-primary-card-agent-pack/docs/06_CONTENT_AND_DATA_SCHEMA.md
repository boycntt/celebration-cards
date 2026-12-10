# 06 — Content & Data Contract

## 1. Content principles

- Ngôn ngữ mặc định: tiếng Việt tự nhiên, đúng dấu.
- Đối tượng nhận là nữ, nhưng tone không được tự suy ra từ giới tính hoặc quan hệ.
- Không tự tạo tuổi, thành tích, kỷ niệm, biệt danh hoặc sự kiện đời thực.
- Nội dung sinh nhật là lời chúc chính; Noel là một lời chúc ngắn ở phần kết.
- Placeholder phải được nhận diện rõ và không được publish nguyên trạng.
- Đối tượng nhận card là nữ. Agent có thể dùng ảnh mẫu/demo phù hợp để hoàn thiện giao diện trước; người dùng sẽ thay ảnh chính thức sau. Phải phân biệt sample asset với personal asset trong schema/manifest.
- Config phải phân biệt asset đang chờ upload với asset đã được duyệt và tải thành công.
- AI có thể gợi ý câu chữ nhưng không được tự điền dữ liệu cá nhân không có nguồn.

## 2. Content fields

| Field | Required | Description |
|---|---|---|
| recipient.name | Có | Tên hiển thị người nhận |
| sender.name | Có | Tên người gửi hoặc chữ ký |
| birthday.title | Có | Ví dụ: Chúc mừng sinh nhật / Happy Birthday |
| birthday.intro | Không | Dòng mở đầu ngắn |
| birthday.message | Có | Lời chúc chính |
| personalNote.message | Không | Lời nhắn riêng |
| personalNote.memories[] | Không | Ảnh + caption nếu có |
| christmas.message | Có trong phiên bản kết hợp | Lời chúc Noel ngắn |
| theme.concept | Có | Mã concept |
| theme.palette | Có | Mã palette |
| effects.* | Không | Các hiệu ứng bật/tắt |

## 3. Suggested JSON configuration

Schema logic tham khảo; Agent phải map vào data model hiện có, không thêm thư viện schema nếu không cần.

```json
{
  "card": {
    "id": "birthday-card-001",
    "locale": "vi-VN",
    "status": "draft"
  },
  "recipient": {
    "name": "[TÊN NGƯỜI NHẬN]",
    "displayName": "[TÊN HIỂN THỊ]"
  },
  "sender": {
    "name": "[TÊN NGƯỜI GỬI]",
    "signature": "[CHỮ KÝ]"
  },
  "birthday": {
    "title": "Chúc mừng sinh nhật",
    "intro": "Hôm nay là ngày đặc biệt dành cho bạn.",
    "message": "[LỜI CHÚC SINH NHẬT CHÍNH]"
  },
  "assets": {
    "birthdayHero": {
      "status": "pending-user-upload",
      "src": null,
      "alt": ""
    },
    "birthdayDecorations": [],
    "personalPhotos": [],
    "christmasAccent": {
      "status": "optional-pending-user-upload",
      "src": null,
      "alt": ""
    },
    "senderSignature": {
      "status": "optional-pending-user-upload",
      "src": null,
      "alt": ""
    }
  },
  "personalNote": {
    "message": "[LỜI NHẮN RIÊNG - CÓ THỂ ĐỂ TRỐNG]",
    "memories": [
      {
        "src": "[ASSET_PATH]",
        "alt": "[MÔ TẢ ẢNH]",
        "caption": "[CHÚ THÍCH]"
      }
    ],
    "voiceMessage": null
  },
  "christmas": {
    "enabled": true,
    "message": "Chúc bạn một mùa Giáng sinh ấm áp, an lành và nhiều niềm vui."
  },
  "theme": {
    "concept": "birthday-editorial",
    "palette": "warm-birthday",
    "texture": "subtle-paper"
  },
  "effects": {
    "openingReveal": true,
    "confetti": true,
    "snowfall": false,
    "backgroundMusic": false,
    "reducedMotion": false
  },
  "sharing": {
    "enabled": true,
    "allowIndexing": false
  }
}
```

Các chuỗi trong ngoặc vuông là placeholder. Không để nguyên chúng trong bản phát hành.

## 4. Suggested content length (guidance, not hard validation)

- Hero intro: 1 câu ngắn.
- Birthday message: khoảng 2–5 câu, tùy mối quan hệ và ý người gửi.
- Personal note: 1–4 câu hoặc một caption ngắn.
- Christmas closing: 1–2 câu.
- Ảnh: ưu tiên 1 ảnh nổi bật; tối đa 3 ảnh trong MVP.

Không cắt nội dung người gửi một cách im lặng. Nếu nội dung dài, hiển thị hợp lý hoặc đưa cảnh báo trong preview.

## 5. Validation rules

- `recipient.name` không rỗng trước publish.
- `sender.name` hoặc `sender.signature` phải có một giá trị hiển thị.
- `birthday.message` không rỗng trước publish.
- `christmas.message` phải có nếu `christmas.enabled = true`.
- Asset có `status=provided` hoặc tương đương phải có path hợp lệ, load được và đã được duyệt.
- Asset có `status=pending-user-upload` không được render thành broken image hoặc xuất hiện trong bản public; dùng fallback/ẩn theo quy tắc.
- Không hiển thị control voice nếu `voiceMessage` null.
- Không render empty gallery khi memories rỗng.
- `status=draft` không được hiểu là published.

## 6. Deferred image assets

Các key trong `assets` là slot tham chiếu, không phải file đã có sẵn. Agent phải map chúng vào data model thực tế của base. Khi người dùng bổ sung ảnh, cập nhật `src`, `status`, `alt` và các metadata cần thiết; không hard-code đường dẫn ảnh trong component. Danh mục và thông số file nằm tại `docs/12_IMAGE_ASSET_INTAKE.md`.

## 7. Copy review

Người gửi phải duyệt lời chúc cuối. Agent không được tự thay đổi ý nghĩa, mức thân mật hoặc đại từ xưng hô dựa trên giả định.
