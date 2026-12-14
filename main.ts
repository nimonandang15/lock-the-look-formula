import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "LOCK LOOK:45-60s animated short,same hero+voice/shot.",
  "1 SHEET:5 views(front,3/4,profile,back,full)+6 faces(neutral,grin,shock,angry,shout,wink).Pippa9:4-heads,round,7L freckles,gap tooth,teal bob#0E7C7B+star clip,mustard overalls#E3A008,red sneakers#C1272D.",
  "2 LOCK:seed421337 all;ref=sheet,id0.8(0.9 close,0.65 wide);LoRA24 crops/1500,pippa9;fixed wardrobe/props/palette/bg;start=prior last frame.",
  "3 TEMPLATE:[character pippa9+anchors][action verb+mood][camera 35mm push-in][lighting warm left][style flat2D cel][negative fingers,outfit/hair change,morph,text].1 action ea,3-5s,12-16 shots.",
  "4 VOICE:1 clone(60s clean,+2st,145wpm);all lines:1 session/model/seed;dialogue-16LUFS,music-28,ambience-32,SFX@action frame;lip-sync post-lock,<80ms/phoneme,250ms pauses.",
  "5 FINISH:768x432,denoise.35,12>24fps,upscale2x1080p,H264 CRF16/16Mbps,AAC320k.6 FIX:drift/flicker:re-roll shot,strength+.1,inpaint hands/face;face:+ref;outfit:repeat wardrobe verbatim;voice:regen scene,no splice;check@100% vs sheet.",
];

const entry = lines.join("\n") + "\n";
console.log(entry.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
