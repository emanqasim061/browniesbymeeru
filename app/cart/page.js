"use client";
import Link from "next/link";
import { useState } from "react";
import useCart from "@/lib/cart";
const fields = [["name", "Full name *"], ["phone", "WhatsApp / Phone *"], ["email", "Email"], ["address", "Delivery address (Faisalabad) *"], ["notes", "Order notes (optional)"]];
export default function Cart() {
  const { items, change, clear } = useCart();
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0) + 200;
  async function order(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    if (!f.name.trim() || !f.address.trim()) return setError("Please enter your name and address.");
    if (!/^03\d{9}$/.test(f.phone.replace(/[\s-]/g, ""))) return setError("Enter a phone number like 03XXXXXXXXX.");
    setError("Placing your order...");
    try {
      const res = await fetch("/api/orders", { method: "POST", body: JSON.stringify({ ...f, phone: f.phone.replace(/[\s-]/g, ""), items }) });
      const data = await res.json();
      if (!res.ok) return setError(data.error);
      setCode(data.code);
      clear();
    } catch {
      setError("Something went wrong. Try again.");
    }
  }
  if (code) return <p className="py-10 text-center text-xl">Order placed! Your order code is <b>{code}</b>. Save it, then <Link href="/track" className="font-bold text-berry underline">track your order</Link>.</p>;
  if (!items.length) return <p className="py-10 text-center">Your cart is empty. <Link href="/menu" className="font-bold text-berry">See the menu</Link></p>;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section>
        <h1 className="font-script text-3xl">Your cart</h1>
        {items.map((i) => (
          <div key={i.key} className="mt-3 flex items-center gap-2 rounded-2xl bg-white p-3">
            <p className="mr-auto">{i.name} ({i.size})<br />Rs. {i.price * i.qty}</p>
            <button aria-label="Remove one" onClick={() => change(i.key, -1)} className="rounded-full bg-caramel px-3 py-1">−</button>
            {i.qty}
            <button aria-label="Add one" onClick={() => change(i.key, 1)} className="rounded-full bg-caramel px-3 py-1">+</button>
          </div>
        ))}
        <p className="mt-4 text-xl font-bold">Total with delivery: Rs. {total}</p>
        <p>Cash on Delivery. Please order 1 day before.</p>
      </section>
      <form onSubmit={order} className="flex flex-col gap-3 rounded-3xl bg-white p-6 shadow-lg shadow-caramel">
        {fields.map(([key, label]) => (
          <label key={key}>{label}<input name={key} className="mt-1 block w-full rounded-full border border-caramel p-3" /></label>
        ))}
        {error && <p role="alert" className="text-berry">{error}</p>}
        <button className="rounded-full bg-berry p-3 font-bold text-white">Place Order</button>
      </form>
    </div>
  );
}
