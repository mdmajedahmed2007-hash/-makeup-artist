import { WA, PHONE, PHONE2, FB, ADDRESS } from "@/lib/data";import { Reveal } from "@/components/ui";
export const metadata={title:"যোগাযোগ — Makeup Artist in Mymensingh"};
export default function Page(){return <section className="mx-auto max-w-6xl px-4 py-14">
 <Reveal><p className="tracking-[.3em] text-wine">CONTACT</p>
 <h1 className="mt-2 font-display text-5xl font-bold">যোগাযোগ <span className="italic text-wine">করুন</span></h1></Reveal>
 <div className="mt-10 grid gap-6 md:grid-cols-2">
  <Reveal><div className="grid gap-4">
   {[["ঠিকানা",ADDRESS],["WhatsApp / কল",PHONE],["আরেকটি নম্বর (পেজে প্রকাশিত)",PHONE2],["ইমেইল","mimnayar@gmail.com"],["খোলা","পেজে “Always open” লেখা আছে"]].map(([k,v])=>
    <div key={k} className="rounded-3xl border border-gold/50 bg-cream p-5 shadow-sm">
     <p className="text-sm tracking-widest text-wine">{k}</p><p className="mt-1 text-lg font-semibold">{v}</p></div>)}
   <div className="flex flex-wrap gap-3">
    <a href={`https://wa.me/${WA}`} className="btn-shine rounded-full bg-[#1faa55] px-6 py-3 font-bold text-white">WhatsApp করুন</a>
    <a href={`tel:+88${PHONE.replace("-","")}`} className="rounded-full bg-ink px-6 py-3 font-bold text-cream">কল করুন</a>
    <a href={FB} target="_blank" rel="noreferrer" className="rounded-full border border-gold px-6 py-3 font-semibold">Facebook পেজ ↗</a>
    <a href={`https://www.google.com/maps/search/${encodeURIComponent("Makeup Artist in Mymensingh Sharada Ghosh Road")}`} target="_blank" rel="noreferrer" className="rounded-full border border-gold px-6 py-3 font-semibold">Google Maps ↗</a>
   </div></div></Reveal>
  <Reveal delay={120}><img src="/images/reception.webp" alt="স্যালন রিসেপশন" className="arch aspect-[3/4] w-full object-cover shadow-2xl"/></Reveal>
 </div></section>}
