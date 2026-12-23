"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Socials from "./Socials";
import { ME } from "@/data/portfolio";

const links = [["Home", "/"], ["About", "/about"], ["Projects", "/projects"], ["Skills", "/#skills"], ["Contact", "/#contact"]];

export default function Navbar() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-10 py-3">
      <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#0B1F3A] px-4 py-3 text-white shadow-lg">
        <Link href="/" aria-label="Home" className="text-xl font-bold">{ME.initials}</Link>
        <div className="order-last flex w-full justify-center gap-3 text-sm sm:order-none sm:w-auto sm:gap-6">
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
              className={`hover:text-blue-300 ${path === href ? "text-blue-300 underline underline-offset-8" : ""}`}>{label}</Link>
          ))}
        </div>
        <Socials />
      </nav>
    </header>
  );
}
