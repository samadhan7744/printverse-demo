import { products } from "@/data/products";
import { BadgePercent, Calculator, LockKeyhole, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Cart",
  description: "Premium cart with coupon system, shipping calculator, secure checkout, and order summary.",
};

export default function CartPage() {
  const cart = products.slice(0, 3);
  const subtotal = cart.reduce((sum, product) => sum + product.price, 0);

  return (
    <section className="px-5 pb-24 pt-16">
      <div className="container">
        <p className="eyebrow">Cart and checkout</p>
        <h1 className="mt-4 text-5xl font-black md:text-7xl">Secure luxury checkout.</h1>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_420px]">
          <div className="grid gap-4">
            {cart.map((product) => (
              <article key={product.slug} className="grid gap-5 rounded-[1.5rem] border border-neutral-200 bg-white p-4 shadow-sm sm:grid-cols-[140px_1fr_auto] sm:items-center">
                <div className="relative aspect-square overflow-hidden rounded-3xl bg-neutral-100">
                  <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-[.18em] text-neutral-400">{product.category}</p>
                  <h2 className="mt-2 text-2xl font-black">{product.name}</h2>
                  <p className="mt-2 text-sm text-neutral-500">Color custom / Size M / Creator Pack</p>
                </div>
                <div className="flex items-center justify-between gap-5 sm:block sm:text-right">
                  <p className="text-2xl font-black">Rs {product.price}</p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 p-1">
                    <button aria-label="Decrease" className="icon-btn h-9 w-9"><Minus /></button>
                    <span className="w-8 text-center">1</span>
                    <button aria-label="Increase" className="icon-btn h-9 w-9"><Plus /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className="h-fit rounded-[1.5rem] border border-neutral-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-black">Order Summary</h2>
            <div className="mt-6 grid gap-3">
              <label className="studio-control"><BadgePercent /> <input className="w-full bg-transparent outline-none placeholder:text-neutral-400" placeholder="Coupon code" /></label>
              <label className="studio-control"><Calculator /> <input className="w-full bg-transparent outline-none placeholder:text-neutral-400" placeholder="Shipping pincode" /></label>
            </div>
            <div className="mt-6 grid gap-3 border-t border-neutral-200 pt-6 text-neutral-600">
              <p className="flex justify-between"><span>Subtotal</span><span>Rs {subtotal}</span></p>
              <p className="flex justify-between"><span>Shipping</span><span>Rs 99</span></p>
              <p className="flex justify-between"><span>Discount</span><span>- Rs 250</span></p>
              <p className="flex justify-between text-2xl font-black text-neutral-950"><span>Total</span><span>Rs {subtotal - 151}</span></p>
            </div>
            <Link href="/checkout" className="primary-btn mt-6 w-full justify-center"><LockKeyhole /> Secure Checkout</Link>
            <Link href="/shop" className="secondary-btn mt-3 w-full justify-center"><ShoppingBag /> Continue Shopping</Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
