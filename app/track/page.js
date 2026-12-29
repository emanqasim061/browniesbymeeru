"use client";
import { useState } from "react";
export default function Track() {
  const [result, setResult] = useState(null);
  async function search(e) {
    e.preventDefault();
    const code = new FormData(e.target).get("code").trim();
    if (!code) return setResult({ error: "Enter your order code." });
    setResult({ loading: true });
    try {
      const res = await fetch(`/api/orders?code=${encodeURIComponent(code)}`);
      setResult(await res.json());
    } catch {
      setResult({ error: "Something went wrong. Try again." });
    }
  }
  return (
    <section className="mx-auto max-w-md py-8 text-center">
      <h1 className="font-script text-4xl">Track your order</h1>
      <form onSubmit={search} className="mt-6 flex flex-col gap-3">
        <input name="code" aria-label="Order code" placeholder="Order code, e.g. BB-1A2B3C4D" className="rounded-full border border-caramel bg-white p-3" />
        <button className="rounded-full bg-berry p-3 font-bold text-white">Track</button>
      </form>
      <div role="status" className="mt-6">
        {result?.loading && "Loading..."}
        {result?.error}
        {result?.status && <p className="rounded-3xl bg-white p-5">Status: <b>{result.status}</b><br />Total: Rs. {result.total}</p>}
      </div>
    </section>
  );
}
