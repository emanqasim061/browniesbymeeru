"use client";
import { useState } from "react";
import useFetch from "@/lib/useFetch";
import ProductCard from "@/components/ProductCard";
import Status from "@/components/Status";
export default function Menu() {
  const { data, loading, error } = useFetch("/api/products");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  if (!data) return <Status loading={loading} error={error} />;
  const shown = data.filter((p) => (category === "All" || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <>
      <h1 className="font-script text-4xl">Our menu</h1>
      <div className="my-4 flex flex-wrap gap-2">
        <input aria-label="Search brownies" placeholder="Search brownies" value={search} onChange={(e) => setSearch(e.target.value)} className="rounded border bg-white p-2" />
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)} className="rounded border bg-white p-2">
          {["All", "Brownies", "Boxes", "Tubs"].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {shown.length === 0 && <p>No brownies match. Try another search.</p>}
      <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
        {shown.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  );
}
