import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Gamepad2,
  GitBranch,
  HeartPulse,
  MapPinned,
} from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProjectHref, profile, projects, stackGroups } from "@/lib/projects";

const projectVisuals = [
  {
    slug: "gmg",
    theme: "project-blue",
    label: "MAP / TRAVEL",
    title: "선택한 여행지가 실제 일정이 되도록.",
    description:
      "여행 조건과 지역 선택, 장소 탐색, 즐겨찾기, AI 일정 생성까지 끊기지 않는 하나의 흐름으로 연결했습니다.",
    icon: MapPinned,
    images: [
      { src: "/projects/gmg/gmg1.png", width: 537, height: 866, alt: "가면가 여행 조건 입력 화면" },
      { src: "/projects/gmg/gmg2.png", width: 535, height: 871, alt: "가면가 지도 지역 선택 화면" },
      { src: "/projects/gmg/gmg3.png", width: 537, height: 867, alt: "가면가 관광지 탐색 화면" },
      { src: "/projects/gmg/gmg4.png", width: 537, height: 867, alt: "가면가 즐겨찾기 화면" },
      { src: "/projects/gmg/gmg5.png", width: 535, height: 867, alt: "가면가 AI 여행 일정 화면" },
    ],
  },
  {
    slug: "gyeot",
    theme: "project-red",
    label: "CARE / EMERGENCY",
    title: "실패해도 다음 행동을 선택할 수 있도록.",
    description:
      "응급 상황에서 119 신고, 직접 증상 선택, 사진 확인, 주변 응급실 탐색으로 빠르게 이어지는 화면을 만들었습니다.",
    icon: HeartPulse,
    images: [
      { src: "/projects/gyeot/gyeot1.png", width: 345, height: 752, alt: "곁 응급 도우미 첫 화면" },
      { src: "/projects/gyeot/gyeot2.png", width: 345, height: 751, alt: "곁 119 신고 안내 화면" },
      { src: "/projects/gyeot/gyeot3.png", width: 347, height: 751, alt: "곁 사진 또는 증상 선택 화면" },
      { src: "/projects/gyeot/gyeot4.png", width: 347, height: 755, alt: "곁 증상 직접 선택 화면" },
      { src: "/projects/gyeot/gyeot5.png", width: 327, height: 661, alt: "곁 주변 응급실 지도 화면" },
    ],
  },
  {
    slug: "vibe-coding-project",
    theme: "project-lime",
    label: "AI / GAME",
    title: "한 줄의 아이디어를 플레이 가능한 캐릭터로.",
    description:
      "캐릭터 생성과 저장, 마을과 던전, 스킬과 상태 관리까지 Unity 클라이언트와 API를 직접 이어 완성했습니다.",
    icon: Gamepad2,
    images: [
      { src: "/projects/vibe/vibe1.png", width: 441, height: 796, alt: "AI 캐릭터 게임 타이틀 화면" },
      { src: "/projects/vibe/vibe2.png", width: 440, height: 787, alt: "AI 캐릭터 게임 캐릭터 선택 화면" },
      { src: "/projects/vibe/vibe3.png", width: 440, height: 786, alt: "AI 캐릭터 게임 마을 메뉴 화면" },
      { src: "/projects/vibe/vibe4.png", width: 442, height: 786, alt: "AI 캐릭터 게임 전투 화면" },
      { src: "/projects/vibe/vibe5.png", width: 445, height: 785, alt: "AI 캐릭터 게임 캐릭터 상태 화면" },
    ],
  },
] as const;

export default function Home() {
  return (
    <div className="portfolio-shell">
      <a href="#projects" className="skip-link">
        프로젝트로 이동
      </a>
      <SiteHeader />

      <ViewTransition
        enter={{
          "nav-forward": "nav-forward",
          "nav-back": "nav-back",
          default: "none",
        }}
        exit={{
          "nav-forward": "nav-forward",
          "nav-back": "nav-back",
          default: "none",
        }}
        default="none"
      >
        <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />

          <div className="hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="status-dot" />
                FULL-STACK DEVELOPER · 2026
              </div>
              <h1 id="hero-title">
                아이디어를
                <br />
                실제 동작하는
                <br />
                <em>서비스로.</em>
              </h1>
              <p className="hero-description">
                화면에서 멈추지 않고 API와 데이터까지 연결합니다. 사용자가 다음
                행동을 놓치지 않는 흐름을 만드는 개발자 최민영입니다.
              </p>
              <div className="hero-actions">
                <a className="action-primary" href="#projects">
                  프로젝트 탐색
                  <ArrowDown aria-hidden="true" />
                </a>
                <a
                  className="action-secondary"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="signal-map" aria-label="대표 프로젝트 바로가기">
              <div className="signal-orbit signal-orbit-one" aria-hidden="true" />
              <div className="signal-orbit signal-orbit-two" aria-hidden="true" />
              <span className="signal-crosshair" aria-hidden="true" />
              {projectVisuals.map((visual, index) => {
                const Icon = visual.icon;
                const project = projects.find((item) => item.slug === visual.slug);

                return (
                  <a
                    key={visual.slug}
                    href={`#${visual.slug}`}
                    className={`signal-node signal-node-${index + 1} ${visual.theme}`}
                  >
                    <span className="signal-node-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span>
                      <span className="signal-node-index">0{index + 1}</span>
                      <strong>{project?.name}</strong>
                      <small>{visual.label}</small>
                    </span>
                  </a>
                );
              })}
              <div className="signal-center" aria-hidden="true">
                <span>3</span>
                <small>LIVE PROJECTS</small>
              </div>
            </div>
          </div>

          <div className="hero-meta">
            <span>SEOUL · KR</span>
            <span>{profile.department}</span>
            <span>{profile.graduation}</span>
          </div>
        </section>

        <section id="projects" className="projects-section" aria-labelledby="projects-title">
          <div className="section-intro">
            <p className="section-index">01 / SELECTED WORK</p>
            <h2 id="projects-title">세 가지 아이디어,<br />세 가지 동작하는 결과.</h2>
            <p>
              서로 다른 문제를 화면, 서버, 데이터의 연결로 풀었습니다. 각 화면을
              따라가며 제가 맡은 범위와 선택을 확인할 수 있습니다.
            </p>
          </div>

          <div className="project-showcases">
            {projectVisuals.map((visual, position) => {
              const project = projects.find((item) => item.slug === visual.slug);
              const Icon = visual.icon;

              if (!project) return null;

              return (
                <article
                  id={visual.slug}
                  key={visual.slug}
                  className={`project-showcase ${visual.theme}`}
                >
                  <div className="project-backdrop" aria-hidden="true">
                    <span>0{position + 1}</span>
                  </div>

                  <div className="project-heading">
                    <div>
                      <p className="project-kicker">
                        <Icon aria-hidden="true" />
                        PROJECT 0{position + 1} · {visual.label}
                      </p>
                      <ViewTransition
                        name={`project-title-${project.slug}`}
                        share="project-title-morph"
                        default="none"
                      >
                        <h3>{project.name}</h3>
                      </ViewTransition>
                    </div>
                    <p className="project-period">{project.period}</p>
                  </div>

                  <div className="project-story">
                    <div>
                      <p className="project-role">{project.team} · {project.role}</p>
                      <h4>{visual.title}</h4>
                    </div>
                    <div>
                      <p>{visual.description}</p>
                      <ul className="project-tags" aria-label={`${project.name} 기술`}>
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="screen-deck" aria-label={`${project.name} 주요 화면`}>
                    {visual.images.map((image, imageIndex) => (
                      <figure
                        key={image.src}
                        className={`screen-frame screen-frame-${imageIndex + 1}`}
                      >
                        <div className="screen-chrome" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                          <small>SCREEN {String(imageIndex + 1).padStart(2, "0")}</small>
                        </div>
                        <Image
                          src={image.src}
                          width={image.width}
                          height={image.height}
                          sizes="(max-width: 640px) 64vw, (max-width: 1024px) 28vw, 19vw"
                          alt={image.alt}
                        />
                      </figure>
                    ))}
                  </div>

                  <div className="project-links">
                    <Link
                      className="project-link-primary"
                      href={getProjectHref(project.href)}
                      transitionTypes={["nav-forward"]}
                    >
                      프로젝트 사례
                      <ArrowRight aria-hidden="true" />
                    </Link>
                    <a
                      className="project-link-secondary"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <GitBranch aria-hidden="true" />
                      저장소
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="stack" className="system-section" aria-labelledby="system-title">
          <div className="section-intro section-intro-dark">
            <p className="section-index">02 / SYSTEM MAP</p>
            <h2 id="system-title">기술을 나열하지 않고,<br />어디에 연결했는지 보여줍니다.</h2>
          </div>

          <div className="system-map">
            <div className="system-core">
              <span>BUILD</span>
              <strong>IDEA</strong>
              <small>TO SERVICE</small>
            </div>
            <ul>
              {stackGroups.map((group, index) => (
                <li key={group.title} className={`system-card system-card-${index + 1}`}>
                  <span>0{index + 1}</span>
                  <h3>{group.title}</h3>
                  {group.items.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="about-section" aria-labelledby="about-title">
          <p className="section-index">03 / APPROACH</p>
          <div className="about-grid">
            <h2 id="about-title">
              화면 뒤까지
              <br />
              <em>연결합니다.</em>
            </h2>
            <div className="about-principles">
              <article>
                <span>01</span>
                <h3>아이디어를 구조로</h3>
                <p>사용자 흐름을 먼저 정리하고 필요한 화면, API, 데이터를 나눕니다.</p>
              </article>
              <article>
                <span>02</span>
                <h3>실패도 경험으로</h3>
                <p>정상 화면뿐 아니라 로딩, 빈 상태, 서버 오류 이후의 행동을 설계합니다.</p>
              </article>
              <article>
                <span>03</span>
                <h3>끝까지 동작하도록</h3>
                <p>프론트엔드에서 멈추지 않고 실제 저장과 외부 서비스 연결까지 완성합니다.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <div>
            <p className="section-index">04 / CONTACT</p>
            <h2 id="contact-title">
              다음 아이디어를
              <br />
              함께 움직여 볼까요?
            </h2>
          </div>
          <div className="contact-actions">
            <a href={`mailto:${profile.email}`}>
              {profile.email}
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              github.com/{profile.githubLogin}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>
        </main>
      </ViewTransition>

      <SiteFooter />
    </div>
  );
}
