import Link from "next/link";import { notFound } from "next/navigation";
import { services, WA } from "@/lib/data";import { Reveal } from "@/components/ui";
export function generateStaticParams(){return services.map(s=>({slug:s.slug}))}
export default function Page({params}:{params:{slug:string}}){
 const s=services.find(x=>x.slug===params.slug);if(!s)notFound();
 const others=services.filter(x=>x.slug!==s.slug).slice(0,3);
 return <section className="mx-auto max-w-6xl px-4 py-14">
  <div className="grid items-center gap-10 md:grid-cols-2">
   <Reveal><div className="arch overflow-hidden border-2 border-gold/60 shadow-2xl">
    <img src={s.img} alt={s.bn} className="kenburns aspect-[3/4] w-full object-cover"/></div></Reveal>
   <Reveal delay={120}><p className="tracking-[.3em] text-wine">{s.en.toUpperCase()}</p>
    <h1 className="mt-2 font-display text-5xl font-bold">{s.bn}</h1>
    <p className="mt-4 text-lg text-ink/80">{s.desc}</p>
    <p className="mt-5 rounded-2xl bg-sand px-5 py-4 font-display text-2xl font-bold text-wine">{s.price}</p>
    <ul className="mt-5 grid gap-2">{s.points.map(p=><li key={p}>✦ {p}</li>)}</ul>
    <div className="mt-7 flex flex-wrap gap-3">
     <Link href={`/booking?service=${s.slug}`} className="btn-shine rounded-full bg-wine px-7 py-3.5 font-bold text-cream">এই সার্ভিস বুক করুন</Link>
     <a href={`https://wa.me/${WA}`} className="rounded-full border border-gold px-7 py-3.5 font-semibold">WhatsApp-এ জিজ্ঞেস করুন</a>
    </div>
    <p className="mt-4 text-sm text-ink/65">দাম ও অফার স্যালনের Facebook পেজে প্রকাশিত তথ্য অনুযায়ী; বুকিংয়ের আগে WhatsApp-এ নিশ্চিত করুন।</p>
   </Reveal></div>
  <h2 className="mt-16 font-display text-3xl font-bold">আরও <span className="italic text-wine">সার্ভিস</span></h2>
  <div className="mt-6 grid gap-5 sm:grid-cols-3">{others.map(o=>
   <Link key={o.slug} href={`/services/${o.slug}`} className="card-tilt relative overflow-hidden rounded-[24px]">
    <img src={o.img} alt={o.bn} loading="lazy" className="aspect-[4/3] w-full object-cover"/>
    <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-10 font-display text-xl font-bold text-cream">{o.bn}</span></Link>)}
  </div></section>;
}
