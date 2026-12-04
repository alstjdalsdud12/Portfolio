import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { profile, projects, stackGroups } from "@/lib/projects";

const orbitWords: { label: string; top: string; left?: string; right?: string }[] = [
  { label: "화면", top: "18%", left: "6%" },
  { label: "Spring", top: "46%", left: "4%" },
  { label: "지도", top: "74%", left: "8%" },
  { label: "API", top: "16%", right: "7%" },
  { label: "React", top: "40%", right: "5%" },
  { label: "Unity", top: "64%", right: "8%" },
  { label: "119", top: "80%", right: "14%" },
  { label: "게임", top: "9%", left: "34%" },
  { label: "캐릭터", top: "10%", right: "30%" },
];

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-30 focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        프로젝트로 이동
      </a>
      <SiteHeader />
      <main>
        <section className="relative flex min-h-[calc(100svh-3.5rem)] w-full flex-col items-center justify-center px-5 py-16 sm:px-8">
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium text-index">
              {profile.name} · 풀스택 개발자
            </p>
            <h1 className="mt-4 text-[1.55rem] leading-[1.4] font-semibold tracking-tight sm:text-4xl sm:leading-[1.28] lg:text-5xl lg:leading-[1.22]">
              다양한 개발 경험을
              <br />
              추구하는 개발자를
              <br />
              목표로 하고 있습니다.
            </h1>
            <p className="mx-auto mt-5 max-w-sm text-base leading-7 text-muted-foreground">
              {profile.department} {profile.graduation}.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button render={<Link href="/#projects" />} className="h-11 px-4">
                프로젝트 보기
              </Button>
              <Button
                render={<a href={`mailto:${profile.email}`} />}
                variant="outline"
                className="h-11 bg-background px-4"
              >
                메일
              </Button>
              <Button
                render={<a href={profile.github} target="_blank" rel="noreferrer" />}
                variant="outline"
                className="h-11 bg-background px-4"
              >
                GitHub
              </Button>
            </div>
          </div>
          <ul
            className="pointer-events-none z-10 mt-10 flex max-w-xl flex-wrap justify-center gap-x-5 gap-y-3 lg:absolute lg:inset-0 lg:mt-0 lg:block lg:max-w-none"
            aria-hidden="true"
          >
            {orbitWords.map((word, index) => (
              <li
                key={word.label}
                className="font-mono text-sm tracking-[0.16em] text-index whitespace-nowrap opacity-70 lg:absolute lg:animate-hero-word lg:opacity-0 motion-reduce:animate-none motion-reduce:opacity-70 lg:motion-reduce:opacity-70"
                style={{
                  top: word.top,
                  left: word.left,
                  right: word.right,
                  animationDelay: `${index * 1.7}s`,
                }}
              >
                {word.label}
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-border">
          <nav aria-label="대표 프로젝트" className="mx-auto w-full max-w-6xl border-x border-border bg-card">
            <ol>
              {projects.map((project, position) => (
                <li
                  key={project.slug}
                  className={position < projects.length - 1 ? "border-b border-border" : undefined}
                >
                  <Button
                    render={<Link href={project.href} />}
                    variant="ghost"
                    className="h-auto min-h-28 w-full items-end justify-between gap-4 rounded-none px-5 py-5 text-left whitespace-normal hover:bg-primary hover:text-primary-foreground"
                  >
                    <span>
                      <span className="block font-mono text-xs tracking-[0.18em] text-index group-hover/button:text-primary-foreground">
                        {project.index} · {project.period}
                      </span>
                      <span className="mt-3 block text-2xl font-semibold tracking-tight sm:text-3xl">
                        {project.name}
                      </span>
                      <span className="mt-1 block text-sm text-muted-foreground group-hover/button:text-primary-foreground">
                        {project.role}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-2 text-sm font-medium">
                      사례
                      <ArrowRight aria-hidden="true" />
                    </span>
                  </Button>
                </li>
              ))}
            </ol>
          </nav>
        </section>

        <section id="projects" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
            <p className="font-mono text-xs tracking-[0.18em] text-index">01</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">프로젝트</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              세 프로젝트 모두 공개 서비스 주소는 아직 없습니다. 저장소와 사례로
              맡은 범위를 확인합니다.
            </p>
            <ol className="mt-8 divide-y divide-border border-y border-border">
              {projects.map((project) => (
                <li key={project.slug} className="grid gap-4 py-6 lg:grid-cols-[8rem_1fr_auto] lg:items-start">
                  <p className="font-mono text-xs tracking-[0.16em] text-index">{project.period}</p>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {project.team} · {project.role}
                    </p>
                    <p className="mt-3 max-w-2xl text-base leading-7">{project.summary}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li key={tag} className="border border-border px-2 py-1 text-xs">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      render={<Link href={project.href} />}
                      variant="outline"
                      className="h-11 bg-background px-4"
                    >
                      사례 보기
                    </Button>
                    <Button
                      render={<a href={project.github} target="_blank" rel="noreferrer" />}
                      variant="ghost"
                      className="h-11 px-4"
                    >
                      저장소
                    </Button>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="stack" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
            <p className="font-mono text-xs tracking-[0.18em] text-index">02</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">스택</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              세 저장소에서 실제로 이어진 기술만 적었습니다. 곁의 백엔드는 팀
              서버이고, 본인 담당은 화면입니다.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {stackGroups.map((group) => (
                <li key={group.title} className="border border-border bg-card px-5 py-5">
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
            <p className="font-mono text-xs tracking-[0.18em] text-index">03</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">소개</h2>
            <div className="mt-4 max-w-2xl space-y-4 text-base leading-7 text-muted-foreground">
              <p>
                {profile.department} {profile.studentId}. {profile.graduation}.
              </p>
              <p>
                가면가에서는 화면과 즐겨찾기·일정 API를 맡았습니다. 곁에서는
                프론트엔드로 실패 화면을 고쳤습니다. AI 캐릭터 게임은 클라이언트와
                API, 저장을 혼자 이었습니다.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
            <p className="font-mono text-xs tracking-[0.18em] text-index">04</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">연락</h2>
            <ul className="mt-6 space-y-3 text-base">
              <li>
                <a className="underline-offset-4 hover:underline" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  className="underline-offset-4 hover:underline"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/{profile.githubLogin}
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
