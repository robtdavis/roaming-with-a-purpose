import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Robert Davis | Salesforce Solution Architect",
  description: "The portfolio of Robert Davis, a hands-on Salesforce Solution Architect who connects people, process, data, security, and technology.",
  openGraph: {
    title: "Robert Davis | Salesforce Solution Architect",
    description: "Complex business problems. Practical Salesforce architecture. Solutions that hold together.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Robert Davis — Salesforce Solution Architect" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Robert Davis | Salesforce Solution Architect",
    description: "Complex business problems. Practical Salesforce architecture. Solutions that hold together.",
    images: ["/og.png"],
  },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-8Q4HKFVH6G" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-8Q4HKFVH6G');
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
