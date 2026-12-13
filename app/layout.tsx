
import type { Metadata } from "next";
import "./globals.css";
import StoreProvider from "../src/store/Provider"

export const metadata: Metadata = {
  title: "Papertrail | Document Workspace",
  description: "Your personal AI-powered document research workspace.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
