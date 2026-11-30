import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Geger Ban & Velg | Banjaranyar, Baureno",
  description:
    "Katalog ban baru dan bekas, layanan tambal ban, nitrogen, serta servis ban dan velg di Geger Ban & Velg, Banjaranyar, Baureno, Bojonegoro.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
