"use client";
import { useState } from "react";
export default function Contact() {
  const [error, setError] = useState("");
  function send(e) {
    e.preventDefault();
    const { name, message } = Object.fromEntries(new FormData(e.target));
    if (!name.trim() || message.trim().length < 5) return setError("Enter your name and a message of at least 5 characters.");
    setError("");
    window.open(`https://wa.me/923090180103?text=${encodeURIComponent(`${name}: ${message}`)}`, "_blank");
  }
  return (
    <form onSubmit={send} className="flex max-w-md flex-col gap-3">
      <h1 className="font-script text-4xl">Get in touch</h1>
      <p>Custom boxes, bulk orders or a delivery question? Message us.</p>
      <a href="https://wa.me/923090180103" className="rounded-3xl bg-white p-5 font-bold shadow-lg shadow-caramel">📞 WhatsApp / Phone: 0309-0180103</a>
      <label>Name<input name="name" className="block w-full rounded border bg-white p-2" /></label>
      <label>Message<textarea name="message" rows="4" className="block w-full rounded border bg-white p-2" /></label>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button className="rounded-full bg-cocoa p-3 text-cream">Send on WhatsApp</button>
    </form>
  );
}
