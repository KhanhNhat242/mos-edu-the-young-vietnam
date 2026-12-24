import { ClassroomArt, DeviceArt, PapersArt, ScoreScreen } from "@/components/ui/art";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { StackCards, type StackItem } from "@/components/shared/stack-cards";
import { nw } from "@/lib/format";

const FEATURES: StackItem[] = [
  { title: "Luyện thi trên phần mềm độc quyền", text: "Phần mềm chấm từng thao tác trong bài làm, giúp bạn thấy rõ bước nào đã đúng và phần nào cần luyện thêm.", href: "/dao-tao-mos#phan-mem", art: <ScoreScreen className="h-auto max-h-full w-full rounded-2xl shadow-float" /> },
  { title: "Học trực tuyến cùng giáo viên", text: "Bạn học theo lịch buổi tối qua Microsoft Teams, được giáo viên hướng dẫn và có record để xem lại sau mỗi buổi học.", href: "/dao-tao-mos#dang-ky-hoc", art: <ClassroomArt className="size-full" /> },
  { title: "Tài liệu bám sát đề thi thật", text: "Bộ tài liệu ôn tập chi tiết đi cùng lớp học. Khi đăng ký ca thi, bạn nhận thêm tài liệu nội bộ trước ngày thi.", href: "/dao-tao-mos#quy-trinh", art: <PapersArt className="size-full" /> },
];

export function Features() {
  return (
    <Section pad="xl" tone="ice">
      <div className="shell">
        <SectionHeading title="Chất lượng đào tạo luôn hướng tới" accent="những thành quả cụ thể" />
        <StackCards items={FEATURES} tone="dark" />
      </div>
    </Section>
  );
}

export function Software() {
  return (
    <Section pad="xl">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.450fr] lg:gap-16">
        <Reveal effect="left">
          <h2 className="title text-[clamp(2rem,1.200rem+2.700vw,3.400rem)]!">Phần mềm <em>{nw("luyện thi độc quyền")}</em></h2>
          <p className="mt-4 max-w-[30rem] text-lg text-muted">{nw("Luyện đề ngay trên máy tính với công nghệ chấm vi điểm. Kết quả hiện theo từng thao tác để bạn ôn đúng chỗ.")}</p>
          <ButtonLink href="/dao-tao-mos#phan-mem" className="mt-7">Xem phần mềm <Icon name="arrow" /></ButtonLink>
        </Reveal>
        <Reveal effect="right"><DeviceArt className="lg:[transform:perspective(1800px)_rotateY(-7deg)_rotateX(2deg)]" /></Reveal>
      </div>
    </Section>
  );
}

export function Partners() {
  return (
    <Section pad="sm" tone="ice">
      <div className="shell">
        <SectionHeading title="Đối tác" accent="đồng hành" className="mb-7! lg:mb-9!" />
        {/* Tên và logo đối tác chờ Trung tâm cung cấp (Q13). */}
        <ul className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
          {[1, 2, 3].map((number) => (
            <li key={number} className="grid min-h-24 place-items-center rounded-[1.250rem] border border-line bg-white px-2 text-center text-[0.9375rem] font-semibold text-muted sm:min-h-32 sm:text-xl">
              [Logo đối&nbsp;tác&nbsp;{number}]
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
