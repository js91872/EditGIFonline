import { GuideVisual, type GuideKind } from "./GuideVisual";
import { GUIDE_WORKFLOWS } from "./guide-workflows";

interface FaqItem {
  question: string;
  answer: string;
}

interface ToolGuideProps {
  kind: GuideKind;
  title: string;
  paragraphs: string[];
  faqs: FaqItem[];
  links?: { label: string; href: string }[];
}

export function ToolGuide({
  kind,
  title,
  paragraphs,
  faqs,
  links,
}: ToolGuideProps) {
  const workflow = GUIDE_WORKFLOWS[kind];
  return (
    <article className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <div className="guide-lead">
        <div>
          <h3>How to use the tool</h3>
          <ol>
            {workflow.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <GuideVisual kind={kind} />
      </div>
      <div className="guide-check">
        <h3>{workflow.checkTitle}</h3>
        <p>{workflow.check}</p>
      </div>
      <div className="guide-detail mt-5 space-y-3 text-sm leading-relaxed text-slate-600">
        {paragraphs.map((p, i) => (
          <div key={i}>
            {kind === "studio" && (
              <h3 className="font-bold text-slate-900">
                {
                  [
                    "Plan the edit",
                    "Check your download",
                    "Make a square avatar",
                    "Meet an attachment limit",
                    "Adjust playback and colour",
                    "Save a still image",
                  ][i]
                }
              </h3>
            )}
            <p>{p}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-slate-100 pt-6">
        <h3 className="text-base font-semibold text-slate-900">
          Frequently Asked Questions
        </h3>
        <dl className="mt-4 space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-lg border border-slate-100 bg-slate-50 p-4"
            >
              <dt className="text-sm font-semibold text-slate-900">
                {faq.question}
              </dt>
              <dd className="mt-1 text-sm text-slate-600">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
      {links?.length ? (
        <nav aria-label="Related GIF tools" className="guide-links">
          {links.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </article>
  );
}
