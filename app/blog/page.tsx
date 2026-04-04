import type { Metadata } from "next";
import Link from "next/link";
import { NeoButton } from "@/components/neo-button";
import { SectionHeading } from "@/components/section-heading";
import { blogPreviews, seo } from "@/lib/site-data";

export const metadata: Metadata = {
  title: seo.blogTitle,
  description: seo.blogDescription,
};

export default function BlogPage() {
  const hasPosts = blogPreviews.length > 0;

  return (
    <main className="bg-[var(--neo-bg)]">
      <section className="border-b-4 border-black bg-[var(--neo-secondary)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-5">
            <p className="neo-kicker">博客页</p>
            <h1 className="text-5xl font-black uppercase leading-[0.92] tracking-tight md:text-7xl">
              用文章补充你的业务判断和项目复盘
            </h1>
            <p className="max-w-2xl text-base font-bold leading-relaxed md:text-lg">
              这里更适合放产品分析、项目总结和协作经验。它不需要和首页重复自我介绍，而是负责把思考过程讲清楚。
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <NeoButton href="/" ariaLabel="返回首页">
                返回首页
              </NeoButton>
              <NeoButton href="#post-list" variant="outline" ariaLabel="跳转到文章列表区域">
                查看文章
              </NeoButton>
            </div>
          </div>

          <div className="neo-card bg-white p-6 md:p-8">
            <p className="neo-kicker">建议优先写什么</p>
            <div className="mt-6 space-y-4 text-sm font-bold leading-relaxed">
              <div className="border-b-4 border-black pb-4">
                <p className="text-xs font-black uppercase tracking-[0.18em]">第一篇</p>
                <p className="mt-2">写一个你最熟悉的项目复盘，重点放在问题、判断和推进过程。</p>
              </div>
              <div className="border-b-4 border-black pb-4">
                <p className="text-xs font-black uppercase tracking-[0.18em]">第二篇</p>
                <p className="mt-2">总结一次你如何和设计、研发、业务协作，把方案推到真正上线。</p>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em]">第三篇</p>
                <p className="mt-2">写一篇你对某类产品问题的长期观察，展示你的判断框架。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="post-list" className="border-b-4 border-black bg-white">
        <div className="mx-auto max-w-7xl space-y-10 px-4 py-16 md:px-6 md:py-20">
          <SectionHeading
            kicker="文章列表"
            title="结构先准备好，内容再慢慢补充"
            description="第一版不需要很多文章，只要有几篇能代表你思考方式的内容，就足够让招聘方更理解你。"
          />

          {hasPosts ? (
            <div className="grid gap-6 lg:grid-cols-3">
              {blogPreviews.map((post, index) => (
                <article
                  key={post.slug}
                  className={`neo-card p-6 ${index === 1 ? "bg-[var(--neo-bg)]" : "bg-white"}`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="neo-tag">{post.category}</span>
                    <span className="text-sm font-black uppercase tracking-[0.16em]">
                      {post.date}
                    </span>
                  </div>
                  <h2 className="mt-5 text-2xl font-black leading-snug">{post.title}</h2>
                  <p className="mt-4 text-sm font-bold leading-relaxed">{post.excerpt}</p>
                  <Link
                    href="/blog"
                    className="neo-inline-link mt-6"
                    aria-label={`查看文章《${post.title}》的占位入口`}
                  >
                    后续补充详情
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="neo-card bg-[var(--neo-muted)] p-8">
              <p className="neo-kicker">当前没有文章</p>
              <h2 className="mt-4 text-3xl font-black uppercase leading-none md:text-4xl">
                先从一篇真实项目复盘开始
              </h2>
              <p className="mt-4 max-w-2xl text-base font-bold leading-relaxed">
                不需要一次写很多，先把背景、目标、取舍和结果讲清楚，就已经比空白页面更有价值。
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
