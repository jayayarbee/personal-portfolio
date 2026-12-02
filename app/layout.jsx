import Header from "../components/header";
import { SocialLinks } from "../components/shared";
import { profile } from "../content/portfolio";
import "./globals.css";

export const metadata = {
  title: { default: "Jihan Bangara | Portfolio", template: "%s | Jihan Bangara" },
  description: "Software and design portfolio of Jihan Abdul Rahman Bangara, an engineering student in Mangaluru.",
  icons: { icon: "/icon.svg" },
};

const themeScript = `try { const theme = localStorage.getItem("portfolio-theme"); if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme; } catch {}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="site-footer"><div className="shell footer-inner">
          <span>{profile.name}</span><SocialLinks />
        </div></footer>
      </body>
    </html>
  );
}
