import type { Metadata } from "next";
import { PaymentView } from "@/components/payment/payment-view";

export const metadata: Metadata = { title: "Thanh toán phí chuyển phát", robots: { index: false } };

export default function ShippingPaymentPage() {
  return (
    <div className="page-top min-h-svh bg-ice pb-16 lg:pb-24">
      <div className="shell"><PaymentView kind="chuyen-phat" /></div>
    </div>
  );
}
