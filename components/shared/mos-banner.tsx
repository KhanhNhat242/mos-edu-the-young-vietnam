import { AppTile, ScoreScreen, Tile } from "@/components/ui/art";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { nw } from "@/lib/format";

/** Mỗi quyền lợi đi kèm một hình minh họa riêng (HOME-03, MOS-02). */
const BENEFITS = [
  { text: "Học miễn phí, chỉ đặt cọc", art: <Tile icon="receipt" tone="green" className="text-[13cqw]" />, tone: "from-deep to-brand", row: "left-[1%] top-[3%] -rotate-4", tile: "right-[4%] top-0" },
  { text: "Phần mềm chấm vi điểm", art: <ScoreScreen className="w-[17cqw] rounded-[1.6cqw]" />, tone: "from-brand to-bright", row: "right-[1%] top-[28.500%] rotate-3", tile: "left-[2%] top-[25.500%]" },
  { text: "Tài liệu sát đề thi thật", art: <AppTile app="word" className="w-[14cqw]" />, tone: "from-[#0c4fb8] to-sky", row: "left-[3%] top-[53.500%] -rotate-3", tile: "right-[3%] top-[51%]" },
  { text: "Record sau mỗi buổi học", art: <Tile icon="video" tone="orange" className="text-[13cqw]" />, tone: "from-bright to-[#6aa9ff]", row: "right-0 top-[79%] rotate-3", tile: "left-[2%] top-[76.500%]" },
];

export function MosBanner({ heading = "h2", title, accent, text }: { heading?: "h1" | "h2"; title: string; accent: string; text: string }) {
  const Heading = heading;
  return (
    <div className="shell grid items-center gap-x-12 gap-y-10 lg:grid-cols-[1.08fr_1fr] xl:gap-x-20">
      <Reveal effect="left">
        <p className="mb-5 inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-2 pr-5 font-semibold shadow-soft">
          <Tile icon="award" className="text-[2.1rem]" />
          Dự án đào tạo MOS
        </p>
        <Heading className="text-[clamp(2.15rem,1.1rem+3.4vw,3.85rem)] leading-[1.16] tracking-[-0.03em]">
          {title} <span className="block text-balance text-bright">{nw(accent)}</span>
        </Heading>
        <p className="mt-5 max-w-[36rem] text-lg text-muted">{nw(text)}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/dao-tao-mos#dang-ky-hoc" variant="dark" className="min-h-14 px-8">Đăng ký học</ButtonLink>
          <ButtonLink href="/dang-ky-thi" variant="outline" className="min-h-14 px-8">Đăng ký thi <Icon name="arrow" /></ButtonLink>
        </div>
      </Reveal>
      <Reveal effect="right" className="@container mx-auto w-full max-w-[42rem]">
        <ul className="relative aspect-[1.06] w-full" aria-label="Quyền lợi khi học MOS">
          <li aria-hidden="true" className="absolute inset-0 grid grid-cols-5 grid-rows-5 gap-[1.6cqw]">
            {Array.from({ length: 25 }, (_, i) => <span key={i} className={`rounded-[3.2cqw] ${[0, 4, 20, 24].includes(i) ? "" : "bg-[#e9f2ff]/75"}`} />)}
          </li>
          <li aria-hidden="true" className="absolute inset-0">
            <svg viewBox="0 0 100 94" className="size-full" fill="none">
              <path d="M88 14c12 6 8 17-2 19M12 38c-14 6-12 17 0 20M88 62c12 6 8 16-2 19" stroke="#3b82f6" strokeWidth=".55" />
            </svg>
          </li>
          {BENEFITS.map((benefit, index) => (
            <li key={benefit.text}>
              <span className={`absolute flex h-[15cqw] w-[74cqw] items-center gap-[2.6cqw] rounded-full bg-linear-to-r px-[3cqw] font-semibold text-white shadow-float ${benefit.tone} ${benefit.row}`}>
                <span className="grid size-[8.500cqw] shrink-0 place-items-center rounded-full bg-white/20 text-[3.800cqw] font-bold">{index + 1}</span>
                <span className="whitespace-nowrap text-[clamp(0.875rem,4.300cqw,1.750rem)]">{benefit.text}</span>
              </span>
              <span className={`absolute grid size-[20cqw] place-items-center rounded-[4.500cqw] bg-white shadow-soft ${benefit.tile}`}>{benefit.art}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
