import { formatDateTime } from "./format";
import type { Payment } from "./types";

/** Font mặc định của PDF không có dấu tiếng Việt nên bản mẫu dùng chữ không dấu. */
const plain = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^\x20-\x7e]/g, "").replace(/([()\\])/g, "\\$1");

/** TẠM Q30: tạo một trang PDF mẫu có chữ DEMO ngay trên trình duyệt. */
export function buildDemoInvoicePdf(payment: Payment): string {
  const lines = [
    "HOA DON MAU - DEMO",
    `Ma don hang: ${payment.id}`,
    `Ngay thanh toan: ${formatDateTime(payment.paidAt)}`,
    `Noi dung: ${payment.content}`,
    `So tien: ${payment.amount} VND`,
    "Tai lieu nay khong co gia tri nhu hoa don that.",
  ];
  const text = lines.map((line, index) => `BT /F1 ${index ? 12 : 20} Tf 60 ${760 - index * 32} Td (${plain(line)}) Tj ET`).join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>",
    `<< /Length ${text.length} >>\nstream\n${text}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = objects.map((body, index) => {
    const offset = pdf.length;
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
    return offset;
  });
  const start = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  pdf += offsets.map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("");
  return `${pdf}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`;
}

export function downloadDemoInvoice(payment: Payment) {
  const url = URL.createObjectURL(new Blob([buildDemoInvoicePdf(payment)], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `hoa-don-demo-${payment.id}.pdf`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
