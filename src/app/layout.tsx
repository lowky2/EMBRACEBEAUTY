import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { Toaster } from "@/components/ui/sonner";
import CursorSpinWrapper from "@/components/CursorSpinWrapper";

export const metadata: Metadata = {
  title: "Embrace Beauty - Luxury Makeup & Beauty Services",
  description: "Transformative beauty experiences that embrace your unique style and enhance your natural beauty. Professional makeup services, bridal artistry, and beauty training courses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "EmbraceBeauty", "version": "1.0.0", "greeting": "Welcome to Embrace Beauty"}'
        />
        <CursorSpinWrapper>
          {children}
        </CursorSpinWrapper>
        <Toaster />
        <VisualEditsMessenger />
      </body>
    </html>
  );
}