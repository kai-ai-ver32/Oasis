import type { Metadata } from "next";
import { M_PLUS_Rounded_1c } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const oasisFont = M_PLUS_Rounded_1c({
  variable: "--font-oasis",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "Oasis Community Garden",
  description:
    "Volunteer dashboard and learning hub for the Oasis community garden in Paterson, NJ.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${oasisFont.variable} h-full antialiased`}>
      <body className="min-h-full">
        <LanguageProvider>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster position="bottom-right" />
        </LanguageProvider>
      </body>
    </html>
  );
}
