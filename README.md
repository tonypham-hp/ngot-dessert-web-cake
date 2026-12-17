# Ngọt dessert By Diệp — Website chiến dịch *Be Your Own Sweet*

Website truyền thông cho chiến dịch tái định vị thương hiệu **Be Your Own Sweet** của Ngọt dessert By Diệp — thương hiệu bánh ngọt thủ công với 6 cơ sở tại Hà Nội.

> **Ngọt ngào theo cách của riêng bạn.**

![Giao diện trang chủ trên máy tính và điện thoại](preview.jpg)

---

## Về dự án

Trước chiến dịch, Ngọt được biết đến chủ yếu qua Facebook và TikTok — nơi nội dung trôi theo dòng thời gian và không có chỗ lưu lại. Website này ra đời để làm ba việc:

1. Kể trọn câu chuyện tái định vị thương hiệu ở một nơi công chúng đọc chủ động.
2. Trưng bày đầy đủ bộ sản phẩm thật với hình ảnh, tên và giá.
3. Đo được hiệu quả truyền thông của chiến dịch.

Trong hệ sinh thái của chiến dịch, mạng xã hội thu hút và dẫn dắt, còn website là nơi khách hàng dừng lại lâu hơn: đọc trọn nội dung, làm trắc nghiệm tìm vị ngọt của mình và tìm đường tới cửa hàng.

## Tính năng chính

| Tính năng | Mô tả |
| --- | --- |
| **Trắc nghiệm "Bạn là vị ngọt nào?"** | 5 câu hỏi, 5 kiểu vị ngọt. Mỗi kết quả dẫn thẳng tới 3 chiếc bánh cụ thể trên trang Sản phẩm |
| **Bộ sản phẩm 43 món** | Chia 4 nhóm, riêng bánh kem tách thành sinh nhật và lễ hội. Ảnh thật của cửa hàng |
| **Tìm kiếm bánh** | Lọc theo tên trong 43 món, không cần gõ dấu, có gợi ý sẵn khi mở |
| **Bản đồ 6 cơ sở** | Bản đồ Hà Nội vẽ tay bằng SVG, kéo và phóng to được, không phụ thuộc dịch vụ bản đồ bên ngoài |
| **10 bài nội dung** | Chia theo 4 chủ đề, mỗi bài có nút chuyển sang bài trước/bài tiếp theo |
| **Vòng xoay bánh ở trang chủ** | Kéo chuột để tự xoay, có nút điều hướng ẩn |
| **Timeline đặt bánh** | 6 bước với vạch tiến độ chạy theo thao tác cuộn |

## Công nghệ

Website tĩnh, **không dùng framework và không phụ thuộc thư viện ngoài**:

- HTML, CSS và JavaScript thuần
- Phông chữ tự lưu trữ (Fraunces, EB Garamond, Allura) — đủ bộ dấu tiếng Việt, không gọi Google Fonts
- Biểu tượng và minh hoạ dạng SVG sprite
- Ảnh định dạng WebP, tải khi cuộn tới
- Video H.264 tự lưu trữ, chỉ tải khi người xem bấm phát
- Đo lưu lượng bằng Vercel Web Analytics

Website hiển thị đúng từ **320px đến 1920px**, đã kiểm tra trên 16 khổ màn hình.

## Cấu trúc thư mục

```
.
├── index.html                 # Trang chủ
├── san-pham.html              # Sản phẩm — 43 món, 4 nhóm
├── tin-tuc.html               # Tin tức — 9 bài, 4 chủ đề
├── he-thong-cua-hang.html     # Hệ thống cửa hàng — bản đồ 6 cơ sở
├── lien-he.html               # Liên hệ — biểu mẫu đặt bánh riêng
├── vercel.json                # Cấu hình deploy và cache
├── assets/
│   ├── style.css              # Toàn bộ giao diện
│   ├── app.js                 # Toàn bộ tương tác
│   ├── fonts.css              # Khai báo phông chữ
│   └── sprite.js              # Bộ biểu tượng SVG
├── fonts/                     # Phông woff2 tự lưu trữ
├── img/                       # Ảnh sản phẩm, ảnh bài viết, logo
└── video/                     # Video bài 6 và bài 9
```

## Chạy thử ở máy

Website tĩnh nên chỉ cần một máy chủ tĩnh bất kỳ:

```bash
# Python
python3 -m http.server 8000

# hoặc Node
npx serve .
```

Rồi mở `http://localhost:8000`.

> Mở thẳng file `index.html` bằng trình duyệt cũng xem được, nhưng một vài đường dẫn sẽ hoạt động không đúng. Nên chạy qua máy chủ tĩnh.

## Deploy lên Vercel

1. Vào [vercel.com/new](https://vercel.com/new) và chọn repo này.
2. Framework Preset chọn **Other**, để trống Build Command và Output Directory.
3. Bấm **Deploy**.
4. Deploy xong, vào tab **Analytics** của dự án và bấm **Enable** — mã đo đã nằm sẵn trong trang.

File `vercel.json` đã cấu hình sẵn bỏ đuôi `.html` trên đường dẫn và đặt cache dài cho ảnh, phông, video.

## Bản quyền nội dung

Toàn bộ hình ảnh sản phẩm, video, logo và nội dung bài viết thuộc về **Ngọt dessert By Diệp**. Mã nguồn giao diện được viết riêng cho chiến dịch này.

## Liên hệ thương hiệu

- Website: [ngot-dessert-web-cake](https://github.com/tonypham-hp/ngot-dessert-web-cake)
- Facebook: [NgotDessertbyDiep](https://www.facebook.com/NgotDessertbyDiep)
- Instagram: [@ngot.dessertbydiep](https://www.instagram.com/ngot.dessertbydiep)
- TikTok: [@ngot.dessertbydiep](https://www.tiktok.com/@ngot.dessertbydiep)
- Threads: [@ngot.dessertbydiep](https://www.threads.com/@ngot.dessertbydiep)
- Điện thoại: 0899 151 990
