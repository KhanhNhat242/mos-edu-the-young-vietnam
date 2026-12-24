"use client";

import { Form, Input, Select, Upload, type UploadFile } from "antd";
import { useState } from "react";
import { AccountHeading } from "@/components/account/account-shell";
import { ExamDialog } from "@/components/shared/detail-dialogs";
import { BulletList, Card, EmptyState, Facts, MapLink, Note, Tag } from "@/components/ui/bits";
import { Button, ButtonLink } from "@/components/ui/button";
import { Dialog, DialogBody } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { useDialog } from "@/components/ui/use-dialog";
import { BIZ } from "@/lib/business";
import { cancelRules, examTitle, getSite, transferRules } from "@/lib/catalog";
import { useDemoStore } from "@/lib/demo-store";
import { cancellableExams, isExamDone, transferableExams, type TransferReason } from "@/lib/eligibility";
import { required, requiredChoice } from "@/lib/form-rules";
import { formatDate } from "@/lib/format";
import type { BookedExam } from "@/lib/types";
import { useMinute } from "@/lib/use-now";

type Kind = "chuyen" | "huy";
type Step = { kind: Kind; step: "quy-dinh" | "thong-tin" | "da-nhan" };

/** TẠM Q04: mới biết ba lý do, yêu cầu bằng chứng chờ Trung tâm. */
const REASONS: { value: TransferReason; label: string; evidence: string }[] = [
  { value: "mat-cccd", label: "Mất CCCD", evidence: "[Yêu cầu bằng chứng khi mất CCCD]" },
  { value: "noi-tru", label: "Điều trị nội trú", evidence: "[Yêu cầu bằng chứng khi điều trị nội trú]" },
  { value: "khac", label: "Khác", evidence: "[Yêu cầu bằng chứng cho lý do khác]" },
];

const NOTES = [
  { title: "1. Giấy tờ", items: ["Cần mang CCCD/Hộ chiếu bản cứng, còn hạn, không hỏng, rách", "Nếu thi ở IIG Đà Nẵng, cần mang thêm thẻ sinh viên bản cứng"] },
  { title: "2. Thời gian", items: ["Cần đến địa điểm thi trước 30 phút", "Chỉ có thể đến muộn tối đa 15 phút"] },
  { title: "3. Quy định phòng thi", items: ["Trang phục mặc lịch sự", "Tư trang cá nhân cần để tại tủ có khóa ở địa điểm thi"] },
];

const examOptions = (exams: BookedExam[]) => exams.map((exam) => ({ value: exam.id, label: `${examTitle(exam)}, ${formatDate(exam.date)}` }));

function RulesDialog({ kind, allowed, onNext, onClose }: { kind: Kind; allowed: boolean; onNext: () => void; onClose: () => void }) {
  const [warned, setWarned] = useState(false);
  const word = kind === "chuyen" ? "chuyển" : "hủy";
  return (
    <Dialog
      open onClose={onClose} title={`Quy định ${word} thi`}
      footer={
        <div className="grid gap-3">
          {warned && <Note tone="bad" live>{`Đã quá thời gian để có thể ${word} thi. Hiện không có ca thi nào đủ điều kiện.`}</Note>}
          {/* TRF-02: nút khóa vẫn phải báo lý do khi bấm nên dùng aria-disabled. */}
          <Button aria-disabled={!allowed} onClick={() => (allowed ? onNext() : setWarned(true))} className="justify-self-end">Tiếp tục {word} thi</Button>
        </div>
      }
    >
      <DialogBody><BulletList icon="info" items={kind === "chuyen" ? transferRules : cancelRules} /></DialogBody>
    </Dialog>
  );
}

function TransferDialog({ exams, now, onDone, onClose }: { exams: BookedExam[]; now: number; onDone: () => void; onClose: () => void }) {
  const [form] = Form.useForm();
  const reason = Form.useWatch<TransferReason | undefined>("reason", form);
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [fileError, setFileError] = useState("");
  const options = reason ? examOptions(transferableExams(exams, reason, now)) : [];

  return (
    <Dialog open onClose={onClose} title="Thông tin chuyển thi" footer={<div className="flex justify-end"><Button onClick={form.submit}>Gửi thông tin chuyển thi</Button></div>}>
      <DialogBody>
        <Form form={form} layout="vertical" requiredMark={false} scrollToFirstError={{ block: "center", focus: true }} onFinish={() => (files.length ? onDone() : setFileError("Bạn cần đính kèm ít nhất một tệp bằng chứng."))}>
          <Form.Item name="reason" label="Lý do chuyển thi" rules={requiredChoice("Vui lòng chọn lý do trước")}>
            <Select placeholder="Chọn lý do" options={REASONS} onChange={() => form.setFieldValue("exam", undefined)} />
          </Form.Item>
          {reason === "khac" && <Form.Item name="otherReason" label="Lý do cụ thể" rules={required("Vui lòng nhập lý do chuyển thi")}><Input.TextArea rows={3} /></Form.Item>}
          <Form.Item name="exam" label="Ca thi chuyển thi" rules={requiredChoice("Vui lòng chọn ca thi")}>
            <Select disabled={!reason} placeholder={reason ? "Chọn ca thi" : "Chọn lý do trước"} options={options} notFoundContent="Không có ca thi đủ điều kiện" />
          </Form.Item>
          <p className="mb-2">Bằng chứng cung cấp</p>
          <Upload
            multiple disabled={!reason} fileList={files}
            beforeUpload={(file, batch) => {
              // Demo không gửi tệp đi đâu; bản thật phải kiểm tra lại ở server.
              const tooBig = file.size > BIZ.evidenceMaxMb * 1024 * 1024;
              const tooMany = files.length + batch.indexOf(file) >= BIZ.evidenceMaxFiles;
              if (tooBig) setFileError(`Tệp ${file.name} vượt quá ${BIZ.evidenceMaxMb} MB.`);
              else if (tooMany) setFileError(`Chỉ được tải lên tối đa ${BIZ.evidenceMaxFiles} tệp.`);
              else {
                setFileError("");
                setFiles((list) => [...list, { uid: file.uid, name: file.name, size: file.size, status: "done" }]);
              }
              return Upload.LIST_IGNORE;
            }}
            onRemove={(file) => { setFileError(""); setFiles((list) => list.filter((item) => item.uid !== file.uid)); }}
          >
            <button type="button" disabled={!reason} className="flex min-h-14 items-center gap-2.5 rounded-xl border-2 border-dashed border-[#b7c6dd] px-5 font-semibold text-bright hover:bg-ice disabled:cursor-not-allowed disabled:text-muted"><Icon name="upload" /> Chọn tệp</button>
          </Upload>
          <p className="mt-2 text-sm text-muted">Tối đa {BIZ.evidenceMaxFiles} tệp, mỗi tệp không quá {BIZ.evidenceMaxMb}&nbsp;MB.</p>
          {fileError && <p role="alert" className="mt-1 text-[0.9375rem] text-bad">{fileError}</p>}
          {reason && <div className="mt-5"><Note title="Yêu cầu bằng chứng">{REASONS.find((item) => item.value === reason)?.evidence}</Note></div>}
        </Form>
      </DialogBody>
    </Dialog>
  );
}

function CancelDialog({ exams, now, onDone, onClose }: { exams: BookedExam[]; now: number; onDone: () => void; onClose: () => void }) {
  const [form] = Form.useForm();
  return (
    <Dialog open onClose={onClose} title="Thông tin hủy thi" footer={<div className="flex justify-end"><Button onClick={form.submit}>Gửi thông tin hủy thi</Button></div>}>
      <DialogBody>
        <Form form={form} layout="vertical" requiredMark={false} scrollToFirstError={{ block: "center", focus: true }} onFinish={onDone}>
          <Form.Item name="exam" label="Ca thi hủy thi" rules={requiredChoice("Vui lòng chọn ca thi")}><Select placeholder="Chọn ca thi" options={examOptions(cancellableExams(exams, now))} /></Form.Item>
          <h3 className="mb-4 text-lg">Thông tin hoàn quỹ</h3>
          <Form.Item name="accountName" label="Tên TK" rules={required("Vui lòng nhập tên chủ tài khoản")}><Input autoComplete="off" /></Form.Item>
          <Form.Item name="accountNumber" label="STK" rules={[{ required: true, message: "Vui lòng nhập số tài khoản" }, { pattern: /^\d{6,19}$/, message: "Số tài khoản chỉ gồm 6-19 chữ số" }]}><Input inputMode="numeric" autoComplete="off" /></Form.Item>
          <Form.Item name="bank" label="Ngân hàng" rules={required("Vui lòng nhập ngân hàng")}><Input autoComplete="off" /></Form.Item>
        </Form>
      </DialogBody>
    </Dialog>
  );
}

export function ExamsPanel() {
  const { exams } = useDemoStore();
  const now = useMinute();
  const detail = useDialog<BookedExam>();
  const notes = useDialog();
  const flow = useDialog<Step>();
  const current = flow.value;
  const allowed = !!now && (current?.kind === "huy" ? cancellableExams(exams, now) : transferableExams(exams, "khac", now)).length > 0;

  return (
    <>
      <AccountHeading title="Ca thi đã đăng ký"><Button variant="soft" onClick={() => notes.open(true)}><Icon name="info" /> Lưu ý khi đi thi</Button></AccountHeading>
      {exams.length === 0 ? (
        <EmptyState text="Bạn chưa đăng ký ca thi nào"><ButtonLink href="/dang-ky-thi">Đăng ký thi</ButtonLink></EmptyState>
      ) : (
        <>
          <ul className="grid gap-4">
            {exams.map((exam) => {
              const site = getSite(exam.siteId);
              return (
                <li key={exam.id}>
                  <Card className="grid gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="text-xl">{examTitle(exam)}</h2>
                      {!!now && isExamDone(exam, now) && <Tag tone="gray">Đã thi</Tag>}
                    </div>
                    <Facts items={[
                      { label: "Ngày thi", value: formatDate(exam.date) },
                      { label: "Giờ thi", value: `${exam.startTime} - ${exam.endTime}` },
                      { label: "Địa điểm thi", value: site.name },
                    ]} />
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4"><MapLink url={site.mapUrl} /><Button variant="soft" onClick={() => detail.open(exam)}>Xem chi tiết</Button></div>
                  </Card>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <Button variant="outline" onClick={() => flow.open({ kind: "chuyen", step: "quy-dinh" })}>Chuyển thi</Button>
            <Button variant="danger" onClick={() => flow.open({ kind: "huy", step: "quy-dinh" })}>Hủy thi</Button>
          </div>
        </>
      )}

      <ExamDialog exam={detail.value} onClose={detail.close} />
      <Dialog open={!!notes.value} onClose={notes.close} title="Lưu ý khi đi thi">
        <DialogBody>
          <div className="grid gap-6">{NOTES.map((note) => <section key={note.title}><h3 className="mb-3 text-lg">{note.title}</h3><BulletList items={note.items} /></section>)}</div>
        </DialogBody>
      </Dialog>
      {current?.step === "quy-dinh" && <RulesDialog kind={current.kind} allowed={allowed} onClose={flow.close} onNext={() => flow.open({ ...current, step: "thong-tin" })} />}
      {current?.step === "thong-tin" && current.kind === "chuyen" && <TransferDialog exams={exams} now={now} onClose={flow.close} onDone={() => flow.open({ ...current, step: "da-nhan" })} />}
      {current?.step === "thong-tin" && current.kind === "huy" && <CancelDialog exams={exams} now={now} onClose={flow.close} onDone={() => flow.open({ ...current, step: "da-nhan" })} />}
      {current?.step === "da-nhan" && (
        <Dialog open onClose={flow.close} title={current.kind === "chuyen" ? "Thông tin chuyển thi" : "Thông tin hủy thi"} footer={<div className="flex justify-end"><Button onClick={flow.close}>Đóng</Button></div>}>
          <DialogBody><Note tone="ok" title={`Đã nhận thông tin ${current.kind === "chuyen" ? "chuyển" : "hủy"} thi của bạn`}>Đây là bản demo nên yêu cầu chưa được gửi tới Trung tâm.</Note></DialogBody>
        </Dialog>
      )}
    </>
  );
}
