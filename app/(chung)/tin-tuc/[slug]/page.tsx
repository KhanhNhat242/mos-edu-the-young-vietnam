import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Icon } from "@/components/ui/icon";
import { NewsCover } from "@/components/ui/scene";
import { getNews, getNewsPost } from "@/lib/catalog";
import { formatDate, nw } from "@/lib/format";

export const generateStaticParams = () => getNews().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/tin-tuc/[slug]">): Promise<Metadata> {
  const post = getNewsPost((await params).slug);
  return post ? { title: post.title, description: post.excerpt } : { title: "Không tìm thấy bài viết" };
}

function PostSkeleton() {
  return (
    <div role="status" aria-label="Đang tải bài viết" className="mx-auto grid max-w-[52rem] animate-pulse gap-5 *:rounded-2xl *:bg-ice">
      <span className="h-11 w-40" /><span className="h-24" /><span className="aspect-[16/9] sm:aspect-[21/9]" /><span className="h-48" />
    </div>
  );
}

export default function NewsPostPage({ params }: PageProps<"/tin-tuc/[slug]">) {
  return (
    <div className="page-top min-h-svh pb-16 lg:pb-26">
      <div className="shell"><Suspense fallback={<PostSkeleton />}><Post params={params} /></Suspense></div>
    </div>
  );
}

async function Post({ params }: Pick<PageProps<"/tin-tuc/[slug]">, "params">) {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) notFound();
  const others = getNews().filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <article className="mx-auto max-w-[52rem]">
        <Link href="/tin-tuc" className="inline-flex min-h-11 items-center gap-2 font-semibold text-bright hover:underline"><Icon name="left" className="size-4" /> Tất cả tin tức</Link>
        <h1 className="mt-3 text-[clamp(1.900rem,4.200vw,3.250rem)]">{nw(post.title)}</h1>
        <p className="mt-3 text-muted"><strong className="font-semibold text-ink">{post.topic}</strong>, <span className="tabular-nums">{formatDate(post.date)}</span></p>
        <NewsCover cover={post.cover} className="mt-7 aspect-[16/9] rounded-xl sm:aspect-[21/9]" />
        <p className="mt-8 text-xl font-medium leading-relaxed">{nw(post.excerpt)}</p>
        {post.body.map((part) => (
          <section key={part.heading} className="mt-8">
            <h2 className="text-2xl">{part.heading}</h2>
            <p className="mt-3 text-lg leading-relaxed text-ink/85">{nw(part.text)}</p>
          </section>
        ))}
      </article>
      <aside className="mt-14 border-t border-line pt-10 lg:mt-20 lg:pt-14">
        <h2 className="mb-6 text-2xl lg:text-3xl">Bài viết khác</h2>
        <ul className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={`/tin-tuc/${item.slug}`} className="group flex items-center gap-4 md:block">
                <NewsCover cover={item.cover} className="aspect-[4/3] w-28 shrink-0 rounded-xl md:aspect-[16/9] md:w-full" />
                <span className="block font-bold leading-snug group-hover:text-bright md:mt-4 md:text-lg">{nw(item.title)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
