import { useEffect } from "react";

export const DEFAULT_TITLE = "Yen Con | Buy and Sell in Bayelsa State";
export const DEFAULT_DESCRIPTION = "Shop products and services from local vendors in Bayelsa State on Yen Con.";

function setMetaTag(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function removeMetaTag(name) {
  const tag = document.querySelector(`meta[name="${name}"]`);
  if (tag) tag.remove();
}

export function usePageSeo({ title, description, noindex = false } = {}) {
  useEffect(() => {
    document.title = title || DEFAULT_TITLE;
    setMetaTag("description", description || DEFAULT_DESCRIPTION);
    if (noindex) {
      setMetaTag("robots", "noindex");
    } else {
      removeMetaTag("robots");
    }

    return () => {
      document.title = DEFAULT_TITLE;
      setMetaTag("description", DEFAULT_DESCRIPTION);
      removeMetaTag("robots");
    };
  }, [title, description, noindex]);
}

export function NoIndex({ children }) {
  usePageSeo({ noindex: true });
  return children;
}
