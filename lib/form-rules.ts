import type { Rule } from "antd/es/form";

export const required = (message: string): Rule[] => [{ required: true, whitespace: true, message }];
export const requiredChoice = (message: string): Rule[] => [{ required: true, message }];

export const phoneRules: Rule[] = [
  { required: true, message: "Vui lòng nhập số điện thoại" },
  { pattern: /^(0|\+84)\d{9}$/, message: "Số điện thoại cần đủ 10 chữ số, bắt đầu bằng 0" },
];

export const emailRules: Rule[] = [
  { required: true, message: "Vui lòng nhập email" },
  { type: "email", message: "Email chưa đúng định dạng, ví dụ ten@gmail.com" },
];

export const idNumberRules: Rule[] = [
  { required: true, message: "Vui lòng nhập số CCCD hoặc Hộ chiếu" },
  { pattern: /^(\d{12}|[A-Za-z]\d{7,8})$/, message: "CCCD gồm 12 chữ số, Hộ chiếu gồm 1 chữ cái và 7-8 chữ số" },
];

export const taxCodeRules: Rule[] = [
  { required: true, message: "Vui lòng nhập mã số thuế" },
  { pattern: /^\d{10}(-?\d{3})?$/, message: "Mã số thuế gồm 10 hoặc 13 chữ số" },
];

export const linkRules: Rule[] = [
  { required: true, message: "Vui lòng dán link bài viết hoặc video" },
  { type: "url", message: "Link cần bắt đầu bằng https://" },
];

/** Giá trị ô ngày của antd là đối tượng có hàm format. */
export function asText(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (value && typeof value === "object" && "format" in value && typeof value.format === "function") {
    return String(value.format("DD/MM/YYYY"));
  }
  return "";
}
