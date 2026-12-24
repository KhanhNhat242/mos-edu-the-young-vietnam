import type { Metadata } from "next";
import { ExamsPanel } from "@/components/account/exams-panel";

export const metadata: Metadata = { title: "Ca thi" };

export default function ExamsPage() {
  return <ExamsPanel />;
}
