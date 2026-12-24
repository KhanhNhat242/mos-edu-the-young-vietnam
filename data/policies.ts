import { HOLD_PERIOD_LABEL } from "@/lib/business";

/** Phần trong ngoặc vuông: chờ Trung tâm gửi nội dung (Q12). */
export const depositPolicy = [
  `Phí cọc được bảo lưu trong ${HOLD_PERIOD_LABEL}, tính từ mùa bạn đăng ký đầu tiên.`,
  "Phí cọc không được hoàn lại trong bất kỳ trường hợp nào.",
];
export const examChangePolicy = ["[Nội dung chính sách đổi ca thi]"];
export const bannedCaseWarning = ["[Nội dung cảnh báo trường hợp cấm]"]; // TẠM Q18: chỉ cảnh báo, không chặn.
export const shippingNote = ["[Lưu ý chuyển phát có phí]"];

export const classBenefits = [
  "Phần mềm luyện thi và tài liệu ôn tập chi tiết, sát đề thi thật.",
  "Có record để xem lại sau mỗi buổi học.",
  `Bảo lưu phí cọc trong ${HOLD_PERIOD_LABEL}, có thể đăng ký học lại hoặc đăng ký thi mà không cần nộp lại.`,
  "Chọn ca thi theo ý muốn, chưa cần nộp lệ phí thi ngay.",
];

export const examAttachments = [
  "[Chính sách chuyển, hủy lịch thi]",
  "Bạn được cấp bộ tài liệu ôn tập nội bộ trước ngày thi 7-10 ngày.",
  "Nếu thi trượt hoặc chưa đạt kết quả mong muốn, bạn được hỗ trợ đăng ký thi cải thiện với lệ phí thi 865.000đ.",
];

export const transferRules = [
  "Mất CCCD: chỉ chuyển được ca thi còn từ 7 ngày trở lên trước ngày thi.",
  "Điều trị nội trú hoặc lý do khác: áp dụng cho các ca chưa thi.",
  "Bạn cần cung cấp bằng chứng phù hợp với lý do chuyển thi.",
  "[Nội dung quy định chuyển thi đầy đủ]",
];

export const cancelRules = [
  "Chỉ hủy được ca thi còn từ 3 ngày trở lên trước ngày thi.",
  "[Mức hoàn và thời gian hoàn lệ phí thi]",
  "[Nội dung quy định hủy thi đầy đủ]",
];

export const paymentSteps = [
  "Mở ứng dụng ngân hàng và chọn tính năng quét mã QR.",
  "Quét mã bên trên, kiểm tra số tiền và nội dung chuyển khoản.",
  "Nếu không quét được, sao chép từng thông tin để nhập thủ công.",
];

export const paymentNotice =
  "Sau khi bạn thanh toán thành công, vui lòng chờ trong 12 giờ để hệ thống xử lý đơn đăng ký. Nếu quá thời gian trên mà chưa nhận được phản hồi, vui lòng inbox fanpage để được hỗ trợ";
