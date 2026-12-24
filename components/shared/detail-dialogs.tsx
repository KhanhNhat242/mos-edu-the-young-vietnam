"use client";

import { BulletList, Facts, MapLink } from "@/components/ui/bits";
import { TabbedDialog } from "@/components/ui/dialog";
import { BIZ } from "@/lib/business";
import { bannedCaseWarning, classBenefits, depositPolicy, examAttachments, examChangePolicy, examTitle, getCourse, getSite, languageLabel } from "@/lib/catalog";
import { formatDate, formatVnd } from "@/lib/format";
import type { BookedExam, CourseId } from "@/lib/types";

/** POP-01 đến POP-04. `withPolicy` dùng ở trang thanh toán. */
export function ClassDialog({ courseId, onClose, withPolicy }: { courseId: CourseId | null; onClose: () => void; withPolicy?: boolean }) {
  const course = getCourse(courseId ?? "excel-specialist");
  return (
    <TabbedDialog
      open={courseId !== null}
      onClose={onClose}
      eyebrow="Lớp học"
      title={course.name}
      footer={<p>Phí cọc <strong className="ml-1 text-xl text-bright">{formatVnd(BIZ.depositPerCourse)}</strong></p>}
      sections={[
        {
          label: "Thông tin lớp học",
          content: (
            <Facts items={[
              { label: "Tên môn", value: course.subject },
              { label: "Cấp độ", value: `${course.level}: ${course.levelNote.toLowerCase()}` },
              { label: "Hình thức đào tạo", value: "Trực tuyến có giáo viên hướng dẫn" },
              { label: "Phần mềm Trung tâm", value: "Phần mềm luyện thi với công nghệ chấm vi điểm" },
              { label: "Microsoft Teams", value: "Phần mềm tham gia các buổi đào tạo trực tuyến" },
              { label: "Phí cọc", value: `${formatVnd(BIZ.depositPerCourse)}, nhằm đảm bảo học viên tham gia ôn luyện và thi nghiêm túc` },
            ]} />
          ),
        },
        { label: "Quyền lợi", content: <BulletList items={classBenefits} /> },
        ...(withPolicy ? [{ label: "Chính sách và cảnh báo", content: <BulletList icon="info" items={[...depositPolicy, ...bannedCaseWarning]} /> }] : []),
      ]}
    />
  );
}

export type ExamDetail = BookedExam & { discount?: number };

/** POP-05 đến POP-08. */
export function ExamDialog({ exam, onClose, withPolicy }: { exam: ExamDetail | null; onClose: () => void; withPolicy?: boolean }) {
  if (!exam) return null;
  const site = getSite(exam.siteId);
  return (
    <TabbedDialog
      open
      onClose={onClose}
      eyebrow="Ca thi"
      title={examTitle(exam)}
      footer={<p>Lệ phí thi <strong className="ml-1 text-xl text-bright">{formatVnd(BIZ.examFee)}</strong></p>}
      sections={[
        {
          label: "Thông tin ca thi",
          content: (
            <Facts items={[
              { label: "Tên môn", value: `Microsoft ${getCourse(exam.courseId).name}` },
              { label: "Phiên bản", value: `Microsoft Office ${exam.version}` },
              { label: "Ngôn ngữ", value: languageLabel(exam.language) },
              { label: "Địa điểm thi", value: <>{site.name}<br /><MapLink url={site.mapUrl} /></> },
              { label: "Phí cọc", value: formatVnd(BIZ.depositPerCourse) },
              { label: "Lịch thi", value: `${exam.startTime} - ${exam.endTime}, ngày ${formatDate(exam.date)}` },
              { label: "Lệ phí thi", value: formatVnd(BIZ.examFee) },
              ...(exam.discount ? [{ label: "Mã giảm giá", value: formatVnd(-exam.discount) }] : []),
            ]} />
          ),
        },
        { label: "Nội dung đính kèm", content: <BulletList items={examAttachments} icon="file" /> },
        ...(withPolicy ? [{ label: "Chính sách và cảnh báo", content: <BulletList icon="info" items={[...examChangePolicy, ...bannedCaseWarning]} /> }] : []),
      ]}
    />
  );
}
