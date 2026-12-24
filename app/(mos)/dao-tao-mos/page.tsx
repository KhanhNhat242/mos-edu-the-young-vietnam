import type { Metadata } from "next";
import { ClassRegister } from "@/components/mos/class-register";
import { Faq, MicroScoring, Numbers, Points, Steps } from "@/components/mos/blocks";
import { ExamSchedule } from "@/components/mos/exam-schedule";
import { MosBanner } from "@/components/shared/mos-banner";
import { Feedback, ScoreBoard } from "@/components/shared/proof";
import { Section, SectionHeading } from "@/components/ui/section";
import { BIZ } from "@/lib/business";
import { formatVnd } from "@/lib/format";

export const metadata: Metadata = {
  title: "Đào tạo MOS",
  description: "Lớp ôn MOS miễn phí cho Excel, Word và PowerPoint, học trực tuyến cùng giáo viên và luyện đề trên phần mềm chấm vi điểm.",
};

export default function MosPage() {
  return (
    <>
      <section aria-label="Giới thiệu lớp học MOS" className="flex items-center bg-[linear-gradient(180deg,var(--brand-mist),var(--ice)_55%,#fff)] pb-14 pt-28 lg:min-h-svh lg:pb-16 lg:pt-32">
        <MosBanner heading="h1" title="Lớp ôn MOS miễn phí," accent="học cùng giáo viên" text="Học trực tuyến buổi tối, có record để xem lại và phần mềm chỉ rõ từng thao tác cần luyện thêm." />
      </section>
      <Points />
      <MicroScoring />
      <Steps />
      <Numbers />
      <ScoreBoard />
      <Feedback />
      <Section id="dang-ky-hoc" pad="lg">
        <div className="shell">
          <SectionHeading title="Thông tin" accent="đăng ký học" text={`Chọn lớp phù hợp với lịch của bạn. Mỗi môn cần đặt cọc ${formatVnd(BIZ.depositPerCourse)}.`} />
          <ClassRegister />
        </div>
      </Section>
      <Section id="lich-thi" pad="lg" tone="ice">
        <div className="shell">
          <SectionHeading title="Lịch thi" accent="và đăng ký thi" text="Lọc theo khu vực, địa điểm và ngày để tìm ca thi hợp với bạn." />
          <ExamSchedule />
        </div>
      </Section>
      <Faq />
    </>
  );
}
