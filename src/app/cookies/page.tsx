import { pageMetadata } from "@/lib/page-metadata";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMetadata("/cookies/", "Cookie Policy", "How Edit GIF Online uses security cookies and what you can control in your browser.");

export default function CookiesPage() {
  return <article className="trust">
    <h1>Cookie Policy</h1>
    <p>Updated 7 December 2026</p>
    <h2>GIF editing</h2>
    <p>The editor processes GIFs in your browser. It does not set advertising or analytics cookies or save your edits in cookies. Your exported GIF is a separate file that you choose to download.</p>
    <h2>Public site security</h2>
    <p>Cloudflare may set the <code>__cf_bm</code> cookie on editgifonline.com to help distinguish automated traffic from ordinary visits and protect the site from abuse. It expires after 30 minutes of inactivity. Cloudflare uses it for bot protection. It does not store your GIFs or edits. See <a href="https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/">Cloudflare’s cookie documentation</a> for details.</p>
    <h2>Private preview</h2>
    <p>The private preview is hosted on a separate service that may use cookies or similar technologies to manage sign-in, keep your session active and protect access. Those controls belong to the preview host.</p>
    <h2>Browser controls and updates</h2>
    <p>You can use your browser settings to view, delete or block cookies. Blocking preview-session cookies may prevent sign-in. If we add analytics or advertising to the public site, we will update this policy and provide choices where required.</p>
    <p>For questions, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or read the <a href="/privacy/">Privacy Policy</a>.</p>
  </article>;
}
