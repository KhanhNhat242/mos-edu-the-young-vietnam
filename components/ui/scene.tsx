import type { ReactNode } from "react";

/**
 * Hình nhỏ vẽ riêng cho từng việc trong hành trình học và thi MOS.
 * Mỗi hình cho thấy đúng thứ học viên sẽ gặp, không dùng icon chung chung. Thay bằng ảnh thật khi có tư liệu (Q13).
 */

const INK = "#0f1f3d";
const BRAND = "#0a3d8f";
const BRIGHT = "#2563eb";
const SOFT = "#a9c3ea";
const EDGE = "#8fadd9";
const GREEN = "#15803d";
const AMBER = "#ffc93d";

const Tick = ({ x, y }: { x: number; y: number }) => <path d={`M${x} ${y}l3.500 3.500 6.500-7.500`} stroke={GREEN} strokeWidth="2.800" fill="none" strokeLinecap="round" strokeLinejoin="round" />;
const Line = ({ x, y, w, c = SOFT }: { x: number; y: number; w: number; c?: string }) => <path d={`M${x} ${y}h${w}`} stroke={c} strokeWidth="2.500" />;

const APPS = [["X", GREEN, 8, 40], ["W", BRIGHT, 42, 24], ["P", "#c2410c", 76, 40]] as const;
const QR = "M0 0h7v7h-7zM2 2v3h3v-3zM12 0h7v7h-7zM14 2v3h3v-3zM0 12h7v7h-7zM2 14v3h3v-3zM9 1h1v3h-1zM9 6h2v2h-2zM1 9h3v1h-3zM6 9h2v2h-2zM12 9h2v1h-2zM16 9h3v2h-3zM9 12h2v3h-2zM13 12h2v2h-2zM17 13h2v2h-2zM12 16h3v3h-3zM9 17h2v2h-2zM17 17h2v2h-2z";

const SCENES = {
  /** Phiếu học phí 0đ */
  free: (
    <>
      <path d="M24 12h72v94l-9-6-9 6-9-6-9 6-9-6-9 6-9-6-9 6z" fill="#fff" stroke={EDGE} strokeWidth="1.500" />
      <text x="34" y="33" fontSize="11" fontWeight="600" fill={INK}>Học phí</text>
      <text x="34" y="66" fontSize="31" fontWeight="700" fill={GREEN}>0đ</text>
      <Line x={34} y={78} w={52} /><Line x={34} y={87} w={34} />
    </>
  ),
  /** Kết quả chấm từng thao tác */
  score: (
    <>
      <rect x="10" y="16" width="100" height="88" rx="5" fill="#fff" stroke={EDGE} strokeWidth="1.500" />
      {["Hàm SUM", "Vùng chọn", "Biểu đồ"].map((text, i) => (
        <g key={text}>
          {i > 0 && <path d={`M10 ${16 + i * 29.300}h100`} stroke="#d5e1f3" strokeWidth="1.500" />}
          {i < 2 ? <Tick x={20} y={31 + i * 29.300} /> : <path d="M21 85l8 8M29 85l-8 8" stroke="#b91c1c" strokeWidth="2.800" strokeLinecap="round" />}
          <text x="40" y={34.500 + i * 29.300} fontSize="11.500" fontWeight="600" fill={INK}>{text}</text>
        </g>
      ))}
    </>
  ),
  /** Tập tài liệu ôn */
  papers: (
    <>
      <path d="M36 10h64v88H36z" fill={SOFT} />
      <path d="M20 20h50l16 16v74H20z" fill="#fff" stroke={EDGE} strokeWidth="1.500" />
      <path d="M70 20v16h16z" fill="#d5e1f3" stroke={EDGE} strokeWidth="1.500" strokeLinejoin="round" />
      <text x="29" y="48" fontSize="11" fontWeight="700" fill={BRAND}>Ôn MOS</text>
      {[60, 73, 86].map((y, i) => <g key={y}><Tick x={29} y={y} /><Line x={46} y={y} w={[30, 24, 28][i]} /></g>)}
      <Line x={29} y={100} w={40} />
    </>
  ),
  /** Bản ghi buổi học */
  record: (
    <>
      <rect x="8" y="22" width="104" height="76" rx="5" fill={INK} />
      <rect x="15" y="29" width="90" height="50" fill="#fff" />
      <text x="21" y="44" fontSize="9.500" fontWeight="600" fill={INK}>=SUM(D2:D5)</text>
      <Line x={21} y={54} w={34} /><Line x={21} y={63} w={26} />
      <circle cx="88" cy="58" r="7" fill="#f0b48f" /><path d="M75 79c0-9 5-13 13-13s13 4 13 13z" fill={BRIGHT} />
      <path d="M17 84.500v8l7-4z" fill="#fff" />
      <path d="M31 88.500h72" stroke="#5b6b88" strokeWidth="3" /><path d="M31 88.500h42" stroke="#ef4444" strokeWidth="3" />
    </>
  ),
  /** Ba môn thi */
  apps: (
    <>
      {APPS.map(([letter, color, x, y]) => (
        <g key={letter} transform={`translate(${x} ${y})`}>
          <path d="M0 0h25l11 11v41H0z" fill="#fff" stroke={EDGE} strokeWidth="1.500" strokeLinejoin="round" />
          <path d="M25 0v11h11z" fill="#d5e1f3" stroke={EDGE} strokeWidth="1.500" strokeLinejoin="round" />
          <rect y="20" width="36" height="22" fill={color} />
          <text x="18" y="37" fontSize="17" fontWeight="700" fill="#fff" textAnchor="middle">{letter}</text>
        </g>
      ))}
    </>
  ),
  /** Mã thanh toán giả, không quét được */
  qr: (
    <>
      <rect x="18" y="10" width="84" height="100" rx="5" fill="#fff" stroke={EDGE} strokeWidth="1.500" />
      <path d={QR} transform="translate(29 19) scale(3.260)" fill={INK} fillRule="evenodd" />
      <text x="60" y="101" fontSize="12.500" fontWeight="700" fill="#b91c1c" textAnchor="middle">DEMO</text>
    </>
  ),
  /** Buổi học trực tuyến */
  lesson: (
    <>
      <rect x="6" y="18" width="108" height="72" rx="5" fill={INK} />
      <rect x="12" y="24" width="96" height="60" fill="#fff" />
      <rect x="12" y="24" width="62" height="60" fill="#dbe9ff" />
      <circle cx="43" cy="49" r="10" fill="#f0b48f" /><path d="M32 47c0-9 5-13 11-13s11 4 11 13c-4-5-8-6-11-6s-7 1-11 6z" fill="#3a2418" />
      <path d="M24 84c0-15 7-22 19-22s19 7 19 22z" fill={BRIGHT} />
      <circle cx="91" cy="35" r="5" fill="#e3a27c" /><path d="M81 52c0-7 4-10 10-10s10 3 10 10z" fill={GREEN} />
      <path d="M74 54h34" stroke="#d5e1f3" strokeWidth="2" />
      <circle cx="91" cy="65" r="5" fill="#f0b48f" /><path d="M81 84c0-9 4-12 10-12s10 3 10 12z" fill={BRAND} />
      <path d="M44 102h32M60 90v12" stroke={INK} strokeWidth="5" />
    </>
  ),
  /** Tờ lịch có ngày đã chọn */
  calendar: (
    <>
      <rect x="14" y="16" width="92" height="92" rx="5" fill="#fff" stroke={EDGE} strokeWidth="1.500" />
      <path d="M14 21a5 5 0 015-5h82a5 5 0 015 5v17H14z" fill={BRAND} />
      <text x="60" y="31.500" fontSize="11.500" fontWeight="700" fill="#fff" textAnchor="middle">Chọn ngày</text>
      <rect x="60.500" y="65.500" width="18" height="17" rx="3" fill={AMBER} />
      {[11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22].map((day, i) => (
        <text key={day} x={27 + (i % 4) * 21.500} y={i === 6 ? 78 : 56.500 + Math.floor(i / 4) * 21.500} fontSize="11.500" fontWeight={i === 6 ? 700 : 500} fill={INK} textAnchor="middle">{day}</text>
      ))}
    </>
  ),
  /** Chứng chỉ bản cứng */
  certificate: (
    <>
      <rect x="6" y="22" width="108" height="78" fill="#fff" stroke={EDGE} strokeWidth="1.500" />
      <rect x="11" y="27" width="98" height="68" fill="none" stroke={BRAND} strokeWidth="1.500" />
      <text x="60" y="45" fontSize="12" fontWeight="700" fill={BRAND} textAnchor="middle">Chứng chỉ</text>
      <Line x={32} y={56} w={56} c={INK} /><Line x={40} y={65} w={40} /><Line x={20} y={86} w={28} />
      <path d="M88 82l-5 24 9-5 9 5-5-24z" fill="#c2410c" /><circle cx="92" cy="80" r="11" fill={AMBER} /><circle cx="92" cy="80" r="7" fill="none" stroke="#a16207" strokeWidth="1.500" />
    </>
  ),
  /** Phong bì chuyển phát có chứng chỉ bên trong */
  parcel: (
    <>
      <path d="M22 18h76v50H22z" fill="#fff" stroke={EDGE} strokeWidth="1.500" />
      <text x="60" y="35" fontSize="11" fontWeight="700" fill={BRAND} textAnchor="middle">Chứng chỉ</text>
      <Line x={38} y={43} w={44} />
      <path d="M8 46l52 30 52-30v60H8z" fill="#e8b980" /><path d="M8 106l40-37M112 106L72 69" stroke="#b98343" strokeWidth="1.500" />
      <path d="M8 46l52 30 52-30" stroke="#b98343" strokeWidth="1.500" fill="none" />
      <rect x="68" y="86" width="36" height="14" fill="#fff" /><Line x={72} y={91} w={26} c={INK} /><Line x={72} y={96} w={18} />
    </>
  ),
  /** Bảng tính có ô đang chọn */
  sheet: (
    <>
      <rect x="6" y="18" width="108" height="86" fill="#fff" stroke={EDGE} strokeWidth="1.500" />
      <path d="M6 18h108v16H6z" fill={GREEN} />
      <text x="12" y="29.500" fontSize="9.500" fontWeight="600" fill="#fff">=SUM(C2:C4)</text>
      <path d="M6 51.500h108M6 69h108M6 86.500h108M44 34v70M76 34v70" stroke="#c4d4ec" strokeWidth="1.200" />
      {[["Vở", "80", "960"], ["Bút", "120", "480"], ["Kẹp", "60", "540"], ["Tổng", "", "1.980"]].map((row, r) => row.map((cell, c) => (
        <text key={`${r}${c}`} x={[11, 71, 110][c]} y={46.500 + r * 17.500} fontSize="9.500" fontWeight={r === 3 ? 700 : 500} fill={INK} textAnchor={c ? "end" : "start"}>{cell}</text>
      )))}
      <rect x="76" y="86.500" width="38" height="17.500" fill="none" stroke={BRIGHT} strokeWidth="2.500" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type SceneKind = keyof typeof SCENES;

export function Scene({ kind, className = "" }: { kind: SceneKind; className?: string }) {
  return <svg viewBox="0 0 120 120" className={className} aria-hidden="true" style={{ fontFamily: "inherit" }}>{SCENES[kind]}</svg>;
}

const COVERS = {
  sheet: { bg: "bg-[#d9eee1]", scene: "sheet" },
  document: { bg: "bg-mist", scene: "papers" },
  slides: { bg: "bg-brand", scene: "record" },
  certificate: { bg: "bg-[#fbe7c0]", scene: "certificate" },
  calendar: { bg: "bg-bright", scene: "calendar" },
  delivery: { bg: "bg-mist", scene: "parcel" },
} as const;

/** Ảnh bìa bài viết: màu phẳng và một hình đúng chủ đề. `raised` đặt hình lên nửa trên khi chữ nằm đè phía dưới. */
export function NewsCover({ cover, raised, className = "" }: { cover: keyof typeof COVERS; raised?: boolean; className?: string }) {
  const { bg, scene } = COVERS[cover];
  return (
    <div aria-hidden="true" className={`relative overflow-hidden ${bg} ${className}`}>
      <Scene kind={scene} className={`absolute inset-x-0 mx-auto ${raised ? "top-[4%] h-[43%]" : "top-[7%] h-[86%]"}`} />
    </div>
  );
}
