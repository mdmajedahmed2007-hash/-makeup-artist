"use client";
import { useEffect, useState } from "react";
import { services, WA, PHONE } from "@/lib/data";
export default function BookingForm(){
 const [service,setService]=useState(services[0].bn);const [done,setDone]=useState("");
 useEffect(()=>{const q=new URLSearchParams(location.search).get("service");
  const s=services.find(x=>x.slug===q);if(s)setService(s.bn)},[]);
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();const f=new FormData(e.currentTarget);
  const name=String(f.get("name")||"").trim(),mobile=String(f.get("mobile")||"").trim(),
        date=String(f.get("date")||""),note=String(f.get("note")||"").trim();
  if(name.length<2)return alert("আপনার নাম লিখুন");
  if(!/^01[3-9]\d{8}$/.test(mobile))return alert("সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01 দিয়ে শুরু)");
  if(!date)return alert("তারিখ বেছে নিন");
  const ref="MM-2026-"+Math.random().toString(36).slice(2,7).toUpperCase();
  try{const all=JSON.parse(localStorage.getItem("mm-bookings")||"[]");
   all.push({ref,name,mobile,service,date,note,at:new Date().toISOString()});
   localStorage.setItem("mm-bookings",JSON.stringify(all))}catch{}
  const msg=`আসসালামু আলাইকুম, আমি ${name}।\nবুকিং রিকোয়েস্ট (${ref})\nসার্ভিস: ${service}\nতারিখ: ${date}\nমোবাইল: ${mobile}${note?`\nনোট: ${note}`:""}\nদয়া করে তারিখ ও দাম নিশ্চিত করুন।`;
  setDone(ref);
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,"_blank");
 }
 const inp="w-full rounded-xl border border-gold/50 bg-white px-4 py-3 outline-none focus:border-wine";
 return <form onSubmit={submit} className="grid gap-4 rounded-[26px] bg-cream text-ink p-6 shadow-xl md:p-8">
  <label className="grid gap-1 font-medium">আপনার নাম<input name="name" required className={inp} placeholder="নাম লিখুন"/></label>
  <label className="grid gap-1 font-medium">মোবাইল নম্বর<input name="mobile" required inputMode="tel" className={inp} placeholder="01XXXXXXXXX"/></label>
  <label className="grid gap-1 font-medium">সার্ভিস
   <select value={service} onChange={e=>setService(e.target.value)} className={inp}>
    {services.map(s=><option key={s.slug} value={s.bn}>{s.bn} ({s.en})</option>)}
    <option value="অন্যান্য">অন্যান্য</option></select></label>
  <label className="grid gap-1 font-medium">পছন্দের তারিখ<input name="date" type="date" required className={inp}/></label>
  <label className="grid gap-1 font-medium">নোট (ঐচ্ছিক)<textarea name="note" rows={3} className={inp} placeholder="কিছু জানাতে চাইলে লিখুন"/></label>
  <button className="btn-shine rounded-full bg-wine py-3.5 text-lg font-bold text-cream">WhatsApp-এ বুকিং পাঠান</button>
  <p className="text-sm text-ink/70">সাবমিট করলে স্যালনের WhatsApp ({PHONE})-এ মেসেজ তৈরি হবে — Send চাপলেই পৌঁছাবে। তারিখ নিশ্চিত হবে স্যালনের জবাবের পর; এটি ডেমো ওয়েবসাইট, অনলাইন পেমেন্ট নেই।</p>
  {done&&<p className="rounded-xl bg-sand p-4 font-semibold">রিকোয়েস্ট তৈরি হয়েছে · রেফারেন্স {done} — WhatsApp-এ Send চাপুন।</p>}
 </form>;
}
