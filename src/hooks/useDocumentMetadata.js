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
            ? `${siteUrl}/`
            : `${siteUrl}${currentPath.replace(/\/+$/, "")}`);
    const image = options.image || `${siteUrl}/arthovista_ogimg.jpg`;
    const imageAlt = options.imageAlt || title || "ArthoVista";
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

    const removeMetaTag = (attribute, key) => {
      document.head
        .querySelectorAll(`meta[${attribute}="${key}"]`)
        .forEach((element) => element.remove());
    };

    setMetaTag("name", "description", description);
    setMetaTag("name", "robots", robots);
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:type", type);
    setMetaTag("property", "og:locale", "en_IN");
    setMetaTag("property", "og:site_name", "ArthoVista");
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);

    if (canonicalUrl) {
      setMetaTag("property", "og:url", canonicalUrl);
      setMetaTag("property", "og:image", image);
      setMetaTag("property", "og:image:alt", imageAlt);
      setMetaTag("name", "twitter:image", image);
      setMetaTag("name", "twitter:image:alt", imageAlt);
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
      removeMetaTag("property", "og:url");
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
