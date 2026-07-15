"use client";

import { useState } from "react";
import { menu, chf } from "@/lib/menu";

// ponytail: in-page order form with no backend — orders confirm client-side.
// Wire up an API route / email service when the bakery wants real submissions.
export default function OrderPage() {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const items = menu.flatMap((c) => c.items);
  const lines = items.filter((i) => (qty[i.id] ?? 0) > 0);
  const total = lines.reduce((sum, i) => sum + i.price * qty[i.id], 0);

  const setItem = (id: string, n: number) =>
    setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(20, n)) }));

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-serif text-4xl">Order received!</h1>
        <p className="mt-4 text-espresso/70">
          Thank you — your order of {chf(total)} is confirmed. It will be ready
          for pickup tomorrow from 6:30 at Zweierstrasse 42. Payment at the
          counter (cash, card or TWINT).
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-serif text-4xl">Order for pickup</h1>
      <p className="mt-3 text-espresso/70">
        Order by 17:00 for next-morning pickup. Payment at the counter.
      </p>

      <form
        className="mt-10"
        onSubmit={(e) => {
          e.preventDefault();
          if (lines.length > 0) setSubmitted(true);
        }}
      >
        {menu.map((category) => (
          <fieldset key={category.name} className="mt-8">
            <legend className="font-serif text-2xl border-b border-espresso/10 pb-2 w-full">
              {category.name}
            </legend>
            <ul className="mt-4 space-y-3">
              {category.items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4"
                >
                  <label htmlFor={item.id}>
                    <span className="font-medium">{item.name}</span>{" "}
                    <span className="text-sm text-rye">{chf(item.price)}</span>
                  </label>
                  <input
                    id={item.id}
                    type="number"
                    min={0}
                    max={20}
                    value={qty[item.id] ?? 0}
                    onChange={(e) => setItem(item.id, e.target.valueAsNumber || 0)}
                    className="w-20 rounded-lg border border-espresso/20 bg-white px-3 py-2 text-right"
                  />
                </li>
              ))}
            </ul>
          </fieldset>
        ))}

        <div className="mt-10 rounded-xl bg-wheat/60 p-6">
          <div className="flex justify-between font-serif text-xl">
            <span>Total</span>
            <span>{chf(total)}</span>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              Name
              <input
                required
                type="text"
                name="name"
                autoComplete="name"
                className="mt-1 w-full rounded-lg border border-espresso/20 bg-white px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              Phone
              <input
                required
                type="tel"
                name="phone"
                autoComplete="tel"
                className="mt-1 w-full rounded-lg border border-espresso/20 bg-white px-3 py-2"
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={lines.length === 0}
            className="mt-6 w-full rounded-full bg-rye px-6 py-3 text-sm font-medium text-cream hover:bg-rye/90 transition-colors disabled:opacity-40"
          >
            {lines.length === 0
              ? "Add something to your order"
              : `Place order · ${chf(total)}`}
          </button>
        </div>
      </form>
    </div>
  );
}
