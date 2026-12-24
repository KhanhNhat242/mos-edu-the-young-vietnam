import type { CSSProperties } from "react";
import { MotionZone } from "@/components/shared/motion-zone";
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
      <MotionZone label="Danh sách bảng điểm" buttonClass="-top-5.5 right-5 sm:right-8 lg:right-10">
        <ul className="run-right flex w-max">
          {[...REPORTS, ...REPORTS].map((number, index) => (
            <li key={index} aria-hidden={index >= REPORTS.length} className={`pr-4 lg:pr-6 ${index >= REPORTS.length ? "run-dup" : ""}`}>
              <figure className="relative w-[17rem] overflow-hidden rounded-xl border border-line lg:w-[23rem]">
                <ScoreReportArt className="block aspect-[4/3] w-full" />
                <figcaption className="absolute inset-x-0 bottom-0 flex justify-between gap-2 border-t border-line bg-white px-4 py-2.5 text-[0.9375rem]">
                  <span className="font-semibold">Bảng điểm {number}</span>
                  <span className="text-muted">Ảnh mẫu</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </MotionZone>
    </Section>
  );
}

const COLUMNS = [
  { direction: "run-up", numbers: [1, 2, 3] },
  { direction: "run-down", numbers: [4, 5, 6] },
];

/** Khung giữ chỗ cho ảnh chụp tin nhắn của học viên (Q13). Không viết lời nhận xét giả. */
function FeedbackCard({ number }: { number: number }) {
  return (
    <figure className="overflow-hidden rounded-xl bg-white text-ink">
      <figcaption className="whitespace-nowrap border-b border-line px-3 py-3 text-[0.8125rem] font-semibold sm:px-5 sm:text-base">Ảnh feedback {number}</figcaption>
      <div className="grid gap-3 p-3.5 text-sm sm:p-5 sm:text-[0.9375rem]">
        <p className={`w-[88%] rounded-lg bg-mist px-3 text-brand ${number % 2 ? "py-3" : "py-5"}`}>[Tin nhắn]</p>
        <p className="w-[80%] justify-self-end rounded-lg border border-line px-3 py-2.5 text-muted">[Trả lời]</p>
      </div>
    </figure>
  );
}

/** HOME-06, MOS-08: hai cột chạy dọc ngược chiều nhau. */
export function Feedback({ tone = "ice" }: { tone?: "white" | "ice" }) {
  return (
    <Section pad="md" tone={tone} label="Nhận xét">
      <div className="shell">
        <div className="panel on-dark grid items-center gap-8 overflow-hidden px-4 sm:px-10 lg:grid-cols-[1.150fr_1fr] lg:gap-14 lg:px-16">
          <MotionZone label="Ảnh feedback của học viên" buttonClass="bottom-4 right-0" className="run-tall grid h-[26rem] grid-cols-2 gap-3 [mask-image:linear-gradient(transparent,#000_14%,#000_86%,transparent)] lg:h-[38rem] lg:gap-6">
            {COLUMNS.map((column, index) => (
              <div key={column.direction} className={`h-max ${column.direction}`} style={{ "--run-time": `${38 + index * 4}s` } as CSSProperties}>
                {[...column.numbers, ...column.numbers].map((number, i) => (
                  <div key={i} aria-hidden={i > 2} className={`pb-3 lg:pb-6 ${i > 2 ? "run-dup" : ""}`}><FeedbackCard number={number} /></div>
                ))}
              </div>
            ))}
          </MotionZone>
          <div className="order-first px-1 pt-10 lg:order-none lg:px-0 lg:pt-0">
            <h2 className="text-[clamp(1.900rem,4vw,3.250rem)]">Luôn lắng nghe {nw("và đồng hành")}</h2>
            <p className="mt-4 text-lg text-white">{nw("Mỗi góp ý của học viên giúp Trung tâm hoàn thiện buổi học, tài liệu và cách hỗ trợ. Bạn luôn có người đồng hành từ buổi đầu đến ngày thi.")}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
