import type { Metadata } from "next";
import { LoginPageForm } from "@/components/account/login-page";
import { Buddy } from "@/components/ui/art";

export const metadata: Metadata = { title: "Đăng nhập", description: "Đăng nhập tài khoản học viên bằng Google." };

export default function LoginPage() {
  return (
    <div className="page-top grid min-h-svh place-items-center bg-ice pb-16">
      <div className="shell">
        <div className="mx-auto max-w-[30rem] overflow-hidden rounded-[1.750rem] bg-white shadow-float">
          <div className="relative flex min-h-36 items-center bg-linear-to-br from-brand to-bright pl-6 pr-32 text-white sm:pl-8">
            <h1 className="text-[clamp(1.625rem,5vw,2rem)]">Chào mừng bạn&nbsp;trở&nbsp;lại</h1>
            <Buddy className="absolute -bottom-4 right-3 h-32" />
          </div>
          <div className="px-5 py-8 sm:px-8"><LoginPageForm /></div>
        </div>
      </div>
    </div>
  );
}
