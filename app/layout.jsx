import "./globals.css";
import { ZAssistant } from "@/components/assistant/z-assistant";
export const metadata = {
  metadataBase: new URL("https://varun.sh"),
  icons: { icon: "/favicon.png" },
  title: {
    default: "AGNORYN — Varun Sharma | Cybersecurity & CTF",
    template: "%s | AGNORYN",
  },
  description:
    "AGNORYN is Varun Sharma: ethical hacker, CTF competitor, developer, and AI and technology explorer. Existing beyond identification.",
  openGraph: {
    title: "AGNORYN — Varun Sharma",
    description:
      "Ethical hacking, CTF competition, software development, and emerging technology.",
    type: "website",
    siteName: "AGNORYN",
  },
  twitter: {
    card: "summary_large_image",
    title: "AGNORYN — Varun Sharma",
    description:
      "Ethical hacking, CTF competition, software development, and emerging technology.",
  },
  robots: { index: true, follow: true },
};
export const viewport = { themeColor: "#030207", colorScheme: "dark" };
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
        <ZAssistant />
      </body>
    </html>
  );
}
