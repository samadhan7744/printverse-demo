import { ProductCard } from "@/components/ProductCard";
import { productCategories, products } from "@/data/products";
import { ChevronDown, Heart, Search, SlidersHorizontal } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "Shop 150+ Premium POD Products",
  description: "Browse premium print-on-demand products with filters, search, sorting, wishlist, and Shopify Plus-style collection merchandising.",
};

export default function ShopPage() {
  return (
    <section className="pb-24">
      <div className="relative overflow-hidden bg-neutral-950 px-5 py-20 text-white">
        <Image src={products[7].images[1]} alt="PRINTVERSE collection banner" fill priority className="object-cover opacity-45" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/50 to-black/10" />
        <div className="container relative z-10">
          <p className="text-xs font-black uppercase tracking-[.22em] text-white/55">Premium collection</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black tracking-tight md:text-7xl">The PRINTVERSE catalog.</h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/70">Shop high-converting POD essentials with curated categories, premium imagery, and fast product discovery.</p>
        </div>
      </div>

      <div className="container px-5 pt-10">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="h-fit rounded-[1.6rem] border border-neutral-200 bg-white p-5 shadow-sm lg:sticky lg:top-28">
            <div className="flex items-center justify-between">
              <h2 className="font-black">Filters</h2>
              <SlidersHorizontal className="h-5 w-5" />
            </div>
            <div className="mt-6 grid gap-6">
              <div>
                <p className="mb-3 text-xs font-black uppercase tracking-[.18em] text-neutral-400">Categories</p>
                <div className="grid gap-2">{productCategories.slice(0, 8).map((category) => <button key={category} className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-3 text-sm font-bold text-neutral-600 transition hover:border-neutral-950"><span>{category}</span><ChevronDown className="h-4 w-4" /></button>)}</div>
              </div>
              <div>
                <p className="mb-3 text-xs font-black uppercase tracking-[.18em] text-neutral-400">Availability</p>
                {["In Stock", "Low Stock", "Preorder"].map((item) => <label key={item} className="mt-2 flex items-center gap-3 text-sm font-semibold text-neutral-600"><input type="checkbox" /> {item}</label>)}
              </div>
            </div>
          </aside>

          <div>
            <div className="flex flex-col gap-4 rounded-[1.6rem] border border-neutral-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
              <label className="studio-control min-w-0 flex-1"><Search /> <input className="w-full bg-transparent outline-none placeholder:text-neutral-400" placeholder="Search products" /></label>
              <div className="flex items-center gap-3">
                <button className="secondary-btn min-h-12"><Heart /> Wishlist</button>
                <select aria-label="Sort products" className="min-h-12 rounded-full border border-neutral-200 bg-white px-4 text-sm font-bold text-neutral-900 outline-none">
                  <option>Sort: Trending</option>
                  <option>Price: Low to High</option>
                  <option>Highest Rated</option>
                </select>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between text-sm text-neutral-500">
              <p><span className="font-black text-neutral-950">{products.length}</span> products</p>
              <p>Showing curated best sellers and launch-ready SKUs</p>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {products.slice(0, 48).map((product) => <ProductCard key={product.slug} product={product} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
