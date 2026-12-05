import { useEffect } from "react";

export default function useDocumentMetadata(
  title,
  description,
  options = {}
) {
  useEffect(() => {
    const siteUrl = "https://www.arthovista.com";
    const currentPath = window.location.pathname;
    const canonicalUrl =
      options.canonical === false
        ? ""
        : options.canonical ||
          (currentPath === "/"
            ? siteUrl
            : `${siteUrl}${currentPath.replace(/\/+$/, "")}`);
    const image = options.image || `${siteUrl}/logo.png`;
    const heroImage = options.heroImage;
    const robots =
      options.robots ||
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
    const type = options.type || "website";
    if (title) {
      document.title = title;
    }

    const upsertHeadElement = (selector, createElement, setAttributes) => {
      const elements = [...document.head.querySelectorAll(selector)];
      const element = elements.shift() || createElement();
      elements.forEach((duplicate) => duplicate.remove());
      setAttributes(element);
      if (!element.isConnected) document.head.appendChild(element);
      return element;
    };

    const setMetaTag = (attribute, key, content) =>
      upsertHeadElement(
        `meta[${attribute}="${key}"]`,
        () => {
          const element = document.createElement("meta");
          element.setAttribute(attribute, key);
          return element;
        },
        (element) => element.setAttribute("content", content)
      );

    setMetaTag("name", "description", description);
    setMetaTag("name", "robots", robots);
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:type", type);
    setMetaTag("property", "og:site_name", "ArthoVista");
    setMetaTag("property", "og:image", image);
    setMetaTag("property", "og:image:alt", options.imageAlt || "ArthoVista");
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", image);

    if (canonicalUrl) {
      upsertHeadElement(
        'link[rel="canonical"]',
        () => {
          const element = document.createElement("link");
          element.setAttribute("rel", "canonical");
          return element;
        },
        (element) => element.setAttribute("href", canonicalUrl)
      );
    } else {
      document.head
        .querySelectorAll('link[rel="canonical"]')
        .forEach((element) => element.remove());
    }

    document.head
      .querySelectorAll('link[rel="preload"][as="image"]')
      .forEach((element) => element.remove());
    if (heroImage) {
      const preload = document.createElement("link");
      preload.setAttribute("rel", "preload");
      preload.setAttribute("as", "image");
      preload.setAttribute("href", heroImage);
      preload.setAttribute("fetchpriority", "high");
      document.head.appendChild(preload);
    }
  }, [
    title,
    description,
    options.canonical,
    options.heroImage,
    options.image,
    options.imageAlt,
    options.robots,
    options.type,
  ]);
}