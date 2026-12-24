import type { Metadata } from "next";
import { ShippingForm } from "@/components/certificate/shipping-form";

export const metadata: Metadata = { title: "Chuyển phát có phí" };

export default function PaidShippingPage() {
  return <ShippingForm mode="paid" />;
}
