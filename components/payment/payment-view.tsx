"use client";

import { useEffect, useRef, useState } from "react";
import { ClassDialog, ExamDialog } from "@/components/shared/detail-dialogs";
import { OrderPanel } from "@/components/shared/order-panel";
import { Card, EmptyState, Note, PageTitle } from "@/components/ui/bits";
import { Button, ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useDialog } from "@/components/ui/use-dialog";
import { bannedCaseWarning, depositPolicy, examChangePolicy, getSite, paymentNotice, paymentSteps, shippingNote } from "@/lib/catalog";
import { confirmDemoPayment, useDemoStore } from "@/lib/demo-store";
import { formatVnd, nw } from "@/lib/format";
import type { BookedExam, CourseId, OrderKind } from "@/lib/types";
import { useNow } from "@/lib/use-now";

const COPY = {
  "phi-coc": { title: "Thanh toán phí cọc", panel: "Lớp học đăng ký", lines: "Thông tin lớp học đăng ký", back: "/dao-tao-mos#dang-ky-hoc", backLabel: "Đăng ký học", done: "/tai-khoan/lop-hoc", doneLabel: "Xem lớp học", policies: [{ title: "Chính sách về phí cọc", items: depositPolicy }, { title: "Cảnh báo", items: bannedCaseWarning, tone: "warn" as const }] },
  "le-phi-thi": { title: "Thanh toán lệ phí thi", panel: "Ca thi đăng ký", lines: "Thông tin ca thi đăng ký", back: "/dang-ky-thi", backLabel: "Đăng ký thi", done: "/tai-khoan/ca-thi", doneLabel: "Xem ca thi", policies: [{ title: "Chính sách đổi ca thi", items: examChangePolicy }, { title: "Cảnh báo", items: bannedCaseWarning, tone: "warn" as const }] },
  "chuyen-phat": { title: "Thanh toán phí chuyển phát", panel: "Chứng chỉ đăng ký chuyển phát", lines: "Chứng chỉ chuyển phát", back: "/tai-khoan/chung-chi/chuyen-phat-co-phi", backLabel: "Đăng ký lại", done: "/tai-khoan/chung-chi", doneLabel: "Xem chứng chỉ", policies: [{ title: "Lưu ý chuyển phát có phí", items: shippingNote }] },
};

/** Mã giả, cố ý không quét được. */
function DemoQr() {
  const cells = Array.from({ length: 625 }, (_, i) => {
    const x = i % 25;
    const y = Math.floor(i / 25);
    const corner = (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
    const middle = y > 9 && y < 15;
    return !corner && !middle && (x * 7 + y * 13 + x * y * 5) % 11 < 5 ? `M${x} ${y}h1v1h-1z` : "";
  }).join("");
  return (
    <svg viewBox="-2 -2 29 29" className="block w-full rounded-2xl bg-white" role="img" aria-label="Mã QR demo, không dùng để chuyển tiền">
      <path d={cells} fill="#0f1f3d" />
      {[[0, 0], [18, 0], [0, 18]].map(([x, y]) => (
        <g key={`${x}-${y}`} fill="none" stroke="#0a3d8f"><rect x={x + 0.5} y={y + 0.5} width="6" height="6" rx="1.500" /><rect x={x + 2.5} y={y + 2.5} width="2" height="2" fill="#0a3d8f" /></g>
      ))}
      <rect x="1" y="10" width="23" height="5" rx="2.500" fill="#c93636" />
      <text x="12.500" y="13.900" fontSize="3.900" fontWeight="700" fill="#fff" textAnchor="middle" letterSpacing=".6">DEMO</text>
    </svg>
  );
}

function CopyRow({ label, value, copy }: { label: string; value: string; copy?: string }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const run = async () => {
    try {
      await navigator.clipboard.writeText(copy ?? "");
      setState("ok");
    } catch {
      setState("fail");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  };
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line py-2.5 last:border-0">
      <div className="min-w-0">
        <dt className="text-sm text-muted">{label}</dt>
        <dd className="break-words font-semibold">{value}</dd>
      </div>
      {copy && (
        <button type="button" onClick={run} aria-label={`Sao chép ${label.toLowerCase()}`} className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors ${state === "ok" ? "bg-ok-soft text-ok" : state === "fail" ? "bg-bad-soft text-bad" : "bg-mist/70 text-brand hover:bg-mist"}`}>
          <Icon name={state === "ok" ? "check" : "copy"} className="size-4" />
          <span aria-live="polite">{state === "ok" ? "Đã chép" : state === "fail" ? "Chưa chép được" : "Sao chép"}</span>
        </button>
      )}
    </div>
  );
}

export function PaymentView({ kind }: { kind: OrderKind }) {
  const copy = COPY[kind];
  const store = useDemoStore();
  const now = useNow();
  const order = store.orders[kind];
  const classDetail = useDialog<CourseId>();
  const examDetail = useDialog<BookedExam & { discount?: number }>();

  if (!store.ready || !now) return <div className="min-h-[70svh] animate-pulse rounded-[1.500rem] bg-ice" aria-label="Đang tải đơn" />;
  if (!order) {
    return <><PageTitle title={copy.title} /><EmptyState text="Chưa có đơn nào chờ thanh toán"><ButtonLink href={copy.back}>{copy.backLabel}</ButtonLink></EmptyState></>;
  }

  const secondsLeft = Math.max(0, Math.ceil((order.expiresAt - now) / 1000));
  const expired = !order.paid && secondsLeft === 0;
  const clock = `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(secondsLeft % 60).padStart(2, "0")}`;
  const firstExam = order.lines.find((line) => line.exam)?.exam;

  return (
    <>
      <PageTitle title={copy.title} text={order.paid ? undefined : "Quét mã hoặc chuyển khoản thủ công để hoàn tất đơn của bạn."} />
      <div className="grid items-start gap-6 lg:grid-cols-[1.500fr_1fr] lg:gap-8">
        <div className="grid min-w-0 gap-6">
          {order.paid ? (
            <Card className="grid gap-5">
              <Note tone="ok" title="Đã ghi nhận thanh toán (demo)" live>Đơn đã được thêm vào Lịch sử thanh toán trong tài khoản của bạn.</Note>
              <div className="flex flex-wrap gap-3"><ButtonLink href={copy.done}>{copy.doneLabel}</ButtonLink><ButtonLink href="/tai-khoan/lich-su-thanh-toan" variant="soft">Lịch sử thanh toán</ButtonLink></div>
            </Card>
          ) : expired ? (
            <Card className="grid gap-5">
              {/* TẠM Q06: chỉ phí chuyển phát được phiếu ghi rõ là hủy đơn. */}
              <Note tone="bad" title="Mã QR đã hết hạn" live>{kind === "chuyen-phat" ? "Đơn đã bị hủy. Bạn vui lòng đăng ký chuyển phát lại." : "Bạn vui lòng quay lại form đăng ký để tạo mã thanh toán mới."}</Note>
              <ButtonLink href={copy.back} className="justify-self-start">{copy.backLabel}</ButtonLink>
            </Card>
          ) : (
            <>
              <Card>
                <h2 className="mb-5 text-xl">Thông tin chuyển khoản</h2>
                <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8">
                  <div className="mx-auto w-full max-w-60 rounded-[1.500rem] bg-linear-to-b from-brand to-bright p-4 text-center text-white">
                    <DemoQr />
                    <p className="mt-3 text-sm text-mist">Thời gian chuyển khoản</p>
                    <p role="timer" className={`text-3xl font-bold tabular-nums ${secondsLeft < 300 ? "text-[#ffd766]" : ""}`}>{clock}</p>
                  </div>
                  <dl className="min-w-0">
                    <CopyRow label="Ngân hàng" value="Ngân hàng DEMO" copy="Ngân hàng DEMO" />
                    <CopyRow label="Số tài khoản" value="DEMO 0000 0000" copy="DEMO00000000" />
                    <CopyRow label="Tên chủ tài khoản" value="TAI KHOAN DEMO" />
                    <CopyRow label="Nội dung chuyển khoản" value={order.id} copy={order.id} />
                    <CopyRow label="Số tiền" value={formatVnd(order.total)} copy={String(order.total)} />
                  </dl>
                </div>
              </Card>
              <Card>
                <h2 className="mb-4 text-xl">Hướng dẫn thanh toán</h2>
                <ol className="mb-5 grid gap-3">
                  {paymentSteps.map((step, index) => (
                    <li key={step} className="flex gap-3.5"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-mist text-sm font-bold text-brand">{index + 1}</span><span>{nw(step)}</span></li>
                  ))}
                </ol>
                <Note title="Lưu ý">{paymentNotice}</Note>
              </Card>
              <div className="flex flex-col gap-4 rounded-[1.250rem] border-2 border-dashed border-warn/45 bg-warn-soft p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[0.9375rem] text-warn">{nw("Công cụ demo: giả lập lúc Trung tâm xác nhận đã nhận tiền.")}</p>
                <Button variant="dark" onClick={() => { confirmDemoPayment(kind); window.scrollTo({ top: 0 }); }}>Giả lập đã nhận tiền</Button>
              </div>
            </>
          )}
        </div>
        <div className="grid min-w-0 gap-4 lg:sticky lg:top-24">
          <OrderPanel
            title={copy.panel}
            contactTitle={kind === "chuyen-phat" ? "Thông tin người nhận" : undefined}
            contact={order.contact}
            linesTitle={copy.lines}
            place={firstExam && `Địa điểm thi: ${getSite(firstExam.siteId).name}`}
            lines={order.lines.map((line, index) => {
              const { courseId, exam } = line;
              return {
                key: `${line.title}-${index}`, title: line.title, note: line.note, amount: line.amount,
                onDetail: courseId ? () => classDetail.open(courseId) : exam ? () => examDetail.open(exam) : undefined,
              };
            })}
            policies={copy.policies}
            discounts={kind === "le-phi-thi" ? order.discounts : undefined}
            subtotalLabel={kind === "le-phi-thi" ? "Tổng lệ phí thi" : undefined}
            total={order.total}
            totalLabel={kind === "le-phi-thi" ? "Còn lại" : "Tổng"}
          />
          {kind === "chuyen-phat" && !order.paid && <ButtonLink href={copy.back} variant="soft"><Icon name="left" className="size-4" /> Quay lại</ButtonLink>}
        </div>
      </div>
      <ClassDialog courseId={classDetail.value} onClose={classDetail.close} withPolicy />
      <ExamDialog exam={examDetail.value} onClose={examDetail.close} withPolicy />
    </>
  );
}
