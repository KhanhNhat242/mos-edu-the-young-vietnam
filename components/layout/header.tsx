"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { useDemoStore } from "@/lib/demo-store";
import { programs, site } from "@/lib/site";

type MenuKey = "programs" | "faq" | null;

const LINK = "inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-ice hover:text-bright";
const PILL = "rounded-full bg-white shadow-[0_0.5rem_1.75rem_-0.75rem_rgb(6_26_74/0.35)]";

const MOS_LINKS = [
  { href: "/dao-tao-mos", label: "MOS" },
  { href: "/dao-tao-mos#dang-ky-hoc", label: "Đăng ký học" },
  { href: "/dang-ky-thi", label: "Đăng ký thi" },
  { href: "/dao-tao-mos#cau-hoi", label: "Câu hỏi thường gặp" },
];

function ProgramList({ hash, onPick }: { hash: string; onPick: () => void }) {
  return (
    <ul>
      {programs.map((program) => (
        <li key={program.name}>
          {program.open ? (
            <Link href={`/dao-tao-mos${hash}`} onClick={onPick} className="flex min-h-11 items-center justify-between gap-6 rounded-xl px-4 font-semibold text-bright hover:bg-ice">
              {program.name}
              <Icon name="right" className="size-4" />
            </Link>
          ) : (
            <span className="flex min-h-11 items-center justify-between gap-6 rounded-xl px-4 text-muted">
              {program.name}
              <span className="rounded-full bg-ice px-2.5 py-0.5 text-xs font-medium">coming soon</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Header({ variant }: { variant: "main" | "mos" }) {
  const [menu, setMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile } = useDemoStore();
  const closeAll = () => {
    setMenu(null);
    setMobileOpen(false);
  };
  useLayoutEffect(() => () => {
    setMenu(null);
    setMobileOpen(false);
  }, []);

  const account = { href: profile ? "/tai-khoan/ho-so" : "/dang-nhap", label: profile ? profile.fullName : "Tài khoản" };

  const dropdown = (key: Exclude<MenuKey, null>, label: string, hash: string) => (
    <div className="relative" onMouseEnter={() => setMenu(key)} onMouseLeave={() => setMenu(null)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setMenu(null); }}>
      <button type="button" aria-expanded={menu === key} onClick={() => setMenu(key)} className={LINK}>
        {label}
        <Icon name="down" className={`size-3.5 transition-transform ${menu === key ? "rotate-180" : ""}`} />
      </button>
      {menu === key && (
        <div className="absolute left-0 top-full w-60 pt-3">
          <div className="rounded-[1.25rem] border border-line bg-white p-2 shadow-float">
            <ProgramList hash={hash} onPick={closeAll} />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 pt-3 lg:pt-4" onKeyDown={(event) => { if (event.key === "Escape") closeAll(); }}>
      <div className="shell">
        <div className="flex items-center justify-between gap-3 *:pointer-events-auto">
          <div className={`flex items-center py-1.5 pl-2.5 pr-5 lg:pr-2.5 ${PILL}`}>
            <Link href="/" onClick={closeAll} className="flex min-h-11 items-center gap-2.5 whitespace-nowrap rounded-full pr-2 font-bold text-brand">
              <Image src={site.logo} alt="" width={36} height={36} className="size-9" priority />
              {site.name}
            </Link>
            {variant === "main" && (
              <nav aria-label="Menu chính" className="hidden items-center lg:flex">
                {dropdown("programs", "Dự án đào tạo", "")}
                <Link href="/tin-tuc" className={LINK}>Tin tức</Link>
                {dropdown("faq", "Câu hỏi thường gặp", "#cau-hoi")}
              </nav>
            )}
          </div>

          {variant === "mos" && (
            <nav aria-label="Menu MOS" className={`hidden items-center p-1.5 lg:flex ${PILL}`}>
              {MOS_LINKS.map((link) => <Link key={link.href} href={link.href} className={LINK}>{link.label}</Link>)}
            </nav>
          )}

          <Link href={account.href} className="hidden min-h-14 max-w-60 items-center gap-2.5 rounded-full bg-bright pl-6 pr-2 font-semibold text-white shadow-[0_0.5rem_1.75rem_-0.75rem_rgb(6_26_74/0.5)] transition-colors hover:bg-brand lg:inline-flex">
            <span className="truncate">{account.label}</span>
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-bright"><Icon name="user" /></span>
          </Link>

          <button type="button" aria-expanded={mobileOpen} aria-label={mobileOpen ? "Đóng menu" : "Mở menu"} onClick={() => setMobileOpen((open) => !open)} className={`grid size-14 place-items-center text-ink lg:hidden ${PILL}`}>
            <Icon name={mobileOpen ? "close" : "menu"} className="size-6" />
          </button>
        </div>

        {mobileOpen && (
          <nav aria-label="Menu di động" className="pointer-events-auto mt-3 max-h-[calc(100svh-6.5rem)] overflow-y-auto rounded-[1.5rem] border border-line bg-white p-3 shadow-float lg:hidden">
            {variant === "mos" ? (
              MOS_LINKS.map((link) => <Link key={link.href} href={link.href} onClick={closeAll} className="flex min-h-12 items-center rounded-xl px-4 font-semibold hover:bg-ice">{link.label}</Link>)
            ) : (
              <>
                <p className="px-4 pt-2 text-sm text-muted">Dự án đào tạo</p>
                <ProgramList hash="" onPick={closeAll} />
                <Link href="/tin-tuc" onClick={closeAll} className="flex min-h-12 items-center rounded-xl px-4 font-semibold hover:bg-ice">Tin tức</Link>
                <p className="px-4 pt-2 text-sm text-muted">Câu hỏi thường gặp</p>
                <ProgramList hash="#cau-hoi" onPick={closeAll} />
              </>
            )}
            <Link href={account.href} onClick={closeAll} className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-full bg-bright font-semibold text-white">
              <Icon name="user" />
              {account.label}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
