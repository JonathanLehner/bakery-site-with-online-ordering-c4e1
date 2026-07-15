import type { Metadata } from "next";
import Link from "next/link";
import { menu, chf } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Bread, Gipfeli, Swiss pastries and sandwiches — all prices in CHF.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-serif text-4xl">Menu</h1>
      <p className="mt-3 text-espresso/70">
        Everything is baked fresh each morning. Prices in CHF, incl. VAT.
      </p>

      {menu.map((category) => (
        <section key={category.name} className="mt-12">
          <h2 className="font-serif text-2xl border-b border-espresso/10 pb-2">
            {category.name}
          </h2>
          <ul className="mt-4 space-y-5">
            {category.items.map((item) => (
              <li key={item.id} className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-espresso/60">{item.description}</p>
                </div>
                <p className="shrink-0 font-medium text-rye">
                  {chf(item.price)}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="mt-14 rounded-xl bg-wheat/60 p-6 text-center">
        <p className="font-serif text-xl">Want it waiting for you?</p>
        <Link
          href="/order"
          className="mt-3 inline-block rounded-full bg-rye px-6 py-3 text-sm font-medium text-cream hover:bg-rye/90 transition-colors"
        >
          Order online for pickup
        </Link>
      </div>
    </div>
  );
}
