import type { Metadata } from "next";
import { PaymentView } from "@/components/payment/payment-view";

export const metadata: Metadata = { title: "Thanh toán lệ phí thi", robots: { index: false } };

export default function ExamPaymentPage() {
  return (
    <div className="page-top min-h-svh bg-ice pb-16 lg:pb-24">
      <div className="shell"><PaymentView kind="le-phi-thi" /></div>
    </div>
  );
}
