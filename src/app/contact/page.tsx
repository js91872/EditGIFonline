import { CONTACT_EMAIL } from "@/lib/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/contact/", "Contact", "Email Edit GIF Online for tool support, accessibility feedback, or privacy questions.");



export default function ContactPage() {
  return <article className="trust">
    <h1>Contact us</h1>
    <p>For help with Edit GIF Online, feedback on the tools, or privacy questions, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    <h2>Report a tool issue</h2>
    <p>Include the tool name, your device and browser, the steps you followed, and what happened. For an export issue, include the GIF size, frame count, and relevant settings if you know them. If you can reproduce it with the built-in sample, you can share the steps without sending your own file.</p>
    <h2>Suggest an improvement</h2>
    <p>Tell us what you were trying to do, where you got stuck, and what result you needed. For accessibility feedback, tell us which control was hard to use and whether you were using a keyboard, touch input, or a screen reader.</p>
    <h2>Privacy questions</h2>
    <p>See the <a href="/privacy/">privacy policy</a> for how Edit GIF Online handles files. If you email about a file-processing issue, describe the problem first and leave out any confidential files.</p>
  </article>;
}
