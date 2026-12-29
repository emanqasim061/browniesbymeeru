"use client";
import { useEffect, useState } from "react";
export default function useCart() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const load = () => setItems(JSON.parse(localStorage.getItem("cart") || "[]"));
    load();
    window.addEventListener("cart", load);
    return () => window.removeEventListener("cart", load);
  }, []);
  function save(next) {
    localStorage.setItem("cart", JSON.stringify(next));
    window.dispatchEvent(new Event("cart"));
  }
  function change(key, by, item) {
    const list = JSON.parse(localStorage.getItem("cart") || "[]");
    const found = list.find((i) => i.key === key);
    if (found) found.qty += by;
    else list.push({ ...item, key, qty: by });
    save(list.filter((i) => i.qty > 0));
  }
  const add = (p, size) => change(`${p.id}-${size.label}`, 1, { name: p.name, size: size.label, price: size.price, image: p.image_url });
  return { items, add, change, clear: () => save([]) };
}
