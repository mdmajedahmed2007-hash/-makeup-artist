import BookingForm from "@/components/BookingForm";import { Reveal } from "@/components/ui";import { WA, PHONE } from "@/lib/data";
export const metadata={title:"বুকিং — Makeup Artist in Mymensingh"};
export default function Page(){return <section className="relative overflow-hidden bg-ink py-14 text-cream">
 <span className="sparkle" style={{left:"6%",top:"10%"}}>✦</span><span className="sparkle" style={{right:"8%",top:"18%",animationDelay:"1.2s"}}>✧</span>
 <div className="relative mx-auto grid max-w-6xl items-start gap-10 px-4 md:grid-cols-2">
  <Reveal><p className="tracking-[.3em] text-goldlight">BOOKING</p>
   <h1 className="mt-2 font-display text-5xl font-bold">আপনার দিনের <span className="italic text-goldlight">তারিখ ধরুন</span></h1>
   <p className="mt-4 text-cream/85">ফর্মটি পূরণ করলেই স্যালনের WhatsApp-এ বুকিং মেসেজ তৈরি হবে। সরাসরি কল বা WhatsApp-ও করতে পারেন: <a className="underline font-semibold" href={`https://wa.me/${WA}`}>{PHONE}</a></p>
   <img src="/images/purple-eyes.webp" alt="ব্রাইডাল লুক" className="arch mt-8 aspect-[4/3] w-full object-cover"/>
  </Reveal>
  <Reveal delay={120}><BookingForm/></Reveal>
 </div></section>}
