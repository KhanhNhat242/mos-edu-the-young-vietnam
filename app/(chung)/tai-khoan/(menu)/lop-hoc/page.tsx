import type { Metadata } from "next";
import { ClassesPanel } from "@/components/account/panels";

export const metadata: Metadata = { title: "Lớp học" };

export default function ClassesPage() {
  return <ClassesPanel />;
}
