"use client";

import { Checkbox, Form, Input, Select } from "antd";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { RequireLogin } from "@/components/account/account-shell";
import { OrderPanel } from "@/components/shared/order-panel";
import { InvoiceFields } from "@/components/shared/person-fields";
import { BulletList, Card, Note, PageTitle } from "@/components/ui/bits";
import { Button } from "@/components/ui/button";
import { Dialog, DialogBody } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { useDialog } from "@/components/ui/use-dialog";
import { BIZ } from "@/lib/business";
import { getCourse, provinces, sampleWards, shippingNote } from "@/lib/catalog";
import { createOrder, saveShippingDraft, setChooseShipping, submitFreeShipping, useDemoStore, type ShippingDraft } from "@/lib/demo-store";
import { linkRules, phoneRules, required, requiredChoice } from "@/lib/form-rules";
import { formatDate, nw } from "@/lib/format";
import { shippingFee } from "@/lib/pricing";
import type { Certificate } from "@/lib/types";

type Values = ShippingDraft & { useProfile?: boolean; wantsInvoice?: boolean };

const certificateLabel = (item: Certificate) => `${getCourse(item.courseId).name} - ${formatDate(item.date)}`;

const receiver = (values: Values) => [
  { label: "Họ và tên", value: values.fullName ?? "" },
  { label: "Số điện thoại", value: values.phone ?? "" },
  { label: "Địa chỉ", value: [values.street, values.ward, values.province].filter(Boolean).join(", ") },
];

function FormInner({ mode }: { mode: "free" | "paid" }) {
  const free = mode === "free";
  const router = useRouter();
  const [form] = Form.useForm<Values>();
  const values = (Form.useWatch([], form) ?? {}) as Values;
  const { profile, certificates, shippingDraft } = useDemoStore();
  const requirement = useDialog();
  const done = useDialog();
  const arrived = certificates.filter((item) => item.status === "da-ve");
  const chosen = arrived.filter((item) => values.certificateIds?.includes(item.id));
  const fee = shippingFee(values.province);

  // CERT-10: trường giống nhau tự điền sang form kia mỗi lần mở lại trang.
  useEffect(() => {
    form.setFieldsValue(shippingDraft);
  }, [form, shippingDraft]);

  const fillFromProfile = (checked: boolean) => {
    if (!checked || !profile) return;
    // TẠM Q24: địa chỉ trong Hồ sơ là một dòng nên đưa vào ô Số nhà để bạn sửa lại.
    const patch = { fullName: profile.fullName, phone: profile.phone, street: profile.address };
    form.setFieldsValue(patch);
    saveShippingDraft(patch);
  };

  const submit = (data: Values) => {
    const ids = data.certificateIds ?? [];
    if (free) {
      submitFreeShipping(ids);
      saveShippingDraft({ certificateIds: [] });
      done.open(true);
      return;
    }
    const total = shippingFee(data.province);
    if (total === null) return;
    createOrder({
      kind: "chuyen-phat",
      lines: arrived.filter((item) => ids.includes(item.id)).map((item) => ({ title: certificateLabel(item), amount: 0 })),
      discounts: [], subtotal: total, total, wantsInvoice: !!data.wantsInvoice, certificateIds: ids, contact: receiver(data),
    });
    router.push("/thanh-toan/chuyen-phat");
  };

  const back = () => {
    setChooseShipping(true);
    router.push("/tai-khoan/chung-chi");
  };

  const minimum = free ? BIZ.freeShippingMinCertificates : 1;
  const fields = (
    <Card>
      <h2 className="mb-5 text-xl">Thông tin nhận chứng chỉ</h2>
      <Form.Item name="useProfile" valuePropName="checked"><Checkbox onChange={(event) => fillFromProfile(event.target.checked)}>{nw("Sử dụng thông tin cá nhân của tôi")}</Checkbox></Form.Item>
      <div className="grid gap-x-5 sm:grid-cols-2">
        <Form.Item name="fullName" label="Họ và tên người nhận" rules={required("Vui lòng nhập họ tên người nhận")}><Input autoComplete="name" /></Form.Item>
        <Form.Item name="phone" label="SĐT người nhận" rules={phoneRules}><Input inputMode="tel" autoComplete="tel" /></Form.Item>
        <Form.Item name="province" label="Tỉnh/Thành phố" rules={requiredChoice("Vui lòng chọn Tỉnh/Thành phố")}><Select showSearch placeholder="Chọn Tỉnh/Thành phố" options={provinces.map((value) => ({ value, label: value }))} /></Form.Item>
        <Form.Item name="ward" label="Phường/Xã" rules={requiredChoice("Vui lòng chọn Phường/Xã")}><Select showSearch placeholder="Chọn Phường/Xã" options={sampleWards.map((value) => ({ value, label: value }))} /></Form.Item>
      </div>
      <Form.Item name="street" label="Số nhà, Đường/Phố" rules={required("Vui lòng nhập số nhà, đường/phố")}><Input autoComplete="street-address" /></Form.Item>
      <Form.Item name="certificateIds" label="Chứng chỉ chọn chuyển phát" rules={[{ validator: (_, ids: string[] = []) => (ids.length >= minimum ? Promise.resolve() : Promise.reject(new Error(free ? "Bạn cần chọn tối thiểu 2 chứng chỉ" : "Bạn cần chọn ít nhất 1 chứng chỉ"))) }]}>
        <Select mode="multiple" placeholder="Chọn chứng chỉ đã về Việt Nam" notFoundContent="Chưa có chứng chỉ nào đã về" options={arrived.map((item) => ({ value: item.id, label: certificateLabel(item) }))} />
      </Form.Item>
      <Form.Item name="passedCount" label="Số môn đã thi đạt từ trước cho đến thời điểm điền đơn này?" rules={requiredChoice("Vui lòng chọn số môn đã thi đạt")}><Select placeholder="Chọn số môn" options={[1, 2, 3, 4, 5].map((value) => ({ value, label: `${value} môn` }))} /></Form.Item>
      {free && (
        <>
          <Form.Item name="shareLink" label={nw("Link bài viết/video chia sẻ cảm nhận")} rules={linkRules} className="mb-1!"><Input inputMode="url" placeholder="https://" /></Form.Item>
          <button type="button" onClick={() => requirement.open(true)} className="min-h-10 font-semibold text-bright hover:underline">Xem chi tiết yêu cầu</button>
        </>
      )}
      {!free && (
        <div className="mt-2 grid gap-5">
          <InvoiceFields />
          <Note>Thông tin bạn cung cấp chỉ dùng cho mục đích chuyển phát và xuất hóa đơn.</Note>
        </div>
      )}
    </Card>
  );

  return (
    <>
      <PageTitle title={free ? "Chuyển phát miễn phí" : "Chuyển phát có phí"} />
      <Form form={form} layout="vertical" requiredMark={false} scrollToFirstError={{ block: "center", focus: true }} onValuesChange={(_, all: Values) => saveShippingDraft({ fullName: all.fullName, phone: all.phone, province: all.province, ward: all.ward, street: all.street, certificateIds: all.certificateIds, passedCount: all.passedCount, ...(free ? { shareLink: all.shareLink } : {}) })} onFinish={submit} className={`grid items-start gap-6 lg:gap-8 ${free ? "mx-auto max-w-[58rem]" : "lg:grid-cols-[1.700fr_1fr]"}`}>
        {fields}
        {free ? (
          <div className="flex flex-wrap gap-3"><Button type="submit">Đăng ký chuyển phát miễn phí</Button><Button variant="soft" onClick={back}>Quay lại</Button></div>
        ) : (
          <div className="min-w-0 lg:sticky lg:top-24">
            <OrderPanel title="Chứng chỉ đăng ký chuyển phát" contactTitle="Thông tin người nhận" contact={receiver(values)} linesTitle="Chứng chỉ chuyển phát" lines={chosen.map((item) => ({ key: item.id, title: certificateLabel(item), amount: 0 }))} emptyText="Chưa chọn chứng chỉ nào." policies={[{ title: "Lưu ý chuyển phát có phí", items: shippingNote }]} total={fee}>
              <div className="grid gap-3"><Button type="submit">Thanh toán <Icon name="arrow" /></Button><Button variant="soft" onClick={back}>Quay lại</Button></div>
            </OrderPanel>
          </div>
        )}
      </Form>
      <Dialog open={!!requirement.value} onClose={requirement.close} title="Yêu cầu bài chia sẻ"><DialogBody><BulletList icon="info" items={["[Điều kiện bài đăng chia sẻ cảm nhận]"]} /></DialogBody></Dialog>
      <Dialog open={!!done.value} onClose={() => { done.close(); router.push("/tai-khoan/chung-chi"); }} title="Chuyển phát miễn phí">
        <DialogBody><Note tone="ok" title="Đã nhận được đơn đăng ký của bạn">Trung tâm sẽ kiểm tra đơn và gửi email thông báo kết quả đăng ký chuyển phát miễn phí đến bạn.</Note></DialogBody>
      </Dialog>
    </>
  );
}

export function ShippingForm({ mode }: { mode: "free" | "paid" }) {
  return <RequireLogin><FormInner mode={mode} /></RequireLogin>;
}
