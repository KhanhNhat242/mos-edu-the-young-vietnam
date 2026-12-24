import type { CSSProperties } from "react";
import { ScoreReportArt } from "@/components/ui/art";
import { Section, SectionHeading } from "@/components/ui/section";
import { nw } from "@/lib/format";

const REPORTS = [1, 2, 3, 4, 5, 6];

/** HOME-05, MOS-07: bảng điểm chạy chậm từ trái sang phải. Ảnh thật chờ Q13. */
export function ScoreBoard({ tone = "white" }: { tone?: "white" | "ice" }) {
  return (
    <Section pad="md" tone={tone}>
      <div className="shell">
        <SectionHeading title="Thành tích" accent="thi cao" text="là minh chứng rõ nét cho chất lượng đào tạo" />
      </div>
      <div className="run-zone overflow-hidden" tabIndex={0} role="group" aria-label="Danh sách bảng điểm">
        <ul className="run-right flex w-max">
          {[...REPORTS, ...REPORTS].map((number, index) => (
            <li key={index} aria-hidden={index >= REPORTS.length} className="pr-4 lg:pr-6">
              <figure className="relative w-[17rem] overflow-hidden rounded-[1.250rem] lg:w-[23rem]">
                <ScoreReportArt tone={number - 1} className="block aspect-[4/3] w-full" />
                <figcaption className="absolute inset-x-3 bottom-3 flex gap-2 text-[0.9375rem] font-semibold">
                  <span className="flex-1 rounded-full bg-white px-4 py-2 text-center">Bảng điểm {number}</span>
                  <span className="rounded-full bg-bright px-4 py-2 text-white">Ảnh mẫu</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

const COLUMNS = [
  { direction: "run-up", numbers: [1, 2, 3] },
  { direction: "run-down", numbers: [4, 5, 6] },
];
const AVATARS = ["#5ea1ff", "#4fd18b", "#ffb16b", "#ff9db0", "#ffd766", "#a78bfa"];

function FeedbackCard({ number }: { number: number }) {
  return (
    <figure className="rounded-[1.250rem] bg-white p-3.5 text-ink sm:p-5 lg:p-6">
      <figcaption className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 whitespace-nowrap text-sm font-semibold sm:gap-3 sm:text-base">
        <span aria-hidden="true" className="size-7 sm:size-10 shrink-0 rounded-full" style={{ background: AVATARS[number - 1] }} />
        Ảnh feedback {number}
      </figcaption>
      <div aria-hidden="true" className="mt-4 grid gap-2.5">
        {[100, 88, 94, number % 2 ? 56 : 72].map((width, index) => <span key={index} className="h-2.5 rounded-full bg-[#e3ebf7]" style={{ width: `${width}%` }} />)}
      </div>
      <div aria-hidden="true" className={`mt-4 rounded-2xl bg-ice p-3.5 ${number % 2 ? "mr-8" : "ml-8"}`}>
        <span className="block h-2.5 w-4/5 rounded-full bg-[#c3d8f8]" />
      </div>
    </figure>
  );
}

/** HOME-06, MOS-08: hai cột chạy dọc ngược chiều nhau. */
export function Feedback({ tone = "ice" }: { tone?: "white" | "ice" }) {
  return (
    <Section pad="md" tone={tone} label="Nhận xét">
      <div className="shell">
        <div className="panel grid items-center gap-8 overflow-hidden px-4 sm:px-10 lg:grid-cols-[1.150fr_1fr] lg:gap-14 lg:px-16">
          <div className="run-zone grid h-[26rem] grid-cols-2 gap-3 overflow-hidden [mask-image:linear-gradient(transparent,#000_14%,#000_86%,transparent)] lg:h-[38rem] lg:gap-6" tabIndex={0} role="group" aria-label="Ảnh feedback của học viên">
            {COLUMNS.map((column, index) => (
              <div key={column.direction} className={`h-max ${column.direction}`} style={{ "--run-time": `${38 + index * 4}s` } as CSSProperties}>
                {[...column.numbers, ...column.numbers].map((number, i) => (
                  <div key={i} aria-hidden={i > 2} className="pb-3 lg:pb-6"><FeedbackCard number={number} /></div>
                ))}
              </div>
            ))}
          </div>
          <div className="order-first px-1 pt-10 lg:order-none lg:px-0 lg:pt-0">
            <h2 className="text-[clamp(1.900rem,4vw,3.250rem)]">Luôn lắng nghe {nw("và đồng hành")}</h2>
            <p className="mt-4 text-lg text-mist">{nw("Mỗi góp ý của học viên giúp Trung tâm hoàn thiện buổi học, tài liệu và cách hỗ trợ. Bạn luôn có người đồng hành từ buổi đầu đến ngày thi.")}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
