import { BadgeCheck, CreditCard, LockKeyhole, MapPin, ShieldCheck, Truck, type LucideIcon } from "lucide-react";

export const metadata = {
  title: "Secure Checkout",
  description: "Premium checkout flow with shipping, coupon, order summary, and payment gateway integration UI.",
};

export default function CheckoutPage() {
  const checkoutSteps: Array<[LucideIcon, string, string[]]> = [
    [MapPin, "Shipping Address", ["Full name", "Phone number", "Address line", "City / State / PIN"]],
    [Truck, "Delivery Method", ["Standard POD delivery", "Express creator drop", "International shipping"]],
    [CreditCard, "Payment", ["Card / UPI / Wallet", "Razorpay or Stripe ready", "Saved invoice details"]],
  ];

  return (
    <section className="px-5 pb-24 pt-10">
      <div className="container grid gap-8 lg:grid-cols-[1fr_430px]">
        <div>
          <p className="eyebrow">Payment gateway ready</p>
          <h1 className="mt-4 text-5xl font-black md:text-7xl">Checkout that feels trusted.</h1>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["SSL Secure", "Satisfaction Guarantee", "India-wide Delivery"].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white p-4 text-sm font-black text-neutral-700">
                <ShieldCheck className="h-4 w-4 text-neutral-950" /> {item}
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {["Cart", "Shipping", "Payment"].map((step, index) => (
              <div key={step} className={`rounded-full px-4 py-3 text-center text-sm font-black ${index === 0 ? "bg-neutral-950 text-white" : "border border-neutral-200 bg-white text-neutral-600"}`}>{index + 1}. {step}</div>
            ))}
          </div>
          <div className="mt-10 grid gap-5">
            {checkoutSteps.map(([Icon, title, fields]) => (
              <section key={title} className="rounded-[1.5rem] border border-neutral-200 bg-white p-6 shadow-sm">
                <h2 className="flex items-center gap-3 text-2xl font-black"><Icon className="h-6 w-6 text-neutral-950" /> {title}</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {fields.map((field) => <input key={field} className="rounded-2xl border border-neutral-200 bg-white px-4 py-4 outline-none placeholder:text-neutral-400" placeholder={field} />)}
                </div>
              </section>
            ))}
          </div>
        </div>
        <aside className="h-fit rounded-[1.5rem] border border-neutral-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
          <h2 className="text-2xl font-black">Protected Order</h2>
          <div className="mt-4 rounded-2xl bg-neutral-50 p-4 text-sm font-semibold text-neutral-600">
            Delivery timeline: artwork check within 24 hours, production in 2-3 days, delivery in 3-6 business days after approval.
          </div>
          <div className="mt-4 grid gap-3">
            <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 p-4 text-sm font-bold text-neutral-700"><LockKeyhole className="h-5 w-5 text-neutral-950" /> 100% secure checkout</div>
            <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 p-4 text-sm font-bold text-neutral-700"><BadgeCheck className="h-5 w-5 text-neutral-950" /> Premium quality guarantee</div>
          </div>
          <div className="mt-6 grid gap-4 text-neutral-600">
            <p className="flex justify-between"><span>Merch subtotal</span><span>Rs 2,597</span></p>
            <p className="flex justify-between"><span>Shipping</span><span>Rs 99</span></p>
            <p className="flex justify-between"><span>Coupon</span><span>- Rs 250</span></p>
            <p className="flex justify-between border-t border-neutral-200 pt-5 text-2xl font-black text-neutral-950"><span>Total</span><span>Rs 2,446</span></p>
          </div>
          <button className="primary-btn mt-6 w-full justify-center"><LockKeyhole /> Pay Securely</button>
          <div className="mt-5 flex flex-wrap gap-2">
            {["VISA", "UPI", "AMEX", "RuPay", "Razorpay", "Stripe"].map((logo) => <span key={logo} className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-black text-neutral-500">{logo}</span>)}
          </div>
          <p className="mt-5 flex gap-2 text-sm leading-6 text-neutral-500"><ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-neutral-950" /> Encrypted checkout UI prepared for Razorpay, Stripe, UPI, cards, wallet payments, and COD policy controls.</p>
        </aside>
      </div>
    </section>
  );
}
