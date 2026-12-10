import { SITE_NAME, SITE_URL } from "@/lib/site";

export function ToolSchema({ path, title, description }: { path: string; title: string; description: string }) {
  const url = new URL(path, SITE_URL).href;
  const homepage = SITE_URL + "/";
  const websiteId = homepage + "#website";
  const app = {
    "@type": "WebApplication",
    "@id": url + "#application",
    name: title, url, description,
    isPartOf: { "@id": websiteId },
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any with a compatible web browser",
    browserRequirements: "JavaScript and Canvas",
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD" }
  };
  const details = path === "/" ? {
    "@type": "WebSite", "@id": websiteId, name: SITE_NAME, alternateName: "EditGIFOnline", url: homepage,
  } : {
    "@type": "BreadcrumbList", "@id": url + "#breadcrumbs", itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: homepage },
      { "@type": "ListItem", position: 2, name: title, item: url },
    ],
  };
  const data = { "@context": "https://schema.org", "@graph": [details, app] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replaceAll("<","\\u003c")}} />;
}
