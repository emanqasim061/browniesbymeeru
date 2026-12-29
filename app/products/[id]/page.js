"use client";
import { use, useState } from "react";
import Image from "next/image";
import useFetch from "@/lib/useFetch";
import Status from "@/components/Status";
import useCart from "@/lib/cart";
export default function Product({ params }) {
  const { id } = use(params);
  const { data, loading, error } = useFetch(`/api/products/${id}`);
  const [size, setSize] = useState(0);
  const { add } = useCart();
  if (!data) return <Status loading={loading} error={error} />;
  return (
    <article className="grid gap-6 md:grid-cols-2">
      <Image src={data.image_url} alt={data.name} width={600} height={600} className="w-full rounded-lg" />
      <div>
        <h1 className="font-script text-4xl">{data.name}</h1>
        <p className="my-3">{data.description}</p>
        {data.sizes.map((s, i) => (
          <button key={s.label} onClick={() => setSize(i)} className={`mr-2 rounded border border-cocoa px-3 py-2 ${i === size ? "bg-cocoa text-cream" : ""}`}>{s.label}</button>
        ))}
        <p className="mt-4 text-2xl">Rs. {data.sizes[size].price}</p>
        <button onClick={() => add(data, data.sizes[size])} className="mt-4 rounded-full bg-berry px-8 py-3 font-bold text-white">Add to Cart</button>
      </div>
    </article>
  );
}
