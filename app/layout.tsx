import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Asif | AI & Machine Learning Engineer",
  description:
    "AI/ML engineer building intelligent applications, computer vision systems, RAG pipelines, and multi-agent solutions.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Muhammad Asif | AI & Machine Learning Engineer",
    description: "Building practical AI systems from research to deployment.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
