import { pageMetadata } from "@/lib/page-metadata";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMetadata("/terms/", "Terms of Use", "Terms for using the browser-based GIF tools on Edit GIF Online.");

export default function TermsPage() {
  return <article className="trust">
    <h1>Terms of Use</h1>
    <p>Effective 6 December 2026</p>
    <p>These terms govern use of Edit GIF Online, operated by Jaspal Singh. The site provides tools for editing and exporting animated GIFs in your browser.</p>
    <h2>Your files and permissions</h2>
    <p>You retain any rights you already have in the files you edit. Use the tools only with files you have permission to modify, and check that you have permission to share the results. Using the editor does not grant us rights over your files.</p>
    <h2>Acceptable use</h2>
    <p>Use the site lawfully. Do not interfere with the website, attempt to access restricted areas without permission, or use the tools to infringe someone else’s rights.</p>
    <h2>Export limits and compatibility</h2>
    <p>Keep a copy of your original and review the export before relying on it. Editing can change colours, dimensions, timing and transparency. Upload limits and playback behaviour can differ across platforms. A preset is a starting point, and acceptance by another service depends on its own requirements.</p>
    <h2>Availability and liability</h2>
    <p>The tools are provided as available. Browser support, features and limits may change. To the extent permitted by law, we do not guarantee uninterrupted operation or suitability for a particular purpose. These terms do not limit rights or remedies that cannot be excluded under applicable law.</p>
    <h2>Privacy and contact</h2>
    <p>See the <a href="/privacy/">Privacy Policy</a> for how information is handled. For questions about these terms or to report a rights concern, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
  </article>;
}
