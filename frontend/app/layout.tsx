import "./globals.css";
import "./extras.css";

export const metadata = {
  title: "Narissa by P. Ravali",
  description: "Art that brings emotion to life.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><link rel="stylesheet" href="/hero-motion.css" /></head><body>{children}</body></html>;
}
