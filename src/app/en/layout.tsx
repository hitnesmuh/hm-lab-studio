/**
 * Bagian English situs (/en/...). Layout akar tetap satu (header, footer, tab bar membaca bahasa dari URL);
 * layout ini menandai konten sebagai English dan memasang <html lang="en"> sebelum paint.
 */
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang="en"` }} />
      <div lang="en">{children}</div>
    </>
  );
}
