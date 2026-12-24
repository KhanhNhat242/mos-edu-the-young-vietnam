import type { Course } from "@/lib/types";

const SPECIALIST = "Cấp độ cơ bản cho người mới bắt đầu";
const EXPERT = "Cấp độ nâng cao";

/** Dữ liệu mẫu trong phiếu dev (REG-01). */
export const courses: Course[] = [
  { id: "excel-specialist", name: "Excel Specialist", app: "excel", subject: "Microsoft Excel", level: "Specialist", levelNote: SPECIALIST, weekdays: "Thứ 2, 4, 6", time: "18:30 - 20:00", startDate: "2026-12-14", endDate: "2026-12-18" },
  { id: "word-specialist", name: "Word Specialist", app: "word", subject: "Microsoft Word", level: "Specialist", levelNote: SPECIALIST, weekdays: "Thứ 2, 4, 6", time: "20:15 - 21:45", startDate: "2026-12-14", endDate: "2026-12-18" },
  { id: "powerpoint-specialist", name: "PowerPoint Specialist", app: "powerpoint", subject: "Microsoft PowerPoint", level: "Specialist", levelNote: SPECIALIST, weekdays: "Thứ 3, 5, 7", time: "18:30 - 20:00", startDate: "2026-12-15", endDate: "2026-12-19" },
  { id: "excel-expert", name: "Excel Expert", app: "excel", subject: "Microsoft Excel", level: "Expert", levelNote: EXPERT, weekdays: "Thứ 3, 5, 7", time: "20:15 - 21:45", startDate: "2026-12-15", endDate: "2026-12-19" },
  { id: "word-expert", name: "Word Expert", app: "word", subject: "Microsoft Word", level: "Expert", levelNote: EXPERT, weekdays: "Thứ 3, 5, 7", time: "20:15 - 21:45", startDate: "2026-12-15", endDate: "2026-12-19" },
];
