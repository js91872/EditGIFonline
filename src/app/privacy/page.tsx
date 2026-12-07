import { pageMetadata } from "@/lib/page-metadata";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMetadata("/privacy/", "Privacy Policy", "How Edit GIF Online handles GIFs, website requests, cookies and information you send by email.");

export default function PrivacyPage() {
  return <article className="trust">
    <h1>Privacy Policy</h1>
    <p>Updated 7 December 2026</p>
    <p>This policy describes how Edit GIF Online, operated by Jaspal Singh, handles information when you use the website or contact us.</p>
    <h2>Files you edit</h2>
    <p>The editor processes the files you open in your browser. It does not send your original files, edits or exports to our servers. Exported files are saved on your device when you download them. If you attach a file to a support email, it is handled as correspondence and leaves your device through your email provider.</p>
    <h2>Website delivery and security</h2>
    <p>Our hosting provider may process technical information such as your IP address, browser type, requested pages and request times to deliver the website, diagnose errors and protect it from abuse. The private preview host may also process account and session information to control access. These records are handled under the provider’s retention and security practices.</p>
    <h2>Support and correspondence</h2>
    <p>If you email us, we receive your address and the information you choose to share. We use it to respond, investigate issues and keep a record of relevant requests. Our email provider processes messages to deliver and store them. We keep correspondence as long as needed for these purposes or as required by applicable law.</p>
    <h2>Cookies, analytics and advertising</h2>
    <p>The GIF editor currently includes no advertising or analytics trackers. Cloudflare may set the <code>__cf_bm</code> security cookie on the public site to help detect automated traffic and prevent abuse. The private preview host may use cookies or similar technologies for sign-in and security. See the <a href="/cookies/">Cookie Policy</a> for details.</p>
    <h2>Your privacy choices</h2>
    <p>Depending on applicable law, you may have rights to access, correct or delete personal information, or to object to or restrict certain processing. Contact us to make a request or ask about information we hold. We may need to verify your identity before acting on a request.</p>
    <h2>Contact and updates</h2>
    <p>Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with privacy questions. If our practices change, we will update this notice and its effective date.</p>
  </article>;
}
