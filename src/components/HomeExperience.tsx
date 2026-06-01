"use client";

import { ProductCard } from "@/components/ProductCard";
import { bestSellers, featuredProducts } from "@/data/products";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Gem, Headphones, RefreshCcw, ShieldCheck, Star, Truck, Upload, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const categoryImages = featuredProducts.slice(0, 6);
const fadeUp = { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-90px" }, transition: { duration: 0.55 } };
const trustBlocks: Array<[LucideIcon, string]> = [
  [ShieldCheck, "Secure Payments"],
  [Truck, "Fast Shipping"],
  [RefreshCcw, "Easy Returns"],
  [BadgeCheck, "Premium Quality"],
  [Headphones, "24x7 Support"],
];
const partnerLogos = ["Startup Brands", "Clothing Brands", "Creators", "Agencies"];

function SectionTitle({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <motion.div {...fadeUp} className="mx-auto mb-12 max-w-3xl text-center">
      <p className="eyebrow">{kicker}</p>
      <h2 className="mt-3 text-4xl font-black tracking-tight text-neutral-950 md:text-6xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-neutral-600">{body}</p>
    </motion.div>
  );
}

export function HomeExperience() {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-neutral-950">
        <Image src={featuredProducts[2].images[1]} alt="Premium lifestyle banner for PRINTVERSE custom products" fill priority className="object-cover opacity-70" sizes="100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.9),rgba(0,0,0,.46),rgba(0,0,0,.1)),linear-gradient(0deg,rgba(0,0,0,.35),transparent_58%)]" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-28 pt-28 text-white md:pb-12">
          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }} className="max-w-5xl">
            <p className="mb-4 text-xs font-black uppercase tracking-[.24em] text-white/62">Custom Made. Printed For Brands.</p>
            <div className="flex flex-wrap gap-2">
              {["Trusted By 500+ Brands", "10,000+ Orders Delivered", "4.9/5 Customer Rating"].map((item, index) => (
                <div key={item} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur-xl">
                  {index === 2 ? <span className="flex text-amber-300"><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /></span> : null}
                  {item}
                </div>
              ))}
            </div>
            <h1 className="mt-8 text-5xl font-black leading-[.9] tracking-tight md:text-8xl">Premium Custom Products Made For Modern Brands</h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/78 md:text-xl">Retail-quality print-on-demand for founders, creators, agencies, and teams that need branded products customers actually want to keep.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/shop" className="primary-btn bg-white text-neutral-950">Shop Now <ArrowRight /></Link>
              <Link href="#collections" className="secondary-btn border-white/30 bg-white/10 text-white backdrop-blur-xl">Explore Collections</Link>
            </div>
            <div className="mt-14 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
              {["Startups", "Brands", "Creators", "Businesses"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/15 bg-white/10 p-4 text-sm font-black backdrop-blur-xl">
                  <p className="text-white/45">Trusted by</p>
                  <p className="mt-1">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid max-w-4xl grid-cols-2 gap-3 text-sm sm:grid-cols-3">
              {["10,000+ Orders Delivered", "5,000+ Happy Customers", "100% Secure Checkout", "Fast Shipping Across India", "Premium Quality Guarantee", "Bulk Orders Available"].map((item) => (
                <div key={item} className="rounded-full border border-white/15 bg-black/20 px-4 py-3 font-bold text-white/84 backdrop-blur-xl">{item}</div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-white px-5 py-7">
        <div className="container">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <p className="text-xs font-black uppercase tracking-[.22em] text-neutral-400">Trusted by teams building real brands</p>
            <div className="grid flex-1 grid-cols-2 gap-3 md:max-w-3xl md:grid-cols-4">
              {partnerLogos.map((logo) => (
                <div key={logo} className="rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-4 text-center text-sm font-black tracking-[.08em] text-neutral-700">
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container grid gap-10 md:grid-cols-[.8fr_1.2fr] md:items-end">
          <motion.div {...fadeUp}>
            <p className="eyebrow">About PRINTVERSE</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">Modern production, obsessive quality, human support.</h2>
            <p className="mt-6 text-lg leading-8 text-neutral-600">PRINTVERSE was built for the new generation of Indian brands that need premium merchandise without slow vendors, unclear pricing, or warehouse risk.</p>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["Quality Focus", "Every product is selected for fabric feel, print clarity, color consistency, and repeat-order reliability."],
              ["Print Expertise", "Artwork is prepared for clean output, durable finishes, and retail-ready presentation across product types."],
              ["Customer Experience", "Clear timelines, WhatsApp support, secure checkout, and India-wide fulfilment make ordering feel effortless."],
            ].map(([title, copy]) => (
              <motion.div key={title} {...fadeUp} className="rounded-[1.5rem] border border-neutral-200 bg-neutral-50 p-6">
                <Gem className="h-7 w-7 text-neutral-950" />
                <h3 className="mt-5 text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="collections" className="section-pad">
        <div className="container">
          <SectionTitle kicker="Featured Collections" title="Curated drops for every brand moment." body="From creator launches to team kits, each collection is positioned for fast decisions and confident checkout." />
          <div className="grid gap-6 md:grid-cols-6">
            {["SUMMER DROP", "LIMITED EDITION", "CUSTOM BRAND COLLECTION", "BEST SELLERS", "NEW ARRIVALS", "CREATOR ESSENTIALS"].map((category, index) => (
              <motion.div key={category} {...fadeUp} className={index < 3 ? "md:col-span-2" : "md:col-span-2"}>
                <Link href="/shop" className="category-tile group relative block aspect-[4/3] rounded-[1.8rem]">
                  <Image src={categoryImages[index].images[index % 3]} alt={category} fill className="object-cover transition duration-700 group-hover:scale-[1.06]" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/76 via-black/14 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                    <p className="text-xs font-black uppercase tracking-[.18em] text-white/58">{index % 2 ? "NEW ARRIVAL" : "MOST POPULAR"}</p>
                    <h3 className="mt-2 text-3xl font-black">{category}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container grid gap-6 lg:grid-cols-2">
          {[
            ["SUMMER DROP", "Lightweight custom essentials for outdoor events, creator meetups, and warm-weather brand launches.", featuredProducts[5].images[1]],
            ["CUSTOM BRAND COLLECTION", "Premium product bundles for startups, agencies, and corporate teams launching polished brand kits.", featuredProducts[6].images[1]],
          ].map(([title, copy, image]) => (
            <Link key={title} href="/shop" className="group relative min-h-[420px] overflow-hidden rounded-[2rem] bg-neutral-950 p-8 text-white md:p-10">
              <Image src={image} alt={title} fill className="object-cover opacity-72 transition duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/28 to-transparent" />
              <div className="relative z-10 flex h-full min-h-[340px] flex-col justify-end">
                <p className="text-xs font-black uppercase tracking-[.22em] text-white/58">Editorial Collection</p>
                <h3 className="mt-3 text-4xl font-black">{title}</h3>
                <p className="mt-4 max-w-md leading-7 text-white/72">{copy}</p>
                <span className="mt-7 inline-flex text-sm font-black underline underline-offset-4">Shop the collection</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-pad bg-[#f7f5f1]">
        <div className="container">
          <div className="mb-10 grid gap-6 md:grid-cols-[.9fr_1.1fr] md:items-end">
            <div>
              <p className="eyebrow">Best Seller Showcase</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">The products brands reorder first.</h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-neutral-600">Premium blanks, sharp printing, and made-to-order fulfilment for launch days, event kits, internal teams, and creator storefronts.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-4">
            <ProductCard product={bestSellers[0]} large />
            {bestSellers.slice(1, 7).map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <SectionTitle kicker="Trending Products" title="What growing brands are buying this week." body="Fast-moving products with sale labels, stock clarity, delivery estimates, and checkout confidence built in." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.slice(4, 8).map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </div>
      </section>

      <section className="section-pad bg-neutral-950 text-white">
        <div className="container grid gap-8 md:grid-cols-[1fr_.9fr] md:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[.24em] text-white/48">Limited Edition Collection</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">The Founder Drop.</h2>
            <p className="mt-5 max-w-xl leading-8 text-white/62">A limited run of premium brand essentials for startups, agencies, and creators preparing a polished market launch.</p>
            <Link href="/shop" className="primary-btn mt-8 bg-white text-neutral-950">Shop Limited Edition <ArrowRight /></Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src={featuredProducts[9].images[1]} alt="Limited edition PRINTVERSE collection" fill className="object-cover" sizes="(max-width: 768px) 100vw, 45vw" />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <SectionTitle kicker="New Arrivals" title="Fresh products for your next campaign." body="Newly added custom essentials made for gifting, influencer kits, and premium brand activations." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.slice(8, 12).map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container grid gap-4 md:grid-cols-5">
          {trustBlocks.map(([Icon, title]) => (
            <motion.div key={title} whileHover={{ y: -6 }} className="rounded-[1.5rem] border border-neutral-200 bg-white p-6 shadow-[0_18px_55px_rgba(15,23,42,.06)]">
              <Icon className="h-8 w-8 text-neutral-950" />
              <h3 className="mt-6 text-lg font-black">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-500">Built into every order for a premium buying experience.</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-neutral-950 text-white">
        <div className="container grid items-center gap-10 md:grid-cols-[.9fr_1.1fr]">
          <motion.div {...fadeUp}>
            <p className="text-xs font-black uppercase tracking-[.22em] text-white/48">Custom design orders</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">Launch merch that feels retail-ready.</h2>
            <p className="mt-5 max-w-xl leading-8 text-white/62">Upload your logo, campaign artwork, or launch graphics. Our team prepares it for premium print output and sends every order with production-grade care.</p>
            <Link href="/custom-design" className="primary-btn mt-8 bg-white text-neutral-950"><Upload /> Upload Your Design</Link>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[featuredProducts[4], featuredProducts[8]].map((product) => (
              <div key={product.slug} className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-white/8">
                <Image src={product.images[1]} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <SectionTitle kicker="Social proof" title="Trusted by teams launching real products." body="Buyer stories, ratings, and customer photos show why PRINTVERSE is built for repeat orders and confident brand launches." />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["Aarav Mehta", "Mumbai, Maharashtra", "Founder, Studio North", "The quality matched our brand standards. We ordered founder tees and client welcome kits, and everything arrived looking retail-ready."],
              ["Nisha Rao", "Bengaluru, Karnataka", "Creator", "My first merch drop felt polished from product page to packaging. The print detail on dark colors was genuinely impressive."],
              ["Rohan Shah", "Ahmedabad, Gujarat", "Brand Manager", "PRINTVERSE made our internal team merchandise feel premium. Clear timelines, fast support, and no inventory headache."],
            ].map(([name, location, role, quote], index) => (
              <motion.blockquote key={name} {...fadeUp} className="rounded-[1.7rem] border border-neutral-200 bg-white p-7 shadow-[0_20px_70px_rgba(15,23,42,.07)]">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full bg-neutral-100">
                    <Image src={featuredProducts[index].images[2]} alt={name} fill className="object-cover" sizes="56px" />
                  </div>
                  <div><p className="font-black">{name}</p><p className="text-sm text-neutral-500">{role} / {location}</p></div>
                </div>
                <div className="mt-6 flex text-amber-500">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
                <span className="mt-4 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">Verified Purchase</span>
                <p className="mt-4 text-lg leading-8 text-neutral-700">&ldquo;{quote}&rdquo;</p>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-neutral-50">
        <div className="container">
          <SectionTitle kicker="Instagram" title="Elegant social commerce gallery." body="A polished feed area for creator campaigns, branded drops, and product photography." />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
            {featuredProducts.slice(0, 6).map((product, index) => (
              <div key={product.slug} className={`relative overflow-hidden rounded-[1.4rem] bg-white shadow-sm ${index === 0 ? "col-span-2 row-span-2 aspect-square md:col-span-2" : "aspect-square"}`}>
                <Image src={product.images[index % 3]} alt={product.name} fill className="object-cover transition duration-700 hover:scale-105" sizes="(max-width: 768px) 50vw, 16vw" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
