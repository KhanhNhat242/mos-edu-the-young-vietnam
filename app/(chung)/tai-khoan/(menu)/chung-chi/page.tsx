import type { Metadata } from "next";
import { CertificatesPanel } from "@/components/certificate/certificates-panel";

export const metadata: Metadata = { title: "Chứng chỉ" };

export default function CertificatesPage() {
  return <CertificatesPanel />;
}
