import Link from "next/link";
import { menu, chf } from "@/lib/menu";

const favourites = [
  menu[0].items[0], // Zürcher Brot
  menu[1].items[0], // Buttergipfeli
  menu[2].items[2], // Carac
];

export default function Home() {
  return (
    <>
      <section className="bg-wheat/60">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-rye">
            Handwerksbäckerei · Kreis 4, Zürich
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl leading-tight">
            Fresh from the oven,
            <br />
            every morning at 6:30.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-espresso/70">
            We are a small family bakery on Zweierstrasse. Sourdough that rests
            for 24 hours, Gipfeli laminated by hand, and Swiss classics from
            Carac to Bündner Nusstorte — baked here, not delivered.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/order"
              className="rounded-full bg-rye px-6 py-3 text-sm font-medium text-cream hover:bg-rye/90 transition-colors"
            >
              Order for pickup
            </Link>
            <Link
              href="/menu"
              className="rounded-full border border-espresso/20 px-6 py-3 text-sm font-medium hover:border-rye hover:text-rye transition-colors"
            >
              See the menu
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="font-serif text-3xl mb-8">House favourites</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {favourites.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-espresso/10 bg-white p-6"
            >
              <h3 className="font-serif text-xl">{item.name}</h3>
              <p className="mt-2 text-sm text-espresso/70">
                {item.description}
              </p>
              <p className="mt-4 font-medium text-rye">{chf(item.price)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-espresso/10">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 sm:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl">Baked in Zürich since 1998</h2>
            <p className="mt-4 text-espresso/70">
              Kornblume started as a two-person operation and still bakes
              everything on site with flour from the Meyerhans mill in
              Weinfelden. No pre-mixes, no frozen dough — just time, stone
              ovens and good butter.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Order ahead, skip the queue</h2>
            <p className="mt-4 text-espresso/70">
              Place your order online by 17:00 and pick it up the next morning
              from 6:30. We hold your bread until closing — pay at the counter
              with cash, card or TWINT.
            </p>
            <Link
              href="/order"
              className="mt-4 inline-block font-medium text-rye hover:underline"
            >
              Start an order →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
