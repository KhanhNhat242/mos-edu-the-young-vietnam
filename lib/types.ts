export type CourseId =
  | "excel-specialist"
  | "word-specialist"
  | "powerpoint-specialist"
  | "excel-expert"
  | "word-expert";

export type OfficeVersion = "2019" | "365";
export type ExamLanguage = "en" | "vi";
export type RegionId = "ha-noi" | "da-nang" | "ho-chi-minh";
export type AppKind = "excel" | "word" | "powerpoint";

/** Ngày dạng YYYY-MM-DD, luôn hiểu theo giờ Việt Nam. */
export type IsoDate = string;

export type Course = {
  id: CourseId;
  name: string;
  app: AppKind;
  subject: string;
  level: "Specialist" | "Expert";
  levelNote: string;
  weekdays: string;
  time: string;
  startDate: IsoDate;
  endDate: IsoDate;
};

export type ExamSite = {
  id: string;
  region: RegionId;
  name: string;
  /** Rỗng khi Trung tâm chưa cung cấp địa điểm. */
  mapUrl: string;
};

export type ExamSession = {
  id: string;
  region: RegionId;
  siteId: string;
  date: IsoDate;
  startTime: string;
  endTime: string;
};

export type ExamPick = { courseId: CourseId; version: OfficeVersion };

export type BookedExam = ExamPick & {
  id: string;
  language: ExamLanguage;
  siteId: string;
  date: IsoDate;
  startTime: string;
  endTime: string;
  /** Đã dùng ưu đãi "có đăng ký học" cho môn này. */
  usedStudyDiscount: boolean;
};

export type Enrolment = {
  id: string;
  courseId: CourseId;
  startDate: IsoDate;
  endDate: IsoDate;
  /** Hạn bảo lưu phí cọc là dữ liệu của từng lớp (TẠM Q02). */
  holdUntil: IsoDate;
};

export type CertificateStatus =
  | "chua-ve"
  | "da-ve"
  | "cho-duyet"
  | "dang-ky-thanh-cong"
  | "dang-chuyen";

export type Certificate = Omit<BookedExam, "usedStudyDiscount"> & { status: CertificateStatus };

export type Profile = {
  fullName: string;
  birthDate: string;
  gender: "Nam" | "Nữ";
  idNumber: string;
  email: string;
  phone: string;
  organization: string;
  address: string;
  facebook: string;
};

export type OrderKind = "phi-coc" | "le-phi-thi" | "chuyen-phat";

export type OrderLine = {
  title: string;
  note?: string;
  amount: number;
  courseId?: CourseId;
  exam?: BookedExam;
};

export type Order = {
  id: string;
  kind: OrderKind;
  createdAt: number;
  expiresAt: number;
  lines: OrderLine[];
  discounts: { label: string; amount: number }[];
  subtotal: number;
  total: number;
  wantsInvoice: boolean;
  certificateIds?: string[];
  paid?: boolean;
  /** Dữ liệu cá nhân: chỉ giữ trong bộ nhớ, không ghi xuống trình duyệt. */
  contact?: { label: string; value: string }[];
};

export type PaymentStatus = "Thành công" | "Chờ xác nhận" | "Thất bại";

export type Payment = {
  id: string;
  paidAt: number;
  content: string;
  amount: number;
  status: PaymentStatus;
  hasInvoice: boolean;
};

export type NewsPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: IsoDate;
  topic: string;
  cover: "sheet" | "document" | "slides" | "certificate" | "calendar" | "delivery";
  body: { heading: string; text: string }[];
};
