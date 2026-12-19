// The four main destinations that show the customer bottom tab bar.
export const MAIN_PAGES = ["/", "/categories", "/ads", "/sell"];
export const normalizePath = (pathname) => pathname.replace(/\/+$/, "") || "/";
export const isMainPage = (pathname) => MAIN_PAGES.includes(normalizePath(pathname));
export const isHomePage = (pathname) => normalizePath(pathname) === "/";
