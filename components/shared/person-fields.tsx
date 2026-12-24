"use client";

import { Checkbox, DatePicker, Form, Input, Radio, Select } from "antd";
import { Icon } from "@/components/ui/icon";
import { getRegions, sampleOrganizations } from "@/lib/catalog";
import { asText, emailRules, idNumberRules, phoneRules, required, requiredChoice, taxCodeRules } from "@/lib/form-rules";
import type { Profile } from "@/lib/types";

export type PersonField = keyof Profile;

export const PERSON_LABELS: Record<PersonField, string> = {
  fullName: "Họ và tên",
  gender: "Giới tính",
  birthDate: "Ngày tháng năm sinh",
  idNumber: "Số CCCD/Hộ chiếu",
  phone: "Số điện thoại",
  address: "Địa chỉ liên hệ",
  email: "Email",
  organization: "Công ty/Trường học",
  facebook: "Link Facebook",
};

const CONTROLS: Record<PersonField, { rules: ReturnType<typeof required>; control: React.ReactElement }> = {
  fullName: { rules: required("Vui lòng nhập họ và tên"), control: <Input autoComplete="name" placeholder="Đúng theo CCCD" /> },
  gender: { rules: requiredChoice("Vui lòng chọn giới tính"), control: <Radio.Group options={["Nam", "Nữ"]} /> },
  birthDate: { rules: requiredChoice("Vui lòng chọn ngày sinh"), control: <DatePicker format="DD/MM/YYYY" placeholder="dd/mm/yyyy" className="w-full" /> },
  idNumber: { rules: idNumberRules, control: <Input autoComplete="off" placeholder="Nhập số CCCD hoặc Hộ chiếu" /> },
  phone: { rules: phoneRules, control: <Input inputMode="tel" autoComplete="tel" placeholder="Nhập số điện thoại" /> },
  address: { rules: required("Vui lòng nhập địa chỉ liên hệ"), control: <Input autoComplete="street-address" placeholder="Nhập địa chỉ liên hệ" /> },
  email: { rules: emailRules, control: <Input inputMode="email" autoComplete="email" placeholder="Nhập địa chỉ email" /> },
  organization: { rules: requiredChoice("Vui lòng chọn công ty hoặc trường học"), control: <Select showSearch placeholder="Chọn trong danh sách" options={sampleOrganizations.map((value) => ({ value, label: value }))} /> },
  facebook: { rules: required("Vui lòng nhập link Facebook"), control: <Input inputMode="url" placeholder="facebook.com/tenban" /> },
};

function Locked({ label, value }: { label: string; value: string }) {
  return (
    <div className="mb-6">
      <p className="mb-2">{label}</p>
      <p className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-line bg-ice px-3 text-ink">
        <span className="min-w-0 break-words">{value}</span>
        <Icon name="lock" className="size-4 text-muted" />
      </p>
    </div>
  );
}

/** TẠM Q19: trường đã có trong Hồ sơ thì khóa, trường trống thì cho điền. */
export function PersonFields({ fields, profile }: { fields: PersonField[]; profile: Profile | null }) {
  return (
    <div className="grid gap-x-5 sm:grid-cols-2">
      {fields.map((name) => {
        const saved = profile?.[name];
        if (saved) return <Locked key={name} label={PERSON_LABELS[name]} value={saved} />;
        const { rules, control } = CONTROLS[name];
        return <Form.Item key={name} name={name} label={PERSON_LABELS[name]} rules={rules}>{control}</Form.Item>;
      })}
      <Form.Item name="region" label="Khu vực thi dự kiến" rules={requiredChoice("Vui lòng chọn khu vực thi")}>
        <Select placeholder="Chọn khu vực" options={getRegions().map((region) => ({ value: region.name, label: region.name }))} />
      </Form.Item>
    </div>
  );
}

/** Thông tin hiện ở cột tóm tắt, cập nhật ngay khi điền. */
export function personSummary(fields: PersonField[], profile: Profile | null, values: Record<string, unknown> | undefined) {
  return [
    ...fields.map((name) => ({ label: PERSON_LABELS[name], value: profile?.[name] || asText(values?.[name]) })),
    { label: "Khu vực thi dự kiến", value: asText(values?.region) },
  ];
}

/** INV-01 đến INV-03: chỉ hiện khi tick yêu cầu xuất hóa đơn. */
export function InvoiceFields() {
  const wants = Form.useWatch("wantsInvoice");
  const type = Form.useWatch("invoiceType") ?? "company";
  return (
    <div className="rounded-2xl border border-line bg-ice px-4 py-3 sm:px-5">
      <Form.Item name="wantsInvoice" valuePropName="checked" noStyle><Checkbox className="font-semibold">Yêu cầu xuất hóa đơn</Checkbox></Form.Item>
      {wants && (
        <div className="pop-in mt-4 border-t border-line pt-5">
          <Form.Item name="invoiceType" initialValue="company">
            <Radio.Group aria-label="Đối tượng xuất hóa đơn" options={[{ value: "company", label: "Doanh nghiệp" }, { value: "person", label: "Cá nhân" }]} />
          </Form.Item>
          <div key={type} className="pop-in grid gap-x-5 sm:grid-cols-2">
            {type === "company" ? (
              <>
                <Form.Item name="invoiceCompany" label="Tên đơn vị" rules={required("Vui lòng nhập tên đơn vị")}><Input autoComplete="organization" /></Form.Item>
                <Form.Item name="invoiceTax" label="Mã số thuế" rules={taxCodeRules}><Input inputMode="numeric" /></Form.Item>
                <Form.Item name="invoiceCompanyAddress" label="Địa chỉ doanh nghiệp" rules={required("Vui lòng nhập địa chỉ doanh nghiệp")}><Input /></Form.Item>
              </>
            ) : (
              <>
                <Form.Item name="invoiceName" label="Họ tên" rules={required("Vui lòng nhập họ tên")}><Input autoComplete="name" /></Form.Item>
                <Form.Item name="invoiceId" label="Số CCCD/Hộ chiếu" rules={idNumberRules}><Input autoComplete="off" /></Form.Item>
                <Form.Item name="invoiceAddress" label="Địa chỉ liên hệ" rules={required("Vui lòng nhập địa chỉ liên hệ")}><Input /></Form.Item>
              </>
            )}
            <Form.Item name="invoiceEmail" label="Email nhận hóa đơn" rules={emailRules}><Input inputMode="email" /></Form.Item>
          </div>
        </div>
      )}
    </div>
  );
}
