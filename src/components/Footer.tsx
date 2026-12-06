import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row">
        <Link href="/" className="site-wordmark"><img src="/brand-mark.svg" alt="" width="32" height="32" /><span aria-label={SITE_NAME}>Edit <span className="brand-gif">GIF</span> Online</span></Link>
        <nav aria-label="Site information" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          <Link href="/guides/">Guides</Link>
          <Link href="/about/">About</Link>
          <Link href="/contact/">Contact</Link>
          <Link href="/privacy/">Privacy Policy</Link>
          <Link href="/terms/">Terms of Use</Link>
          <Link href="/cookies/">Cookie Policy</Link>
        </nav>
      </div>
    </footer>
  );
}
