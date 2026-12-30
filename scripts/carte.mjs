/**
 * npm run carte -- https://ton-site.vercel.app
 *
 * Crée dans /carte : qr.png, qr.svg et carte.html (format A5, à ouvrir dans
 * Chrome puis Imprimer). Aucun indice sur le message caché n'y figure.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import QRCode from "qrcode";
import { phrases } from "../data/carte.mjs";

let url;
try {
  url = new URL(process.argv[2]);
  if (url.protocol !== "https:") throw new Error();
} catch {
  console.error("Donne l'adresse définitive du site : npm run carte -- https://ton-site.vercel.app");
  process.exit(1);
}

const initiales = phrases.map((p) => p.normalize("NFD")[0].toUpperCase()).join("");
if (initiales !== "JETAIMEANNICK") {
  console.error(`Les initiales des phrases donnent « ${initiales} » : le message secret est cassé (voir data/carte.mjs).`);
  process.exit(1);
}

// Niveau Q : le code reste lisible même un peu abîmé ou mal imprimé.
const options = { errorCorrectionLevel: "Q", margin: 4, color: { dark: "#3b0a17", light: "#ffffff" } };
const adresse = url.href.replace(/\/$/, "");
const svg = await QRCode.toString(adresse, { ...options, type: "svg" });
const typo = (t) => t.replace(/'/g, "’").replace(/ ([!?:;])/g, "&nbsp;$1");

mkdirSync("carte", { recursive: true });
writeFileSync("carte/qr.svg", svg);
await QRCode.toFile("carte/qr.png", adresse, { ...options, width: 1200 });
writeFileSync("carte/carte.html", `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><title>Carte</title>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400&display=swap" rel="stylesheet">
<style>
@page{size:148mm 210mm;margin:0}
*{box-sizing:border-box}
body{margin:0;background:#fff;color:#3b0a17;font-family:Newsreader,Georgia,serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
main{position:relative;width:148mm;height:210mm;padding:15mm 16mm 13mm;background:#fbf5ea;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
main::before{content:"";position:absolute;inset:6mm;border:.35mm solid #b81f33;border-radius:3mm;pointer-events:none}
ol{margin:0;padding-left:8mm;font-size:12pt;line-height:1.32}
li{padding-left:1.5mm;margin-bottom:1.7mm}li::marker{color:#b81f33;font-size:9pt}
footer{display:flex;justify-content:center}
footer svg{width:42mm;height:42mm;border-radius:2mm;display:block}
</style></head><body><main>
<ol>${phrases.map((p) => `<li>${typo(p)}</li>`).join("")}</ol>
<footer>${svg}</footer>
</main></body></html>`);

console.log(`Carte prête pour ${adresse}\n  carte/carte.html  → ouvre-la dans Chrome, Imprimer, papier A5, 100 %\n  carte/qr.png      → le QR code seul\nScanne le QR imprimé avec ton téléphone avant d'offrir la carte.`);
