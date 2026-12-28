"use client";
import Link from "next/link";import { useEffect, useState } from "react";
import { WA, PHONE, FB, ADDRESS } from "@/lib/data";
const nav=[["হোম","/"],["সার্ভিস","/services"],["গ্যালারি","/gallery"],["আমাদের সম্পর্কে","/about"],["জিজ্ঞাসা","/faq"],["যোগাযোগ","/contact"]];
export function Header(){
 const [open,setOpen]=useState(false);const [shrunk,setShrunk]=useState(false);
 useEffect(()=>{const h=()=>setShrunk(scrollY>40);h();addEventListener("scroll",h,{passive:true});return()=>removeEventListener("scroll",h)},[]);
 return <header className="sticky top-0 z-50">
  <div className="intro-bar h-[3px] bg-gradient-to-r from-wine via-gold to-goldlight"/>
  <div className="bg-ink text-center text-[13px] text-goldlight py-1.5 px-3">Enhance Your Natural Beauty · বুকিং WhatsApp <a className="underline font-semibold" href={`https://wa.me/${WA}`}>{PHONE}</a></div>
  <div className={`bg-cream/95 backdrop-blur border-b border-gold/30 transition-all ${shrunk?"py-2 shadow-lg":"py-3"}`}>
   <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
    <Link href="/" className="flex items-center gap-3">
     <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display text-xl text-goldlight">M<span className="absolute -top-2 text-[11px]">♛</span></span>
     <span className="leading-tight"><span className="block font-display text-lg font-bold">Makeup Artist</span><span className="block text-[11px] tracking-[.25em] text-wine">IN MYMENSINGH</span></span>
    </Link>
    <nav className="hidden gap-6 md:flex">{nav.map(([t,h])=><Link key={h} href={h} className="hover:text-wine font-medium">{t}</Link>)}</nav>
    <div className="flex items-center gap-2">
     <Link href="/booking" className="btn-shine rounded-full bg-wine px-5 py-2.5 font-semibold text-cream">বুকিং করুন</Link>
     <button aria-label="মেনু" onClick={()=>setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-full border border-gold md:hidden">☰</button>
    </div>
   </div>
   {open&&<nav className="grid gap-1 px-4 pb-4 md:hidden">{nav.map(([t,h])=><Link key={h} href={h} onClick={()=>setOpen(false)} className="rounded-lg bg-sand px-4 py-3 font-medium">{t}</Link>)}</nav>}
  </div></header>;
}
export function Footer(){
 return <footer className="bg-ink text-cream">
  <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
   <div><p className="font-display text-2xl text-goldlight">♛ Makeup Artist in Mymensingh</p>
   <p className="mt-2 text-cream/75">Your Beauty, Our Passion — Makeup Creates Confidence.</p></div>
   <div><p className="font-semibold text-goldlight">যোগাযোগ</p>
   <p className="mt-2 text-cream/80">{ADDRESS}</p>
   <p className="mt-1"><a href={`tel:+88${PHONE.replace("-","")}`} className="underline">{PHONE}</a> · <a href={`https://wa.me/${WA}`} className="underline">WhatsApp</a></p>
   <p className="mt-1 text-cream/80">mimnayar@gmail.com</p></div>
   <div><p className="font-semibold text-goldlight">দ্রুত লিংক</p>
   <div className="mt-2 grid gap-1">{nav.map(([t,h])=><Link key={h} href={h} className="text-cream/80 hover:text-goldlight">{t}</Link>)}
   <a href={FB} target="_blank" rel="noreferrer" className="text-cream/80 hover:text-goldlight">Facebook পেজ ↗</a></div></div>
  </div>
  <div className="border-t border-cream/15 py-4 text-center text-sm text-cream/60">ছবি: স্যালনের Facebook পেজ থেকে · দাম পেজে প্রকাশিত অফার অনুযায়ী, বুকিংয়ের আগে WhatsApp-এ নিশ্চিত করুন</div>
 </footer>;
}
export function StickyBar(){
 return <div className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-3 text-center font-semibold md:hidden">
  <a href={`tel:+88${PHONE.replace("-","")}`} className="bg-ink py-3.5 text-cream">☎ কল</a>
  <a href={`https://wa.me/${WA}`} className="bg-[#1faa55] py-3.5 text-white">WhatsApp</a>
  <Link href="/booking" className="bg-wine py-3.5 text-cream">বুকিং</Link>
 </div>;
}
