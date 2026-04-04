import Image from "next/image";
import Link from "next/link";
import { NeoButton } from "@/components/neo-button";
import { ProjectCarousel } from "@/components/project-carousel";
import { SectionHeading } from "@/components/section-heading";
import {
  blogPreviews,
  capabilities,
  capabilityStats,
  principles,
  profile,
  projects,
} from "@/lib/site-data";

function toneClassName(tone: "accent" | "secondary" | "muted" | "ink") {
  switch (tone) {
    case "accent":
      return "bg-[var(--neo-accent)] text-black";
    case "secondary":
      return "bg-[var(--neo-secondary)] text-black";
    case "muted":
      return "bg-[var(--neo-muted)] text-black";
    case "ink":
      return "bg-black text-white";
  }
}

export default function HomePage() {
  return (
    <main id="top">
      <section className="relative overflow-hidden border-b-4 border-black">
        <div className="neo-grid absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="relative space-y-7">
            <p className="inline-flex rotate-[2deg] border-4 border-black bg-[var(--neo-secondary)] px-4 py-2 text-sm font-black uppercase tracking-[0.2em] shadow-[6px_6px_0_0_#000]">
              {profile.heroBadge}
            </p>
            <div className="space-y-4">
              <p className="neo-kicker">中文求职个人网站</p>
              <h1 className="max-w-4xl text-5xl font-black uppercase leading-[0.92] tracking-tight md:text-7xl lg:text-[5.4rem]">
                <span className="inline-block rotate-[-1deg] border-4 border-black bg-white px-4 py-3 shadow-[8px_8px_0_0_#000]">
                  {profile.name}
                </span>
                <span className="mt-4 block text-stroke">让产品判断和推进能力被看见</span>
              </h1>
              <p className="max-w-2xl text-xl font-black leading-snug md:text-2xl">
                {profile.role}
              </p>
              <p className="max-w-2xl text-base font-bold leading-relaxed md:text-lg">
                {profile.tagline}
              </p>
              <p className="max-w-2xl text-base font-bold leading-relaxed md:text-lg">
                {profile.introduction}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <NeoButton href="#projects" ariaLabel="查看精选作品">
                查看项目
              </NeoButton>
              <NeoButton href="#contact" variant="outline" ariaLabel="跳转到联系我区域">
                联系我
              </NeoButton>
            </div>
            <div className="flex flex-wrap gap-3 text-sm font-black uppercase tracking-[0.18em]">
              <span className="inline-flex border-4 border-black bg-white px-3 py-2 shadow-[4px_4px_0_0_#000]">
                {profile.availability}
              </span>
              <span className="inline-flex border-4 border-black bg-[var(--neo-muted)] px-3 py-2 shadow-[4px_4px_0_0_#000]">
                {profile.location}
              </span>
            </div>
          </div>

          <aside className="neo-card bg-[var(--neo-secondary)] p-6 md:p-8">
            <p className="neo-kicker">我能带来的价值</p>
            <div className="mt-6 grid gap-4 md:grid-cols-[0.95fr_1.05fr] md:items-start">
              <div className="border-4 border-black bg-white p-3 shadow-[4px_4px_0_0_#000]">
                <div className="neo-dots relative aspect-square overflow-hidden border-4 border-black bg-[var(--neo-bg)]">
                  <Image
                    src={profile.avatarSrc}
                    alt={profile.avatarAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 260px"
                    className="object-cover"
                    priority
                  />
                </div>
                <p className="mt-3 text-xs font-black uppercase tracking-[0.18em]">
                  头像区域
                </p>
                <p className="mt-2 text-sm font-bold leading-relaxed">
                  后续把这里替换成你的动漫头像，就能和首页一起形成更完整的个人识别。
                </p>
              </div>

              <div className="space-y-4">
                {capabilityStats.map((item, index) => (
                  <div
                    key={item.label}
                    className={`pb-4 ${index !== capabilityStats.length - 1 ? "border-b-4 border-black" : ""}`}
                  >
                    <p className="text-sm font-black uppercase tracking-[0.18em]">
                      {item.label}
                    </p>
                    <p className="mt-2 text-2xl font-black leading-snug md:text-3xl">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-6 text-sm font-bold leading-relaxed">
              页面风格保持鲜明，但信息结构会更克制，重点只放在招聘方真正关心的内容上。
            </p>
          </aside>
        </div>
      </section>

      <section id="projects" className="border-b-4 border-black bg-white">
        <div className="mx-auto max-w-7xl space-y-10 px-4 py-16 md:px-6 md:py-20">
          <SectionHeading
            kicker="精选项目"
            title="重点不在做了多少，而在你如何判断与推进"
            description="项目卡片保留最关键的三件事：问题、推进方式和结果。这样信息更完整，也更符合产品经理岗位的浏览习惯。"
          />
          <ProjectCarousel projects={projects} />
        </div>
      </section>

      <section id="capabilities" className="border-b-4 border-black bg-[var(--neo-muted)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <SectionHeading
              kicker="能力与工作方式"
              title="我更擅长把复杂问题收敛成团队可以执行的方案"
              description="比起堆很多术语，我更希望招聘方直接看到我如何判断优先级、如何组织方案，以及如何把项目推进下去。"
            />
            <div className="grid gap-5 md:grid-cols-2">
              {capabilities.map((item, index) => (
                <article
                  key={item.title}
                  className={`neo-card p-5 ${index % 2 === 0 ? "bg-white" : "bg-[var(--neo-bg)]"}`}
                >
                  <h3 className="text-2xl font-black uppercase leading-none">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-bold leading-relaxed">{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="neo-card bg-white p-6 md:p-8">
            <p className="neo-kicker">适合放在简历里的三句话</p>
            <div className="mt-6 space-y-4">
              {principles.map((principle) => (
                <article
                  key={principle.title}
                  className={`border-4 border-black p-4 shadow-[4px_4px_0_0_#000] ${toneClassName(principle.tone)}`}
                >
                  <h3 className="text-xl font-black uppercase leading-none">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm font-bold leading-relaxed">
                    {principle.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b-4 border-black bg-[var(--neo-secondary)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-5">
            <p className="neo-kicker">博客预留</p>
            <h2 className="text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">
              用文章补充你的思考过程，而不是重复首页内容
            </h2>
            <p className="text-base font-bold leading-relaxed md:text-lg">
              博客更适合承接项目复盘、策略思考和协作经验。首页只负责让人快速认识你，深度内容交给文章页展开。
            </p>
            <NeoButton href="/blog" variant="outline" ariaLabel="打开博客页面">
              查看博客
            </NeoButton>
          </div>
          <div className="grid gap-5">
            {blogPreviews.slice(0, 2).map((post, index) => (
              <article
                key={post.slug}
                className={`neo-card p-5 ${index === 0 ? "bg-white" : "bg-[var(--neo-bg)]"}`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="neo-tag">{post.category}</span>
                  <span className="text-sm font-black uppercase tracking-[0.16em]">
                    {post.date}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-black leading-snug">{post.title}</h3>
                <p className="mt-3 text-sm font-bold leading-relaxed">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[var(--neo-bg)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:px-6 md:py-20 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-5">
            <p className="neo-kicker">联系我</p>
            <h2 className="text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">
              让沟通入口足够直接
            </h2>
            <p className="text-base font-bold leading-relaxed md:text-lg">
              这一部分建议只保留最必要的信息：邮箱、代码平台和简历入口。少一点干扰，反而更方便别人快速行动。
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <NeoButton href="mailto:hello@example.com" ariaLabel="通过邮箱联系我">
                发邮件
              </NeoButton>
              <NeoButton href={profile.resumeLink} variant="secondary" ariaLabel="查看简历入口">
                查看简历
              </NeoButton>
            </div>
          </div>
          <div id="resume" className="neo-card bg-white p-6 md:p-8">
            <div className="space-y-4">
              {profile.contacts.map((contact, index) => (
                <Link
                  key={contact.label}
                  href={contact.href}
                  className={`block border-4 border-black p-4 font-bold shadow-[4px_4px_0_0_#000] transition duration-100 ease-linear hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#000] focus-visible:-translate-y-1 focus-visible:shadow-[8px_8px_0_0_#000] focus-visible:outline-none ${
                    index === 1 ? "bg-[var(--neo-muted)]" : "bg-[var(--neo-bg)]"
                  }`}
                >
                  <span className="block text-xs font-black uppercase tracking-[0.18em]">
                    {contact.label}
                  </span>
                  <span className="mt-2 block text-lg font-black leading-snug">
                    {contact.note}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
