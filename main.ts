import { mkdirSync, writeFileSync } from "node:fs";

const playbook = [
  "H0-2 Upwork: bid 20 fresh 'Shopify checkout bug' posts. Buyer: store owner losing sales. Script: 'I reproduced bugs like yours today; $120 fixed, shipped in 6h, pay only when your test checkout passes.' Attach a 2-minute Loom of an AI-built demo fix.",
  "H2-10 Deliver, then upsell the same owner: 'Your store loads in 6.1s. $180 for a speed pass plus abandoned-cart email, live tomorrow, pay on delivery.' AI drafts, you verify on mobile.",
  "H10-30 Instagram DM 30 dental clinics: 'I built a free demo chatbot from your FAQ page that answers booking questions after hours. $200 to put it live in 24h, pay on launch.' Send each clinic its own demo link (free Vercel deploy).",
  "H30-72 If any step stalls, repeat its script to 50 lookalikes on Contra/Reddit r/smallbusiness, same prices, 3 slots only. Stack: $120+$180+$200=$500, all paid on completion, $0 spent.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, playbook + "\n");
