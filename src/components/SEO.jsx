import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://portfolio-ainn.vercel.app";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export default function SEO({ title, description, path = "" }) {
  const location = useLocation();
  const currentPath = path || location.pathname;
  const canonicalUrl = `${SITE_URL}${currentPath === "/" ? "/" : currentPath}`;

  useEffect(() => {
    if (title) {
      document.title = title;
    }

    const setMeta = (attr, key, content) => {
      if (!content) return;

      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    setMeta("name", "description", description);
    setMeta("name", "author", "Aindra Moh");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "Aindra Moh");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", DEFAULT_IMAGE);
    setMeta("property", "og:image:alt", "Aindra Moh — Product Builder");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:url", canonicalUrl);
    setMeta("name", "twitter:image", DEFAULT_IMAGE);

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement("link");
      linkCanonical.setAttribute("rel", "canonical");
      document.head.appendChild(linkCanonical);
    }

    linkCanonical.setAttribute("href", canonicalUrl);
  }, [title, description, canonicalUrl]);

  return null;
}
