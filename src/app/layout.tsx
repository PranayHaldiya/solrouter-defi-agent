import type { Metadata } from "next";
import PrivyWrapper from "@/components/providers/PrivyWrapper";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

export const metadata: Metadata = {
  title: "SolRouter DeFi Agent — Private Encrypted AI",
  description:
    "Private DeFi intelligence agent powered by SolRouter encrypted inference. Research tokens, audit wallets, discover alpha — all end-to-end encrypted.",
   icons: {
    icon: "/logo.png",
  },
  };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen bg-background">
        <PrivyWrapper>
          <TooltipProvider>{children}</TooltipProvider>
        </PrivyWrapper>
      </body>
    </html>
  );
}
