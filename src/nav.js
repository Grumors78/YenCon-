// The four main pages. These keep the bottom bar. Every other page shows a back arrow at the top instead.
export const MAIN_PAGES = ["/", "/categories", "/ads", "/sell"];
export const isMainPage = (pathname) => MAIN_PAGES.includes(pathname.replace(/\/+$/, "") || "/");
