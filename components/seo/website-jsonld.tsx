import { JsonLd } from "./json-ld";
import { siteConfig } from "@/site.config";
import { localeUrl } from "@/lib/url";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n";

export function WebsiteJsonLd({ locale = DEFAULT_LOCALE }: { locale?: Locale } = {}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: localeUrl(locale),
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: locale,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: localeUrl(locale, "/search?q={search_term_string}"),
      },
      "query-input": "required name=search_term_string",
    },
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
  return <JsonLd data={data} />;
}
