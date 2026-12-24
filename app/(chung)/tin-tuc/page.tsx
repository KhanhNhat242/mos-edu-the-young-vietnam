import type { Metadata } from "next";
import Link from "next/link";
import { NewsList } from "@/components/news/news-list";
import { NewsCover } from "@/components/ui/art";
import { EmptyState, PageTitle } from "@/components/ui/bits";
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
                  <Link href={`/tin-tuc/${post.slug}`} className="group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-[1.500rem] text-white shadow-soft lg:min-h-[27rem]">
                    <NewsCover cover={post.cover} className="absolute! inset-0 transition-transform duration-700 group-hover:scale-105" />
                    <span className="relative bg-[linear-gradient(transparent,rgb(6_26_74/0.88)_45%)] p-6 pt-24 lg:p-7 lg:pt-28">
                      <span className="text-sm">{post.topic}, {formatDate(post.date)}</span>
                      <span className="mt-1.5 block text-[clamp(1.375rem,1.900vw,1.750rem)] text-balance font-bold leading-snug">{post.title}</span>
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
