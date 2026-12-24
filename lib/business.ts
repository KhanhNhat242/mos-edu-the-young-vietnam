/** Nơi DUY NHẤT khai báo giá, hạn và giới hạn nghiệp vụ. Mã BIZ-xx xem docs/REQUIREMENTS.md mục 3.2. */
export const BIZ = {
  depositPerCourse: 100_000, // BIZ-01
  examFee: 960_000, // BIZ-02
  studyDiscount: 100_000, // BIZ-03
  retakeDiscount: 95_000, // BIZ-05
  shippingLocal: 30_000, // BIZ-06
  shippingOther: 40_000, // BIZ-06
  qrMinutes: 30, // BIZ-07
  processingHours: 12, // BIZ-08
  transferMinDaysLostId: 7, // BIZ-10
  cancelMinDays: 3, // BIZ-11
  evidenceMaxFiles: 10, // BIZ-12
  evidenceMaxMb: 10, // BIZ-12
  freeShippingMinCertificates: 2, // BIZ-13
} as const;

/** TẠM Q02: phiếu ghi cả "3 mùa thi" lẫn "3 tháng", demo hiện "3 mùa thi". */
export const HOLD_PERIOD_LABEL = "3 mùa thi";

/** TẠM Q22: tính "nội tỉnh" theo địa chỉ nhận ở Hà Nội hoặc TP. Hồ Chí Minh. */
export const LOCAL_SHIPPING_PROVINCES = ["Hà Nội", "TP. Hồ Chí Minh"];
