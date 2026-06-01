import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import { BadgeCheck, Heart, LockKeyhole, MessageCircle, PackageCheck, RefreshCcw, ShieldCheck, ShoppingBag, Star, Truck, Zap, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return products.slice(0, 24).map((product) => ({ slug: product.slug }));
}

type ProductRouteParams = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: ProductRouteParams }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug) ?? (slug === "aeroscript-001" ? products[0] : undefined);
  return {
    title: product ? product.name : "Product",
    description: product?.spotlight,
  };
}

export default async function ProductPage({ params }: { params: ProductRouteParams }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug) ?? (slug === "aeroscript-001" ? products[0] : products[0]);
  if (!product) notFound();
  const benefitBadges: Array<[LucideIcon, string]> = [
    [Truck, "Free Shipping Above ₹999"],
    [BadgeCheck, "Premium Quality Guarantee"],
    [ShieldCheck, "Secure Payment"],
    [RefreshCcw, "Easy Returns"],
  ];

  return (
    <section className="px-5 pb-28 pt-10">
      <div className="container grid gap-10 lg:grid-cols-[1.08fr_.92fr]">
        <div className="grid gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-neutral-100">
            <Image src={product.images[0]} alt={product.name} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {product.images.map((image, index) => (
              <div key={image} className="relative aspect-square overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50">
                <Image src={image} alt={`${product.name} view ${index + 1}`} fill className="object-cover" sizes="20vw" />
              </div>
            ))}
          </div>
        </div>
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <p className="eyebrow">Premium product</p>
          <span className="mt-4 inline-flex rounded-full bg-neutral-950 px-4 py-2 text-xs font-black tracking-[.16em] text-white">{product.badge}</span>
          <h1 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">{product.name}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-neutral-500">
            <span className="flex items-center gap-1 font-bold text-neutral-900"><Star className="h-4 w-4 fill-current text-amber-500" /> {product.rating} rating</span>
            <span>{product.reviews} reviews</span>
            <span>{product.stock}</span>
          </div>
          <p className="mt-6 text-lg leading-8 text-neutral-600">{product.spotlight}</p>
          <div className="mt-8 flex items-end gap-3">
            <p className="text-4xl font-black">Rs {product.price}</p>
            <p className="pb-1 text-neutral-400 line-through">Rs {product.compareAt}</p>
          </div>
          <div className="mt-8">
            <p className="mb-3 text-sm font-black uppercase tracking-[.18em] text-neutral-400">Colors</p>
            <div className="flex gap-3">{product.colors.map((color) => <button key={color} aria-label={color} className="h-11 w-11 rounded-full border border-neutral-300 shadow-sm" style={{ background: color }} />)}</div>
          </div>
          <div className="mt-8">
            <p className="mb-3 text-sm font-black uppercase tracking-[.18em] text-neutral-400">Size</p>
            <div className="flex flex-wrap gap-2">{product.sizes.map((size) => <button key={size} className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-bold text-neutral-700 transition hover:border-neutral-950">{size}</button>)}</div>
          </div>
          <div className="mt-8 rounded-[1.7rem] border border-neutral-200 bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,.06)]">
            <div className="grid gap-3 sm:grid-cols-2">
              {benefitBadges.map(([Icon, text]) => (
                <div key={text} className="flex items-center gap-3 rounded-2xl bg-neutral-50 p-4 text-sm font-bold text-neutral-700">
                  <Icon className="h-5 w-5 text-neutral-950" /> {text}
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 text-sm font-black text-emerald-800">
              <LockKeyhole className="h-5 w-5" /> 100% encrypted checkout with UPI, cards, wallets, Razorpay, and Stripe-ready payment options.
            </div>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <button className="primary-btn justify-center"><ShoppingBag /> Add To Cart</button>
            <button className="secondary-btn justify-center"><Zap /> Buy Now</button>
            <button className="secondary-btn justify-center"><Heart /> Wishlist</button>
            <a href="https://wa.me/919999999999" className="secondary-btn justify-center"><MessageCircle /> WhatsApp Inquiry</a>
          </div>
          <div className="mt-6 rounded-[1.5rem] border border-amber-200 bg-amber-50 p-5">
            <p className="text-sm font-black uppercase tracking-[.18em] text-amber-700">Launch Offer</p>
            <p className="mt-2 text-lg font-black text-neutral-950">Use coupon PV10 for 10% off custom brand orders above Rs 2,499.</p>
            <p className="mt-2 text-sm text-neutral-600">Order today for estimated delivery in 3-6 business days across India.</p>
          </div>
          <div className="mt-10 divide-y divide-neutral-200 rounded-[1.5rem] border border-neutral-200 bg-white">
            {[
              ["Description", product.spotlight],
              ["Reviews", `${product.reviews} verified reviews with an average rating of ${product.rating}.`],
              ["Shipping", "Made to order and dispatched with trackable delivery options."],
              ["Returns", "Easy returns for eligible unused products and print issues."],
            ].map(([title, body]) => (
              <details key={title} className="group p-5" open={title === "Description"}>
                <summary className="cursor-pointer list-none font-black">{title}</summary>
                <p className="mt-3 text-sm leading-6 text-neutral-600">{body}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <div className="container mt-20">
        <div className="mb-8"><p className="eyebrow">Frequently Bought Together</p><h2 className="mt-3 text-4xl font-black">Build a complete brand kit.</h2></div>
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr_360px]">
          {products.slice(1, 3).map((item) => <ProductCard key={item.slug} product={item} />)}
          <div className="rounded-[1.7rem] bg-neutral-950 p-7 text-white">
            <p className="text-xs font-black uppercase tracking-[.18em] text-white/45">Bundle price</p>
            <h3 className="mt-4 text-3xl font-black">Save 12% on the launch kit.</h3>
            <p className="mt-4 text-sm leading-7 text-white/62">Add this product with a matching hoodie and mug for founder kits, team onboarding, or creator giveaways.</p>
            <button className="primary-btn mt-7 bg-white text-neutral-950">Add Bundle</button>
          </div>
        </div>
      </div>
      <div className="container mt-20">
        <div className="grid gap-6 rounded-[2rem] bg-neutral-950 p-7 text-white md:grid-cols-3 md:p-10">
          <div><PackageCheck className="h-8 w-8" /><h2 className="mt-5 text-2xl font-black">Product Benefits</h2><p className="mt-3 text-sm leading-7 text-white/62">Soft-touch materials, rich color output, durable print quality, and made-to-order production.</p></div>
          <div><Truck className="h-8 w-8" /><h2 className="mt-5 text-2xl font-black">Delivery Timeline</h2><p className="mt-3 text-sm leading-7 text-white/62">Print approval in 24 hours, production in 2-3 days, and India-wide delivery in 3-6 business days.</p></div>
          <div><ShieldCheck className="h-8 w-8" /><h2 className="mt-5 text-2xl font-black">Satisfaction Guarantee</h2><p className="mt-3 text-sm leading-7 text-white/62">Secure payment, verified support, and quality assistance for eligible print or fulfilment concerns.</p></div>
        </div>
      </div>
      <div className="container mt-20">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Why Customers Love This Product</p>
            <h2 className="mt-3 text-4xl font-black">Made for real brand moments.</h2>
            <p className="mt-4 leading-8 text-neutral-600">Customers choose this product for launch events, internal teams, creator drops, and premium gifting because it looks polished without requiring bulk inventory.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {["Soft hand-feel", "Sharp logo detail", "Reliable fulfilment"].map((item) => <div key={item} className="rounded-[1.5rem] border border-neutral-200 bg-white p-6 shadow-sm"><h3 className="font-black">{item}</h3><p className="mt-3 text-sm leading-6 text-neutral-500">Production-ready quality your buyers can feel immediately.</p></div>)}
          </div>
        </div>
      </div>
      <div className="container mt-20">
        <div className="mb-8"><p className="eyebrow">Customer Photos</p><h2 className="mt-3 text-4xl font-black">Seen in real campaigns.</h2></div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {product.images.concat(products[3].images).slice(0, 4).map((image, index) => (
            <div key={`${image}-${index}`} className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-neutral-100">
              <Image src={image} alt={`Customer photo ${index + 1}`} fill className="object-cover" sizes="25vw" />
            </div>
          ))}
        </div>
      </div>
      <div className="container mt-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div><p className="eyebrow">Related Products</p><h2 className="mt-3 text-4xl font-black">Complete the collection.</h2></div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(4, 8).map((item) => <ProductCard key={item.slug} product={item} />)}
        </div>
      </div>
      <div className="container mt-16">
        <div className="mb-8"><p className="eyebrow">People Also Purchased</p><h2 className="mt-3 text-3xl font-black">Popular add-ons for brand orders.</h2></div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(14, 18).map((item) => <ProductCard key={item.slug} product={item} />)}
        </div>
      </div>
      <div className="container mt-16">
        <div className="mb-8"><p className="eyebrow">Recently Viewed</p><h2 className="mt-3 text-3xl font-black">Keep browsing premium picks.</h2></div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(9, 13).map((item) => <ProductCard key={item.slug} product={item} />)}
        </div>
      </div>
      <div className="container mt-16">
        <div className="divide-y divide-neutral-200 rounded-[1.5rem] border border-neutral-200 bg-white">
          {[
            ["Can I upload my own logo?", "Yes. Upload your artwork in the custom design flow or send it through WhatsApp after checkout."],
            ["Do you support bulk orders?", "Yes. PRINTVERSE supports creator drops, team kits, gifting campaigns, and business merchandise."],
            ["How fast is delivery?", "Most India orders are delivered in 3-6 business days after print approval."],
            ["What if there is a print issue?", "Our premium quality guarantee covers verified print defects and fulfilment issues."],
          ].map(([title, body]) => (
            <details key={title} className="p-5">
              <summary className="cursor-pointer list-none font-black">{title}</summary>
              <p className="mt-3 text-sm leading-6 text-neutral-600">{body}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-neutral-200 bg-white/92 px-4 py-3 shadow-[0_-12px_36px_rgba(15,23,42,.08)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate font-black">{product.name}</p>
            <p className="text-sm text-neutral-500">Rs {product.price} / {product.stock}</p>
          </div>
          <button className="primary-btn min-h-12 shrink-0"><ShoppingBag /> Add To Cart</button>
        </div>
      </div>
    </section>
  );
}
