import { bestSellers, products } from "@/data/products";
import { Heart, MapPin, Package, Radar, UserRound, type LucideIcon } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "Account Dashboard",
  description: "Modern customer dashboard with orders, wishlist, profile, addresses, and tracking.",
};

export default function DashboardPage() {
  const accountStats: Array<[LucideIcon, string, string]> = [
    [Package, "Orders", "12 active drops"],
    [Heart, "Wishlist", "34 saved ideas"],
    [UserRound, "Profile", "Brand verified"],
    [MapPin, "Addresses", "3 shipping zones"],
  ];

  return (
    <section className="px-5 pb-24 pt-16">
      <div className="container">
        <p className="eyebrow">Account dashboard</p>
        <h1 className="mt-4 text-5xl font-black md:text-7xl">Your creator command center.</h1>
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {accountStats.map(([Icon, title, body]) => (
            <div key={title} className="rounded-[1.5rem] border border-neutral-200 bg-white p-6 shadow-sm">
              <Icon className="h-8 w-8 text-neutral-950" />
              <h2 className="mt-6 text-2xl font-black">{title}</h2>
              <p className="mt-2 text-sm text-neutral-500">{body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px]">
          <section className="rounded-[1.5rem] border border-neutral-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-black">Recent Orders</h2>
            <div className="mt-6 grid gap-4">
              {products.slice(6, 10).map((product, index) => (
                <article key={product.slug} className="grid gap-4 rounded-3xl border border-neutral-200 bg-white p-4 sm:grid-cols-[88px_1fr_auto] sm:items-center">
                  <div className="relative aspect-square overflow-hidden rounded-2xl"><Image src={product.images[0]} alt={product.name} fill className="object-cover" /></div>
                  <div><h3 className="font-black">{product.name}</h3><p className="mt-1 text-sm text-neutral-500">Order PV-{4200 + index} / {product.stock}</p></div>
                  <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm font-semibold text-neutral-700">Tracking live</span>
                </article>
              ))}
            </div>
          </section>
          <aside className="rounded-[1.5rem] border border-neutral-200 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-3 text-2xl font-black"><Radar className="h-6 w-6 text-neutral-950" /> Recommendations</h2>
            <div className="mt-6 grid gap-4">
              {bestSellers.slice(0, 4).map((product) => (
                <div key={product.slug} className="flex items-center gap-3">
                  <div className="relative h-16 w-16 overflow-hidden rounded-2xl"><Image src={product.images[0]} alt={product.name} fill className="object-cover" /></div>
                  <div><p className="font-bold">{product.name}</p><p className="text-sm text-neutral-500">Rs {product.price}</p></div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
