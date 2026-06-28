import type { Metadata } from "next";
import { ReactNode } from "react";

import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Index POS",
  description: "Index CRM/ERP uchun kassir POS interfeysi.",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body suppressHydrationWarning className="bg-cosmic">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
