import type { Metadata } from "next";
import { JetBrains_Mono, Tektur } from "next/font/google";
import Stage from "@/components/shell/Stage";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

const tektur = Tektur({
  variable: "--font-tektur",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "InteractUp — India's largest youth network",
  description:
    "A 100% free global public speaking & leadership community for students, professionals and founders.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" className={`${tektur.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <Stage>{children}</Stage>
      </body>
    </html>
  );
}
