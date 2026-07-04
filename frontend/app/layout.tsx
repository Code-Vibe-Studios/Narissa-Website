import "./globals.css";
import "./extras.css";

export const metadata = {
  title: "Narissa by P. Ravali",
  description: "Art that brings emotion to life.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
