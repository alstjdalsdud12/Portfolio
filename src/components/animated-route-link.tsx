"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type MouseEvent, type ReactNode } from "react";

type AnimatedRouteLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  direction?: "forward" | "back";
  tone?: "blue" | "red" | "lime";
  transitionLabel: string;
};

export function AnimatedRouteLink({
  href,
  children,
  className,
  direction = "forward",
  tone = "lime",
  transitionLabel,
}: AnimatedRouteLinkProps) {
  const router = useRouter();
  const [active, setActive] = useState(false);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();

    if (active) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(href);
      return;
    }

    setActive(true);
    window.setTimeout(() => router.push(href), 560);
  }

  return (
    <>
      <Link href={href} className={className} onClick={handleClick}>
        {children}
      </Link>
      {active ? (
        <div
          className={`route-curtain route-curtain-${direction} route-curtain-${tone}`}
          role="status"
          aria-live="assertive"
          aria-label={`${transitionLabel} 페이지로 이동 중`}
        >
          <span className="route-curtain-panel route-curtain-panel-one" />
          <span className="route-curtain-panel route-curtain-panel-two" />
          <span className="route-curtain-panel route-curtain-panel-three" />
          <span className="route-curtain-scan" aria-hidden="true" />
          <span className="route-curtain-copy">
            <small>{direction === "forward" ? "OPENING CASE" : "RETURNING TO WORK"}</small>
            <strong>{transitionLabel}</strong>
          </span>
        </div>
      ) : null}
    </>
  );
}
