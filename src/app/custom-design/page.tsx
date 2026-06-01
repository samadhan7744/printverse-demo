import { featuredProducts } from "@/data/products";
import { AlignCenter, ImageUp, Layers, RotateCw, Scaling, Type, Upload } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "Custom Design Studio",
  description: "Upload artwork, position, scale, rotate, add text, and order premium custom print-on-demand products.",
};

export default function CustomDesignPage() {
  return (
    <section className="px-5 pb-24 pt-16">
      <div className="container grid gap-8 lg:grid-cols-[.82fr_1.18fr]">
        <aside className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-sm">
          <p className="eyebrow">Designer studio</p>
          <h1 className="mt-4 text-4xl font-black md:text-6xl">Create a premium custom order.</h1>
          <p className="mt-4 leading-7 text-neutral-600">A clean ordering workflow for logos, campaign art, creator merchandise, and corporate gifting.</p>
          <div className="mt-8 grid gap-3">
            <button className="studio-control"><ImageUp /> Upload Artwork</button>
            <button className="studio-control"><Type /> Add Text</button>
            <label className="studio-control justify-between"><Scaling /> Scale <input type="range" min="20" max="160" defaultValue="86" /></label>
            <label className="studio-control justify-between"><RotateCw /> Rotate <input type="range" min="-180" max="180" defaultValue="0" /></label>
            <button className="studio-control"><AlignCenter /> Position Design</button>
            <button className="studio-control"><Layers /> Layer Controls</button>
          </div>
          <button className="primary-btn mt-6 w-full justify-center"><Upload /> Upload Your Design</button>
        </aside>
        <div className="relative min-h-[680px] overflow-hidden rounded-[2rem] bg-neutral-100">
          <Image src={featuredProducts[0].images[0]} alt="Custom print preview" fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 60vw" />
          <div className="absolute left-1/2 top-1/2 grid h-36 w-52 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-white/92 text-center text-2xl font-black text-neutral-950 shadow-2xl backdrop-blur">
            PRINTVERSE
          </div>
          <div className="absolute bottom-5 left-5 right-5 rounded-3xl bg-white/88 p-4 shadow-xl backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-neutral-600">
              <span>Live product preview</span>
              <span>Artwork: center / scale 86% / rotation 0 deg</span>
              <span>Print area: 3200 x 4200 px</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
