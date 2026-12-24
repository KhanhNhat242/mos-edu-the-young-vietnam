import { addDays } from "@/lib/format";
import type { BookedExam, Certificate, Enrolment, IsoDate, Payment, Profile } from "@/lib/types";

/** Học viên giả lập cho bản demo, không phải người thật. */
export const demoProfile: Profile = {
  fullName: "Học Viên Demo",
  birthDate: "01/01/2004",
  gender: "Nữ",
  idNumber: "000000000000",
  email: "hocvien@example.com",
  phone: "0900000000",
  organization: "[Trường mẫu 1]",
  address: "Số 1, Đường Mẫu, Hà Nội",
  facebook: "facebook.com/hocvien.demo",
};

export function createDemoAccount(today: IsoDate, now: number) {
  const exam = (id: string, courseId: BookedExam["courseId"], offset: number, usedStudyDiscount = false): BookedExam => ({
    id, courseId, version: "2019", language: "en", siteId: "hn-1", date: addDays(today, offset),
    startTime: "08:00", endTime: "09:30", usedStudyDiscount,
  });
  const enrolments: Enrolment[] = [
    { id: "lop-3", courseId: "powerpoint-specialist", startDate: addDays(today, 5), endDate: addDays(today, 9), holdUntil: addDays(today, 70) },
    { id: "lop-2", courseId: "excel-specialist", startDate: addDays(today, -2), endDate: addDays(today, 2), holdUntil: addDays(today, 63) },
    { id: "lop-1", courseId: "word-specialist", startDate: addDays(today, -80), endDate: addDays(today, -76), holdUntil: addDays(today, 10) },
  ];
  const exams: BookedExam[] = [
    exam("ca-3", "word-expert", 20),
    exam("ca-2", "excel-expert", 5),
    exam("ca-1", "word-specialist", -60, true),
  ];
  const certificate = (id: string, courseId: Certificate["courseId"], offset: number, status: Certificate["status"]): Certificate => {
    const base = exam(id, courseId, offset);
    return { id: base.id, courseId, version: base.version, language: base.language, siteId: base.siteId, date: base.date, startTime: base.startTime, endTime: base.endTime, status };
  };
  const certificates: Certificate[] = [
    certificate("cc-3", "powerpoint-specialist", -12, "chua-ve"),
    certificate("cc-2", "word-specialist", -60, "da-ve"),
    certificate("cc-1", "excel-specialist", -62, "da-ve"),
  ];
  const day = 86_400_000;
  const payments: Payment[] = [
    { id: "DEMO003", paidAt: now - day, content: "Phí cọc lớp PowerPoint Specialist", amount: 100_000, status: "Chờ xác nhận", hasInvoice: false },
    { id: "DEMO002", paidAt: now - 6 * day, content: "Phí cọc lớp Excel Specialist", amount: 100_000, status: "Thành công", hasInvoice: false },
    { id: "DEMO001", paidAt: now - 70 * day, content: "Phí thi Word Specialist - 2019 Tiếng Anh", amount: 860_000, status: "Thành công", hasInvoice: true },
  ];
  return { enrolments, exams, certificates, payments };
}
