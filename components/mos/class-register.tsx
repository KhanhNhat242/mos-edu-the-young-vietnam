"use client";

import { Form } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LoginDialog } from "@/components/account/login-panel";
import { ClassDialog } from "@/components/shared/detail-dialogs";
import { OrderPanel } from "@/components/shared/order-panel";
import { InvoiceFields, PersonFields, personSummary, type PersonField } from "@/components/shared/person-fields";
import { AppTile } from "@/components/ui/art";
import { Card, Note } from "@/components/ui/bits";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useDialog } from "@/components/ui/use-dialog";
import { BIZ } from "@/lib/business";
import { bannedCaseWarning, depositPolicy, getCourses } from "@/lib/catalog";
import { createOrder, useDemoStore } from "@/lib/demo-store";
import { formatDate, formatVnd } from "@/lib/format";
import { depositTotal } from "@/lib/pricing";
import type { Course, CourseId } from "@/lib/types";

const FIELDS: PersonField[] = ["fullName", "birthDate", "gender", "email", "phone"];

function hasTimeClash(courses: Course[]) {
  return courses.some((a, i) => courses.slice(i + 1).some((b) => a.weekdays === b.weekdays && a.time === b.time));
}

export function ClassRegister() {
  const router = useRouter();
  const [form] = Form.useForm();
  const values = Form.useWatch([], form) as Record<string, unknown> | undefined;
  const { profile } = useDemoStore();
  const [selected, setSelected] = useState<CourseId[]>([]);
  const [missing, setMissing] = useState(false);
  const detail = useDialog<CourseId>();
  const login = useDialog();

  const courses = getCourses().filter((course) => selected.includes(course.id));
  const contact = personSummary(FIELDS, profile, values);

  const toggle = (id: CourseId) => {
    setMissing(false);
    setSelected((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
  };

  const askForClass = () => {
    if (selected.length > 0) return false;
    setMissing(true);
    document.getElementById("chon-lop")?.scrollIntoView({ block: "center" });
    return true;
  };

  const submit = (data: Record<string, unknown>) => {
    if (askForClass()) return;
    if (!profile) return login.open(true); // TẠM Q16: chỉ yêu cầu đăng nhập khi bấm Thanh toán.
    const total = depositTotal(courses.length);
    createOrder({
      kind: "phi-coc",
      lines: courses.map((course) => ({ title: course.name, note: `${course.weekdays}, ${course.time}`, amount: BIZ.depositPerCourse, courseId: course.id })),
      discounts: [], subtotal: total, total, wantsInvoice: !!data.wantsInvoice,
      contact: personSummary(FIELDS, profile, data),
    });
    router.push("/thanh-toan/phi-coc");
  };

  return (
    <Form form={form} layout="vertical" requiredMark={false} scrollToFirstError={selected.length > 0 && { block: "center", focus: true }} onFinish={submit} onFinishFailed={askForClass} className="grid items-start gap-6 lg:grid-cols-[1.850fr_1fr] lg:gap-8">
      <div className="grid min-w-0 gap-6">
        <Card>
          <h3 id="chon-lop" className="mb-1 text-xl">1. Thông tin lớp học</h3>
          <p className="mb-5 text-muted">Bạn có thể chọn nhiều&nbsp;lớp.</p>
          <ul className="grid gap-3">
            {getCourses().map((course) => {
              const on = selected.includes(course.id);
              return (
                <li key={course.id} className={`relative rounded-xl border-2 transition-colors duration-200 ${on ? "border-bright bg-picked" : "border-line bg-white hover:border-sky"}`}>
                  <label className="flex cursor-pointer items-center gap-3.5 p-4 pb-1 sm:gap-4 sm:pb-4 sm:pr-44">
                    <input type="checkbox" checked={on} onChange={() => toggle(course.id)} className="peer sr-only" />
                    <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-full border-2 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bright ${on ? "border-bright bg-bright text-white" : "border-field text-transparent"}`}><Icon name="check" className={`size-4 ${on ? "pop-in" : ""}`} /></span>
                    <AppTile app={course.app} className="hidden size-12 shrink-0 sm:block" />
                    <span className="min-w-0 flex-1">
                      <span className="block whitespace-nowrap text-lg font-semibold">{course.name}</span>
                      <span className="block text-[0.9375rem] text-muted"><span className="whitespace-nowrap">{course.weekdays}, {course.time}</span><br /><span className="whitespace-nowrap">Từ {formatDate(course.startDate)} đến {formatDate(course.endDate)}</span></span>
                    </span>
                  </label>
                  <span className="flex items-center justify-between pb-2 pl-14.5 pr-4 sm:absolute sm:inset-y-0 sm:right-0 sm:flex-col sm:items-end sm:justify-center sm:pb-0 sm:pl-0 sm:pr-5">
                    <strong className="whitespace-nowrap text-lg tabular-nums">{formatVnd(BIZ.depositPerCourse)}</strong>
                    <button type="button" onClick={() => detail.open(course.id)} aria-label={`Xem chi tiết lớp ${course.name}`} className="min-h-10 whitespace-nowrap font-semibold text-bright hover:underline">Xem chi tiết</button>
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 grid gap-3 empty:hidden">
            {missing && <Note tone="bad" live>Bạn cần chọn ít nhất một lớp trước khi thanh toán.</Note>}
            {/* TẠM Q08: chỉ cảnh báo trùng giờ, không chặn. */}
            {hasTimeClash(courses) && <Note tone="warn" live>Các lớp bạn chọn đang trùng giờ học. Hãy kiểm tra lại lịch trước khi thanh toán.</Note>}
          </div>
        </Card>
        <Card>
          <h3 className="mb-5 text-xl">2. Thông tin cá nhân</h3>
          <PersonFields fields={FIELDS} profile={profile} />
          <InvoiceFields />
        </Card>
      </div>
      <div className="min-w-0 lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto lg:rounded-2xl">
        <OrderPanel
          title="3. Lớp học đăng ký"
          contact={contact}
          linesTitle="Thông tin lớp học đăng ký"
          lines={courses.map((course) => ({ key: course.id, title: course.name, note: course.weekdays, amount: BIZ.depositPerCourse, onDetail: () => detail.open(course.id) }))}
          emptyText="Chọn lớp ở mục 1 để xem chi phí."
          policies={[{ title: "Chính sách về phí cọc", items: depositPolicy }, { title: "Cảnh báo", items: bannedCaseWarning, tone: "warn" }]}
          total={depositTotal(courses.length)}
        >
          <Button type="submit" className="w-full">Thanh toán</Button>
        </OrderPanel>
      </div>
      <ClassDialog courseId={detail.value} onClose={detail.close} />
      <LoginDialog open={!!login.value} onClose={login.close} onDone={login.close} />
    </Form>
  );
}
