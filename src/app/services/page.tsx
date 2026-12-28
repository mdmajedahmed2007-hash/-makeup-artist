import Link from "next/link";import { services } from "@/lib/data";import { Reveal } from "@/components/ui";
export const metadata={title:"সার্ভিস — Makeup Artist in Mymensingh"};
export default function Page(){return <section className="mx-auto max-w-6xl px-4 py-14">
 <p className="tracking-[.3em] text-wine">OUR SERVICES</p>
 <h1 className="mt-2 font-display text-5xl font-bold">সব <span className="italic text-wine">সার্ভিস</span></h1>
 <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
 {services.map((s,i)=><Reveal key={s.slug} delay={(i%3)*100}>
  <article className="card-tilt overflow-hidden rounded-[26px] bg-cream shadow-md">
   <img src={s.img} alt={s.bn} loading="lazy" className="aspect-[4/3] w-full object-cover"/>
   <div className="p-5"><p className="text-xs tracking-widest text-wine">{s.en.toUpperCase()}</p>
   <h2 className="font-display text-2xl font-bold">{s.bn}</h2><p className="mt-1 text-ink/75">{s.desc}</p>
   <p className="mt-3 font-bold text-wine">{s.price}</p>
   <div className="mt-4 flex gap-2"><Link href={`/booking?service=${s.slug}`} className="btn-shine rounded-full bg-wine px-5 py-2.5 font-semibold text-cream">বুক করুন</Link>
   <Link href={`/services/${s.slug}`} className="rounded-full border border-gold px-5 py-2.5 font-semibold">বিস্তারিত</Link></div></div>
  </article></Reveal>)}
 </div></section>}
