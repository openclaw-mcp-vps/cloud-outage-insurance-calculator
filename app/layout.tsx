import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cloud Outage Insurance Calculator",
  description: "Calculate potential downtime costs and get insurance quotes for cloud outages. Protect your SaaS or e-commerce business today."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c41b10bb-af8a-46be-b2f5-d7550166c1cd"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
