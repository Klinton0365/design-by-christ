import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import Pagination from "@/components/project/Pagination";
import AnimatedText from "@/components/AnimatedText";
import { getBlogPosts } from "@/lib/api";

export const metadata: Metadata = {
  title: "Articles & News | Design By Chris",
};

function formatDate(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", { day: "2-digit", month: "long", year: "numeric" });
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const currentPage = Number(page) > 0 ? Number(page) : 1;
  const { posts, totalPages } = await getBlogPosts({ page: currentPage });

  const [featured, ...rest] = posts;

  return (
    <>
      <PageBanner title="Articles & News" breadcrumb="Home / Blog" image="/img/about/living-room.jpg" />

      <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        {featured && (
          <>
            <AnimatedText as="h2" className="font-heading text-[clamp(2rem,6vw,3.125rem)] text-ivory">
              Latest Post
            </AnimatedText>
            <Link
              href={`/blog/${featured.slug}`}
              className="mt-6 flex min-w-0 flex-col gap-5 rounded-[30px] border border-border p-4 sm:rounded-[44px] sm:p-5 lg:mt-7 lg:flex-row lg:items-center lg:gap-8 lg:rounded-[62px] lg:p-6"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-placeholder sm:rounded-[32px] lg:aspect-[5/4] lg:w-[48%] lg:shrink-0 lg:rounded-[42px]">
                {featured.cover_image_url && (
                  <Image
                    src={featured.cover_image_url}
                    alt={featured.title}
                    fill
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-5 sm:gap-7">
                <div className="flex flex-col gap-4 sm:gap-5">
                  <AnimatedText as="h3" className="break-words font-heading text-[22px] text-ivory sm:text-[25px]">
                    {featured.title}
                  </AnimatedText>
                  <AnimatedText as="p" className="font-body text-[16px] leading-relaxed text-body sm:text-[20px] lg:text-[22px]">
                    {featured.excerpt}
                  </AnimatedText>
                </div>
                <span className="font-body text-[16px] text-body">
                  {formatDate(featured.published_at ?? featured.created_at)}
                </span>
              </div>
            </Link>
          </>
        )}

        <AnimatedText as="h2" className="mt-16 font-heading text-[clamp(2rem,6vw,3.125rem)] text-ivory sm:mt-24">
          Articles &amp; News
        </AnimatedText>

        {rest.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((post, i) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className={`flex min-w-0 flex-col gap-5 rounded-[30px] border border-border p-4 sm:rounded-[48px] sm:p-5 ${
                  i % 3 === 1 ? "bg-cream" : "bg-surface"
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-placeholder-light sm:rounded-[36px]">
                  {post.cover_image_url && (
                    <Image
                      src={post.cover_image_url}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  )}
                  {post.tags[0] && (
                    <span className="absolute bottom-0 left-4 rounded-tr-lg rounded-bl-lg rounded-tl-lg bg-surface px-3 py-2 font-body text-[13px] text-body sm:left-5 sm:text-[16px]">
                      {post.tags[0]}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-5 px-3 pb-3">
                  <AnimatedText
                    as="h3"
                    delay={i * 0.1}
                    className="font-heading text-[25px] leading-snug text-ivory"
                  >
                    {post.title}
                  </AnimatedText>
                  <span className="font-body text-[16px] text-body">
                    {formatDate(post.published_at ?? post.created_at)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="mt-10 font-body text-[18px] text-body">No other posts yet.</p>
        )}

        <Pagination basePath="/blog" currentPage={currentPage} pages={totalPages} />
      </section>
    </>
  );
}
