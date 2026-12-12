import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Misread",
  description:
    "Find out whether a wrong answer came from the math or from one misread word.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
