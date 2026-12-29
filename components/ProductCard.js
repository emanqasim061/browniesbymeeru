"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import useCart from "@/lib/cart";
export default function ProductCard({ product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-lg shadow-caramel">
      <Link href={`/products/${product.id}`}>
        <Image src={product.image_url} alt={product.name} width={400} height={400} className="aspect-square w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <h2 className="font-script text-lg">{product.name}</h2>
        <p className="text-sm">{product.description}</p>
        <p className="mt-auto font-bold text-berry">Rs. {product.sizes[0].price} <span className="text-sm">/ {product.sizes[0].label}</span></p>
        <button onClick={() => { add(product, product.sizes[0]); setAdded(true); }} className="rounded-full bg-berry p-2 font-bold text-white">{added ? "Added ✓ Add more" : "Add to Cart"}</button>
      </div>
    </article>
  );
}
