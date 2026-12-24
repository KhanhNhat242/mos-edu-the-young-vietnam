import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Buddy } from "@/components/ui/art";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Không tìm thấy trang" };

export default function NotFound() {
  return (
    <>
      <Header variant="main" />
      <main className="page-top grid min-h-[80svh] flex-1 place-items-center pb-16">
        <div className="shell flex flex-col items-center text-center">
          <Buddy waving={false} className="h-44" />
          <h1 className="title mt-6">Không tìm thấy trang</h1>
          <p className="mb-7 mt-3 text-lg text-muted">Đường dẫn này không còn hoặc chưa&nbsp;từng&nbsp;có.</p>
          <ButtonLink href="/">Về trang chủ</ButtonLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
