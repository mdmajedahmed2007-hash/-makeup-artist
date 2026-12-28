import { gallery } from "@/lib/data";import { GalleryGrid, Reveal } from "@/components/ui";
export const metadata={title:"গ্যালারি — Makeup Artist in Mymensingh"};
export default function Page(){return <section className="mx-auto max-w-6xl px-4 py-14">
 <Reveal><p className="tracking-[.3em] text-wine">GALLERY</p>
 <h1 className="mt-2 font-display text-5xl font-bold">আসল ব্রাইড, <span className="italic text-wine">আসল স্যালন</span></h1>
 <p className="mt-3 text-ink/70">সব ছবি স্যালনের Facebook পেজ থেকে। ছবিতে ট্যাপ করলে বড় দেখাবে।</p></Reveal>
 <div className="mt-10"><GalleryGrid items={gallery}/></div></section>}
