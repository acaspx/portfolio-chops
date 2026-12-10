import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@fontsource-variable/fraunces/full.css";
import "./globals.css";
import "./board.css";
import Board from "@/components/Board";
import { getActivity } from "@/lib/github";

// Geist and Geist Mono were drawn as a pair, so the headlines and the mono labels
// share proportions and stroke weight. next/font self-hosts both at build time;
// no runtime Google request.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://studioacas.com"),
  title: "Anton Castro · Design Engineer",
  description:
    "Anton Castro, Design Engineer. Designs and builds AI products from first prototype to shipped code: four 0→1s across healthcare, fintech, and govtech.",
  openGraph: {
    title: "Anton Castro · Design Engineer",
    description:
      "Design engineer building AI products in code. Four 0→1s across healthcare, fintech, and govtech.",
    type: "website",
  },
};

/**
 * The board is the whole site, so it lives here and never remounts. The pages under
 * it (/ and /work/<slug>) render nothing of their own: the address only decides
 * which card is open, and the board's engine reads that from the URL.
 */
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const activity = await getActivity();
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body data-theme="dark">
        <Board activity={activity} />
        {children}
      </body>
    </html>
  );
}
