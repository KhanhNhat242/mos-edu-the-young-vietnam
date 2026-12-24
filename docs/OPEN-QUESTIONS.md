# MOS Edu: Điểm chưa chốt

Đi kèm [REQUIREMENTS.md](REQUIREMENTS.md).

**Cách dùng**

- Khi có trả lời: ghi vào cột "Khách trả lời" kèm ngày, sửa REQUIREMENTS.md cho khớp, bỏ `→ Qxx` ở đó, thêm một dòng vào lịch sử thay đổi. Không xóa câu hỏi, không đánh số lại.
- **"Làm tạm cho demo"** là cách dev đề xuất để demo chạy được. Đó **không phải** quyết định của khách, và phải nằm ở một chỗ dễ đổi trong code.
- 🔴 = phải có trả lời trước khi làm chức năng thật (không áp dụng cho demo giao diện dùng dữ liệu mẫu).

## A. Câu hỏi có sẵn trong phiếu dev

| Mã | Mục | Vấn đề | Câu hỏi | Làm tạm cho demo | Khách trả lời |
|---|---|---|---|---|---|
| Q01 🔴 | Thanh toán | Trang lệ phí thi ghi số tiền cần chuyển 200.000đ, trong khi tổng phải trả là 1.720.000đ | Số tiền trong QR có phải là 1.720.000đ không? | QR = tổng còn lại của đơn | |
| Q02 🔴 | Phí cọc | Popup ghi bảo lưu "3 tháng", trang thanh toán ghi "3 mùa thi", ngày hết hiệu lực để trống. **Dev thấy thêm:** ví dụ hạn 19/02/2027 cho lớp 14/12-18/12/2026 chỉ khoảng 2 tháng, không khớp "3 tháng" | Lấy quy định nào? Một mùa thi tính từ ngày nào đến ngày nào? | Hiện "3 mùa thi"; hạn bảo lưu là dữ liệu của từng lớp, không tự tính | |
| Q03 🔴 | Chuyển thi | Lịch sử có "Phí chuyển thi" nhưng luồng chuyển thi không có bước trả phí, cũng không có ô chọn ca mới | Có thu phí không, bao nhiêu? Học viên chọn ca mới ở đâu? | Chỉ gửi yêu cầu, không thu phí, không chọn ca mới | |
| Q04 | Chuyển thi | "Yêu cầu bằng chứng" ghi xem trong comment, nhưng quyền chỉ xem không thấy comment | Gửi yêu cầu bằng chứng cho từng lý do, và danh sách lý do đầy đủ | 3 lý do đã biết, phần yêu cầu để placeholder | |
| Q05 🔴 | Hủy thi | Có form hoàn quỹ nhưng không ghi hoàn bao nhiêu, bao lâu; trang phí cọc ghi không hoàn cọc | Mức hoàn và thời gian hoàn lệ phí thi? | Không hiện số tiền hay thời hạn hoàn | |
| Q06 🔴 | Thanh toán | Chỉ phí chuyển phát ghi rõ hết 30 phút thì hủy đơn | Phí cọc và lệ phí thi hết 30 phút có hủy đơn không? Tiền chuyển đến sau khi hết giờ thì xử lý thế nào? | Báo mã QR hết hạn, chưa nói là hủy đơn | |
| Q07 🔴 | Thanh toán | Chưa rõ xác nhận tiền tự động hay thủ công. Chưa có tài khoản nhận tiền | Tự động qua cổng/ngân hàng nào? Số tài khoản nhận tiền? | QR và tài khoản giả, ghi rõ "DEMO", không quét ra tài khoản thật | |
| Q08 | Đăng ký học | Excel Expert và Word Expert trùng giờ học | Có chặn chọn 2 lớp trùng giờ không? | Cho chọn, hiện cảnh báo trùng giờ | |
| Q09 🔴 | Quản trị | Không mô tả trang quản trị, nhưng cần nơi nhập lớp, lịch thi, chứng chỉ, duyệt chuyển phát, duyệt chuyển/hủy, đăng tin | Có làm trang quản trị trong giai đoạn này không? | Không làm | |
| Q10 🔴 | Lịch thi | Lịch thi thuộc các điểm IIG | Trung tâm tự nhập hay lấy từ nguồn nào? Ca thi có giới hạn chỗ và hạn chót đăng ký không? (dev thêm câu sau) | Dữ liệu mẫu, không giới hạn chỗ | |
| Q11 | Phần mềm | Tên ảnh mẫu có chữ "PEWY" | Tên chính thức của phần mềm? Tài khoản web có cần nối với phần mềm không? | Ghi "phần mềm Trung tâm", không nối | |
| Q12 | Nội dung | Các mục chữ còn trống (REQUIREMENTS mục 13) | Gửi nội dung chữ cho các mục này | Placeholder | |
| Q13 | Hình ảnh | Chưa có logo, bảng điểm, feedback, đối tác, giao diện phần mềm | Gửi link Drive. Ảnh học viên đã được đồng ý đăng chưa? | Placeholder, không dùng ảnh người thật | |
| Q14 | Tên menu | Chỗ ghi "Hỏi đáp", chỗ ghi "Câu hỏi thường gặp" | Dùng thống nhất "Câu hỏi thường gặp"? | "Câu hỏi thường gặp" | |

## B. Câu hỏi dev phát hiện thêm khi đọc tài liệu

| Mã | Mục | Vấn đề | Câu hỏi | Làm tạm cho demo | Khách trả lời |
|---|---|---|---|---|---|
| Q15 🔴 | Khuyến mãi | Phiếu có 2 mức trừ (100.000đ có học, 95.000đ thi lại) nhưng không nói có cộng dồn không. Tab ẩn ghi thi lại có học lại là 765.000đ, tức là cộng dồn | Thi lại và học lại cùng môn thì còn 765.000đ hay 865.000đ? | Không cộng dồn, lấy 865.000đ | |
| Q16 🔴 | Đăng nhập | Phiếu ghi "đã đăng nhập thì tự điền", ngụ ý khách chưa đăng nhập vẫn đăng ký được. Tab ẩn ghi bắt buộc đăng nhập trước | Có bắt đăng nhập trước khi đăng ký/thanh toán không? | Điền form tự do, yêu cầu đăng nhập khi bấm "Thanh toán" | |
| Q17 🔴 | Khuyến mãi | Không nói rõ hết hạn bảo lưu thì còn được trừ 100.000đ không, và chỉ cần đăng ký học hay phải trả cọc xong | Điều kiện chính xác để được trừ 100.000đ? | Đã trả cọc môn đó và còn hạn bảo lưu | |
| Q18 🔴 | Trường hợp cấm | Các tab đang hiện chỉ ghi "Nội dung cảnh báo trường hợp cấm". Tab ẩn có quy tắc chi tiết về tuổi và 4 trường đại học | Quy tắc trong tab ẩn (REQUIREMENTS mục 15) còn áp dụng không? Chỉ cảnh báo hay chặn hẳn? Danh sách trường có thay đổi không? | Placeholder cảnh báo, không chặn | |
| Q19 🔴 | Hồ sơ | Form đăng ký học không thu CCCD, địa chỉ, trường, Facebook nhưng Hồ sơ lại hiện các trường này. Hồ sơ không cho sửa, còn form đăng ký thi thì không rõ | Hồ sơ lấy dữ liệu từ lần đăng ký nào? Khi đăng ký thi có được sửa thông tin tự điền không, sửa rồi có cập nhật Hồ sơ không? | Trường đã có trong Hồ sơ thì khóa, trường trống thì cho điền | |
| Q20 | Đăng ký thi | Không có danh sách phiên bản và ngôn ngữ. Tab ẩn: 2019, 365; Anh, Việt. Mọi khu vực có đủ các lựa chọn không? | Danh sách chính xác? | 2019, 365; Tiếng Anh, Tiếng Việt | |
| Q21 | Đăng ký thi | Đã chọn "Khu vực" ở phần 1 nhưng phần 2 lại có "Khu vực thi dự kiến" | Có cần giữ cả hai không? | Giữ, tự điền theo phần 1 | |
| Q22 🔴 | Chuyển phát | "Nội tỉnh Hà Nội/Hồ Chí Minh" chưa rõ: nơi gửi ở đâu, Đà Nẵng tính thế nào, có tính theo số chứng chỉ không | Cách tính phí chính xác? | Địa chỉ nhận ở Hà Nội hoặc Hồ Chí Minh: 30.000đ; còn lại: 40.000đ; tính theo đơn | |
| Q23 | Chuyển phát | Quyền miễn phí mất khi gửi đơn hay khi được duyệt? | Đơn bị từ chối thì có được gửi lại đơn miễn phí không? | Mất khi được duyệt; đang chờ duyệt thì không gửi thêm đơn. Bị từ chối thì chỉ chọn lấy trực tiếp hoặc có phí cho các chứng chỉ đó | |
| Q24 | Chuyển phát | Hồ sơ lưu địa chỉ là một dòng chữ, form cần Tỉnh, Phường/Xã, Số nhà riêng | Có tách địa chỉ khi đăng ký không? | Tự điền họ tên, SĐT; địa chỉ đưa vào ô Số nhà để sửa | |
| Q25 | FAQ | Trang chủ ghi chuyển sang "trang câu hỏi" của từng nội dung, nhưng FAQ MOS lại là một khối trong trang MOS. TOEIC chưa mở nhưng được nêu làm ví dụ | FAQ là trang riêng hay khối trong trang MOS? | Dẫn tới khối FAQ trong trang MOS; các mục khác "coming soon" | |
| Q26 | Liên kết | Chưa có đích cho: "Tìm hiểu thêm", "Bùng nổ cùng...", "Giới thiệu" và "Phần mềm" ở chân trang, "TOEIC" ở chân trang | Mỗi nút dẫn tới đâu? | "Bùng nổ" dẫn tới trang MOS; "Phần mềm" dẫn tới khối phần mềm; TOEIC "coming soon"; "Tìm hiểu thêm" dẫn tới khối liên quan ở trang MOS; "Giới thiệu" chưa gắn link | |
| Q27 🔴 | Chuyển/Hủy | Hạn 7 ngày và 3 ngày tính theo ngày lịch hay đủ 24 giờ? Nút "Tiếp tục chuyển thi" bị khóa khi nào, vì hạn phụ thuộc lý do mà lý do chọn ở bước sau? | Xác nhận cách tính | Tính theo ngày lịch giờ Việt Nam, còn đúng 7 hoặc 3 ngày thì vẫn được; khóa khi không còn ca nào đủ điều kiện với mọi lý do | |
| Q28 | Đi thi | IIG Đà Nẵng yêu cầu thẻ sinh viên | Người đi làm thi ở Đà Nẵng mang gì? | Giữ nguyên câu chữ | |
| Q29 | Tab ẩn | Google Sheet có tab ẩn "Mô tả website" với nhiều mục khác bản hiện tại (Thanh toán sau, Học qua Record, Câu chuyện, Tuyển dụng, popup đăng ký...) | Tab này đã bỏ hẳn chưa? | Coi như đã bỏ | |
| Q30 🔴 | Hóa đơn | Không rõ là hóa đơn điện tử theo quy định hay chỉ là biên lai PDF | Trung tâm dùng nhà cung cấp hóa đơn điện tử nào, hay tự tải PDF lên? | PDF mẫu có chữ "DEMO" | |

**Lưu ý về popup "học viên khác vừa đăng ký" (Q29):** tab ẩn ghi "có thể fake thông tin". Dù khách muốn giữ mục này, chỉ hiện dữ liệu thật và có sự đồng ý; thông báo đăng ký giả gây hiểu lầm cho người mua.
