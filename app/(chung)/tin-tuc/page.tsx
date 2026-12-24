import type { Metadata } from "next";
import Link from "next/link";
import { NewsList } from "@/components/news/news-list";
import { EmptyState, PageTitle } from "@/components/ui/bits";
import { NewsCover } from "@/components/ui/scene";
import { getNews } from "@/lib/catalog";
import { formatDate, nw } from "@/lib/format";

export const metadata: Metadata = {
  title: "Tin tức",
  description: "Lịch học, kinh nghiệm ôn luyện và thông tin về kỳ thi MOS từ The Young Vietnam.",
};

export default function NewsPage() {
  const posts = getNews();
  return (
    <div className="page-top pb-16 lg:pb-26">
      <div className="shell">
        <PageTitle title="Thông tin cùng Trung tâm" text="Lịch học, kinh nghiệm ôn luyện và những điều cần biết trước khi thi MOS." />
        {posts.length === 0 ? <EmptyState text="Chưa có bài viết nào" /> : (
          <>
            <ul className="mb-8 grid gap-4 md:grid-cols-2 lg:mb-12 lg:grid-cols-3 lg:gap-6">
              {posts.slice(0, 3).map((post) => (
                <li key={post.slug} className="md:first:col-span-2 lg:first:col-span-1">
                  <Link href={`/tin-tuc/${post.slug}`} className="group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-xl text-white lg:min-h-[27rem]">
                    <NewsCover cover={post.cover} raised className="absolute! inset-0" />
                    <span className="relative flex min-h-[11.500rem] flex-col justify-end bg-deep p-6 lg:min-h-[14.500rem] lg:p-7">
                      <span className="text-sm"><strong className="font-semibold">{post.topic}</strong>, <span className="tabular-nums">{formatDate(post.date)}</span></span>
                      <span className="mt-1.5 block text-[clamp(1.375rem,1.900vw,1.750rem)] text-balance font-bold leading-snug underline-offset-4 group-hover:underline">{post.title}</span>
                      <span className="mt-2 block text-[0.9375rem] text-white/90">{nw(post.excerpt)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <NewsList posts={posts.slice(3)} />
          </>
        )}
      </div>
    </div>
  );
}
