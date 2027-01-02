// Di Vercel, render untuk bot (blocking metadata) memberi usePathname() "/index" untuk Home,
// sementara browser memberi "/": samakan agar tidak terjadi hydration mismatch (React #418).
export const normalizePath = (pathname: string) => (pathname === "/index" ? "/" : pathname);

export const isActivePath = (pathname: string, href: string) => {
  const p = normalizePath(pathname);
  // Beranda ("/" atau "/en") hanya aktif bila persis sama, bukan untuk semua halaman di bawahnya.
  return href === "/" || href === "/en" ? p === href : p === href || p.startsWith(`${href}/`);
};
