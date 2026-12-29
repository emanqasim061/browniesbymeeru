import { db } from "@/lib/supabase";
export async function POST(request) {
  const { name, phone, email, address, notes, items } = await request.json();
  if (!name?.trim() || !address?.trim() || !/^03\d{9}$/.test(phone) || !items?.length)
    return Response.json({ error: "Please check your details." }, { status: 400 });
  const { data: products } = await db().from("products").select("name, sizes");
  let total = 200;
  for (const item of items) {
    const size = products?.find((p) => p.name === item.name)?.sizes.find((s) => s.label === item.size);
    if (!size || !(item.qty > 0)) return Response.json({ error: "Please empty your cart and try again." }, { status: 400 });
    total += size.price * item.qty;
  }
  const code = "BB-" + crypto.randomUUID().slice(0, 8).toUpperCase();
  const { error } = await db().from("orders").insert({ code, name, phone, email, address, notes, items, total });
  if (error) return Response.json({ error: "Could not place the order. Try again." }, { status: 500 });
  return Response.json({ code }, { status: 201 });
}
export async function GET(request) {
  const code = new URL(request.url).searchParams.get("code") || "";
  const { data, error } = await db().rpc("track_order", { order_code: code });
  if (error || !data.length) return Response.json({ error: "Order not found." }, { status: 404 });
  return Response.json(data[0]);
}
