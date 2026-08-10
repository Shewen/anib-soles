import { useEffect } from "react";

export default function SEO({
  title,
  description,
  path = "/",
}) {
  const siteName = "Anib Soles";
  const baseUrl = "https://anibsoles.com";

  useEffect(() => {
    document.title = title
      ? `${title} | ${siteName}`
      : `${siteName} | Premium Handcrafted Shoes & Luxury Bags`;

    const fullUrl = `${baseUrl}${path}`;

    // Description
    let descriptionTag = document.querySelector(
      'meta[name="description"]'
    );

    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.setAttribute("name", "description");
      document.head.appendChild(descriptionTag);
    }

    descriptionTag.setAttribute(
      "content",
      description
    );

    // Canonical
    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", fullUrl);

    // Open Graph title
    let ogTitle = document.querySelector(
      'meta[property="og:title"]'
    );

    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      ogTitle.setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }

    ogTitle.setAttribute(
      "content",
      title
        ? `${title} | ${siteName}`
        : siteName
    );

    // Open Graph description
    let ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );

    if (!ogDescription) {
      ogDescription = document.createElement("meta");
      ogDescription.setAttribute(
        "property",
        "og:description"
      );
      document.head.appendChild(ogDescription);
    }

    ogDescription.setAttribute(
      "content",
      description
    );

    // Open Graph URL
    let ogUrl = document.querySelector(
      'meta[property="og:url"]'
    );

    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute(
        "property",
        "og:url"
      );
      document.head.appendChild(ogUrl);
    }

    ogUrl.setAttribute("content", fullUrl);

  }, [title, description, path]);

  return null;
}