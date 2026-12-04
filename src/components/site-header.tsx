"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/lib/projects";

const navItems = [
  { href: "/#projects", label: "WORK", index: "01" },
  { href: "/#stack", label: "SYSTEM", index: "02" },
  { href: "/#about", label: "ABOUT", index: "03" },
  { href: "/#contact", label: "CONTACT", index: "04" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-wordmark" aria-label={`${profile.name} 홈`}>
          <span>MY</span>
          <strong>{profile.name}</strong>
        </Link>

        <nav aria-label="섹션" className="desktop-nav">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <span>{item.index}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{open ? "메뉴 닫기" : "메뉴 열기"}</span>
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="섹션" className="mobile-nav">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span>{item.index}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
