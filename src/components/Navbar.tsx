"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_NAME } from "@/lib/site";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "All-in-One Studio" },
  { href: "/compress-gif/", label: "Compress GIF" },
  { href: "/crop-resize-gif/", label: "Crop & Resize" },
  { href: "/gif-speed-loop/", label: "Speed & Loop" },
  { href: "/transparent-gif/", label: "Transparent BG" },
  { href: "/split-gif-frames/", label: "Split Frames" },
  { href: "/guides/", label: "Guides" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const open = openPath === pathname;

  return (
    <header className="site-top" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        event.preventDefault();
        setOpenPath(null);
        toggle.current?.focus();
      }
    }}>
      <div className="site-nav-inner mx-auto max-w-6xl px-4 py-3.5">
        <Link href="/" onClick={() => setOpenPath(null)} className="site-wordmark">
          <Image src="/brand-mark.svg" alt="" width={36} height={36} className="site-brand-mark" loading="eager" />
          <span aria-label={SITE_NAME}>Edit <span className="brand-gif">GIF</span> Online</span>
        </Link>
        <button type="button" ref={toggle} className="mobile-nav-toggle" aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls="gif-navigation" onClick={() => setOpenPath(open ? null : pathname)}>
          <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
        </button>
        <nav id="gif-navigation" aria-label="Main navigation" className="site-tool-nav" data-open={open}>
          {NAV_LINKS.map(item => (
            <Link key={item.href} href={item.href} onClick={() => setOpenPath(null)}
              aria-current={pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "") ? "page" : undefined}
              prefetch={false}
              className="tool-link rounded-md px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
