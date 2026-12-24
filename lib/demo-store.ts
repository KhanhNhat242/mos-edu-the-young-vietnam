"use client";

import { useSyncExternalStore } from "react";
import { createDemoAccount, demoProfile } from "@/data/demo-account";
import { BIZ } from "./business";
import { examTitle, getCourse } from "./catalog";
import { addDays, toVnIsoDate } from "./format";
import type { ExamPricingContext } from "./pricing";
import type { BookedExam, Certificate, Enrolment, Order, OrderKind, Payment, Profile } from "./types";

/**
 * Kho dữ liệu của BẢN DEMO, chạy hoàn toàn ở trình duyệt và sẽ được thay bằng API.
 * Chỉ ghi dữ liệu không định danh vào sessionStorage; thông tin cá nhân chỉ nằm trong bộ nhớ.
 */
export type ShippingDraft = {
  fullName?: string;
  phone?: string;
  province?: string;
  ward?: string;
  street?: string;
  certificateIds?: string[];
  passedCount?: number;
  shareLink?: string;
};

type State = {
  ready: boolean;
  profile: Profile | null;
  enrolments: Enrolment[];
  exams: BookedExam[];
  certificates: Certificate[];
  payments: Payment[];
  freeShippingUsed: boolean;
  orders: Partial<Record<OrderKind, Order>>;
  shippingDraft: ShippingDraft;
  /** CERT-10: bấm "Quay lại" ở form thì mở lại popup chọn hình thức. */
  chooseShipping: boolean;
};

const KEY = "mos-edu-demo";
const EMPTY: State = {
  ready: false, profile: null, enrolments: [], exams: [], certificates: [], payments: [],
  freeShippingUsed: false, orders: {}, shippingDraft: {}, chooseShipping: false,
};

let state: State = EMPTY;
const listeners = new Set<() => void>();

function load() {
  let saved: Partial<State> & { loggedIn?: boolean } = {};
  try {
    saved = JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
  } catch {
    // Trình duyệt chặn bộ nhớ: demo vẫn chạy, chỉ không giữ dữ liệu khi tải lại.
  }
  const { loggedIn, ...rest } = saved;
  state = { ...EMPTY, ...rest, ready: true, profile: loggedIn ? demoProfile : null };
}

function save() {
  const { enrolments, exams, certificates, payments, freeShippingUsed, orders, profile } = state;
  const safeOrders = Object.fromEntries(
    Object.entries(orders).map(([kind, order]) => [kind, { ...order, contact: undefined }]),
  );
  try {
    sessionStorage.setItem(
      KEY,
      JSON.stringify({ enrolments, exams, certificates, payments, freeShippingUsed, orders: safeOrders, loggedIn: !!profile }),
    );
  } catch {
    // Như trên.
  }
}

function update(patch: Partial<State>) {
  state = { ...state, ...patch };
  save();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  if (!state.ready) {
    load();
    queueMicrotask(() => listeners.forEach((item) => item()));
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useDemoStore(): State {
  return useSyncExternalStore(subscribe, () => state, () => EMPTY);
}

export function signInDemo() {
  const now = Date.now();
  update({ profile: demoProfile, ...createDemoAccount(toVnIsoDate(now), now) });
}

export function signOutDemo() {
  update({ ...EMPTY, ready: true });
}

export function setChooseShipping(chooseShipping: boolean) {
  update({ chooseShipping });
}

export function saveShippingDraft(patch: ShippingDraft) {
  state = { ...state, shippingDraft: { ...state.shippingDraft, ...patch } };
}

export function createOrder(input: Omit<Order, "id" | "createdAt" | "expiresAt">) {
  const createdAt = Date.now();
  const order: Order = {
    ...input,
    id: `DEMO${createdAt.toString(36).toUpperCase()}`,
    createdAt,
    expiresAt: createdAt + BIZ.qrMinutes * 60_000,
  };
  update({ orders: { ...state.orders, [order.kind]: order } });
}

/** Giả lập thời điểm Trung tâm xác nhận đã nhận tiền (TẠM Q07). */
export function confirmDemoPayment(kind: OrderKind) {
  const order = state.orders[kind];
  if (!order || order.paid) return;
  const now = Date.now();
  const today = toVnIsoDate(now);
  const newEnrolments: Enrolment[] = order.lines.flatMap((line) => {
    if (!line.courseId) return [];
    const course = getCourse(line.courseId);
    return [{
      id: `${order.id}-${course.id}`, courseId: course.id, startDate: course.startDate, endDate: course.endDate,
      holdUntil: addDays(today, 60),
    }];
  });
  const newExams = order.lines.flatMap((line) => (line.exam ? [line.exam] : []));
  const content =
    kind === "phi-coc"
      ? `Phí cọc lớp ${order.lines.map((line) => line.title).join(", ")}`
      : kind === "le-phi-thi"
        ? `Phí thi ${newExams.map((exam) => examTitle(exam)).join(", ")}`
        : "Phí chuyển phát chứng chỉ";
  update({
    orders: { ...state.orders, [kind]: { ...order, paid: true } },
    enrolments: [...newEnrolments, ...state.enrolments],
    exams: [...newExams, ...state.exams],
    certificates: state.certificates.map((item) =>
      order.certificateIds?.includes(item.id) ? { ...item, status: "dang-chuyen" } : item,
    ),
    payments: [
      { id: order.id, paidAt: now, content, amount: order.total, status: "Thành công", hasInvoice: order.wantsInvoice },
      ...state.payments,
    ],
  });
}

export function submitFreeShipping(certificateIds: string[]) {
  update({
    certificates: state.certificates.map((item) =>
      certificateIds.includes(item.id) ? { ...item, status: "cho-duyet" } : item,
    ),
  });
}

/** Ngữ cảnh tính ưu đãi. TẠM Q17: đã cọc, còn hạn bảo lưu và môn đó chưa dùng ưu đãi. */
export function pricingContext(snapshot: State, now: number): ExamPricingContext {
  const today = toVnIsoDate(now);
  const used = new Set(snapshot.exams.filter((exam) => exam.usedStudyDiscount).map((exam) => exam.courseId));
  return {
    studyDiscountCourses: snapshot.enrolments
      .filter((item) => item.holdUntil >= today && !used.has(item.courseId))
      .map((item) => item.courseId),
    takenExams: snapshot.exams.filter((exam) => exam.date < today),
  };
}
