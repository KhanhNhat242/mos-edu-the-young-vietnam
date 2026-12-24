import type { Metadata } from "next";
import { ShippingForm } from "@/components/certificate/shipping-form";

export const metadata: Metadata = { title: "Chuyển phát miễn phí" };

export default function FreeShippingPage() {
  return <ShippingForm mode="free" />;
}
