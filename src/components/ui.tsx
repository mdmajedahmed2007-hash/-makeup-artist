"use client";
import { useEffect, useRef, useState } from "react";
export function Reveal({children,delay=0,className=""}:{children:React.ReactNode;delay?:number;className?:string}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=ref.current;if(!el)return;el.classList.add("armed");
  const show=()=>el.classList.add("in");
  const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){setTimeout(show,delay);io.disconnect()}},{threshold:.1});
  io.observe(el);const t=setTimeout(show,1400+delay);
  return()=>{io.disconnect();clearTimeout(t)}},[delay]);
 return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
export function Counter({to,suffix=""}:{to:number;suffix?:string}){
 const [v,setV]=useState(to);const ref=useRef<HTMLSpanElement>(null);
 useEffect(()=>{const el=ref.current;if(!el)return;let raf=0;
  const io=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;io.disconnect();
   if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const t0=performance.now();const tick=(t:number)=>{const p=Math.min(1,(t-t0)/1300);setV(Math.round(to*(1-Math.pow(1-p,3))));if(p<1)raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)},{threshold:.4});
  io.observe(el);return()=>{io.disconnect();cancelAnimationFrame(raf)}},[to]);
 return <span ref={ref}>{v.toLocaleString("en-IN")}{suffix}</span>;
}
export function ReelCard({r}:{r:{url:string;img:string;title:string;views:string}}){
 const [play,setPlay]=useState(false);
 const id=r.url.split("/reel/")[1];
 return <div className="card-tilt relative overflow-hidden rounded-[24px] bg-ink aspect-[3/4.4]">
  {play?<iframe title={r.title} className="absolute inset-0 h-full w-full" src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(r.url)}&show_text=false`} allow="autoplay; encrypted-media" allowFullScreen/>:
  <><img src={r.img} alt={r.title} className="absolute inset-0 h-full w-full object-cover" loading="lazy"/>
  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent"/>
  <button onClick={()=>setPlay(true)} aria-label={`${r.title} ভিডিও চালান`} className="pulse-glow absolute left-1/2 top-[42%] flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-gold text-ink text-xl">▶</button>
  <div className="absolute bottom-0 p-4 text-cream"><p className="font-display text-lg">{r.title}</p><p className="text-goldlight text-sm">{r.views}</p>
  <a href={r.url} target="_blank" rel="noreferrer" className="text-xs underline">Facebook-এ খুলুন ↗</a></div></>}
 </div>;
}
export function GalleryGrid({items}:{items:string[][]}){
 const [open,setOpen]=useState<number|null>(null);
 useEffect(()=>{const h=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(null)};addEventListener("keydown",h);return()=>removeEventListener("keydown",h)},[]);
 return <><div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
  {items.map(([src,cap],i)=><button key={src+i} onClick={()=>setOpen(i)} className="card-tilt relative block w-full overflow-hidden rounded-[22px]">
   <img src={src} alt={cap} loading="lazy" className="w-full object-cover"/>
   <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/85 to-transparent p-3 pt-8 text-left text-cream">{cap}</span></button>)}
 </div>
 {open!==null&&<div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/92 p-4" onClick={()=>setOpen(null)}>
  <img src={items[open][0]} alt={items[open][1]} className="max-h-[88vh] rounded-2xl"/>
  <button aria-label="বন্ধ করুন" className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-gold text-ink text-xl">✕</button>
  <p className="absolute bottom-6 text-cream">{items[open][1]}</p></div>}</>;
}
