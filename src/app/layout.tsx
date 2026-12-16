import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Misread — Learn the question before solving it",
  description:
    "A multilingual math word-problem tutor that checks meaning and calculation before suggesting what to practice.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
