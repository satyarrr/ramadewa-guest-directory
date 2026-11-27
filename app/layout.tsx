import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./tailwind.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display-next" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body-next" });

export const metadata: Metadata = {
  title: "Ramadewa Villa — Guest Directory",
  description: "Guest directory for Ramadewa Villa in Laksmana Estate, Seminyak, Bali — villa info, house rules, contact, and nearby recommendations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} scroll-smooth motion-reduce:scroll-auto`}
    >
      <body className="bg-paper font-sans text-ink leading-relaxed antialiased selection:bg-brand/20 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
