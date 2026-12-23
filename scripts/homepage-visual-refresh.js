'use strict';
const fs = require('fs');
const path = require('path');
const file = path.join(process.cwd(), 'dist', 'index.html');
const STYLE = `<style id="rf-home-visual-refresh">
:root{--rf-v-orange:#ff641f;--rf-v-gold:#ffb13b;--rf-v-ink:#24150f}
body:has(#view-home){background:radial-gradient(ellipse at 12% 4%,rgba(255,185,92,.22),transparent 34%),radial-gradient(ellipse at 92% 18%,rgba(255,105,45,.16),transparent 32%),linear-gradient(180deg,#fffaf4 0%,#fff 48%,#fff8f1 100%)!important}
#view-home{isolation:isolate}
#view-home>section:first-child{border-radius:0 0 38px 38px!important;overflow:hidden!important}
#view-home h1{max-width:900px;margin-inline:auto!important;font-size:clamp(2.5rem,7vw,5rem)!important;line-height:.99!important;letter-spacing:-.065em!important;text-wrap:balance}
#view-home h1 strong,#view-home h1 span{background:linear-gradient(100deg,#f97316 5%,#e43d12 55%,#a83213 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
#view-home p{ text-wrap:pretty}
#ruleta{scroll-margin-top:100px}
#ruleta,#rfSeparatedGuidePicker{position:relative}
#rfSeparatedGuidePicker{max-width:1100px!important;margin:36px auto 54px!important;padding:0 18px 26px!important}
#rfSeparatedGuidePicker .rf-guide-step{position:relative;overflow:hidden;border:1px solid rgba(235,116,43,.16)!important;border-radius:26px!important;background:linear-gradient(145deg,rgba(255,255,255,.98),rgba(255,247,239,.96))!important;box-shadow:0 18px 50px rgba(89,48,20,.075),inset 0 1px 0 #fff!important;padding:24px!important;transition:transform .22s ease,box-shadow .22s ease}
#rfSeparatedGuidePicker .rf-guide-step:before{content:"";position:absolute;inset:0 0 auto;height:4px;background:linear-gradient(90deg,#ffb13b,#ff641f,#d83d18)}
#rfSeparatedGuidePicker .rf-guide-step-title{font-size:1.2rem!important;font-weight:900!important;color:#2c1a12!important;letter-spacing:-.025em}
#rfSeparatedGuidePicker .rf-guide-step-number{width:34px!important;height:34px!important;background:linear-gradient(135deg,#ffb13b,#ff641f)!important;color:white!important;box-shadow:0 6px 16px rgba(239,103,30,.25)}
#rfSeparatedGuidePicker .rf-guide-option{border:1px solid #f0dfd2!important;background:#fff!important;color:#50372a!important;padding:11px 16px!important;box-shadow:0 3px 10px rgba(60,30,10,.035);transition:all .18s ease!important}
#rfSeparatedGuidePicker .rf-guide-option:hover{transform:translateY(-2px);border-color:#ff9b55!important;box-shadow:0 8px 18px rgba(230,93,26,.12)!important}
#rfSeparatedGuidePicker .rf-guide-option.is-active{background:linear-gradient(135deg,#ff9e38,#f15a24)!important;color:#fff!important;border-color:transparent!important;box-shadow:0 8px 20px rgba(241,90,36,.25)!important}
#rfGuideCitySearch{border:1px solid #ead8ca!important;background:#fff!important;border-radius:14px!important;min-height:48px!important}
#rfGuideResult a{background:linear-gradient(135deg,#ff9e38,#ed4e1d)!important;box-shadow:0 10px 24px rgba(237,78,29,.22)!important;transition:transform .2s ease,box-shadow .2s ease}
#rfGuideResult a:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(237,78,29,.3)}
#home-explore{padding-top:36px!important}
#home-explore a{border-radius:22px!important}
#spinBtn{letter-spacing:-.02em}
@media(max-width:640px){
 #view-home>section:first-child{border-radius:0 0 26px 26px!important}
 #view-home h1{font-size:clamp(2.35rem,11vw,3.3rem)!important}
 #rfSeparatedGuidePicker{padding-inline:12px!important;margin:22px auto 38px!important}
 #rfSeparatedGuidePicker .rf-guide-step{padding:18px!important;border-radius:21px!important}
 #rfSeparatedGuidePicker .rf-guide-options{gap:7px!important}
 #rfSeparatedGuidePicker .rf-guide-option{padding:10px 13px!important;font-size:13px!important}
}
@media(prefers-reduced-motion:reduce){#rfSeparatedGuidePicker .rf-guide-option{transition:none!important}}
</style>`;
if (!fs.existsSync(file)) throw new Error('No existe dist/index.html');
let html=fs.readFileSync(file,'utf8');
html=html.replace(/<style id="rf-home-visual-refresh">[\\s\\S]*?<\\/style>/i,'');
if (/<\\/head>/i.test(html)) html=html.replace(/<\\/head>/i,STYLE+'\\n</head>');
else throw new Error('No se encontró </head> en la portada');
fs.writeFileSync(file,html,'utf8');
console.log('[homepage-visual-refresh] Portada renovada: hero, selector, botones y tarjetas responsive.');
