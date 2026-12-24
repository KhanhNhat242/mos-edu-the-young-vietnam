"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NewsCover } from "@/components/ui/scene";
import { formatDate, nw } from "@/lib/format";
import type { NewsPost } from "@/lib/types";

const PAGE = 4;

/** NEWS-02: các bài sau 3 bài mới nhất, dạng hàng ngang. */
export function NewsList({ posts }: { posts: NewsPost[] }) {
  const [shown, setShown] = useState(PAGE);
  return (
    <>
      <ul className="grid gap-x-8 gap-y-4 lg:grid-cols-2 lg:gap-y-6">
        {posts.slice(0, shown).map((post) => (
          <li key={post.slug}>
            <Link href={`/tin-tuc/${post.slug}`} className="group flex h-full items-center gap-4 border-t border-line py-3 transition-colors duration-200 hover:border-bright sm:gap-6 sm:py-4">
              <NewsCover cover={post.cover} className="aspect-square w-26 shrink-0 rounded-lg sm:aspect-[4/3] sm:w-48" />
              <span className="min-w-0">
                <span className="text-sm text-muted"><strong className="font-semibold text-ink">{post.topic}</strong>, <span className="tabular-nums">{formatDate(post.date)}</span></span>
                <span className="mt-1 block font-bold leading-snug transition-colors group-hover:text-bright sm:text-xl">{nw(post.title)}</span>
                <span className="mt-2 hidden text-[0.9375rem] text-muted sm:block">{nw(post.excerpt)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {shown < posts.length && <div className="mt-9 text-center"><Button variant="outline" onClick={() => setShown((count) => count + PAGE)}>Xem thêm</Button></div>}
    </>
  );
}
