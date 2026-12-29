"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import useCart from "@/lib/cart";
const links = [["/", "Home"], ["/menu", "Menu"], ["/track", "Track Order"], ["/about", "About"], ["/contact", "Contact"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const count = useCart().items.reduce((n, i) => n + i.qty, 0);
  return (
    <header className="sticky top-0 z-10 border-b border-caramel bg-cream">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 p-3">
        <Link href="/" className="mr-auto flex items-center gap-2 font-script text-xl text-berry md:text-3xl">
          <Image src="/logo.png" alt="" width={48} height={48} /> BrowniesByMeeru
        </Link>
        <Link href="/cart" className="rounded-full border border-caramel bg-white px-3 py-2">🛒 {count}</Link>
        <button onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open} className="rounded-full border border-caramel bg-white px-3 py-2 md:hidden">☰</button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-1 md:flex md:w-auto md:flex-row`}>
          {links.map(([href, label]) => (
            <li key={href}><Link href={href} onClick={() => setOpen(false)} className="block rounded-full px-3 py-2 font-bold hover:bg-caramel">{label}</Link></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
