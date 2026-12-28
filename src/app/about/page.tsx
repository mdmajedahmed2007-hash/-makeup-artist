import Link from "next/link";import { Reveal, Counter } from "@/components/ui";
export const metadata={title:"আমাদের সম্পর্কে — Makeup Artist in Mymensingh"};
export default function Page(){return <section className="mx-auto max-w-6xl px-4 py-14">
 <div className="grid items-center gap-10 md:grid-cols-2">
  <Reveal><div className="arch overflow-hidden border-2 border-gold/60 shadow-2xl">
   <img src="/images/profile-bride.webp" alt="ব্রাইডাল লুক" className="kenburns aspect-[3/4] w-full object-cover"/></div></Reveal>
  <Reveal delay={120}><p className="tracking-[.3em] text-wine">ABOUT US</p>
   <h1 className="mt-2 font-display text-5xl font-bold">Makeup Artist <span className="italic text-wine">in Mymensingh</span></h1>
   <p className="mt-5 text-lg text-ink/80">ময়মনসিংহের শারদা ঘোষ রোডে আমাদের স্যালন — ব্রাইডাল, পার্টি ও রেগুলার মেকআপের পাশাপাশি স্কিন কেয়ার ও ফেসিয়াল, হেয়ার স্টাইলিং আর বিউটি সার্ভিস।</p>
   <p className="mt-4 font-display text-2xl italic text-wine">“Enhance Your Natural Beauty”</p>
   <p className="mt-2 text-ink/75">Your Beauty, Our Passion — Makeup Creates Confidence.</p>
   <div className="mt-8 grid grid-cols-3 gap-4 text-center">
    <div className="rounded-3xl bg-sand p-4"><p className="font-display text-3xl font-bold text-wine"><Counter to={32} suffix="K"/></p><p className="text-sm">Facebook ফলোয়ার</p></div>
    <div className="rounded-3xl bg-sand p-4"><p className="font-display text-3xl font-bold text-wine"><Counter to={165} suffix="K"/></p><p className="text-sm">সেরা রিলের ভিউ</p></div>
    <div className="rounded-3xl bg-sand p-4"><p className="font-display text-3xl font-bold text-wine">৭+</p><p className="text-sm">সার্ভিস ক্যাটাগরি</p></div>
   </div>
   <Link href="/booking" className="btn-shine mt-8 inline-block rounded-full bg-wine px-7 py-3.5 font-bold text-cream">বুকিং করুন</Link>
  </Reveal></div>
 <div className="mt-14 grid gap-5 md:grid-cols-3">
  {[["/images/salon-mirrors.webp","স্যালনের ভেতর"],["/images/treatment-bed.webp","ফেসিয়াল ট্রিটমেন্ট"],["/images/reception.webp","রিসেপশন"]].map(([src,cap],i)=>
   <Reveal key={src} delay={i*110}><figure className="card-tilt relative overflow-hidden rounded-[24px]">
    <img src={src} alt={cap} loading="lazy" className="aspect-[4/3] w-full object-cover"/>
    <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-10 font-semibold text-cream">{cap}</figcaption>
   </figure></Reveal>)}
 </div></section>}
