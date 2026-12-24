import type { ExamSite, RegionId } from "@/lib/types";

export const regions: { id: RegionId; name: string }[] = [
  { id: "ha-noi", name: "IIG Hà Nội" },
  { id: "da-nang", name: "IIG Đà Nẵng" },
  { id: "ho-chi-minh", name: "IIG Hồ Chí Minh" },
];

const map = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

/** Hai địa điểm đầu lấy từ ví dụ trong Google Sheet; phần trong ngoặc vuông chờ Trung tâm cung cấp. */
export const examSites: ExamSite[] = [
  { id: "hn-1", region: "ha-noi", name: "Tầng 3 Trung Yên Plaza, 1 P. Trung Hòa, Yên Hòa, Hà Nội", mapUrl: map("Trung Yên Plaza, 1 Trung Hòa, Hà Nội") },
  { id: "hcm-1", region: "ho-chi-minh", name: "The Sun Avenue, TP. Hồ Chí Minh", mapUrl: map("The Sun Avenue, Hồ Chí Minh") },
  { id: "dn-1", region: "da-nang", name: "[Địa điểm thi tại Đà Nẵng]", mapUrl: "" },
];
