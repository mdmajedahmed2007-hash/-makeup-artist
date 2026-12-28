import Link from "next/link";
export default function NotFound(){return <section className="mx-auto max-w-2xl px-4 py-24 text-center">
 <p className="font-display text-7xl italic text-gold">♛</p>
 <h1 className="mt-4 font-display text-4xl font-bold">পেজটি পাওয়া যায়নি</h1>
 <p className="mt-3 text-ink/70">লিংকটি হয়তো বদলে গেছে। হোমপেজ থেকে আবার শুরু করুন।</p>
 <Link href="/" className="btn-shine mt-7 inline-block rounded-full bg-wine px-7 py-3.5 font-bold text-cream">হোমপেজে যান</Link>
</section>}
