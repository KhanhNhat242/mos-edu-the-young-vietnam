import type { Metadata } from "next";
import { ProfilePanel } from "@/components/account/panels";

export const metadata: Metadata = { title: "Hồ sơ" };

export default function ProfilePage() {
  return <ProfilePanel />;
}
