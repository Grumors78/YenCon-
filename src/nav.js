// The four main destinations that show the customer bottom tab bar.
export const MAIN_PAGES = ["/", "/categories", "/ads", "/sell"];
export const normalizePath = (pathname) => pathname.replace(/\/+$/, "") || "/";
export const isMainPage = (pathname) => MAIN_PAGES.includes(normalizePath(pathname));
export const isHomePage = (pathname) => normalizePath(pathname) === "/";
export const hasInlineHeader = (pathname) => {
  const p = normalizePath(pathname);
  return (
    p === "/notifications" ||
    p === "/support" ||
    p === "/saved" ||
    p.startsWith("/category/") ||
    p === "/dashboard" ||
    p.startsWith("/dashboard/")
  );
};
