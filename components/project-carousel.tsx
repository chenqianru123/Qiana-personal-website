"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ProjectCard } from "@/lib/types";

type ProjectCarouselProps = {
  projects: ProjectCard[];
};

function getItemsPerView(width: number) {
  if (width >= 1200) {
    return 3;
  }

  if (width >= 768) {
    return 2;
  }

  return 1;
}

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    function handleResize() {
      setItemsPerView(getItemsPerView(window.innerWidth));
    }

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleProjects = Array.from({ length: Math.min(itemsPerView, projects.length) }, (_, index) => {
    return projects[(startIndex + index) % projects.length];
  });

  const handlePrev = () => {
    setStartIndex((current) => (current - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setStartIndex((current) => (current + 1) % projects.length);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="text-sm font-black uppercase tracking-[0.18em]">
            当前项目 {startIndex + 1} / {projects.length}
          </p>
          <div className="flex flex-wrap gap-2" aria-label="项目切换进度">
            {projects.map((project, index) => {
              const isActive = index === startIndex;

              return (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => setStartIndex(index)}
                  className={`h-4 w-4 border-4 border-black transition duration-100 ease-linear ${
                    isActive
                      ? "bg-[var(--neo-accent)] shadow-[2px_2px_0_0_#000]"
                      : "bg-white hover:bg-[var(--neo-secondary)]"
                  }`}
                  aria-label={`跳转到第 ${index + 1} 个项目`}
                  aria-pressed={isActive}
                />
              );
            })}
          </div>
        </div>

        <div className="flex gap-3 self-start md:self-auto">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex h-14 w-14 items-center justify-center border-4 border-black bg-white text-3xl font-black shadow-[4px_4px_0_0_#000] transition duration-100 ease-linear hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#000] focus-visible:-translate-x-1 focus-visible:-translate-y-1 focus-visible:shadow-[8px_8px_0_0_#000] focus-visible:outline-none active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            aria-label="查看上一个项目"
          >
            ←
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex h-14 w-14 items-center justify-center border-4 border-black bg-[var(--neo-secondary)] text-3xl font-black shadow-[4px_4px_0_0_#000] transition duration-100 ease-linear hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#000] focus-visible:-translate-x-1 focus-visible:-translate-y-1 focus-visible:shadow-[8px_8px_0_0_#000] focus-visible:outline-none active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            aria-label="查看下一个项目"
          >
            →
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <article
            key={`${project.title}-${startIndex}-${index}`}
            className={`neo-card flex h-full flex-col p-6 md:p-7 ${
              index === 1 ? "rotate-[-1deg]" : "rotate-[1deg]"
            }`}
          >
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="neo-tag">
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="mt-5 text-3xl font-black uppercase leading-none">
              {project.title}
            </h3>
            <p className="mt-4 text-base font-bold leading-relaxed">{project.summary}</p>
            <div className="mt-6 flex-1 space-y-4 text-sm font-bold leading-relaxed">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em]">问题</p>
                <p className="mt-1">{project.challenge}</p>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em]">推进方式</p>
                <p className="mt-1">{project.approach}</p>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em]">结果</p>
                <p className="mt-1">{project.result}</p>
              </div>
            </div>
            <Link href={project.link} className="neo-inline-link mt-6 pt-2">
              查看相关内容
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
