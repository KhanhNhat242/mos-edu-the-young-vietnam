import { BIZ } from "./business";
import { daysBetween, toVnIsoDate, vnTimestamp } from "./format";
import type { BookedExam, Enrolment, IsoDate } from "./types";

export type TransferReason = "mat-cccd" | "noi-tru" | "khac";
export type ClassStatus = "Sắp khai giảng" | "Đang học" | "Đã kết thúc";

export function classStatus(enrolment: Pick<Enrolment, "startDate" | "endDate">, today: IsoDate): ClassStatus {
  if (today < enrolment.startDate) return "Sắp khai giảng";
  return today > enrolment.endDate ? "Đã kết thúc" : "Đang học";
}

type ExamTime = Pick<BookedExam, "date" | "startTime" | "endTime">;

/** Ca đã kết thúc. */
export function isExamDone(exam: ExamTime, now: number): boolean {
  return now >= vnTimestamp(exam.date, exam.endTime);
}

function isUpcoming(exam: ExamTime, now: number): boolean {
  return now < vnTimestamp(exam.date, exam.startTime);
}

// TẠM Q27: tính theo ngày lịch, còn đúng 7 hoặc 3 ngày vẫn được.
function daysLeft(exam: ExamTime, now: number): number {
  return daysBetween(toVnIsoDate(now), exam.date);
}

export function transferableExams<T extends ExamTime>(exams: T[], reason: TransferReason, now: number): T[] {
  return exams.filter(
    (exam) =>
      isUpcoming(exam, now) && (reason !== "mat-cccd" || daysLeft(exam, now) >= BIZ.transferMinDaysLostId),
  );
}

export function cancellableExams<T extends ExamTime>(exams: T[], now: number): T[] {
  return exams.filter((exam) => isUpcoming(exam, now) && daysLeft(exam, now) >= BIZ.cancelMinDays);
}
