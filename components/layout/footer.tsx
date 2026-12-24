import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import { nw } from "@/lib/format";
import { site } from "@/lib/site";

const LINK = "inline-flex min-h-9 items-center text-[#b9c6dc] transition-colors hover:text-white";

const SOCIALS = [
  { label: "Facebook", href: site.facebook },
  { label: "TikTok", href: site.tiktok },
  { label: "Threads", href: site.threads },
];

export function Footer() {
  const gradient = useId();
  return (
    <footer className="rounded-t-[1.75rem] bg-footer text-white lg:rounded-t-[2.5rem]">
      <div className="shell pt-12 lg:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-full lg:col-span-1">
            <div className="flex items-center gap-3 text-xl font-bold">
              <Image src={site.logo} alt="" width={44} height={44} className="size-11" />
              {site.name}
            </div>
            <p className="mt-4 max-w-[24rem] text-[#b9c6dc]">{nw("Tập trung đào tạo kỹ năng mềm, kiên định theo đuổi chất lượng đào tạo cao.")}</p>
          </div>
          <div>
            <h2 className="mb-3 text-base">Về Trung tâm</h2>
            <ul>
              {/* TẠM Q26: trang Giới thiệu chưa có nội dung. */}
              <li><span className="inline-flex min-h-9 items-center text-[#8796b0]">Giới thiệu</span></li>
              <li><Link href="/dao-tao-mos#phan-mem" className={LINK}>Phần mềm</Link></li>
              <li><Link href="/tin-tuc" className={LINK}>Tin tức</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-base">Dự án đào tạo</h2>
            <ul>
              <li><Link href="/dao-tao-mos" className={LINK}>MOS</Link></li>
              <li><span className="inline-flex min-h-9 items-center text-[#8796b0]">TOEIC (coming&nbsp;soon)</span></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-base">Mạng xã hội</h2>
            <ul>
              {SOCIALS.map((social) => (
                <li key={social.label}><a href={social.href} target="_blank" rel="noopener noreferrer" className={LINK}>{social.label}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-4 border-t border-white/12 pt-8 text-[0.9375rem] text-[#b9c6dc] md:grid-cols-2">
          <div>
            <h2 className="mb-2 text-base text-white">Thông tin công ty</h2>
            <p>[Tên pháp nhân và mã số doanh nghiệp]</p>
            <p>[Địa chỉ trụ sở]</p>
          </div>
          <div>
            <h2 className="mb-2 text-base text-white">Hỗ trợ học viên</h2>
            <p>[Số điện thoại và email liên hệ]</p>
            <p>{nw("Nội dung trong ngoặc vuông đang chờ Trung tâm cung cấp.")}</p>
          </div>
        </div>
      </div>
      {/* Hình lớn kết trang (H13): tên trung tâm chạy hết bề ngang */}
      <div className="shell pb-8 pt-10 lg:pb-12">
        <svg viewBox="0 0 1000 150" className="block w-full" role="img" aria-label={site.name}>
          <defs>
            <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="0">
              <stop stopColor="#5ea1ff" />
              <stop offset="1" stopColor="#dbe9ff" />
            </linearGradient>
          </defs>
          <text x="0" y="118" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="118" fontWeight="700" fill={`url(#${gradient})`}>{site.name}</text>
        </svg>
      </div>
    </footer>
  );
}
