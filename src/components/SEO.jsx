
import { Helmet } from "react-helmet-async";

const SITE_NAME = "S M Lok Kalyan India Foundation";
const SITE_URL = "https://smlkindia.org";

export default function SEO({ title, description, path = "/" }) {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} | Official Website`;

  const canonicalUrl = new URL(path, SITE_URL).href;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
    </Helmet>
  );
}
