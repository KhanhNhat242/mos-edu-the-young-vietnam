"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AccountHeading } from "@/components/account/account-shell";
import { CertificateArt } from "@/components/ui/art";
import { BulletList, Card, EmptyState, Facts, Note, Tag } from "@/components/ui/bits";
import { Button } from "@/components/ui/button";
import { Dialog, DialogBody } from "@/components/ui/dialog";
import { Scene } from "@/components/ui/scene";
import { useDialog } from "@/components/ui/use-dialog";
import { BIZ } from "@/lib/business";
import { examTitle, getSite } from "@/lib/catalog";
import { saveShippingDraft, setChooseShipping, useDemoStore } from "@/lib/demo-store";
import { formatDate, formatVnd, nw } from "@/lib/format";
import type { CertificateStatus } from "@/lib/types";

const STATUS: Record<CertificateStatus, { label: string; tone: "gray" | "green" | "amber" | "blue" }> = {
  "chua-ve": { label: "Chưa về Việt Nam", tone: "gray" },
  "da-ve": { label: "Đã về Việt Nam", tone: "green" },
  "cho-duyet": { label: "Chờ duyệt chuyển phát miễn phí", tone: "amber" },
  "dang-ky-thanh-cong": { label: "Đăng ký chuyển phát thành công", tone: "green" },
  "dang-chuyen": { label: "Đang chuyển phát", tone: "blue" },
};

export function CertificatesPanel() {
  const router = useRouter();
  const { certificates, freeShippingUsed, chooseShipping } = useDemoStore();
  const pickup = useDialog();
  const [warnedId, setWarnedId] = useState("");
  const pending = certificates.some((item) => item.status === "cho-duyet");
  const arrived = certificates.filter((item) => item.status === "da-ve").length;

  // TẠM Q23: quyền miễn phí mất khi đơn được duyệt; đang chờ duyệt thì chưa gửi thêm.
  const freeBlocked = freeShippingUsed
    ? "Bạn đã sử dụng quyền chuyển phát miễn phí"
    : pending
      ? "Đơn miễn phí của bạn đang chờ duyệt"
      : "";

  const go = (path: string) => {
    setChooseShipping(false);
    router.push(path);
  };

  return (
    <>
      <AccountHeading title="Thông tin chứng chỉ" />
      <div className="mb-5"><Note>Chứng chỉ bản cứng sẽ về đến Việt Nam sau 4-8 tuần kể từ khi bạn thi xong.</Note></div>
      {certificates.length === 0 ? <EmptyState text="Bạn chưa có chứng chỉ nào" /> : (
        <ul className="grid gap-4">
          {certificates.map((item) => {
            const ready = item.status === "da-ve";
            const waiting = item.status === "chua-ve";
            const act = (action: () => void) => () => {
              if (waiting) return setWarnedId(item.id);
              setWarnedId("");
              action();
            };
            return (
              <li key={item.id}>
                <Card className="grid gap-5 sm:grid-cols-[1fr_auto]">
                  <div className="grid min-w-0 gap-4">
                    <div><h2 className="mb-2.5 text-xl">{examTitle(item)}</h2><Tag tone={STATUS[item.status].tone} icon={item.status === "dang-chuyen" ? "truck" : undefined}>{STATUS[item.status].label}</Tag></div>
                    <Facts items={[
                      { label: "Ngày thi", value: formatDate(item.date) },
                      { label: "Giờ thi", value: `${item.startTime} - ${item.endTime}` },
                      { label: "Địa điểm thi", value: getSite(item.siteId).name },
                    ]} />
                  </div>
                  <CertificateArt className={`hidden w-48 self-center rounded-lg bg-mist p-3 md:block ${waiting ? "opacity-60 grayscale" : ""}`} />
                  {(ready || waiting) && (
                    <div className="flex gap-3 border-t border-line pt-4 max-sm:*:flex-1 max-sm:*:px-2 sm:col-span-2 sm:justify-end">
                      <Button variant="soft" onClick={act(() => pickup.open(true))}>Lấy trực tiếp</Button>
                      <Button onClick={act(() => { saveShippingDraft({ certificateIds: [item.id] }); setChooseShipping(true); })}>Chuyển phát</Button>
                    </div>
                  )}
                  {warnedId === item.id && <div className="sm:col-span-2"><Note tone="warn" live>Chứng chỉ của bạn chưa về tại Việt Nam.</Note></div>}
                </Card>
              </li>
            );
          })}
        </ul>
      )}

      <Dialog open={!!pickup.value} onClose={pickup.close} title="Lấy chứng chỉ trực tiếp">
        <DialogBody>
          <Facts items={[{ label: "Thời gian trả", value: "[Thời gian trả chứng chỉ]" }, { label: "Địa điểm trả", value: <>[Địa chỉ văn phòng]<br /><span className="text-sm font-normal text-muted">[Link Google Maps]</span></> }]} />
          <h3 className="mb-3 mt-6 text-lg">Lưu ý khi lấy chứng chỉ</h3>
          <BulletList items={["Có hình ảnh CCCD/Hộ chiếu", "Có thông tin ngày thi cụ thể", "Có thể nhờ người lấy hộ"]} />
        </DialogBody>
      </Dialog>

      <Dialog open={chooseShipping} onClose={() => setChooseShipping(false)} title="Hình thức chuyển phát" width="50rem">
        <DialogBody>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <section className="flex flex-col rounded-xl border border-line p-5">
              <Scene kind="certificate" className="size-16" />
              <h3 className="mt-4 text-lg">Chuyển phát miễn phí</h3>
              <p className="mb-5 mt-2 text-muted">{nw(`Dành cho bạn có từ ${BIZ.freeShippingMinCertificates} chứng chỉ đã về và một bài viết hoặc video chia sẻ cảm nhận.`)}</p>
              <Button className="mt-auto w-full whitespace-normal!" disabled={!!freeBlocked} onClick={() => go("/tai-khoan/chung-chi/chuyen-phat-mien-phi")}>Chọn miễn phí</Button>
              {freeBlocked && <p className="mt-3 text-sm text-muted">{nw(freeBlocked)}</p>}
            </section>
            <section className="flex flex-col rounded-xl border border-line p-5">
              <Scene kind="parcel" className="size-16" />
              <h3 className="mt-4 text-lg">Chuyển phát có phí</h3>
              <p className="mb-5 mt-2 text-muted">{nw(`Từ 1 chứng chỉ. Phí ${formatVnd(BIZ.shippingLocal)} nội tỉnh Hà Nội/Hồ Chí Minh, ${formatVnd(BIZ.shippingOther)} ngoại tỉnh.`)}</p>
              <Button variant="dark" className="mt-auto w-full" disabled={arrived === 0} onClick={() => go("/tai-khoan/chung-chi/chuyen-phat-co-phi")}>Chọn có phí</Button>
            </section>
          </div>
        </DialogBody>
      </Dialog>
    </>
  );
}
