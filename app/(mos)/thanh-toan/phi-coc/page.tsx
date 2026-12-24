import type { Metadata } from "next";
import { PaymentView } from "@/components/payment/payment-view";

export const metadata: Metadata = { title: "Thanh toán phí cọc", robots: { index: false } };

export default function DepositPaymentPage() {
  return (
    <div className="page-top min-h-svh bg-ice pb-16 lg:pb-24">
      <div className="shell"><PaymentView kind="phi-coc" /></div>
    </div>
  );
}
