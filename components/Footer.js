import Link from "next/link";
import Image from "next/image";
export default function Footer() {
  return (
    <footer className="mt-12 border-t border-caramel p-8 text-center">
      <Image src="/logo.png" alt="BrowniesByMeeru logo" width={80} height={80} className="mx-auto" />
      <p className="font-tag text-2xl text-berry">Fudgy. Rich. Made with love.</p>
      <p>Freshly baked to order in Faisalabad</p>
      <p>WhatsApp: 0309-0180103</p>
      <div className="mt-3 flex justify-center gap-4 font-bold text-berry">
        <a href="https://instagram.com/browniesbymeeru" target="_blank" rel="noreferrer">Instagram</a>
        <a href="https://facebook.com/Browniesbymeeru" target="_blank" rel="noreferrer">Facebook</a>
      </div>
      <nav aria-label="Footer" className="mt-4 flex flex-wrap justify-center gap-4 font-bold">
        <Link href="/menu">All Brownies</Link>
        <Link href="/track">Track My Order</Link>
        <Link href="/contact">Contact Us</Link>
      </nav>
      <p className="mt-6 border-t border-caramel pt-4 text-sm">
        © {new Date().getFullYear()} BrowniesByMeeru. All rights reserved.
      </p>
    </footer>
  );
}