import type { Metadata } from "next";
import "./globals.css";
import {Providers} from "./providers"; // Import your provider wrapper

export const metadata: Metadata = {
  title: "LIMS - Laboratory Information Management System",
  description: "Manage laboratory samples and testing configurations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
