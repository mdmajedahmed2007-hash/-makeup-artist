import type { Metadata } from "next";
import { Playfair_Display, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { Header, Footer, StickyBar } from "@/components/chrome";
const display=Playfair_Display({subsets:["latin"],weight:["500","700","800"],style:["normal","italic"],variable:"--font-display"});
const body=Hind_Siliguri({subsets:["bengali","latin"],weight:["400","500","600","700"]});
export const metadata:Metadata={
 title:"Makeup Artist in Mymensingh — Enhance Your Natural Beauty",
 description:"ময়মনসিংহে ব্রাইডাল, পার্টি ও রেগুলার মেকআপ, ফেসিয়াল, হেয়ার সার্ভিস ও বিউটি কম্বো। বুকিং WhatsApp 01684-639508।",
 openGraph:{title:"Makeup Artist in Mymensingh",description:"Enhance Your Natural Beauty — Your Beauty, Our Passion",images:["/images/cover-banner.webp"]},
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="bn"><body className={`${body.className} ${display.variable} pb-14 md:pb-0`}>
 <Header/><main>{children}</main><Footer/><StickyBar/>
 <a href="https://wa.me/8801684639508" aria-label="WhatsApp" className="pulse-glow fixed bottom-6 right-6 z-50 hidden rounded-full bg-[#1faa55] px-5 py-3 font-bold text-white shadow-xl md:block">WhatsApp</a>
 </body></html>;
}
