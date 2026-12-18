import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GroupPulse — Student-First Group Work Coordinator",
  description:
    "Solve group assignment free-riding with clear task ownership, leader assignment, and an optional lecturer bubble map.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
