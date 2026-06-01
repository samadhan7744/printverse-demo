"use client";

import { Product } from "@/data/products";
import { Eye, Heart, ShoppingBag, Star, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function ProductCard({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <article className={`product-card group rounded-[1.7rem] ${large ? "lg:col-span-2" : ""}`}>
      <Link href={`/product/${product.slug}`} className={`relative block overflow-hidden bg-neutral-100 ${large ? "aspect-[5/4]" : "aspect-[4/5]"}`}>
        <Image src={product.images[0]} alt={product.name} fill className="object-cover transition duration-700 group-hover:scale-105 group-hover:opacity-0" sizes={large ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"} />
        <Image src={product.images[1]} alt={`${product.name} alternate`} fill className="object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100" sizes={large ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"} />
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black uppercase tracking-[.12em] text-neutral-700 backdrop-blur">{product.badge}</div>
        <div className="absolute bottom-4 left-4 rounded-full bg-neutral-950/86 px-3 py-1 text-xs font-black text-white backdrop-blur">
          {product.stock === "Low Stock" ? "Only a few left" : product.id % 3 === 0 ? "Recently purchased" : "Fast moving product"}
        </div>
        <div className="absolute right-3 top-3 flex gap-2">
          <button aria-label="Wishlist" className="icon-btn bg-white/88 backdrop-blur"><Heart /></button>
          <button aria-label="Quick view" className="icon-btn hidden bg-white/88 backdrop-blur sm:grid"><Eye /></button>
        </div>
      </Link>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-black uppercase tracking-[.16em] text-neutral-400">{product.category}</p>
          <span className="flex items-center gap-1 text-sm font-bold text-neutral-800"><Star className="h-4 w-4 fill-current text-amber-500" /> {product.rating}</span>
        </div>
        <h3 className="mt-2 truncate text-xl font-black text-neutral-950">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-500">{product.spotlight}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">{product.stock}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-3 py-1 text-xs font-black text-sky-700"><TrendingUp className="h-3 w-3" /> {product.id % 2 ? "Selling fast" : "Brand favorite"}</span>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-black text-amber-700">Ships in 3-6 days</span>
          <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-black text-neutral-700">PV10 saves 10%</span>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-2xl font-black text-neutral-950">Rs {product.price}</p>
            <p className="text-xs text-neutral-400 line-through">Rs {product.compareAt}</p>
          </div>
          <button aria-label="Add to cart" className="primary-btn min-h-11 px-4"><ShoppingBag /> Add</button>
        </div>
      </div>
    </article>
  );
}
