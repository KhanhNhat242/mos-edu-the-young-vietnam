import { BIZ } from "@/lib/business";
import { formatVnd } from "@/lib/format";
import { useId } from "react";
import type { AppKind } from "@/lib/types";
import { Icon, type IconName } from "./icon";

/** Hình minh họa tự vẽ cho dự án. Thay bằng ảnh thật khi Trung tâm gửi tư liệu (Q13). */

type ArtProps = { className?: string };
const FONT = { fontFamily: "inherit" } as const;

const TILE_TONES = {
  blue: "from-[#5ea1ff] to-[#1d56d8]",
  green: "from-[#4fd18b] to-[#12814a]",
  orange: "from-[#ffb16b] to-[#e0561b]",
  yellow: "from-[#ffd766] to-[#f0a010]",
  white: "from-white to-[#e3eeff] text-bright!",
  navy: "from-[#2f63c9] to-[#0a2a6b]",
};

/** Ô biểu tượng nổi khối. Cỡ theo font-size của phần tử cha (1em). */
export function Tile({ icon, tone = "blue", className = "" }: { icon: IconName; tone?: keyof typeof TILE_TONES; className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-grid size-[1em] shrink-0 place-items-center rounded-[26%] bg-linear-to-br text-white shadow-[inset_0_0.05em_0.05em_rgb(255_255_255/0.55),inset_0_-0.05em_0.08em_rgb(6_26_74/0.25),0_0.18em_0.3em_-0.1em_rgb(6_26_74/0.5)] ${TILE_TONES[tone]} ${className}`}>
      <Icon name={icon} className="size-[56%]" />
    </span>
  );
}

const APP = {
  excel: { from: "#4fd18b", to: "#12814a" },
  word: { from: "#5ea1ff", to: "#1d56d8" },
  powerpoint: { from: "#ffb16b", to: "#e0561b" },
};

/** Biểu tượng riêng cho bảng tính, văn bản, trình chiếu (không dùng logo Microsoft). */
export function AppTile({ app, className = "size-12" }: { app: AppKind; className?: string }) {
  const id = useId(); // Id riêng: Next giữ trang cũ ở dạng ẩn, trùng id sẽ làm mất màu gradient.
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={APP[app].from} />
          <stop offset="1" stopColor={APP[app].to} />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="17" fill={`url(#${id})`} />
      <path d="M6 18C6 11 11 6 18 6h28c7 0 12 5 12 12v2C44 12 22 12 6 24z" fill="#fff" opacity=".2" />
      {app === "excel" && (
        <g fill="#fff">
          <rect x="15" y="16" width="34" height="32" rx="5" opacity=".28" />
          <rect x="15" y="16" width="34" height="9" rx="4" />
          <rect x="19" y="29" width="8" height="5" rx="1.500" />
          <rect x="30" y="29" width="15" height="5" rx="1.500" opacity=".75" />
          <rect x="19" y="38" width="8" height="5" rx="1.500" />
          <rect x="30" y="38" width="15" height="5" rx="1.500" opacity=".75" />
        </g>
      )}
      {app === "word" && (
        <g fill="#fff">
          <path d="M18 17a4 4 0 014-4h15l9 9v25a4 4 0 01-4 4H22a4 4 0 01-4-4z" opacity=".28" />
          <rect x="23" y="25" width="18" height="4" rx="2" />
          <rect x="23" y="33" width="18" height="4" rx="2" opacity=".85" />
          <rect x="23" y="41" width="11" height="4" rx="2" opacity=".85" />
        </g>
      )}
      {app === "powerpoint" && (
        <g fill="#fff">
          <rect x="13" y="16" width="38" height="26" rx="5" opacity=".28" />
          <path d="M31 21a8.500 8.500 0 108.500 8.500H31z" />
          <path d="M34 18.500V26.500h8a8 8 0 00-8-8z" opacity=".8" />
          <path d="M32 42v5M25 50l7-4 7 4" stroke="#fff" strokeWidth="3.200" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

/** Nhân vật "tờ giấy biết cười", giữ vai trò dẫn chuyện. */
export function Buddy({ className = "", waving = true }: ArtProps & { waving?: boolean }) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 210" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2=".6" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#cfe1ff" />
        </linearGradient>
        <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#3b82f6" />
          <stop offset="1" stopColor="#0a3d8f" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="200" rx="54" ry="7" fill="#061a4a" opacity=".22" />
      <path d={waving ? "M151 116c18-2 28-20 26-41" : "M151 122c16 6 24 20 22 36"} stroke="#0a3d8f" strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx={waving ? 177 : 173} cy={waving ? 71 : 161} r="11" fill="#ffd766" />
      <path d="M49 124c-16 4-25 17-24 33" stroke="#0a3d8f" strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx="25" cy="160" r="11" fill="#ffd766" />
      <path d="M78 182v14M122 182v14" stroke="#0a3d8f" strokeWidth="12" strokeLinecap="round" />
      <path d="M46 62a18 18 0 0118-18h58l32 31v93a18 18 0 01-18 18H64a18 18 0 01-18-18z" fill={`url(#${id}-body)`} />
      <path d="M122 44l32 31h-20a12 12 0 01-12-12z" fill="#93bdff" />
      <ellipse cx="79" cy="108" rx="9" ry="12" fill="#0b1f4d" />
      <ellipse cx="121" cy="108" rx="9" ry="12" fill="#0b1f4d" />
      <circle cx="82" cy="103" r="3.600" fill="#fff" />
      <circle cx="124" cy="103" r="3.600" fill="#fff" />
      <ellipse cx="64" cy="126" rx="8" ry="5" fill="#ff9db0" opacity=".75" />
      <ellipse cx="136" cy="126" rx="8" ry="5" fill="#ff9db0" opacity=".75" />
      <path d="M88 126c5 10 19 10 24 0z" fill="#0b1f4d" />
      <rect x="66" y="150" width="68" height="7" rx="3.500" fill="#93bdff" />
      <rect x="66" y="164" width="44" height="7" rx="3.500" fill="#bcd6ff" />
      <path d="M100 6l58 24-58 24-58-24z" fill={`url(#${id}-cap)`} />
      <path d="M70 41v14c14 9 46 9 60 0V41l-30 13z" fill="#0a2f73" />
      <path d="M158 30v25" stroke="#ffd766" strokeWidth="4" strokeLinecap="round" />
      <circle cx="158" cy="59" r="6" fill="#ffd766" />
    </svg>
  );
}

const Bar = ({ x, y, w, h = 8, c = "#dbe6f7" }: { x: number; y: number; w: number; h?: number; c?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />
);

/** Màn hình phần mềm: đề bài bên trái, kết quả chấm từng thao tác bên phải. */
export function ScoreScreen({ className = "" }: ArtProps) {
  const rows = ["Nhập đúng hàm SUM", "Chọn đúng vùng dữ liệu", "Định dạng số tiền", "Tạo biểu đồ cột"];
  return (
    <svg viewBox="0 0 640 420" className={className} role="img" aria-label="Hình minh họa màn hình chấm vi điểm" style={FONT}>
      <rect width="640" height="420" fill="#f4f8fd" />
      <rect width="640" height="44" fill="#fff" />
      <circle cx="26" cy="22" r="9" fill="#2563eb" />
      <text x="44" y="27" fontSize="14" fontWeight="700" fill="#0f1f3d">Bài luyện Excel</text>
      <rect x="520" y="10" width="102" height="25" rx="12.500" fill="#e8f8ee" />
      <text x="571" y="27" fontSize="12" fontWeight="700" fill="#15803d" textAnchor="middle">Đã nộp bài</text>
      <rect x="18" y="60" width="352" height="342" rx="14" fill="#fff" />
      <Bar x={36} y={80} w={150} h={11} c="#0f1f3d" />
      <Bar x={36} y={102} w={260} />
      <g>
        {[0, 1, 2, 3, 4].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <rect key={`${r}${c}`} x={36 + c * 79} y={126 + r * 28} width="76" height="25" rx="4" fill={r === 0 ? "#0a3d8f" : c === 3 ? "#e8f8ee" : "#eef4fd"} />
          )),
        )}
        {[1, 2, 3, 4].map((r) => [0, 1, 2, 3].map((c) => <Bar key={`b${r}${c}`} x={46 + c * 79} y={135 + r * 28} w={c === 0 ? 48 : 34} h={7} c={c === 3 ? "#5cc58c" : "#b9cdec"} />))}
        {[0, 1, 2, 3].map((c) => <Bar key={`h${c}`} x={46 + c * 79} y={135} w={40} h={7} c="#8fb4f5" />)}
      </g>
      <rect x="271" y="236" width="82" height="31" rx="5" fill="none" stroke="#2563eb" strokeWidth="3" />
      {[46, 74, 58, 96, 82].map((h, i) => (
        <rect key={i} x={52 + i * 60} y={384 - h} width="34" height={h} rx="6" fill={i === 3 ? "#2563eb" : "#a9c9ff"} />
      ))}
      <rect x="386" y="60" width="236" height="342" rx="14" fill="#fff" />
      <text x="404" y="90" fontSize="15" fontWeight="700" fill="#0f1f3d">Kết quả vi điểm</text>
      <circle cx="504" cy="148" r="38" fill="none" stroke="#e3edfb" strokeWidth="11" />
      <circle cx="504" cy="148" r="38" fill="none" stroke="#2563eb" strokeWidth="11" strokeLinecap="round" strokeDasharray="179 239" transform="rotate(-90 504 148)" />
      <text x="504" y="155" fontSize="19" fontWeight="700" fill="#0a3d8f" textAnchor="middle">3/4</text>
      {rows.map((row, i) => (
        <g key={row} transform={`translate(400 ${206 + i * 47})`}>
          <rect width="208" height="39" rx="11" fill={i === 3 ? "#fff5e2" : "#f1f7ff"} />
          <circle cx="21" cy="19.500" r="10" fill={i === 3 ? "#f0a010" : "#22a35d"} />
          <path d={i === 3 ? "M21 14.500v6M21 24v.2" : "M16.500 19.500l3.300 3.300 6-6.300"} stroke="#fff" strokeWidth="2.400" strokeLinecap="round" fill="none" />
          <text x="39" y="24" fontSize="12.500" fontWeight="500" fill="#0f1f3d">{row}</text>
        </g>
      ))}
    </svg>
  );
}

/** Buổi học trực tuyến có giáo viên và record. */
export function ClassroomArt({ className = "" }: ArtProps) {
  const person = (x: number, y: number, s: number, shirt: string, hair: string) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-46 74c2-34 20-48 46-48s44 14 46 48z" fill={shirt} />
      <rect x="-9" y="10" width="18" height="24" rx="8" fill="#f2b999" />
      <circle r="25" cy="-6" fill="#ffd0b1" />
      <path d="M-27-4c-2-24 10-36 28-36s29 13 26 36c-4-12-12-18-20-20-12 6-24 7-34 20z" fill={hair} />
      <circle cx="-8" cy="-3" r="2.600" fill="#0b1f4d" />
      <circle cx="9" cy="-3" r="2.600" fill="#0b1f4d" />
      <path d="M-6 6c3 4 9 4 12 0" stroke="#0b1f4d" strokeWidth="2.200" fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <svg viewBox="0 0 560 460" className={className} role="img" aria-label="Hình minh họa lớp học trực tuyến có giáo viên" style={FONT}>
      <rect x="16" y="24" width="528" height="400" rx="26" fill="#fff" />
      <rect x="34" y="42" width="348" height="252" rx="18" fill="#dbe9ff" />
      <rect x="58" y="66" width="176" height="128" rx="12" fill="#fff" />
      {[34, 58, 46, 80].map((h, i) => <rect key={i} x={76 + i * 38} y={180 - h} width="24" height={h} rx="5" fill={["#a9c9ff", "#5ea1ff", "#a9c9ff", "#2563eb"][i]} />)}
      {person(294, 206, 1.18, "#2563eb", "#3a2418")}
      <rect x="50" y="250" width="104" height="30" rx="15" fill="#0f1f3d" />
      <text x="102" y="270" fontSize="14" fontWeight="600" fill="#fff" textAnchor="middle">Giáo viên</text>
      {[
        ["#ffe2c4", "#e0561b", "#1d1a2b"],
        ["#d3f3e0", "#12814a", "#4a2c17"],
        ["#e5dcff", "#6d4bd1", "#1d1a2b"],
      ].map(([bg, shirt, hair], i) => (
        <g key={bg}>
          <svg x="398" y={42 + i * 86} width="128" height="80" viewBox="0 0 128 80">
            <rect width="128" height="80" rx="14" fill={bg} />
            {person(64, 40, 0.62, shirt, hair)}
          </svg>
        </g>
      ))}
      <g transform="translate(34 312)">
        <rect width="492" height="94" rx="18" fill="#f4f8fd" />
        <circle cx="48" cy="47" r="23" fill="#e5484d" />
        <circle cx="48" cy="47" r="9" fill="#fff" />
        <text x="86" y="42" fontSize="17" fontWeight="700" fill="#0f1f3d">Record buổi học</text>
        <rect x="86" y="58" width="376" height="9" rx="4.500" fill="#dbe6f7" />
        <rect x="86" y="58" width="226" height="9" rx="4.500" fill="#2563eb" />
        <circle cx="312" cy="62.500" r="9" fill="#2563eb" stroke="#fff" strokeWidth="3" />
      </g>
    </svg>
  );
}

/** Chồng tài liệu ôn tập. */
export function PapersArt({ className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 560 460" className={className} role="img" aria-label="Hình minh họa bộ tài liệu ôn tập" style={FONT}>
      <circle cx="280" cy="230" r="200" fill="#dbe9ff" opacity=".6" />
      <g transform="rotate(-11 190 250)">
        <rect x="84" y="86" width="220" height="292" rx="18" fill="#a9c9ff" />
        <Bar x={110} y={120} w={120} h={12} c="#fff" />
        {[0, 1, 2, 3].map((i) => <Bar key={i} x={110} y={150 + i * 24} w={i % 2 ? 130 : 164} h={9} c="#d6e6ff" />)}
      </g>
      <g transform="rotate(9 370 250)">
        <rect x="262" y="78" width="220" height="292" rx="18" fill="#0a3d8f" />
        <Bar x={288} y={112} w={110} h={12} c="#fff" />
        {[0, 1, 2, 3, 4].map((i) => <Bar key={i} x={288} y={142 + i * 24} w={i % 2 ? 120 : 164} h={9} c="#3b6fc4" />)}
      </g>
      <rect x="164" y="62" width="236" height="322" rx="20" fill="#fff" />
      <rect x="164" y="62" width="236" height="78" rx="20" fill="#2563eb" />
      <rect x="164" y="110" width="236" height="30" fill="#2563eb" />
      <text x="188" y="98" fontSize="17" fontWeight="700" fill="#fff">Tài liệu ôn tập</text>
      <text x="188" y="122" fontSize="14" fill="#dbe9ff">Sát đề thi thật</text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(188 ${162 + i * 50})`}>
          <rect width="28" height="28" rx="8" fill={i === 3 ? "#eaf1fc" : "#22a35d"} />
          {i < 3 && <path d="M8 14.500l4.500 4.500 8-9" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />}
          <Bar x={42} y={3} w={134} h={9} c="#b9cdec" />
          <Bar x={42} y={18} w={90} h={7} />
        </g>
      ))}
      <g transform="translate(372 300) rotate(38)">
        <rect x="-14" y="-72" width="28" height="112" rx="6" fill="#ffd766" />
        <rect x="-14" y="-88" width="28" height="22" rx="7" fill="#ff9db0" />
        <path d="M-14 40h28L0 68z" fill="#ffe9c9" />
        <path d="M-5 58h10L0 68z" fill="#0b1f4d" />
      </g>
    </svg>
  );
}

/** Đặt cọc rồi được trừ vào lệ phí thi. */
export function DepositArt({ className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 560 420" className={className} role="img" aria-label="Hình minh họa lớp học miễn phí, chỉ đặt cọc" style={FONT}>
      <rect x="40" y="34" width="480" height="352" rx="28" fill="#fff" />
      <text x="72" y="84" fontSize="19" fontWeight="700" fill="#0f1f3d">Đăng ký lớp Excel Specialist</text>
      {[
        ["Học phí", "0đ", "#15803d"],
        ["Phí cọc mỗi môn", formatVnd(BIZ.depositPerCourse), "#0f1f3d"],
      ].map(([label, value, color], i) => (
        <g key={label} transform={`translate(72 ${112 + i * 66})`}>
          <rect width="416" height="54" rx="14" fill="#f4f8fd" />
          <text x="20" y="33" fontSize="16" fill="#4d5d7a">{label}</text>
          <text x="396" y="34" fontSize="18" fontWeight="700" fill={color} textAnchor="end">{value}</text>
        </g>
      ))}
      <g transform="translate(72 256)">
        <path d="M0 16A16 16 0 0116 0h384a16 16 0 0116 16v22a14 14 0 000 28v22a16 16 0 01-16 16H16A16 16 0 010 88V66a14 14 0 000-28z" fill="#0a3d8f" />
        <path d="M272 10v84" stroke="#fff" strokeOpacity=".45" strokeWidth="2.500" strokeDasharray="6 7" />
        <text x="28" y="46" fontSize="18" fontWeight="700" fill="#fff">Ưu đãi lệ phí thi</text>
        <text x="28" y="72" fontSize="14" fill="#cfe1ff">Khi có đăng ký học môn đó</text>
        <text x="336" y="60" fontSize="19" fontWeight="700" fill="#ffd766" textAnchor="middle">−{formatVnd(BIZ.studyDiscount)}</text>
      </g>
    </svg>
  );
}

/** Phí cọc được giữ qua nhiều mùa thi. */
export function HoldArt({ className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 560 420" className={className} role="img" aria-label="Hình minh họa phí cọc được bảo lưu trong ba mùa thi" style={FONT}>
      <rect x="40" y="34" width="480" height="352" rx="28" fill="#fff" />
      <text x="72" y="84" fontSize="19" fontWeight="700" fill="#0f1f3d">Thời gian bảo lưu phí cọc</text>
      <path d="M124 196h312" stroke="#dbe9ff" strokeWidth="12" strokeLinecap="round" />
      <path d="M124 196h156" stroke="#2563eb" strokeWidth="12" strokeLinecap="round" />
      {["Mùa 1", "Mùa 2", "Mùa 3"].map((label, i) => (
        <g key={label} transform={`translate(${124 + i * 156} 196)`}>
          <circle r="35" fill={i < 2 ? "#2563eb" : "#fff"} stroke={i < 2 ? "#dbe9ff" : "#a9c9ff"} strokeWidth="8" />
          {i < 2 ? <path d="M-12 1l8 8 16-18" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" /> : <text y="8" fontSize="23" fontWeight="700" fill="#2563eb" textAnchor="middle">3</text>}
          <text y="68" fontSize="16" fontWeight="600" fill="#0f1f3d" textAnchor="middle">{label}</text>
        </g>
      ))}
      <rect x="72" y="300" width="416" height="58" rx="16" fill="#e8f8ee" />
      <text x="280" y="335" fontSize="16" fontWeight="600" fill="#15803d" textAnchor="middle">Học lại hoặc thi mà không nộp thêm cọc</text>
    </svg>
  );
}

/** Tự chọn ca thi. */
export function CalendarArt({ className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 560 420" className={className} role="img" aria-label="Hình minh họa chọn ngày và giờ thi" style={FONT}>
      <rect x="40" y="34" width="300" height="352" rx="28" fill="#fff" />
      <path d="M40 62a28 28 0 0128-28h244a28 28 0 0128 28v36H40z" fill="#0a3d8f" />
      <text x="190" y="75" fontSize="19" fontWeight="700" fill="#fff" textAnchor="middle">Chọn ngày thi</text>
      {Array.from({ length: 30 }, (_, i) => {
        const x = 62 + (i % 6) * 44;
        const y = 116 + Math.floor(i / 6) * 50;
        const on = i === 15;
        const open = [4, 8, 15, 20, 25].includes(i);
        return (
          <g key={i}>
            <rect x={x} y={y} width="36" height="38" rx="10" fill={on ? "#2563eb" : open ? "#dbe9ff" : "#f4f8fd"} />
            <text x={x + 18} y={y + 25} fontSize="14" fontWeight={open ? 700 : 400} fill={on ? "#fff" : open ? "#0a3d8f" : "#7d8ba5"} textAnchor="middle">{i + 1}</text>
          </g>
        );
      })}
      {["07:45 - 09:30", "09:30 - 11:00", "14:00 - 15:30"].map((time, i) => (
        <g key={time} transform={`translate(360 ${88 + i * 84})`}>
          <rect width="166" height="66" rx="18" fill={i === 1 ? "#2563eb" : "#fff"} />
          <text x="83" y="39" fontSize="17" fontWeight="600" fill={i === 1 ? "#fff" : "#0f1f3d"} textAnchor="middle">{time}</text>
        </g>
      ))}
    </svg>
  );
}

/** Bảng điểm giữ chỗ, cố ý không có tên hay điểm số. */
export function ScoreReportArt({ className = "", tone = 0 }: ArtProps & { tone?: number }) {
  const [bg, accent] = [["#dbe9ff", "#2563eb"], ["#d9f3e5", "#12814a"], ["#ffe6d1", "#e0561b"], ["#e4e9f7", "#0a3d8f"]][tone % 4];
  return (
    <svg viewBox="0 0 360 260" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="360" height="260" fill={bg} />
      <circle cx="320" cy="30" r="90" fill="#fff" opacity=".35" />
      <g transform="rotate(-4 180 130)">
        <rect x="66" y="26" width="228" height="240" rx="12" fill="#fff" />
        <rect x="66" y="26" width="228" height="12" rx="6" fill={accent} />
        <Bar x={92} y={58} w={120} h={12} c="#0f1f3d" />
        <Bar x={92} y={80} w={80} h={8} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Bar x={92} y={112 + i * 26} w={176} h={10} c="#e8eff9" />
            <Bar x={92} y={112 + i * 26} w={[150, 126, 164][i]} h={10} c={accent} />
          </g>
        ))}
        <circle cx="250" cy="78" r="19" fill="#ffd766" />
        <path d="M242 78l6 6 11-12" stroke="#7a4b00" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  );
}

export function CertificateArt({ className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 320 236" className={className} aria-hidden="true" style={FONT}>
      <rect width="320" height="220" rx="20" fill="#fff" />
      <rect x="13" y="13" width="294" height="194" rx="12" fill="none" stroke="#a9c9ff" strokeWidth="3" />
      <path d="M13 160c70-34 120 26 294-20v55a12 12 0 01-12 12H25a12 12 0 01-12-12z" fill="#dbe9ff" />
      <text x="160" y="62" fontSize="21" fontWeight="700" fill="#0a3d8f" textAnchor="middle" letterSpacing="2">CHỨNG CHỈ</text>
      <Bar x={84} y={82} w={152} h={10} c="#0f1f3d" />
      <Bar x={106} y={104} w={108} h={8} c="#b9cdec" />
      <Bar x={36} y={176} w={80} h={7} c="#8fb4f5" />
      <path d="M232 178l-8 54 26-15 26 15-8-54z" fill="#e0561b" />
      <circle cx="250" cy="166" r="29" fill="#ffd766" />
      <circle cx="250" cy="166" r="20" fill="#f0a010" />
      <path d="M241 166l7 7 12-14" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

export function DeviceArt({ className = "" }: ArtProps) {
  return (
    <div className={`relative ${className}`}>
      <div className="ml-[9%] w-[91%]">
        <div className="overflow-hidden rounded-t-[1.1rem] border-[0.55rem] border-b-0 border-[#10192c] bg-[#10192c]">
          <ScoreScreen className="block w-full rounded-t-md" />
        </div>
        <div className="relative -mx-[5%] h-4 rounded-b-[1rem] bg-linear-to-b from-[#dfe6f0] to-[#9fabbd] shadow-float lg:h-5">
          <div className="absolute left-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-md bg-[#8c99ad]" />
        </div>
      </div>
      <div className="absolute -bottom-3 left-0 w-[23%] overflow-hidden rounded-[1.1rem] border-4 border-[#10192c] bg-white shadow-float lg:border-[0.4rem]">
        <svg viewBox="0 0 160 320" className="block w-full" aria-hidden="true" style={FONT}>
          <rect width="160" height="320" fill="#f4f8fd" />
          <path d="M0 0h160v116c-50 22-110 22-160 0z" fill="#2563eb" />
          <rect x="54" y="8" width="52" height="11" rx="5.500" fill="#10192c" />
          <text x="80" y="52" fontSize="15" fontWeight="700" fill="#fff" textAnchor="middle">Luyện thi</text>
          <circle cx="80" cy="104" r="33" fill="#fff" />
          <path d="M64 104l11 11 22-24" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(14 ${154 + i * 50})`}>
              <rect width="132" height="42" rx="12" fill="#fff" />
              <rect x="9" y="9" width="24" height="24" rx="7" fill={["#22a35d", "#2563eb", "#e0561b"][i]} />
              <Bar x={42} y={11} w={76} h={8} c="#8fa6cb" />
              <Bar x={42} y={25} w={50} h={6} />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

const COVERS = {
  sheet: { bg: "from-[#0f7a48] to-[#5bd69a]", icon: "target" },
  document: { bg: "from-[#0a3d8f] to-[#5ea1ff]", icon: "file" },
  slides: { bg: "from-[#c4430f] to-[#ffb16b]", icon: "video" },
  certificate: { bg: "from-[#0a2a6b] to-[#3b82f6]", icon: "award" },
  calendar: { bg: "from-[#1746b0] to-[#7cc4ff]", icon: "calendar" },
  delivery: { bg: "from-[#0b5f7a] to-[#58c7de]", icon: "truck" },
} as const;

/** Ảnh bìa bài viết. */
export function NewsCover({ cover, className = "" }: { cover: keyof typeof COVERS; className?: string }) {
  const { bg, icon } = COVERS[cover];
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-linear-to-br text-white ${bg} ${className}`}>
      <div className="absolute -right-[12%] -top-[35%] aspect-square w-[70%] rounded-full bg-white/12" />
      <div className="absolute -bottom-[55%] -left-[15%] aspect-square w-[75%] rounded-full bg-white/10" />
      <div className="absolute inset-y-[16%] right-[8%] flex aspect-square items-center justify-center rounded-[24%] bg-white/18 shadow-[inset_0_1px_0_rgb(255_255_255/0.5)]">
        <Icon name={icon} className="size-[52%]" />
      </div>
    </div>
  );
}
