import Link from "next/link";
import Image from "next/image";
const features = [["✨", "Baked to order", "Your brownies are baked fresh after you order."], ["🛵", "Faisalabad delivery", "Delivered to your door for Rs. 200."], ["💗", "Nine flavours", "From classic fudge to Oreo and walnut."]];
export default function Home() {
  return (
    <>
      <section className="grid items-center gap-8 py-6 md:grid-cols-2">
        <div>
          <p className="inline-block rounded-full bg-white px-4 py-2 text-sm font-bold text-berry shadow">♡ BAKED FRESH TO ORDER</p>
          <h1 className="my-4 font-script text-5xl leading-tight">Gooey, fudgy <span className="text-berry">brownies</span> for your sweet cravings</h1>
          <p className="mb-6">Homemade boxes and loaded tubs from our kitchen in Faisalabad.</p>
          <Link href="/menu" className="inline-block rounded-full bg-berry px-8 py-3 font-bold text-white">Order Now →</Link>
          <Link href="/track" className="ml-3 inline-block rounded-full border border-caramel bg-white px-6 py-3 font-bold">Track My Order</Link>
        </div>
        <Image src="/products/assorted-box.jpeg" alt="Assorted brownie box" width={600} height={600} priority className="rounded-3xl shadow-xl" />
      </section>
      <section className="grid gap-4 py-6 md:grid-cols-3">
        {features.map(([icon, title, text]) => (
          <div key={title} className="rounded-3xl bg-white p-5 shadow-lg shadow-caramel">
            <h2 className="font-script text-xl">{icon} {title}</h2>
            <p className="mt-2">{text}</p>
          </div>
        ))}
      </section>
      <section className="rounded-3xl bg-gradient-to-br from-berry to-pink-400 p-8 text-center text-white">
        <h2 className="font-script text-3xl">Ready for a fresh box?</h2>
        <p className="my-3">Pick your flavours and place your order in a few taps.</p>
        <Link href="/menu" className="inline-block rounded-full bg-cream px-6 py-3 font-bold text-berry">See the flavours</Link>
      </section>
    </>
  );
}
