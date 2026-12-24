"use client";

import { Form, Select } from "antd";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { LoginDialog } from "@/components/account/login-panel";
import { ExamDialog, type ExamDetail } from "@/components/shared/detail-dialogs";
import { OrderPanel } from "@/components/shared/order-panel";
import { InvoiceFields, PersonFields, personSummary, type PersonField } from "@/components/shared/person-fields";
import { Card, MapLink, Note, Tag } from "@/components/ui/bits";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useDialog } from "@/components/ui/use-dialog";
import { bannedCaseWarning, examChangePolicy, examLanguages, examTitle, examVersions, filterSessions, getCourse, getCourses, getExamSessions, getRegions, getSite } from "@/lib/catalog";
import { createOrder, pricingContext, useDemoStore } from "@/lib/demo-store";
import { formatDate, nw, toVnIsoDate } from "@/lib/format";
import { priceExams } from "@/lib/pricing";
import type { BookedExam, CourseId, ExamLanguage, ExamSession, OfficeVersion, RegionId } from "@/lib/types";
import { useMinute } from "@/lib/use-now";

const FIELDS: PersonField[] = ["fullName", "gender", "birthDate", "idNumber", "phone", "address", "email", "organization", "facebook"];

type Slot = { key: number; courseId?: CourseId; date?: string; sessionId?: string; booked: boolean; error?: string };

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid min-w-0 gap-2">{label}{children}</label>;
}

export function ExamRegister() {
  const router = useRouter();
  const [form] = Form.useForm();
  const values = Form.useWatch([], form) as Record<string, unknown> | undefined;
  const store = useDemoStore();
  const now = useMinute();
  const [region, setRegion] = useState<RegionId>();
  const [version, setVersion] = useState<OfficeVersion>("2019");
  const [language, setLanguage] = useState<ExamLanguage>("en");
  const [slots, setSlots] = useState<Slot[]>([{ key: 1, booked: false }]);
  const [error, setError] = useState("");
  const [justSignedIn, setJustSignedIn] = useState(false);
  const detail = useDialog<ExamDetail>();
  const login = useDialog();

  const sessions = now && region ? filterSessions(getExamSessions(toVnIsoDate(now)), { region }) : [];
  const dates = [...new Set(sessions.map((session) => session.date))];
  const findSession = (id?: string): ExamSession | undefined => sessions.find((session) => session.id === id);

  const bookings = slots.flatMap((slot) => {
    const session = findSession(slot.sessionId);
    return slot.booked && slot.courseId && session ? [{ courseId: slot.courseId, version, session, key: slot.key }] : [];
  });
  const priced = priceExams(bookings, now ? pricingContext(store, now) : { studyDiscountCourses: [], takenExams: [] });
  const exams: ExamDetail[] = bookings.map(({ session, courseId }, index) => ({
    id: `${session.id}-${courseId}`, courseId, version, language, siteId: session.siteId, date: session.date,
    startTime: session.startTime, endTime: session.endTime,
    usedStudyDiscount: priced.lines[index].reason === "co-hoc", discount: priced.lines[index].discount,
  }));
  const discounts = priced.lines.flatMap((line, index) =>
    line.discount ? [{ label: `${line.reason === "thi-lai" ? "Thi lại" : "Mã giảm giá"} ${getCourse(bookings[index].courseId).name}`, amount: line.discount }] : [],
  );

  const patch = (key: number, change: Partial<Slot>) => {
    setError("");
    setSlots((list) => list.map((slot) => (slot.key === key ? { ...slot, booked: false, error: undefined, ...change } : slot)));
  };

  const book = (slot: Slot) => {
    if (!slot.courseId || !slot.sessionId) return patch(slot.key, { error: "Bạn cần chọn đủ khu vực, môn thi, ngày thi và giờ thi." });
    const duplicated = slots.some((other) => other.key !== slot.key && other.booked && (other.courseId === slot.courseId || other.sessionId === slot.sessionId));
    if (duplicated) return patch(slot.key, { error: "Môn thi hoặc giờ thi này đã có trong đơn. Bạn chọn môn hoặc giờ khác nhé." });
    patch(slot.key, { booked: true });
  };

  const askForExam = () => {
    if (exams.length > 0) return false;
    setError("Bạn cần đăng ký ít nhất một ca thi trước khi thanh toán.");
    document.getElementById("chon-ca")?.scrollIntoView({ block: "center" });
    return true;
  };

  const submit = (data: Record<string, unknown>) => {
    if (askForExam()) return;
    if (!store.profile) return login.open(true); // TẠM Q16
    createOrder({
      kind: "le-phi-thi",
      lines: exams.map((exam, index) => {
        const booked: BookedExam = { id: exam.id, courseId: exam.courseId, version, language, siteId: exam.siteId, date: exam.date, startTime: exam.startTime, endTime: exam.endTime, usedStudyDiscount: exam.usedStudyDiscount };
        return { title: examTitle(exam), note: `${formatDate(exam.date)}, ${exam.startTime} - ${exam.endTime}`, amount: priced.lines[index].fee, exam: booked };
      }),
      discounts, subtotal: priced.subtotal, total: priced.total, wantsInvoice: !!data.wantsInvoice,
      contact: personSummary(FIELDS, store.profile, data),
    });
    router.push("/thanh-toan/le-phi-thi");
  };

  return (
    <Form form={form} layout="vertical" requiredMark={false} scrollToFirstError={exams.length > 0 && { block: "center", focus: true }} onFinish={submit} onFinishFailed={askForExam} className="grid items-start gap-6 lg:grid-cols-[1.850fr_1fr] lg:gap-8">
      <div className="grid min-w-0 gap-6">
        <Card>
          <h2 id="chon-ca" className="mb-5 text-xl">1. Thông tin ca thi</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Khu vực">
              <Select value={region} placeholder="Chọn khu vực" options={getRegions().map((item) => ({ value: item.id, label: item.name }))}
                onChange={(value) => {
                  setRegion(value);
                  setError("");
                  setSlots((list) => list.map((slot) => ({ key: slot.key, courseId: slot.courseId, booked: false })));
                  form.setFieldValue("region", getRegions().find((item) => item.id === value)?.name); // TẠM Q21
                }} />
            </Field>
            <Field label="Phiên bản thi"><Select value={version} onChange={setVersion} options={examVersions} /></Field>
            <Field label="Ngôn ngữ thi"><Select value={language} onChange={setLanguage} options={examLanguages} /></Field>
          </div>

          <div className="mt-6 grid gap-4">
            {slots.map((slot, index) => {
              const session = findSession(slot.sessionId);
              const site = session ? getSite(session.siteId) : null;
              return (
                <section key={slot.key} aria-label={`Môn thi ${index + 1}`} className={`rounded-xl border-2 p-4 transition-colors duration-200 sm:p-5 ${slot.booked ? "border-bright bg-picked" : "border-line"}`}>
                  <div className="mb-4 flex min-h-9 items-center justify-between gap-3">
                    <h3 className="text-lg">Môn thi {index + 1}</h3>
                    <div className="flex items-center gap-2">
                      {slot.booked && <Tag tone="green">Đã đăng ký</Tag>}
                      {slots.length > 1 && (
                        <button type="button" aria-label={`Xóa môn thi ${index + 1}`} onClick={() => setSlots((list) => list.filter((item) => item.key !== slot.key))} className="grid size-10 place-items-center rounded-full text-muted hover:bg-bad-soft hover:text-bad-ink"><Icon name="trash" /></button>
                      )}
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:max-xl:*:first:col-span-2">
                    <Field label="Môn thi"><Select value={slot.courseId} placeholder="Chọn môn" onChange={(courseId) => patch(slot.key, { courseId })} options={getCourses().map((course) => ({ value: course.id, label: course.name }))} /></Field>
                    <Field label="Ngày thi"><Select value={slot.date} disabled={!region} placeholder={region ? "Chọn ngày" : "Chọn khu vực trước"} onChange={(date) => patch(slot.key, { date, sessionId: undefined })} options={dates.map((date) => ({ value: date, label: formatDate(date) }))} /></Field>
                    <Field label="Giờ thi"><Select value={slot.sessionId} disabled={!slot.date} placeholder={slot.date ? "Chọn giờ" : "Chọn ngày trước"} onChange={(sessionId) => patch(slot.key, { sessionId })} options={sessions.filter((item) => item.date === slot.date).map((item) => ({ value: item.id, label: `${item.startTime} - ${item.endTime}` }))} /></Field>
                  </div>
                  <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="min-w-0 text-[0.9375rem]">
                      <p className="text-muted">Địa điểm thi</p>
                      {site ? <div key={site.id} className="pop-in"><p className="font-medium">{nw(site.name)}</p><MapLink url={site.mapUrl} /></div> : <p>{nw("Tự hiện sau khi bạn chọn khu vực, ngày và giờ")}</p>}
                    </div>
                    {!slot.booked && <Button variant="soft" onClick={() => book(slot)}>Đăng ký ca thi</Button>}
                  </div>
                  {slot.error && <div className="mt-4"><Note tone="bad" live>{slot.error}</Note></div>}
                </section>
              );
            })}
          </div>
          <button type="button" onClick={() => setSlots((list) => [...list, { key: Math.max(0, ...list.map((slot) => slot.key)) + 1, booked: false }])} className="mt-4 flex min-h-14 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-field font-semibold text-bright transition-colors hover:border-bright hover:bg-ice">
            <Icon name="plus" /> Đăng ký thêm môn thi
          </button>
          {error && <div className="mt-4"><Note tone="bad" live>{error}</Note></div>}
        </Card>
        <Card>
          <h2 className="mb-4 text-xl">2. Thông tin cá nhân</h2>
          <div className="mb-6"><Note>Bạn vui lòng điền thông tin chính xác theo CCCD và kiểm tra kỹ trước khi gửi. Dữ liệu được dùng để đăng ký thi MOS (chứng chỉ quốc tế) và xuất hóa đơn, nên bất kỳ sai sót nào cũng có thể ảnh hưởng đến kết quả của bạn. Thông tin được bảo mật tuyệt đối.</Note></div>
          <PersonFields fields={FIELDS} profile={store.profile} />
          <InvoiceFields />
        </Card>
      </div>
      <div className="min-w-0 lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto lg:rounded-2xl">
        <OrderPanel
          title="3. Ca thi đăng ký"
          contact={personSummary(FIELDS, store.profile, values)}
          linesTitle="Thông tin ca thi đăng ký"
          place={exams[0] && `Địa điểm thi: ${getSite(exams[0].siteId).name}`}
          lines={exams.map((exam, index) => ({ key: exam.id, title: examTitle(exam), note: `${formatDate(exam.date)}, ${exam.startTime}`, amount: priced.lines[index].fee, onDetail: () => detail.open(exam) }))}
          emptyText="Chọn ca thi ở mục 1 rồi bấm Đăng ký ca thi."
          policies={[{ title: "Chính sách đổi ca thi", items: examChangePolicy }, { title: "Cảnh báo", items: bannedCaseWarning, tone: "warn" }]}
          discounts={discounts}
          subtotalLabel="Tổng lệ phí thi"
          total={priced.total}
          totalLabel="Còn lại"
        >
          {justSignedIn && <Note tone="ok" live>Đã đăng nhập và cập nhật ưu đãi. Bạn kiểm tra lại đơn rồi thanh toán nhé.</Note>}
          <Button type="submit" className="w-full">Thanh toán</Button>
        </OrderPanel>
      </div>
      <ExamDialog exam={detail.value} onClose={detail.close} />
      <LoginDialog open={!!login.value} onClose={login.close} onDone={() => { login.close(); setJustSignedIn(true); }} />
    </Form>
  );
}
