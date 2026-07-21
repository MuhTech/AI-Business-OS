import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "AI Business OS Africa",
  description: "One dashboard that runs your business.",
};

export default function RootLayout({ children }: { children: ReactNode }): JSX.Element {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  );
}
