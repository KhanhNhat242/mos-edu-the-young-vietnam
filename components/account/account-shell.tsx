"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { EmptyState } from "@/components/ui/bits";
import { Button, ButtonLink } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Icon, type IconName } from "@/components/ui/icon";
import { useDialog } from "@/components/ui/use-dialog";
import { signOutDemo, useDemoStore } from "@/lib/demo-store";

const MENU: { href: string; label: string; icon: IconName }[] = [
  { href: "/tai-khoan/ho-so", label: "Hồ sơ", icon: "user" },
  { href: "/tai-khoan/lop-hoc", label: "Lớp học", icon: "book" },
  { href: "/tai-khoan/ca-thi", label: "Ca thi", icon: "calendar" },
  { href: "/tai-khoan/chung-chi", label: "Chứng chỉ", icon: "award" },
  { href: "/tai-khoan/lich-su-thanh-toan", label: "Lịch sử thanh toán", icon: "receipt" },
];

/** Chặn hiển thị khi chưa đăng nhập. Khi có API thật, server vẫn phải tự kiểm tra quyền. */
export function RequireLogin({ children }: { children: ReactNode }) {
  const { ready, profile } = useDemoStore();
  // Vẫn render children (ẩn đi) để Next dựng sẵn được trang; lúc chưa đăng nhập kho demo không có dữ liệu cá nhân nào.
  return (
    <>
      {!ready && <div role="status" className="min-h-[60svh] animate-pulse rounded-[1.500rem] bg-white" aria-label="Đang tải" />}
      {ready && !profile && <EmptyState text="Bạn cần đăng nhập để xem nội dung này"><ButtonLink href="/dang-nhap">Đăng nhập</ButtonLink></EmptyState>}
      <div hidden={!profile}>{children}</div>
    </>
  );
}

export function AccountShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const confirm = useDialog();
  const list = useRef<HTMLUListElement>(null);

  // Trên điện thoại menu cuộn ngang: đưa mục đang mở vào tầm nhìn.
  useEffect(() => {
    const active = list.current?.querySelector<HTMLElement>("[aria-current]");
    if (list.current && active) list.current.scrollLeft = active.offsetLeft - (list.current.clientWidth - active.offsetWidth) / 2;
  }, [pathname]);

  const item = "flex min-h-12 items-center gap-3 whitespace-nowrap rounded-xl px-4 font-semibold transition-colors";

  return (
    <RequireLogin>
      <div className="grid items-start gap-5 lg:grid-cols-[18rem_1fr] lg:gap-8">
        <nav aria-label="Menu tài khoản" className="min-w-0 rounded-[1.250rem] border border-line bg-white p-2 lg:sticky lg:top-24 lg:p-3">
          <ul ref={list} className="relative flex gap-1 overflow-x-auto lg:grid">
            {MENU.map((entry) => {
              const active = pathname === entry.href;
              return (
                <li key={entry.href}>
                  <Link href={entry.href} aria-current={active ? "page" : undefined} className={`${item} ${active ? "bg-[#e6e9ef] text-ink" : "text-muted hover:bg-ice hover:text-ink"}`}>
                    <Icon name={entry.icon} />{entry.label}
                  </Link>
                </li>
              );
            })}
            <li className="lg:mt-2 lg:border-t lg:border-line lg:pt-2">
              <button type="button" onClick={() => confirm.open(true)} className={`${item} w-full text-bad hover:bg-bad-soft`}><Icon name="logout" />Đăng xuất</button>
            </li>
          </ul>
        </nav>
        <div className="min-w-0">{children}</div>
      </div>
      <Dialog open={!!confirm.value} onClose={confirm.close} title="Đăng xuất" width="26rem">
        <div className="grid gap-6 px-5 py-6 sm:px-7">
          <p className="text-lg font-semibold">Bạn có chắc muốn đăng&nbsp;xuất?</p>
          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="soft" onClick={confirm.close}>Ở lại</Button>
            <Button onClick={() => { confirm.close(); router.push("/"); signOutDemo(); }}>Đăng xuất</Button>
          </div>
        </div>
      </Dialog>
    </RequireLogin>
  );
}

export function AccountHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-5 flex min-h-12 flex-wrap items-center justify-between gap-3">
      <h1 className="text-[clamp(1.500rem,2.500vw,2rem)]">{title}</h1>
      {children}
    </div>
  );
}
