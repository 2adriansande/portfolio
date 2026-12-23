import { Bricolage_Grotesque } from "next/font/google";
import Navbar from "@/components/Navbar";
import Toaster from "@/components/Toaster";
import { ME } from "@/data/portfolio";
import "./globals.css";

const font = Bricolage_Grotesque({ subsets: ["latin"] });

export const metadata = {
  title: { default: `${ME.name} | Portfolio`, template: `%s | ${ME.name}` },
  description: `Portfolio of ${ME.name}: projects, skills and contact details.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={font.className}>
        <div className="mx-auto max-w-6xl px-3 pb-6">
          <Navbar />
          <main>{children}</main>
          <footer className="mt-6 text-center text-sm opacity-60">© {new Date().getFullYear()} {ME.name}</footer>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
