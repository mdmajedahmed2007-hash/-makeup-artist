import Link from "next/link";
import { services, prices, reels, WA } from "@/lib/data";
import { Reveal, Counter, ReelCard } from "@/components/ui";
const looks=[["/images/purple-bride.webp","বেগুনি মুকুট ব্রাইড"],["/images/profile-bride.webp","লাল-সোনালি ব্রাইড"],["/images/cream-bride.webp","ক্রিম ব্রাইড"],["/images/beige-bride.webp","বেজ-সোনালি লুক"],["/images/purple-henna.webp","হেনা ব্রাইড"],["/images/rose-bun.webp","রোজ বান"]];
const words=["আপনার","সৌন্দর্য,","আমাদের","যত্নে"];
export default function Home(){
 return <>
 {/* HERO */}
 <section className="relative overflow-hidden bg-ink text-cream">
  <span className="pointer-events-none absolute -right-8 top-6 select-none font-display text-[22rem] italic leading-none text-gold/10">M</span>
  {["✦","✧","✦","✧","✦"].map((s,i)=><span key={i} className="sparkle" style={{left:`${8+i*20}%`,top:`${12+(i%3)*22}%`,animationDelay:`${i*.7}s`,fontSize:18+i*3}}>{s}</span>)}
  <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
   <div>
    <p className="tracking-[.3em] text-goldlight">♛ MYMENSINGH · MAKEUP ✨</p>
    <h1 className="mt-4 font-display text-5xl font-bold leading-[1.15] md:text-6xl">
     {words.map((w,i)=><span key={i} className="word-mask mr-3"><span style={{animationDelay:`${i*.14}s`}} className={i%2?"italic text-goldlight":""}>{w}</span></span>)}
    </h1>
    <p className="mt-5 text-lg text-cream/85">Enhance Your Natural Beauty — ব্রাইডাল, পার্টি ও রেগুলার মেকআপের পাশাপাশি ফেসিয়াল, হেয়ার সার্ভিস আর বিউটি কম্বো, ময়মনসিংহের প্রাণকেন্দ্রে।</p>
    <div className="mt-7 flex flex-wrap gap-3">
     <Link href="/booking" className="btn-shine rounded-full bg-gold px-7 py-3.5 font-bold text-ink">তারিখ বুক করুন</Link>
     <a href={`https://wa.me/${WA}`} className="rounded-full border border-goldlight/70 px-7 py-3.5 font-semibold text-goldlight">WhatsApp করুন</a>
    </div>
    <div className="mt-10 grid grid-cols-3 gap-4 border-t border-cream/20 pt-6 text-center md:text-left">
     <div><p className="font-display text-3xl text-goldlight"><Counter to={32} suffix="K"/></p><p className="text-sm text-cream/70">Facebook ফলোয়ার</p></div>
     <div><p className="font-display text-3xl text-goldlight"><Counter to={165} suffix="K"/></p><p className="text-sm text-cream/70">সেরা রিলের ভিউ</p></div>
     <div><p className="font-display text-3xl text-goldlight">৳<Counter to={1500}/></p><p className="text-sm text-cream/70">থেকে বিউটি কম্বো</p></div>
    </div>
   </div>
   <div className="relative mx-auto w-full max-w-md">
    <div className="arch relative aspect-[3/4] overflow-hidden border-2 border-gold/60 shadow-2xl">
     {["/images/purple-bride.webp","/images/cream-bride.webp","/images/profile-bride.webp"].map((src,i)=>
      <img key={src} src={src} alt="ব্রাইডাল লুক" className="hero-slide kenburns absolute inset-0 h-full w-full object-cover" style={{animationDelay:`${i*5}s`}}/>)}
    </div>
    <div className="absolute -bottom-5 -left-3 rounded-2xl bg-cream px-5 py-3 text-ink shadow-xl md:-left-10">
     <p className="font-display italic text-wine">Makeup Creates Confidence</p>
     <p className="text-sm">আসল ব্রাইডদের ছবি</p></div>
    <div className="absolute -right-2 top-8 rotate-6 rounded-full bg-wine px-4 py-2 font-semibold text-cream shadow-lg">♛ Signature Bride</div>
   </div>
  </div>
  <div className="relative overflow-hidden border-y border-gold/40 bg-coal py-3">
   <div className="marquee-track flex w-max gap-8 whitespace-nowrap font-display italic text-goldlight">
    {[0,1].map(n=><span key={n} className="flex gap-8">{["Bridal Makeup","Party Makeup","Regular Makeup","Skin Care & Facial","Hair Styling","Beauty Combos","Your Beauty, Our Passion"].map(t=><span key={t}>{t} ✦</span>)}</span>)}
   </div></div>
 </section>

 {/* LOOKS STRIP */}
 <section className="overflow-hidden py-14">
  <div className="mx-auto max-w-6xl px-4"><Reveal>
   <p className="tracking-[.3em] text-wine">SIGNATURE LOOKS</p>
   <h2 className="mt-2 font-display text-4xl font-bold">যে লুকগুলো <span className="italic text-wine">সবাই খোঁজে</span></h2>
  </Reveal></div>
  <div className="mt-8 overflow-hidden"><div className="strip-track flex w-max gap-5 px-4">
   {[...looks,...looks].map(([src,cap],i)=><figure key={i} className="card-tilt relative w-56 shrink-0 overflow-hidden rounded-[24px] md:w-64">
    <img src={src} alt={cap} loading="lazy" className="aspect-[3/4] w-full object-cover"/>
    <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-10 font-semibold text-cream">{cap}</figcaption></figure>)}
  </div></div>
 </section>

 {/* SERVICES */}
 <section className="bg-sand/60 py-16"><div className="mx-auto max-w-6xl px-4">
  <Reveal><p className="tracking-[.3em] text-wine">OUR SERVICES</p>
  <h2 className="mt-2 font-display text-4xl font-bold">সাজের সব সার্ভিস <span className="italic text-wine">এক ঠিকানায়</span></h2></Reveal>
  <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
   {services.map((s,i)=><Reveal key={s.slug} delay={(i%3)*110}>
    <article className="card-tilt overflow-hidden rounded-[26px] bg-cream shadow-md">
     <div className="relative overflow-hidden"><img src={s.img} alt={s.bn} loading="lazy" className="aspect-[4/3] w-full object-cover"/>
      <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs tracking-widest text-goldlight">{s.en.toUpperCase()}</span></div>
     <div className="p-5"><h3 className="font-display text-2xl font-bold">{s.bn}</h3>
      <p className="mt-1 text-ink/75">{s.desc}</p>
      <p className="mt-3 font-bold text-wine">{s.price}</p>
      <div className="mt-4 flex gap-2">
       <Link href={`/booking?service=${s.slug}`} className="btn-shine rounded-full bg-wine px-5 py-2.5 font-semibold text-cream">বুক করুন</Link>
       <Link href={`/services/${s.slug}`} className="rounded-full border border-gold px-5 py-2.5 font-semibold">বিস্তারিত</Link>
      </div></div></article></Reveal>)}
  </div></div></section>

 {/* COMBOS + PRICE BOARD */}
 <section className="relative overflow-hidden bg-wine py-16 text-cream">
  <span className="pointer-events-none absolute -left-6 bottom-0 select-none font-display text-[16rem] italic leading-none text-cream/10">♛</span>
  <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
   <Reveal><p className="tracking-[.3em] text-goldlight">BEAUTY COMBOS</p>
    <h2 className="mt-2 font-display text-4xl font-bold">তিনটি বিউটি কম্বো, <span className="italic text-goldlight">প্রকাশিত দামে</span></h2>
    <div className="mt-8 grid grid-cols-3 gap-3 text-center">
     {[["Combo 1","৳১,৫০০"],["Combo 2","৳১,৮০০"],["Combo 3","৳২,০০০"]].map(([n,p],i)=>
      <div key={n} className={`rounded-3xl border border-goldlight/50 p-4 ${i===1?"bg-gold text-ink md:-translate-y-3":"bg-ink/30"}`}>
       <p className="font-display italic">{n}</p><p className="mt-1 text-2xl font-bold">{p}</p></div>)}
    </div>
    <p className="mt-5 text-cream/85">হেড-টু-টো প্যাকেজও আছে। কম্বোতে কী কী আছে জানতে WhatsApp করুন।</p>
    <Link href="/booking?service=beauty-combos" className="btn-shine mt-6 inline-block rounded-full bg-gold px-7 py-3.5 font-bold text-ink">কম্বো বুক করুন</Link>
   </Reveal>
   <Reveal delay={120}><div className="overflow-hidden rounded-[26px] shadow-2xl">
    <img src="/images/salon-mirrors.webp" alt="স্যালনের ভেতর" loading="lazy" className="parallax-img aspect-[4/3] w-full object-cover"/></div></Reveal>
  </div>
 </section>

 <section className="py-16"><div className="mx-auto max-w-4xl px-4">
  <Reveal><p className="text-center tracking-[.3em] text-wine">PRICE BOARD</p>
  <h2 className="mt-2 text-center font-display text-4xl font-bold">প্রকাশিত <span className="italic text-wine">দাম ও অফার</span></h2>
  <p className="mt-3 text-center text-ink/70">নিচের দামগুলো স্যালনের Facebook পেজে প্রকাশিত। অফার সময়সীমিত হতে পারে — বুকিংয়ের আগে WhatsApp-এ বর্তমান অফার নিশ্চিত করুন।</p></Reveal>
  <div className="mt-8 overflow-hidden rounded-[26px] border border-gold/50 bg-cream shadow-lg">
   {prices.map(([n,p,note],i)=><Reveal key={n} delay={i*60}>
    <div className={`flex flex-wrap items-baseline justify-between gap-2 px-6 py-4 ${i%2?"bg-sand/50":""}`}>
     <div><p className="font-semibold">{n}</p><p className="text-sm text-ink/60">{note}</p></div>
     <p className="font-display text-2xl font-bold text-wine">{p}</p></div></Reveal>)}
  </div></div></section>

 {/* SALON + REELS */}
 <section className="bg-ink py-16 text-cream"><div className="mx-auto max-w-6xl px-4">
  <div className="grid items-center gap-10 md:grid-cols-2">
   <Reveal><div className="grid grid-cols-2 gap-4">
    <img src="/images/reception.webp" alt="রিসেপশন" loading="lazy" className="arch aspect-[3/4] w-full object-cover"/>
    <img src="/images/hair-basin.webp" alt="হেয়ার ওয়াশ" loading="lazy" className="arch mt-10 aspect-[3/4] w-full object-cover"/>
   </div></Reveal>
   <Reveal delay={120}><p className="tracking-[.3em] text-goldlight">INSIDE THE SALON</p>
    <h2 className="mt-2 font-display text-4xl font-bold">শারদা ঘোষ রোডে <span className="italic text-goldlight">আমাদের স্যালন</span></h2>
    <p className="mt-4 text-cream/85">1/B Sharada Ghosh Road (Nowmohol Primary School Road), 2nd floor, Mymensingh 2200 — ময়মনসিংহ শহরজুড়ে সার্ভিস।</p>
    <ul className="mt-5 grid gap-2 text-cream/85">
     <li>✦ ব্রাইডাল থেকে রেগুলার — সব ধরনের মেকআপ</li>
     <li>✦ Bio-Hydra ও HydraFacial স্কিন কেয়ার</li>
     <li>✦ হেয়ার কালার, বোটক্স, কেরাটিন ট্রিটমেন্ট</li>
     <li>✦ বুকিং ইনবক্স অথবা WhatsApp-এ</li></ul>
    <Link href="/contact" className="btn-shine mt-7 inline-block rounded-full bg-gold px-7 py-3.5 font-bold text-ink">ঠিকানা ও যোগাযোগ</Link>
   </Reveal>
  </div>
  <Reveal><h2 className="mt-16 font-display text-4xl font-bold">রিলে <span className="italic text-goldlight">আসল লুক</span></h2>
  <p className="mt-2 text-cream/75">ট্যাপ করলেই এই পেজে ভিডিও চলবে — Facebook-এ যাওয়ার দরকার নেই।</p></Reveal>
  <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
   {reels.map((r,i)=><Reveal key={r.url} delay={(i%3)*100}><ReelCard r={r}/></Reveal>)}
  </div>
 </div></section>

 {/* STEPS + CTA */}
 <section className="py-16"><div className="mx-auto max-w-6xl px-4">
  <Reveal><h2 className="text-center font-display text-4xl font-bold">তিন ধাপে <span className="italic text-wine">তারিখ বুক</span></h2></Reveal>
  <div className="mt-10 grid gap-6 md:grid-cols-3">
   {[["০১","লুক বেছে নিন","ব্রাইডাল, পার্টি, ফেসিয়াল কিংবা কম্বো — পছন্দের সার্ভিস ঠিক করুন।"],
     ["০২","রিকোয়েস্ট পাঠান","বুকিং ফর্মে তথ্য দিলে WhatsApp মেসেজ তৈরি হবে, Send চাপলেই পৌঁছাবে।"],
     ["০৩","তারিখ নিশ্চিত","স্যালন থেকে জবাব পেলেই আপনার তারিখ ধরা থাকবে।"]].map(([n,t,d],i)=>
    <Reveal key={n} delay={i*120}><div className="card-tilt rounded-[26px] border border-gold/50 bg-cream p-7 shadow-md">
     <p className="font-display text-5xl italic text-gold">{n}</p>
     <h3 className="mt-3 font-display text-2xl font-bold">{t}</h3><p className="mt-2 text-ink/75">{d}</p></div></Reveal>)}
  </div>
  <Reveal><div className="relative mt-12 overflow-hidden rounded-[30px] bg-ink px-6 py-12 text-center text-cream">
   <img src="/images/cover-banner.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35"/>
   <div className="relative"><p className="font-display text-3xl italic text-goldlight md:text-4xl">“Your Beauty, Our Passion”</p>
   <p className="mt-3 text-cream/85">বিশেষ দিনের তারিখ আগে ধরে রাখুন — বুকিং WhatsApp-এ।</p>
   <Link href="/booking" className="btn-shine mt-6 inline-block rounded-full bg-gold px-8 py-3.5 font-bold text-ink">এখনই বুকিং করুন</Link></div>
  </div></Reveal>
 </div></section>
 </>;
}
