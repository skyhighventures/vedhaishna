import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vedhaishna — One Platform, Endless Solutions",
  description: "AI-powered financial, legal, healthcare and travel services through one secure platform.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
