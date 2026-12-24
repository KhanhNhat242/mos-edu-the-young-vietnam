import type { NewsPost } from "@/lib/types";

/** Bài mẫu, chỉ dùng thông tin có trong phiếu dev. Trung tâm thay bằng tin thật. */
export const newsPosts: NewsPost[] = [
  { slug: "lich-lop-on-mos-thang-12", title: "Lịch năm lớp ôn MOS trong tháng 12", excerpt: "Excel, Word và PowerPoint đều có lớp buổi tối, học trực tuyến cùng giáo viên và có record.", date: "2026-12-10", topic: "Lịch học", cover: "calendar", body: [
    { heading: "Các lớp Specialist", text: "Excel Specialist học thứ 2, 4, 6 lúc 18:30 - 20:00. Word Specialist học cùng ngày lúc 20:15 - 21:45. PowerPoint Specialist học thứ 3, 5, 7 lúc 18:30 - 20:00." },
    { heading: "Các lớp Expert", text: "Excel Expert và Word Expert cùng học thứ 3, 5, 7 lúc 20:15 - 21:45. Hai lớp này trùng giờ nên bạn cân nhắc trước khi đăng ký cả hai." },
    { heading: "Cách giữ chỗ", text: "Bạn chọn lớp, điền thông tin và đặt cọc 100.000đ cho mỗi môn. Phí cọc được bảo lưu theo chính sách của Trung tâm." } ] },
  { slug: "chon-specialist-hay-expert", title: "Nên bắt đầu với Specialist hay Expert?", excerpt: "Hai cấp độ phục vụ hai nhu cầu khác nhau. Xem nhanh để chọn đúng môn cho lần thi đầu tiên.", date: "2026-12-07", topic: "Kinh nghiệm", cover: "sheet", body: [
    { heading: "Specialist", text: "Đây là cấp độ cơ bản dành cho người mới bắt đầu, gồm Excel, Word và PowerPoint." },
    { heading: "Expert", text: "Đây là cấp độ nâng cao, hiện Trung tâm mở lớp cho hai môn Excel và Word." } ] },
  { slug: "nhan-chung-chi-tai-nha", title: "Hai cách nhận chứng chỉ MOS tại nhà", excerpt: "Miễn phí khi có từ hai chứng chỉ và bài chia sẻ, hoặc chuyển phát có phí từ 30.000đ.", date: "2026-12-03", topic: "Chứng chỉ", cover: "delivery", body: [
    { heading: "Chuyển phát miễn phí", text: "Bạn cần ít nhất 2 chứng chỉ đã về Việt Nam và một bài viết hoặc video chia sẻ cảm nhận. Trung tâm kiểm tra đơn rồi gửi kết quả qua email." },
    { heading: "Chuyển phát có phí", text: "Phí là 30.000đ với nội tỉnh Hà Nội, Hồ Chí Minh và 40.000đ với ngoại tỉnh. Hệ thống tự tính theo địa chỉ nhận." } ] },
  { slug: "luu-y-truoc-ngay-thi", title: "Những điều cần nhớ trước ngày thi MOS", excerpt: "Giấy tờ, giờ có mặt và quy định phòng thi để bạn yên tâm bước vào bài thi.", date: "2026-11-28", topic: "Phòng thi", cover: "document", body: [
    { heading: "Giấy tờ", text: "Mang CCCD hoặc Hộ chiếu bản cứng còn hạn, không hỏng, rách. Thi ở IIG Đà Nẵng cần thêm thẻ sinh viên bản cứng." },
    { heading: "Thời gian", text: "Bạn đến địa điểm thi trước 30 phút và chỉ có thể đến muộn tối đa 15 phút." },
    { heading: "Quy định phòng thi", text: "Trang phục lịch sự. Tư trang cá nhân để tại tủ có khóa ở địa điểm thi." } ] },
  { slug: "cach-tinh-le-phi-thi", title: "Lệ phí thi MOS được tính như thế nào?", excerpt: "Xem cách hệ thống tự trừ ưu đãi khi bạn vừa học vừa thi hoặc đăng ký thi lại.", date: "2026-11-24", topic: "Lệ phí", cover: "sheet", body: [
    { heading: "Khi có đăng ký học", text: "Mỗi môn được trừ 100.000đ một lần. Ví dụ thi 2 môn đã học: 1.920.000đ trừ 200.000đ, còn 1.720.000đ." },
    { heading: "Khi thi lại", text: "Thi lại cùng môn và cùng phiên bản được giảm 95.000đ, lệ phí còn 865.000đ cho mỗi môn." } ] },
  { slug: "chung-chi-bao-lau-ve", title: "Chứng chỉ bản cứng bao lâu thì về?", excerpt: "Thông thường là 4-8 tuần sau khi thi xong. Bạn sẽ nhận email ngay khi chứng chỉ về.", date: "2026-11-19", topic: "Chứng chỉ", cover: "certificate", body: [
    { heading: "Thời gian", text: "Chứng chỉ bản cứng sẽ về đến Việt Nam sau 4-8 tuần kể từ khi bạn thi xong." },
    { heading: "Theo dõi ở đâu", text: "Bạn vào Tài khoản, chọn mục Chứng chỉ để xem trạng thái và chọn cách nhận." } ] },
  { slug: "xem-lai-bai-hoc-bang-record", title: "Tận dụng record sau mỗi buổi học", excerpt: "Lỡ một buổi hoặc muốn xem lại thao tác khó, bạn luôn có record để ôn tập.", date: "2026-11-14", topic: "Kinh nghiệm", cover: "slides", body: [
    { heading: "Record dùng để làm gì", text: "Sau mỗi buổi học trực tuyến, bạn nhận được record để xem lại phần thao tác và luyện tập theo tốc độ của mình." } ] },
  { slug: "chuyen-huy-ca-thi", title: "Khi nào có thể chuyển hoặc hủy ca thi?", excerpt: "Mốc thời gian cần nhớ để gửi yêu cầu đúng hạn ngay trong mục Ca thi.", date: "2026-11-09", topic: "Phòng thi", cover: "calendar", body: [
    { heading: "Chuyển thi", text: "Nếu mất CCCD, bạn chỉ chuyển được ca còn từ 7 ngày trở lên. Bạn cần gửi kèm bằng chứng phù hợp với lý do." },
    { heading: "Hủy thi", text: "Bạn chỉ hủy được ca còn từ 3 ngày trở lên trước ngày thi." } ] },
  { slug: "tai-lieu-truoc-ngay-thi", title: "Tài liệu ôn tập nội bộ gửi khi nào?", excerpt: "Bạn nhận bộ tài liệu ôn tập trước ngày thi 7-10 ngày sau khi đăng ký ca thi thành công.", date: "2026-11-04", topic: "Tài liệu", cover: "document", body: [
    { heading: "Thời điểm nhận", text: "Trung tâm cấp bộ tài liệu ôn tập nội bộ trước ngày thi 7-10 ngày cho học viên đăng ký ca thi thành công." } ] },
];
