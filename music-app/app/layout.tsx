import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Music App",
  description: "A music streaming app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh">
      <body className="bg-[#0a0a0a] flex items-center justify-center min-h-screen">
        <div className="w-[390px] min-h-[844px] relative overflow-hidden rounded-[28px] bg-[#0a0a0a]">
          {children}
        </div>
      </body>
    </html>
  );
}
