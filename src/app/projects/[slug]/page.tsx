import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { AnimatedRouteLink } from "@/components/animated-route-link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProject, getProjectHref, getProjectTone, projects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

const assetBase = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "프로젝트 · 최민영" };
  }

  return {
    title: `${project.name} · 최민영`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const tone = getProjectTone(project.slug);
  const theme =
    tone === "blue" ? "project-blue" : tone === "red" ? "project-red" : "project-lime";
  const others = projects.filter((item) => item.slug !== project.slug);

  return (
    <div className={`portfolio-shell ${theme}`}>
      <SiteHeader />
      <main className="route-page case-page">
        <section className="case-hero" aria-labelledby="case-title">
          <div className="case-glow" aria-hidden="true" />
          <div className="case-hero-inner">
            <p className="case-kicker">
              CASE {project.index} · {project.period}
            </p>
            <h1 id="case-title">{project.name}</h1>
            <p className="case-role">
              {project.team}
              <span>{project.role}</span>
            </p>
            <p className="case-lead">{project.summary}</p>
            <p className="case-note-line">{project.serviceNote}</p>
            <div className="case-actions">
              <a className="project-link-primary" href={project.github} target="_blank" rel="noreferrer">
                저장소
                <ArrowUpRight aria-hidden="true" />
              </a>
              {project.links.map((link) => (
                <a
                  key={link.href}
                  className="project-link-secondary"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
              <AnimatedRouteLink
                href="/#projects"
                direction="back"
                tone={tone}
                transitionLabel="프로젝트"
                className="project-link-secondary"
              >
                목록
              </AnimatedRouteLink>
            </div>
          </div>
        </section>

        <section className="case-reel" aria-label={`${project.name} 화면`}>
          <div className="case-reel-head">
            <p>SCREENS</p>
            <h2>
              {project.slug === "vibe-coding-project"
                ? "화면마다 설명, 기술, 동작을 적습니다."
                : "화면마다 담당, 기술, 동작을 적습니다."}
            </h2>
          </div>
          <ol>
            {project.screens.map((screen, index) => (
              <li
                key={screen.src}
                className={index % 2 === 1 ? "case-shot case-shot-flip" : "case-shot"}
                style={{ ["--i" as string]: index }}
              >
                <figure className="screen-frame">
                  <div className="screen-chrome" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <small>0{index + 1}</small>
                  </div>
                  <Image
                    src={`${assetBase}${screen.src}`}
                    width={screen.width}
                    height={screen.height}
                    alt={screen.alt}
                  />
                </figure>
                <div className="case-caption">
                  <p className={screen.mine ? "case-badge case-badge-mine" : "case-badge"}>
                    {screen.mine ? "맡은 화면" : "팀 화면"}
                  </p>
                  <h3>{screen.title}</h3>
                  <dl className="case-meta">
                    <div>
                      <dt>{project.slug === "vibe-coding-project" ? "설명" : "담당"}</dt>
                      <dd>{screen.owner}</dd>
                    </div>
                    <div>
                      <dt>기술</dt>
                      <dd>{screen.tech}</dd>
                    </div>
                    <div>
                      <dt>동작</dt>
                      <dd>{screen.behavior}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-board" aria-label="깃허브에 남은 역할">
          {project.beats.map((beat, index) => (
            <article key={beat.label} className="case-beat" style={{ ["--i" as string]: index }}>
              <p>{beat.label}</p>
              <h2>{beat.title}</h2>
              <p>{beat.body}</p>
            </article>
          ))}
        </section>

        <nav className="case-others" aria-label="다른 프로젝트">
          {others.map((item) => (
            <AnimatedRouteLink
              key={item.slug}
              href={getProjectHref(item.href)}
              tone={getProjectTone(item.slug)}
              transitionLabel={item.name}
              className="case-other"
            >
              <small>{item.index}</small>
              <strong>{item.name}</strong>
            </AnimatedRouteLink>
          ))}
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}
