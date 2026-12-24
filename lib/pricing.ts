import { BIZ, LOCAL_SHIPPING_PROVINCES } from "./business";
import type { CourseId, ExamPick } from "./types";

export type ExamPricingContext = {
  /** Môn đã trả cọc, còn hạn bảo lưu và chưa dùng ưu đãi (TẠM Q17). */
  studyDiscountCourses: CourseId[];
  /** Bài đã thi: cùng môn và cùng phiên bản thì tính là thi lại. */
  takenExams: ExamPick[];
};

export type PricedExam = {
  fee: number;
  discount: number;
  reason: "co-hoc" | "thi-lai" | null;
};

export function priceExams(picks: ExamPick[], context: ExamPricingContext) {
  const usedStudyDiscount = new Set<CourseId>();
  const lines: PricedExam[] = picks.map((pick) => {
    const isRetake = context.takenExams.some(
      (exam) => exam.courseId === pick.courseId && exam.version === pick.version,
    );
    // TẠM Q15: thi lại và có học lại thì chưa cộng dồn, chỉ lấy mức thi lại.
    if (isRetake) {
      return { fee: BIZ.examFee, discount: BIZ.retakeDiscount, reason: "thi-lai" };
    }
    if (context.studyDiscountCourses.includes(pick.courseId) && !usedStudyDiscount.has(pick.courseId)) {
      usedStudyDiscount.add(pick.courseId);
      return { fee: BIZ.examFee, discount: BIZ.studyDiscount, reason: "co-hoc" };
    }
    return { fee: BIZ.examFee, discount: 0, reason: null };
  });
  const subtotal = lines.reduce((sum, line) => sum + line.fee, 0);
  const discount = lines.reduce((sum, line) => sum + line.discount, 0);
  return { lines, subtotal, discount, total: subtotal - discount };
}

export function depositTotal(courseCount: number): number {
  return courseCount * BIZ.depositPerCourse;
}

export function shippingFee(province: string | undefined): number | null {
  if (!province) return null;
  return LOCAL_SHIPPING_PROVINCES.includes(province) ? BIZ.shippingLocal : BIZ.shippingOther;
}
