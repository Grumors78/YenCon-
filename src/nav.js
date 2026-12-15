// The bottom navigation is reserved for the home page only.
export const MAIN_PAGES = ["/"];
export const isMainPage = (pathname) => MAIN_PAGES.includes(pathname.replace(/\/+$/, "") || "/");
