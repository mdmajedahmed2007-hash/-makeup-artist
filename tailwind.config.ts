import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink:"#0d0a08", coal:"#171008", wine:"#6e1420", wine2:"#8c1d2c", gold:"#c9a227", goldlight:"#e8c766", cream:"#f7efe2", sand:"#efe3cd" },
    fontFamily: { display:["var(--font-display)","Georgia","serif"], body:["'Hind Siliguri'","sans-serif"] },
  }},
  plugins: [],
} satisfies Config;
