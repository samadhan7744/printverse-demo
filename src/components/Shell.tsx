"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

const collections = ["T-Shirts", "Hoodies", "Mugs", "Phone Cases", "Tote Bags", "Caps"];

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <header className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${transparent ? "border-transparent bg-transparent text-white" : "border-b border-neutral-200/70 bg-white/90 text-neutral-950 shadow-[0_12px_40px_rgba(15,23,42,.06)] backdrop-blur-xl"}`}>
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className={`grid h-11 w-11 place-items-center rounded-full text-sm font-black transition ${transparent ? "bg-white text-neutral-950" : "bg-neutral-950 text-white"}`}>PV</span>
            <span>
              <span className="block text-lg font-black tracking-[.2em]">PRINTVERSE</span>
              <span className={`block text-[10px] uppercase tracking-[.3em] ${transparent ? "text-white/68" : "text-neutral-500"}`}>Custom Made. Printed For Brands.</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <div onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)} className="py-7">
              <Link href="/shop" className="text-sm font-bold transition hover:opacity-70">Shop</Link>
              <AnimatePresence>
                {megaOpen ? (
                  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="absolute left-1/2 top-[72px] w-[760px] -translate-x-1/2 rounded-[1.6rem] border border-neutral-200 bg-white p-6 text-neutral-950 shadow-2xl">
                    <div className="grid grid-cols-[1.1fr_.9fr] gap-6">
                      <div>
                        <p className="eyebrow">Collections</p>
                        <div className="mt-4 grid grid-cols-2 gap-3">
                          {collections.map((item) => <Link key={item} href="/shop" className="rounded-2xl border border-neutral-200 p-4 font-black transition hover:border-neutral-950 hover:bg-neutral-50">{item}</Link>)}
                        </div>
                      </div>
                      <div className="rounded-[1.2rem] bg-neutral-950 p-6 text-white">
                        <p className="text-xs font-black uppercase tracking-[.2em] text-white/48">Custom launch</p>
                        <h3 className="mt-3 text-3xl font-black leading-tight">Build your next branded drop.</h3>
                        <Link href="/custom-design" className="mt-6 inline-flex text-sm font-black underline underline-offset-4">Start designing</Link>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
            <Link href="/custom-design" className="text-sm font-bold transition hover:opacity-70">Custom Design</Link>
            <Link href="/product/aeroscript-001" className="text-sm font-bold transition hover:opacity-70">Best Seller</Link>
            <Link href="/dashboard" className="text-sm font-bold transition hover:opacity-70">Account</Link>
          </div>

          <div className="flex items-center gap-2">
            <button aria-label="Search" onClick={() => setSearchOpen(true)} className={`icon-btn ${transparent ? "border-white/25 bg-white/10 text-white backdrop-blur-xl" : ""}`}><Search /></button>
            <Link aria-label="Wishlist" href="/shop" className={`icon-btn ${transparent ? "border-white/25 bg-white/10 text-white backdrop-blur-xl" : ""}`}><Heart /></Link>
            <Link aria-label="Account" href="/dashboard" className={`icon-btn hidden sm:grid ${transparent ? "border-white/25 bg-white/10 text-white backdrop-blur-xl" : ""}`}><UserRound /></Link>
            <button aria-label="Cart" onClick={() => setCartOpen(true)} className={`icon-btn relative ${transparent ? "border-white/25 bg-white/10 text-white backdrop-blur-xl" : ""}`}>
              <ShoppingBag />
              <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-neutral-950 text-[10px] font-bold text-white">3</span>
            </button>
            <button aria-label="Menu" className={`icon-btn md:hidden ${transparent ? "border-white/25 bg-white/10 text-white backdrop-blur-xl" : ""}`}><Menu /></button>
          </div>
        </nav>
      </header>

      <main className={isHome ? "" : "pt-20"}>{children}</main>

      <footer className="border-t border-neutral-200 bg-[#080808] px-5 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_.8fr_.8fr_.8fr]">
          <div>
            <p className="text-2xl font-black tracking-[.2em]">PRINTVERSE</p>
            <p className="mt-2 text-sm font-black uppercase tracking-[.2em] text-white/35">Custom Made. Printed For Brands.</p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/58">PRINTVERSE helps startups, creators, agencies, and growing businesses launch premium custom merchandise without inventory risk.</p>
            <form className="mt-6 flex max-w-md gap-2">
              <input aria-label="Footer email" className="min-h-12 min-w-0 flex-1 rounded-full border border-white/10 bg-white px-4 text-neutral-950 outline-none" placeholder="Email address" />
              <button className="rounded-full bg-white px-5 text-sm font-black text-neutral-950">Join</button>
            </form>
          </div>
          <div><h3 className="font-black">Collections</h3><div className="mt-4 grid gap-3 text-sm text-white/58">{collections.slice(0, 5).map((item) => <Link key={item} href="/shop">{item}</Link>)}</div></div>
          <div><h3 className="font-black">Help Center</h3><div className="mt-4 grid gap-3 text-sm text-white/58"><Link href="/checkout">Shipping Policy</Link><Link href="/cart">Return Policy</Link><Link href="/checkout">Secure Payments</Link><Link href="/dashboard">Order Tracking</Link></div></div>
          <div><h3 className="font-black">Company</h3><div className="mt-4 grid gap-3 text-sm text-white/58"><Link href="/">About PRINTVERSE</Link><Link href="/checkout">Privacy Policy</Link><Link href="/checkout">Terms</Link><a href="mailto:hello@printverse.store">hello@printverse.store</a><a href="https://wa.me/919999999999">WhatsApp Support</a><span>Instagram / YouTube / LinkedIn</span></div></div>
        </div>
      </footer>
      {pathname !== "/" && !pathname.startsWith("/product") && pathname !== "/cart" && pathname !== "/checkout" ? (
        <Link href="/cart" className="fixed bottom-4 left-4 right-4 z-50 flex min-h-14 items-center justify-center gap-2 rounded-full bg-neutral-950 text-sm font-black text-white shadow-2xl md:hidden">
          <ShoppingBag className="h-4 w-4" /> View Cart / 3 Items
        </Link>
      ) : null}

      <AnimatePresence>
        {searchOpen ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] bg-black/50 p-4 backdrop-blur-sm" onClick={() => setSearchOpen(false)}>
            <motion.div initial={{ y: -18 }} animate={{ y: 0 }} exit={{ y: -18 }} className="mx-auto mt-24 max-w-2xl rounded-[1.5rem] bg-white p-4 shadow-2xl" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-center gap-3">
                <Search className="h-5 w-5 text-neutral-400" />
                <input autoFocus className="min-h-14 flex-1 text-lg outline-none" placeholder="Search T-shirts, mugs, custom gifts..." />
                <button aria-label="Close search" onClick={() => setSearchOpen(false)} className="icon-btn"><X /></button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm" onClick={() => setCartOpen(false)}>
            <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 260, damping: 28 }} className="ml-auto h-full w-full max-w-md bg-white p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-center justify-between"><h2 className="text-2xl font-black">Cart</h2><button aria-label="Close cart" onClick={() => setCartOpen(false)} className="icon-btn"><X /></button></div>
              <div className="mt-8 grid gap-4">
                {["Founder Club Tee", "Studio Supply Hoodie", "Launch Day Mug"].map((item) => <div key={item} className="flex items-center justify-between rounded-2xl border border-neutral-200 p-4"><span className="font-bold">{item}</span><span>Rs 899</span></div>)}
              </div>
              <Link href="/checkout" className="primary-btn mt-8 w-full justify-center">Checkout</Link>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
