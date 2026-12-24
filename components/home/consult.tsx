"use client";

import { Form, Input } from "antd";
import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { Buddy } from "@/components/ui/art";
import { Note } from "@/components/ui/bits";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { emailRules, phoneRules, required } from "@/lib/form-rules";
import { nw } from "@/lib/format";
import { programs } from "@/lib/site";

/** HOME-09: chọn FAQ theo chứng chỉ, bên dưới là form tư vấn (H9). */
export function Consult() {
  const [form] = Form.useForm();
  const [sent, setSent] = useState(false);
  useLayoutEffect(() => () => setSent(false), []);

  return (
    <Section id="tu-van" pad="lg" label="Bạn còn câu hỏi khác?">
      <div className="shell">
        <div className="panel relative overflow-hidden px-5 py-10 sm:px-10 lg:px-16 lg:py-16">
          <div className="mb-10 flex flex-col gap-4 border-b border-white/15 pb-9 lg:mb-14 lg:flex-row lg:items-center lg:justify-between lg:pb-10">
            <p className="text-lg font-semibold">{nw("Xem câu hỏi thường gặp về")}</p>
            <ul className="flex flex-wrap gap-2.5">
              {programs.map((program) => (
                <li key={program.name}>
                  {program.open ? (
                    <Link href="/dao-tao-mos#cau-hoi" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-bright hover:bg-mist">
                      {program.name} <Icon name="arrow" className="size-4" />
                    </Link>
                  ) : (
                    <span className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-mist">
                      {program.name} <span className="text-xs">coming soon</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_1.200fr] lg:gap-16">
            <div className="flex flex-col">
              <h2 className="text-[clamp(1.900rem,4vw,3.250rem)]">Bạn còn <br />câu hỏi khác?</h2>
              <p className="mt-4 max-w-[27rem] text-lg text-mist">{nw("Để lại thông tin, Trung tâm sẽ liên hệ và giải đáp vướng mắc của bạn.")}</p>
              <Buddy className="mt-auto hidden w-60 pt-8 lg:block xl:ml-16" />
            </div>
            <div className="rounded-[1.500rem] bg-white p-5 text-ink sm:p-8">
              {sent ? (
                <div className="grid gap-5 py-8">
                  <Note tone="ok" title="Đã ghi nhận câu hỏi của bạn" live>Đây là bản demo nên thông tin chưa được gửi tới Trung tâm.</Note>
                  <Button variant="soft" className="justify-self-start" onClick={() => setSent(false)}>Gửi câu hỏi khác</Button>
                </div>
              ) : (
                <Form form={form} layout="vertical" requiredMark={false} scrollToFirstError={{ block: "center", focus: true }} onFinish={() => { form.resetFields(); setSent(true); }}>
                  <Form.Item name="fullName" label="Họ và tên" rules={required("Vui lòng nhập họ và tên")}><Input autoComplete="name" placeholder="Nhập họ và tên của bạn" /></Form.Item>
                  <div className="grid gap-x-5 sm:grid-cols-2">
                    <Form.Item name="phone" label="Số điện thoại" rules={phoneRules}><Input inputMode="tel" autoComplete="tel" placeholder="Nhập số điện thoại" /></Form.Item>
                    <Form.Item name="email" label="Email" rules={emailRules}><Input inputMode="email" autoComplete="email" placeholder="Nhập địa chỉ email" /></Form.Item>
                  </div>
                  <Form.Item name="question" label="Vấn đề bạn cần tư vấn" rules={required("Vui lòng nhập vấn đề cần tư vấn")}><Input.TextArea rows={4} placeholder="Bạn đang băn khoăn điều gì?" /></Form.Item>
                  <Button type="submit" className="w-full sm:w-auto">Gửi câu hỏi <Icon name="arrow" /></Button>
                </Form>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
