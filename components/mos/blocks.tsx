import { AppTile, Buddy, CalendarArt, DepositArt, HoldArt, ScoreScreen, Tile } from "@/components/ui/art";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { StackCards, type StackItem } from "@/components/shared/stack-cards";
import { BIZ, HOLD_PERIOD_LABEL } from "@/lib/business";
import { mosFaq } from "@/lib/catalog";
import { formatVnd, nw } from "@/lib/format";
import { Icon, type IconName } from "@/components/ui/icon";

const POINTS: StackItem[] = [
  { title: "Học miễn phí, chỉ đặt cọc", text: `Bạn đặt cọc ${formatVnd(BIZ.depositPerCourse)} cho mỗi môn. Khi đăng ký thi môn đã học, hệ thống tự trừ ${formatVnd(BIZ.studyDiscount)} vào lệ phí thi.`, href: "#dang-ky-hoc", art: <DepositArt className="size-full" /> },
  { title: `Bảo lưu cọc trong ${HOLD_PERIOD_LABEL}`, text: "Chưa kịp thi mùa này, bạn vẫn có thể học lại hoặc đăng ký thi ở mùa sau mà không cần nộp lại phí cọc.", href: "#cau-hoi", art: <HoldArt className="size-full" /> },
  { title: "Tự chọn ca thi phù hợp", text: "Bạn chủ động chọn khu vực, ngày và giờ thi tại IIG, chưa cần nộp lệ phí thi ngay khi đăng ký học.", href: "#lich-thi", art: <CalendarArt className="size-full" /> },
];

export function Points() {
  return (
    <Section pad="xl">
      <div className="shell">
        <SectionHeading title="Những điểm" accent="riêng biệt" text="Ba lý do để bạn yên tâm bắt đầu ôn MOS cùng Trung tâm." />
        <StackCards items={POINTS} tone="light" />
      </div>
    </Section>
  );
}

const SOFTWARE_FEATURES: { icon: IconName; text: string }[] = [
  { icon: "target", text: "Chấm theo từng thao tác" },
  { icon: "bulb", text: "Chỉ ra phần cần luyện" },
  { icon: "file", text: "Bài luyện sát đề thi" },
];

export function MicroScoring() {
  return (
    <Section id="phan-mem" pad="xl" tone="ice">
      <div className="shell">
        <SectionHeading title="Công nghệ" accent="chấm vi điểm của phần mềm" text="Chấm vi điểm là cách phần mềm kiểm tra riêng từng thao tác nhỏ trong bài làm, thay vì chỉ báo đúng hoặc sai cho cả câu." className="mb-6! lg:mb-8!" />
        <ul className="mb-18 flex flex-wrap justify-center gap-3 sm:mb-14">
          {SOFTWARE_FEATURES.map((item) => (
            <li key={item.text} className="flex items-center gap-2.5 rounded-full bg-white py-2 pl-2.5 pr-5 font-semibold shadow-soft">
              <Tile icon={item.icon} className="text-[2.100rem]" />{item.text}
            </li>
          ))}
        </ul>
        <Reveal className="relative mx-auto max-w-[72rem]">
          <Buddy className="absolute -top-[3.850rem] right-1/2 w-20 translate-x-1/2 sm:right-6 sm:translate-x-0 lg:-top-[7.900rem] lg:right-14 lg:w-40" />
          <div className="relative overflow-hidden rounded-[1.250rem] border-[3px] border-ink bg-ink shadow-float lg:rounded-[2rem]">
            <div className="flex h-10 items-center gap-2 px-4 lg:h-14 lg:px-6">
              {["bg-[#ff5f57]", "bg-[#febc2e]", "bg-[#28c840]"].map((dot) => <span key={dot} aria-hidden="true" className={`size-3 rounded-full ${dot}`} />)}
              <span className="mx-auto rounded-full bg-white/14 px-5 py-1 text-xs text-white lg:text-sm">Giao diện minh họa</span>
            </div>
            <ScoreScreen className="block w-full" />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

const STEPS: { title: string; text: string; icon: IconName; tone: "blue" | "green" | "orange" | "yellow" | "navy"; shape: string }[] = [
  { title: "Chọn lớp", text: "Chọn một hoặc nhiều môn phù hợp", icon: "book", tone: "blue", shape: "44% 56% 52% 48% / 55% 45% 55% 45%" },
  { title: "Đặt cọc", text: `Quét mã QR, ${formatVnd(BIZ.depositPerCourse)} cho mỗi môn`, icon: "receipt", tone: "green", shape: "30% 30% 34% 34%" },
  { title: "Vào học", text: "Học trực tuyến cùng giáo viên hướng dẫn", icon: "video", tone: "orange", shape: "50%" },
  { title: "Luyện đề", text: "Ôn trên phần mềm chấm vi điểm", icon: "target", tone: "yellow", shape: "38% 62% 46% 54% / 48% 42% 58% 52%" },
  { title: "Đăng ký thi", text: "Tự chọn khu vực, ngày và giờ thi", icon: "award", tone: "navy", shape: "34% 34% 50% 50%" },
];

export function Steps() {
  return (
    <Section id="quy-trinh" pad="lg">
      <div className="shell">
        <SectionHeading title="Quy trình" accent="tham gia lớp học" />
        <ol className="relative grid gap-7 lg:grid-cols-5 lg:gap-6">
          <li aria-hidden="true" className="absolute bottom-16 left-[2.700rem] top-10 w-1 rounded-full bg-mist lg:bottom-auto lg:left-[10%] lg:right-[10%] lg:top-[5.350rem] lg:h-1 lg:w-auto" />
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative flex items-center gap-5 lg:flex-col lg:gap-0 lg:text-center">
              <span className="grid size-[5.650rem] shrink-0 place-items-center border-[0.400rem] border-white bg-mist lg:size-[10.700rem]" style={{ borderRadius: step.shape }}>
                <Tile icon={step.icon} tone={step.tone} className="text-[3.100rem] lg:text-[5.600rem]" />
              </span>
              <div className="lg:mt-5">
                <p className="text-sm font-semibold text-bright">Bước {index + 1}</p>
                <h3 className="text-xl lg:mt-1 lg:text-2xl">{step.title}</h3>
                <p className="mt-1 text-muted lg:mx-auto lg:max-w-[13rem]">{nw(step.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** TẠM Q12: chưa có số liệu thành tích, dùng các con số có thật trong phiếu dev. */
const NUMBERS = [
  { value: "5", text: "lớp ôn MOS đang mở" },
  { value: "3", text: "khu vực thi IIG toàn quốc" },
  { value: "2", text: "cấp độ Specialist và Expert" },
  { value: "0đ", text: "học phí, bạn chỉ đặt cọc" },
  { value: formatVnd(BIZ.studyDiscount), text: "trừ vào lệ phí thi mỗi môn" },
];

export function Numbers() {
  return (
    <Section pad="md" tone="ice">
      <div className="shell">
        <SectionHeading title="Các con số" accent="biết nói" />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-6 sm:gap-5 lg:grid-cols-5">
          {NUMBERS.map((item, index) => (
            <li key={item.value} className={`flex min-h-44 flex-col items-center justify-center rounded-b-xl rounded-t-[2rem] px-3 py-7 text-center text-white last:col-span-2 lg:min-h-56 lg:last:col-span-1 ${index < 3 ? "sm:col-span-2" : "sm:col-span-3"} lg:col-span-1! ${index % 2 ? "bg-footer" : "bg-bright"}`}>
              <strong className="whitespace-nowrap text-[clamp(2.100rem,3.100vw,3rem)] leading-tight tracking-tight">{item.value}</strong>
              <span className="mt-2 max-w-[11rem] text-balance text-[0.9375rem] lg:text-base">{nw(item.text)}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function Faq() {
  return (
    <Section id="cau-hoi" pad="lg">
      <div className="shell grid gap-8 lg:grid-cols-[1fr_1.900fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="title text-[clamp(2rem,1.200rem+2.700vw,3.400rem)]!">Câu hỏi <em>thường gặp</em></h2>
          <p className="mt-4 max-w-[26rem] text-lg text-muted">{nw("Mười điều học viên thường hỏi trước khi đăng ký lớp và ca thi MOS.")}</p>
          <div className="mt-8 hidden gap-3 lg:flex">
            <AppTile app="excel" className="size-16 -rotate-6" /><AppTile app="word" className="size-16 rotate-3" /><AppTile app="powerpoint" className="size-16 -rotate-3" />
          </div>
        </div>
        <div className="border-t border-line">
          {mosFaq.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 text-lg font-semibold transition-colors hover:text-bright group-open:text-bright lg:text-xl [&::-webkit-details-marker]:hidden">
                <span>{nw(item.q)}</span>
                <Icon name="down" className="size-5 text-bright transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="max-w-[48rem] pb-6 text-muted lg:text-lg">{nw(item.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
