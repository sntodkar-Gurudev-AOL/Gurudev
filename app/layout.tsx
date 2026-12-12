import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shekhar Todkar | Techno-Spiritual Learning",
  description: "Personal portfolio of Shekhar Todkar, Assistant Professor, educator and techno-spiritual learning facilitator."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
