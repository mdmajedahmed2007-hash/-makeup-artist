import Link from "next/link";import { Reveal } from "@/components/ui";
export const metadata={title:"জিজ্ঞাসা — Makeup Artist in Mymensingh"};
const faqs=[
 ["বুকিং কীভাবে করব?","এই ওয়েবসাইটের বুকিং ফর্মে তথ্য দিলে WhatsApp মেসেজ তৈরি হবে, Send চাপলেই স্যালনে পৌঁছাবে। সরাসরি 01684-639508 নম্বরে কল বা WhatsApp, অথবা Facebook পেজে ইনবক্সও করতে পারেন।"],
 ["ব্রাইডাল মেকওভারের দাম কত?","ব্রাইডাল ও পার্টি মেকআপের দাম পেজে প্রকাশিত নয় — তারিখ ও লুক অনুযায়ী WhatsApp-এ জেনে নিন।"],
 ["কম্বো প্যাকেজের দাম কত?","Beauty Combo 1 ৳১,৫০০, Combo 2 ৳১,৮০০, Combo 3 ৳২,০০০ — পেজে প্রকাশিত প্রাইস। কম্বোতে কী কী আছে WhatsApp-এ জেনে নিন।"],
 ["ফেসিয়ালের অফার আছে?","Bio-Hydra ও HydraFacial পেজে ৳১,৫০০ অফার প্রাইসে প্রকাশিত (রেগুলার ৳৩,০০০)। অফার সময়সীমিত হতে পারে, বুকিংয়ের আগে নিশ্চিত করুন।"],
 ["হেয়ার সার্ভিসে কী কী আছে?","হেয়ার কাট, কালার (৳২,৯৯৯–৪,৯৯৯), বোটক্স/কেরাটিন/ওমেগা/ডিপশাইন ট্রিটমেন্ট (৳৪,০০০–৬,০০০) ও হেয়ার স্টাইলিং।"],
 ["স্যালন কোথায়?","1/B Sharada Ghosh Road (Nowmohol Primary School Road), 2nd floor, Mymensingh 2200।"],
 ["কখন খোলা থাকে?","Facebook পেজে “Always open” লেখা আছে; নির্দিষ্ট সময় জানতে কল করে নিন।"],
];
export default function Page(){return <section className="mx-auto max-w-3xl px-4 py-14">
 <Reveal><p className="tracking-[.3em] text-wine">FAQ</p>
 <h1 className="mt-2 font-display text-5xl font-bold">সাধারণ <span className="italic text-wine">জিজ্ঞাসা</span></h1></Reveal>
 <div className="mt-10 grid gap-4">{faqs.map(([q,a],i)=>
  <Reveal key={q} delay={i*60}><details className="rounded-3xl border border-gold/50 bg-cream p-5 shadow-sm" open={i===0}>
   <summary className="cursor-pointer font-display text-xl font-bold">{q}</summary>
   <p className="mt-2 text-ink/80">{a}</p></details></Reveal>)}
 </div>
 <Reveal><p className="mt-10 text-center">আরও কিছু জানতে <Link href="/booking" className="font-bold text-wine underline">বুকিং পেজে যান</Link></p></Reveal>
</section>}
