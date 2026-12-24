import { courses } from "@/data/courses";
import { examSites, regions } from "@/data/exam-sites";
import { newsPosts } from "@/data/news";
import { addDays } from "./format";
import type { Course, CourseId, ExamLanguage, ExamSession, ExamSite, IsoDate, OfficeVersion, RegionId } from "./types";

export { mosFaq } from "@/data/faq";
export { provinces, sampleOrganizations, sampleWards } from "@/data/provinces";
export * from "@/data/policies";

export const getCourses = (): Course[] => courses;
export const getRegions = () => regions;
export const getExamSites = (region?: RegionId): ExamSite[] =>
  region ? examSites.filter((site) => site.region === region) : examSites;

export function getCourse(id: CourseId): Course {
  const course = courses.find((item) => item.id === id);
  if (!course) throw new Error(`Không tìm thấy lớp ${id}`);
  return course;
}

export function getSite(id: string): ExamSite {
  const site = examSites.find((item) => item.id === id);
  if (!site) throw new Error(`Không tìm thấy địa điểm ${id}`);
  return site;
}

export const regionName = (id: RegionId) => regions.find((region) => region.id === id)?.name ?? "";

/** TẠM Q20: danh sách phiên bản và ngôn ngữ chờ khách xác nhận. */
export const examVersions: { value: OfficeVersion; label: string }[] = [
  { value: "2019", label: "Office 2019" },
  { value: "365", label: "Office 365" },
];
export const examLanguages: { value: ExamLanguage; label: string }[] = [
  { value: "en", label: "Tiếng Anh" },
  { value: "vi", label: "Tiếng Việt" },
];
export const languageLabel = (id: ExamLanguage) => (id === "en" ? "Tiếng Anh" : "Tiếng Việt");

/** VD "Excel Specialist - 2019 Tiếng Anh" */
export const examTitle = (exam: { courseId: CourseId; version: OfficeVersion; language: ExamLanguage }) =>
  `${getCourse(exam.courseId).name} - ${exam.version} ${languageLabel(exam.language)}`;

const SAMPLE_DAY_OFFSETS = [4, 7, 10, 14, 18, 23, 29, 36];
const SAMPLE_SLOTS = [
  ["07:45", "09:30"],
  ["09:30", "11:00"],
  ["14:00", "15:30"],
  ["15:30", "17:00"],
];

/** TẠM Q10: lịch thi mẫu, sinh quanh ngày hiện tại để demo luôn có ca sắp tới. */
export function getExamSessions(today: IsoDate): ExamSession[] {
  return examSites
    .flatMap((site, siteIndex) =>
      SAMPLE_DAY_OFFSETS.flatMap((offset, dayIndex) =>
        SAMPLE_SLOTS.filter((_, slot) => (slot + dayIndex + siteIndex) % 2 === 0).map(([startTime, endTime]) => {
          const date = addDays(today, offset + siteIndex);
          return { id: `${site.id}-${date}-${startTime}`, region: site.region, siteId: site.id, date, startTime, endTime };
        }),
      ),
    )
    .sort((a, b) => `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`));
}

export function filterSessions(
  sessions: ExamSession[],
  filter: { region?: RegionId; siteId?: string; from?: IsoDate; to?: IsoDate },
): ExamSession[] {
  return sessions.filter(
    (session) =>
      (!filter.region || session.region === filter.region) &&
      (!filter.siteId || session.siteId === filter.siteId) &&
      (!filter.from || session.date >= filter.from) &&
      (!filter.to || session.date <= filter.to),
  );
}

/** NEWS-03: mới nhất đến cũ nhất. */
export const getNews = () => [...newsPosts].sort((a, b) => b.date.localeCompare(a.date));
export const getNewsPost = (slug: string) => newsPosts.find((post) => post.slug === slug);
