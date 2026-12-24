import { Features, Partners, Software } from "@/components/home/blocks";
import { Consult } from "@/components/home/consult";
import { Hero } from "@/components/home/hero";
import { MosBanner } from "@/components/shared/mos-banner";
import { Feedback, ScoreBoard } from "@/components/shared/proof";
import { Section } from "@/components/ui/section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section pad="lg" label="Dự án đào tạo MOS">
        <MosBanner title="Học MOS miễn phí," accent="tự tin bước vào kỳ thi" text="Lớp trực tuyến có giáo viên, phần mềm chấm vi điểm và tài liệu sát đề. Bạn chỉ cần đặt cọc để giữ chỗ." />
      </Section>
      <Features />
      <ScoreBoard />
      <Feedback />
      <Software />
      <Partners />
      <Consult />
    </>
  );
}
