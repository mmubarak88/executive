import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Executive — A Place Where Business Happens",
  description:
    "A premium business, hospitality and executive ecosystem in New Cairo, Egypt. Private offices, executive suites, boardrooms, events and business connections in one address.",
  metadataBase: new URL("https://theexecutive.example"),
  openGraph: {
    title: "The Executive — A Place Where Business Happens",
    description:
      "A premium business, hospitality and executive ecosystem in New Cairo, Egypt.",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Executive — A Place Where Business Happens",
    description:
      "A premium business, hospitality and executive ecosystem in New Cairo, Egypt.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-[var(--color-ivory)] font-body text-[var(--color-ink)] antialiased">
        {children}
      </body>
    </html>
  );
}
