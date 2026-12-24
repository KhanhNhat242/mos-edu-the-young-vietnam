import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Scene, type SceneKind } from "@/components/ui/scene";
import { nw } from "@/lib/format";

/** Mỗi quyền lợi là một cặp: ô chữ và hình cho thấy đúng thứ học viên nhận được (HOME-03, MOS-02). */
const BENEFITS: { text: string; scene: SceneKind; row: string; tile: string }[] = [
  { text: "Học miễn phí, chỉ đặt cọc", scene: "free", row: "left-0 top-0", tile: "right-0 top-0" },
  { text: "Phần mềm chấm vi điểm", scene: "score", row: "right-0 top-[25.500%]", tile: "left-0 top-[25.500%]" },
  { text: "Tài liệu sát đề thi thật", scene: "papers", row: "left-0 top-[51%]", tile: "right-0 top-[51%]" },
  { text: "Record sau mỗi buổi học", scene: "record", row: "right-0 top-[76.500%]", tile: "left-0 top-[76.500%]" },
];

export function MosBanner({ heading = "h2", title, accent, text }: { heading?: "h1" | "h2"; title: string; accent: string; text: string }) {
  const Heading = heading;
  return (
    <div className="shell grid items-center gap-x-12 gap-y-10 lg:grid-cols-[1.08fr_1fr] xl:gap-x-20">
      <Reveal effect="left">
        <p className="mb-5 flex min-h-[2.850rem] items-center text-lg font-semibold text-brand">Dự án đào tạo MOS</p>
        <Heading className="text-[clamp(2.15rem,1.1rem+3.4vw,3.85rem)] leading-[1.16] tracking-[-0.03em]">
          {title} <span className="block text-balance">{nw(accent)}</span>
        </Heading>
        <p className="mt-5 max-w-[36rem] text-lg text-muted">{nw(text)}</p>
        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
          <ButtonLink href="/dao-tao-mos#dang-ky-hoc" className="min-h-14 px-8">Đăng ký học</ButtonLink>
          <ButtonLink href="/dang-ky-thi" variant="outline" className="min-h-14 px-8">Đăng ký thi</ButtonLink>
        </div>
      </Reveal>
      <Reveal effect="right" className="@container mx-auto w-full max-w-[42rem]">
        <ul className="relative aspect-[1.06] w-full" aria-label="Quyền lợi khi học MOS">
          {BENEFITS.map((benefit) => (
            <li key={benefit.text}>
              <span className={`absolute flex h-[20cqw] w-[76cqw] items-center rounded-[2.400cqw] bg-brand px-[5.500cqw] font-semibold text-white ${benefit.row}`}>
                <span className="whitespace-nowrap text-[clamp(0.9375rem,4.700cqw,2rem)]">{benefit.text}</span>
              </span>
              <span className={`absolute grid size-[20cqw] place-items-center rounded-[2.400cqw] bg-mist ${benefit.tile}`}><Scene kind={benefit.scene} className="size-[88%]" /></span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
