"use client";

import { useRouter } from "next/navigation";
import { LoginPanel } from "@/components/account/login-panel";

export function LoginPageForm() {
  const router = useRouter();
  return <LoginPanel onDone={() => router.replace("/tai-khoan/ho-so")} />;
}
