"use client";

import { AccountHeading } from "@/components/account/account-shell";
import { ClassDialog } from "@/components/shared/detail-dialogs";
import { PERSON_LABELS, type PersonField } from "@/components/shared/person-fields";
import { AppTile } from "@/components/ui/art";
import { Card, EmptyState, Facts, Tag } from "@/components/ui/bits";
import { Button, ButtonLink } from "@/components/ui/button";
import { Dialog, DialogBody } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { useDialog } from "@/components/ui/use-dialog";
import { getCourse } from "@/lib/catalog";
import { useDemoStore } from "@/lib/demo-store";
import { classStatus } from "@/lib/eligibility";
import { formatDate, formatDateTime, formatVnd, nw, toVnIsoDate } from "@/lib/format";
import { downloadDemoInvoice } from "@/lib/demo-invoice";
import type { CourseId, Payment } from "@/lib/types";
import { useMinute } from "@/lib/use-now";

const PROFILE_FIELDS: PersonField[] = ["fullName", "birthDate", "idNumber", "email", "phone", "organization", "address", "facebook"];

/** ACC-03, ACC-04: chỉ đọc. */
export function ProfilePanel() {
  const { profile } = useDemoStore();
  if (!profile) return null;
  return (
    <>
      <AccountHeading title="Hồ sơ" />
      <Card>
        <div className="mb-7 flex items-center gap-4">
          <span aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-xl bg-brand text-3xl font-bold text-white">{profile.fullName.trim().split(/\s+/).at(-1)?.[0]}</span>
          <div className="min-w-0"><p className="text-xl font-bold">{profile.fullName}</p><p className="break-words text-muted">{profile.email}</p></div>
        </div>
        <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          {PROFILE_FIELDS.map((name) => (
            <div key={name}>
              <dt className="mb-1.5 text-[0.9375rem] text-muted">{PERSON_LABELS[name]}</dt>
              <dd className="flex min-h-12 items-center rounded-md border border-line bg-ice px-4 font-medium"><span className="min-w-0 break-words">{profile[name] || "Chưa có"}</span></dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-muted">{nw("Thông tin không thể chỉnh sửa. Nếu có thông tin sai, vui lòng inbox fanpage để được hỗ trợ")}</p>
      </Card>
    </>
  );
}

const CLASS_TONE = { "Sắp khai giảng": "blue", "Đang học": "green", "Đã kết thúc": "gray" } as const;

export function ClassesPanel() {
  const { enrolments } = useDemoStore();
  const now = useMinute();
  const detail = useDialog<CourseId>();
  return (
    <>
      <AccountHeading title="Lớp học đã đăng ký" />
      {enrolments.length === 0 ? (
        <EmptyState text="Bạn chưa đăng ký lớp học nào"><ButtonLink href="/dao-tao-mos">Xem các khóa học</ButtonLink></EmptyState>
      ) : (
        <ul className="grid gap-4">
          {enrolments.map((enrolment) => {
            const course = getCourse(enrolment.courseId);
            const status = now ? classStatus(enrolment, toVnIsoDate(now)) : null;
            return (
              <li key={enrolment.id}>
                <Card className="grid gap-4">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                    <AppTile app={course.app} className="size-12" />
                    <h2 className="mr-auto text-xl">{course.name}</h2>
                    {status && <Tag tone={CLASS_TONE[status]}>{status}</Tag>}
                  </div>
                  <p className="flex flex-wrap gap-x-5 gap-y-1">
                    <span className="whitespace-nowrap">{course.weekdays}</span><span className="whitespace-nowrap">{course.time}</span>
                    <span>{nw(`Từ ${formatDate(enrolment.startDate)} đến ${formatDate(enrolment.endDate)}`)}</span>
                  </p>
                  <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[0.9375rem] text-muted">{nw(`Lưu ý: Phí cọc của lớp học này được bảo lưu đến hết ngày ${formatDate(enrolment.holdUntil)}`)}</p>
                    <Button variant="soft" onClick={() => detail.open(course.id)}>Xem chi tiết</Button>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
      <ClassDialog courseId={detail.value} onClose={detail.close} />
    </>
  );
}

const PAYMENT_TONE = { "Thành công": "green", "Chờ xác nhận": "amber", "Thất bại": "red" } as const;

export function PaymentsPanel() {
  const { payments } = useDemoStore();
  const invoice = useDialog<Payment>();
  const current = invoice.value;
  return (
    <>
      <AccountHeading title="Lịch sử thanh toán" />
      {payments.length === 0 ? <EmptyState text="Bạn chưa có giao dịch nào" /> : (
        <ul className="grid gap-4">
          {payments.map((payment) => (
            <li key={payment.id}>
              <Card className="grid gap-4">
                <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-6">
                  <h2 className="text-lg">{nw(payment.content)}</h2>
                  <Tag tone={PAYMENT_TONE[payment.status]}>{payment.status}</Tag>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <Facts items={[
                    { label: "Mã đơn hàng", value: payment.id },
                    { label: "Ngày thanh toán", value: formatDateTime(payment.paidAt) },
                    { label: "Số tiền thanh toán", value: formatVnd(payment.amount) },
                  ]} />
                  {payment.hasInvoice && <Button variant="soft" onClick={() => invoice.open(payment)}>Xem hóa đơn</Button>}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}
      {current && (
        <Dialog open onClose={invoice.close} title="Hóa đơn mẫu (DEMO)" eyebrow={`Đơn ${current.id}`} footer={<Button onClick={() => downloadDemoInvoice(current)}><Icon name="download" /> Tải PDF mẫu</Button>}>
          <DialogBody>
            <Facts items={[
              { label: "Mã đơn hàng", value: current.id },
              { label: "Ngày thanh toán", value: formatDateTime(current.paidAt) },
              { label: "Nội dung", value: current.content },
              { label: "Số tiền", value: formatVnd(current.amount) },
            ]} />
            <p className="mt-5 rounded-xl bg-warn-soft px-4 py-3 text-[0.9375rem] text-warn">{nw("Bản xem thử, không có giá trị như hóa đơn thật.")}</p>
          </DialogBody>
        </Dialog>
      )}
    </>
  );
}
