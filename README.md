# MOS Edu

Website đào tạo và đăng ký thi MOS cho The Young Vietnam. Bản hiện tại là demo giao diện: dữ liệu mẫu, chưa có đăng nhập Google, thanh toán và email thật.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

- Yêu cầu của khách: [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)
- Điểm chưa chốt: [docs/OPEN-QUESTIONS.md](docs/OPEN-QUESTIONS.md)
- Quy tắc khi thêm, sửa: [AGENTS.md](AGENTS.md)

| Muốn sửa | Ở đâu |
|---|---|
| Giá, hạn, giới hạn | `lib/business.ts` |
| Lớp học, địa điểm thi, tin tức, câu hỏi, chính sách | `data/` |
| Logo, link mạng xã hội | `data/site.ts` |
| Hình minh họa | `components/ui/art.tsx` |
| Màu, cỡ chữ | `app/globals.css`, `components/layout/providers.tsx` |
