import type { Metadata } from "next";
import { ExamRegister } from "@/components/exam/exam-register";
import { PageTitle } from "@/components/ui/bits";

export const metadata: Metadata = {
  title: "Đăng ký thi MOS",
  description: "Chọn khu vực, ngày và giờ thi MOS tại IIG Hà Nội, Đà Nẵng, Hồ Chí Minh.",
};

export default function ExamRegisterPage() {
  return (
    <div className="page-top min-h-svh bg-ice pb-16 lg:pb-24">
      <div className="shell">
        <PageTitle title="Đăng ký thi MOS" text="Chọn khu vực trước, sau đó chọn ngày và giờ cho từng môn thi." />
        <ExamRegister />
      </div>
    </div>
  );
}
