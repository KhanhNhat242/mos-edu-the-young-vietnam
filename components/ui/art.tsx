import { BIZ } from "@/lib/business";
import { formatVnd } from "@/lib/format";
import type { AppKind } from "@/lib/types";

/** Hình minh họa tự vẽ cho dự án. Thay bằng ảnh thật khi Trung tâm gửi tư liệu (Q13). */

type ArtProps = { className?: string };
const FONT = { fontFamily: "inherit" } as const;

const APP = { excel: "#15803d", word: "#2563eb", powerpoint: "#d9480f" };

/** Biểu tượng riêng cho bảng tính, văn bản, trình chiếu (không dùng logo Microsoft). */
export function AppTile({ app, className = "size-12" }: { app: AppKind; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="10" fill={APP[app]} />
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
  return (
    <svg viewBox="0 0 200 210" className={className} aria-hidden="true">
      <ellipse cx="100" cy="200" rx="54" ry="7" fill="#061a4a" opacity=".22" />
      <path d={waving ? "M151 116c18-2 28-20 26-41" : "M151 122c16 6 24 20 22 36"} stroke="#0a3d8f" strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx={waving ? 177 : 173} cy={waving ? 71 : 161} r="11" fill="#ffd766" />
      <path d="M49 124c-16 4-25 17-24 33" stroke="#0a3d8f" strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx="25" cy="160" r="11" fill="#ffd766" />
      <path d="M78 182v14M122 182v14" stroke="#0a3d8f" strokeWidth="12" strokeLinecap="round" />
      <path d="M46 62a18 18 0 0118-18h58l32 31v93a18 18 0 01-18 18H64a18 18 0 01-18-18z" fill="#d5e5ff" />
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
      <path d="M100 6l58 24-58 24-58-24z" fill="#2563eb" />
      <path d="M70 41v14c14 9 46 9 60 0V41l-30 13z" fill="#0a2f73" />
      <path d="M158 30v25" stroke="#ffd766" strokeWidth="4" strokeLinecap="round" />
      <circle cx="158" cy="59" r="6" fill="#ffd766" />
    </svg>
  );
}

const Bar = ({ x, y, w, h = 8, c = "#dbe6f7" }: { x: number; y: number; w: number; h?: number; c?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />
);

/** Bảng tính mẫu: số liệu tự đặt nhưng cộng đúng, để hình đọc được như một bài làm thật. */
const SHEET = [
  ["Mặt hàng", "Số lượng", "Đơn giá", "Thành tiền"],
  ["Bút bi", "120", "4.000", "480.000"],
  ["Vở kẻ ngang", "80", "12.000", "960.000"],
  ["Thước kẻ", "45", "6.000", "270.000"],
  ["Kẹp giấy", "60", "9.000", "540.000"],
  ["Tổng", "", "", "2.250.000"],
];
const CHECKS = [
  ["Nhập đúng hàm SUM", "Ô D6"],
  ["Chọn đúng vùng dữ liệu", "D2:D5"],
  ["Chèn biểu đồ cột", "Từ cột Thành tiền"],
  ["Đặt tiêu đề biểu đồ", "Biểu đồ chưa có tiêu đề"],
];
const COLS = [44, 156, 226, 296, 384];

/** Màn hình phần mềm: bài làm bên trái, kết quả chấm từng thao tác bên phải. */
export function ScoreScreen({ className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 640 420" className={className} role="img" aria-label="Hình minh họa màn hình chấm vi điểm" style={FONT}>
      <rect width="640" height="420" fill="#fff" />
      <rect width="640" height="40" fill="#15803d" />
      <text x="18" y="26" fontSize="15" fontWeight="700" fill="#fff">Bài luyện Excel</text>
      <text x="622" y="26" fontSize="13" fontWeight="600" fill="#fff" textAnchor="end">Đã nộp bài</text>
      <path d="M0 72h384M66 40v32" stroke="#d5dfed" />
      <text x="18" y="61" fontSize="13" fontWeight="600" fill="#0f1f3d">D6</text>
      <text x="80" y="61" fontSize="13" fill="#0f1f3d">=SUM(D2:D5)</text>
      <rect y="72" width="384" height="22" fill="#eef2f8" />
      <rect y="72" width="44" height="178" fill="#eef2f8" />
      {["A", "B", "C", "D"].map((name, i) => <text key={name} x={(COLS[i] + COLS[i + 1]) / 2} y="87" fontSize="12" fontWeight={i === 3 ? 700 : 400} fill={i === 3 ? "#15803d" : "#4d5d7a"} textAnchor="middle">{name}</text>)}
      <path d={`M0 94h384${SHEET.map((_, r) => `M0 ${120 + r * 26}h384`).join("")}${COLS.map((x) => `M${x} 72v178`).join("")}`} stroke="#d5dfed" fill="none" />
      {SHEET.map((row, r) => (
        <g key={row[0]} fontSize="12.500" fill="#0f1f3d">
          <text x="22" y={111 + r * 26} fill="#4d5d7a" textAnchor="middle">{r + 1}</text>
          {row.map((cell, c) => <text key={c} x={c ? COLS[c + 1] - 7 : 51} y={111 + r * 26} fontWeight={r === 0 || r === 5 ? 700 : 400} textAnchor={c ? "end" : "start"}>{cell}</text>)}
        </g>
      ))}
      <rect x="296" y="224" width="88" height="26" fill="none" stroke="#15803d" strokeWidth="2.500" />
      <path d="M44 384h322" stroke="#8b9ab3" />
      {[480, 960, 270, 540].map((value, i) => (
        <g key={value}>
          <rect x={66 + i * 80} y={384 - value * 0.1} width="40" height={value * 0.1} fill="#2563eb" />
          <text x={86 + i * 80} y={378 - value * 0.1} fontSize="11.500" fill="#4d5d7a" textAnchor="middle">{value}</text>
          <text x={86 + i * 80} y="402" fontSize="12" fill="#0f1f3d" textAnchor="middle">{["Bút bi", "Vở", "Thước", "Kẹp giấy"][i]}</text>
        </g>
      ))}
      <rect x="384" y="40" width="256" height="380" fill="#f4f8fd" />
      <path d="M384 40v380" stroke="#d5dfed" />
      <text x="406" y="74" fontSize="16" fontWeight="700" fill="#0f1f3d">Kết quả vi điểm</text>
      <text x="406" y="120" fontSize="36" fontWeight="700" fill="#0a3d8f">3/4</text>
      <text x="480" y="118" fontSize="14" fill="#4d5d7a">thao tác đúng</text>
      {CHECKS.map(([name, note], i) => (
        <g key={name} transform={`translate(406 ${142 + i * 66})`}>
          <path d="M0 0h216" stroke="#d5dfed" />
          <path d={i === 3 ? "M3 21l11 11M14 21l-11 11" : "M1 27l5.500 5.500 10-12"} stroke={i === 3 ? "#b91c1c" : "#15803d"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="30" y="28" fontSize="14.500" fontWeight="600" fill="#0f1f3d">{name}</text>
          <text x="30" y="48" fontSize="13" fill={i === 3 ? "#b91c1c" : "#4d5d7a"}>{note}</text>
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
      <rect x="16" y="24" width="528" height="400" rx="12" fill="#fff" />
      <rect x="34" y="42" width="348" height="252" rx="6" fill="#dbe9ff" />
      <rect x="58" y="66" width="176" height="128" rx="4" fill="#fff" />
      <text x="74" y="94" fontSize="15" fontWeight="700" fill="#0f1f3d">Hàm tính tổng</text>
      <path d="M74 106h144" stroke="#d5dfed" strokeWidth="1.500" />
      <text x="74" y="132" fontSize="15" fontWeight="600" fill="#15803d">=SUM(D2:D5)</text>
      <text x="74" y="156" fontSize="13" fill="#4d5d7a">Cộng cột Thành tiền</text>
      <text x="74" y="177" fontSize="13" fill="#4d5d7a">từ ô D2 đến ô D5</text>
      {person(294, 206, 1.18, "#2563eb", "#3a2418")}
      <rect x="50" y="250" width="104" height="30" rx="5" fill="#0f1f3d" />
      <text x="102" y="270" fontSize="14" fontWeight="600" fill="#fff" textAnchor="middle">Giáo viên</text>
      {[
        ["#e6edf8", "#c2410c", "#1d1a2b"],
        ["#dbe6f7", "#15803d", "#4a2c17"],
        ["#cfddf3", "#0a3d8f", "#1d1a2b"],
      ].map(([bg, shirt, hair], i) => (
        <g key={bg}>
          <svg x="398" y={42 + i * 86} width="128" height="80" viewBox="0 0 128 80">
            <rect width="128" height="80" rx="6" fill={bg} />
            {person(64, 40, 0.62, shirt, hair)}
          </svg>
        </g>
      ))}
      <g transform="translate(34 312)">
        <rect width="492" height="94" rx="6" fill="#f4f8fd" />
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

/** Trang tài liệu ôn tập đặt trên các trang của hai môn còn lại. */
export function PapersArt({ className = "" }: ArtProps) {
  const tasks = ["Tính tổng cột Thành tiền", "Định dạng số có dấu phân cách", "Chèn biểu đồ cột từ D2:D5", "Đặt tiêu đề cho biểu đồ"];
  return (
    <svg viewBox="0 0 560 460" className={className} role="img" aria-label="Hình minh họa bộ tài liệu ôn tập" style={FONT}>
      {[["Word", "#2563eb", 60], ["PowerPoint", "#c2410c", 100]].map(([name, color, x], i) => (
        <g key={name} transform={`translate(${x} ${30 + i * 26})`}>
          <rect width="320" height="374" fill="#fff" stroke="#a9c3ea" strokeWidth="1.500" />
          <rect width="320" height="26" fill={color as string} />
          <text x="14" y="18.500" fontSize="14" fontWeight="700" fill="#fff">{name}</text>
        </g>
      ))}
      <g transform="translate(140 82)">
        <rect width="340" height="360" fill="#fff" stroke="#a9c3ea" strokeWidth="1.500" />
        <rect width="340" height="58" fill="#15803d" />
        <text x="24" y="37" fontSize="20" fontWeight="700" fill="#fff">Tài liệu ôn tập Excel</text>
        <text x="24" y="92" fontSize="15" fill="#4d5d7a">Các thao tác cần luyện</text>
        {tasks.map((task, i) => (
          <g key={task} transform={`translate(24 ${110 + i * 58})`}>
            <path d="M0 0h292" stroke="#d5dfed" strokeWidth="1.500" />
            <rect y="19" width="20" height="20" rx="3" fill="none" stroke="#4d5d7a" strokeWidth="1.800" />
            {i < 3 && <path d="M4.500 29l4.500 4.500 8-10" stroke="#15803d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />}
            <text x="34" y="34.500" fontSize="16" fontWeight="500" fill="#0f1f3d">{task}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Đặt cọc rồi được trừ vào lệ phí thi. */
export function DepositArt({ className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 560 420" className={className} role="img" aria-label="Hình minh họa lớp học miễn phí, chỉ đặt cọc" style={FONT}>
      <rect x="40" y="34" width="480" height="352" rx="12" fill="#fff" />
      <text x="72" y="84" fontSize="19" fontWeight="700" fill="#0f1f3d">Đăng ký lớp Excel Specialist</text>
      {[
        ["Học phí", "0đ", "#15803d"],
        ["Phí cọc mỗi môn", formatVnd(BIZ.depositPerCourse), "#0f1f3d"],
      ].map(([label, value, color], i) => (
        <g key={label} transform={`translate(72 ${112 + i * 66})`}>
          <rect width="416" height="54" rx="6" fill="#f4f8fd" />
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
      <rect x="40" y="34" width="480" height="352" rx="12" fill="#fff" />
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
      <rect x="72" y="300" width="416" height="58" rx="6" fill="#e8f8ee" />
      <text x="280" y="335" fontSize="16" fontWeight="600" fill="#15803d" textAnchor="middle">Học lại hoặc thi mà không nộp thêm cọc</text>
    </svg>
  );
}

/** Tự chọn ca thi. */
export function CalendarArt({ className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 560 420" className={className} role="img" aria-label="Hình minh họa chọn ngày và giờ thi" style={FONT}>
      <rect x="40" y="34" width="300" height="352" rx="12" fill="#fff" />
      <path d="M40 46a12 12 0 0112-12h276a12 12 0 0112 12v52H40z" fill="#0a3d8f" />
      <text x="190" y="75" fontSize="19" fontWeight="700" fill="#fff" textAnchor="middle">Chọn ngày thi</text>
      {Array.from({ length: 30 }, (_, i) => {
        const x = 62 + (i % 6) * 44;
        const y = 116 + Math.floor(i / 6) * 50;
        const on = i === 15;
        const open = [4, 8, 15, 20, 25].includes(i);
        return (
          <g key={i}>
            <rect x={x} y={y} width="36" height="38" rx="4" fill={on ? "#2563eb" : open ? "#dbe9ff" : "#f4f8fd"} />
            <text x={x + 18} y={y + 25} fontSize="14" fontWeight={open ? 700 : 400} fill={on ? "#fff" : open ? "#0a3d8f" : "#7d8ba5"} textAnchor="middle">{i + 1}</text>
          </g>
        );
      })}
      {["07:45 - 09:30", "09:30 - 11:00", "14:00 - 15:30"].map((time, i) => (
        <g key={time} transform={`translate(360 ${88 + i * 84})`}>
          <rect width="166" height="66" rx="8" fill={i === 1 ? "#2563eb" : "#fff"} />
          <text x="83" y="39" fontSize="17" fontWeight="600" fill={i === 1 ? "#fff" : "#0f1f3d"} textAnchor="middle">{time}</text>
        </g>
      ))}
    </svg>
  );
}

/** Bảng điểm giữ chỗ, cố ý để trống tên và điểm số. */
export function ScoreReportArt({ className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 360 270" className={className} aria-hidden="true" preserveAspectRatio="xMidYMin slice" style={FONT}>
      <rect width="360" height="270" fill="#dbe6f7" />
      <rect x="46" y="24" width="268" height="260" fill="#fff" stroke="#a9c3ea" />
      <text x="66" y="56" fontSize="16" fontWeight="700" fill="#0a3d8f">Bảng điểm MOS</text>
      <path d="M66 70h228" stroke="#0a3d8f" strokeWidth="2" />
      {["Họ và tên", "Môn thi", "Ngày thi", "Điểm"].map((label, i) => (
        <g key={label}>
          <text x="66" y={98 + i * 32} fontSize="13" fill="#4d5d7a">{label}</text>
          <path d={`M150 ${101 + i * 32}h144`} stroke="#a9b8d0" strokeDasharray="2 3" />
        </g>
      ))}
    </svg>
  );
}

export function CertificateArt({ className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 320 236" className={className} aria-hidden="true" style={FONT}>
      <rect width="320" height="220" rx="4" fill="#fff" />
      <rect x="13" y="13" width="294" height="194" fill="none" stroke="#0a3d8f" strokeWidth="2" />
      <text x="160" y="62" fontSize="21" fontWeight="700" fill="#0a3d8f" textAnchor="middle">Chứng chỉ</text>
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
        <div className="relative -mx-[5%] h-4 rounded-b-[1rem] bg-[#c3ccd9] lg:h-5">
          <div className="absolute left-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-md bg-[#8c99ad]" />
        </div>
      </div>
      <div className="absolute -bottom-3 left-0 w-[23%] overflow-hidden rounded-[1.1rem] border-4 border-[#10192c] bg-white lg:border-[0.4rem]">
        <svg viewBox="0 0 160 320" className="block w-full" aria-hidden="true" style={FONT}>
          <rect width="160" height="320" fill="#fff" />
          <rect width="160" height="58" fill="#15803d" />
          <rect x="54" y="8" width="52" height="11" rx="5.500" fill="#10192c" />
          <text x="14" y="45" fontSize="14" fontWeight="700" fill="#fff">Kết quả vi điểm</text>
          <text x="14" y="102" fontSize="33" fontWeight="700" fill="#0a3d8f">3/4</text>
          <text x="14" y="124" fontSize="13" fill="#4d5d7a">thao tác đúng</text>
          {["Hàm SUM", "Vùng dữ liệu", "Biểu đồ cột", "Tiêu đề"].map((name, i) => (
            <g key={name} transform={`translate(14 ${140 + i * 42})`}>
              <path d="M0 0h132" stroke="#d5dfed" />
              <path d={i === 3 ? "M2 16l10 10M12 16l-10 10" : "M1 21l4.500 4.500 8-9.500"} stroke={i === 3 ? "#b91c1c" : "#15803d"} strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <text x="26" y="26" fontSize="13.500" fontWeight="500" fill="#0f1f3d">{name}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
