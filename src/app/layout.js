import "./globals.css";
import { siteData } from "@/data/siteData";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: siteData.metadata.title,
  description: siteData.metadata.description,
  icons: {
    icon: [{ url: siteData.favicon, type: "image/png" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          {siteData.accessibility.skipToContent}
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
