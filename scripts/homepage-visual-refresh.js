'use strict';
const fs = require('fs');
const path = require('path');
const file = path.join(process.cwd(), 'dist', 'index.html');

const STYLE = `<style id="rf-home-visual-refresh">
:root{
  --rf-green:#176b50;--rf-green-dark:#164b3a;--rf-green-soft:#eaf3ed;
  --rf-ink:#20352c;--rf-muted:#66776d;--rf-line:#e2eae3;
  --rf-page:#f5f8f5;--rf-card:#fff;--rf-shadow:0 12px 34px rgba(28,66,47,.07);
}
html{background:var(--rf-page)!important;scroll-behavior:smooth}
body{background:var(--rf-page)!important;color:var(--rf-ink)!important;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important;-webkit-font-smoothing:antialiased}
body::before{display:none!important}
header{position:sticky!important;top:0!important;z-index:100!important;background:rgba(255,255,255,.97)!important;border-bottom:1px solid var(--rf-line)!important;box-shadow:0 2px 12px rgba(24,54,39,.035)!important;backdrop-filter:blur(12px)!important}
header .mx-auto{max-width:1220px!important;padding-top:10px!important;padding-bottom:10px!important}
header nav{display:flex!important;align-items:center!important;gap:4px!important;padding:4px!important;border:1px solid var(--rf-line)!important;border-radius:999px!important;background:#f8faf8!important;box-shadow:none!important}
header nav a{min-height:38px!important;padding:8px 14px!important;border-radius:999px!important;color:#40584b!important;font-size:.88rem!important;font-weight:650!important;box-shadow:none!important;transition:background .18s ease,color .18s ease!important}
header nav a:hover{color:var(--rf-green)!important;background:var(--rf-green-soft)!important;transform:none!important}
header nav a:last-child,header a.bg-brand,header .bg-orange-500,header a.rounded-full:last-child{color:#fff!important;background:var(--rf-green)!important;border:1px solid var(--rf-green)!important;box-shadow:none!important}
header nav a:last-child:hover{background:var(--rf-green-dark)!important;color:#fff!important;transform:none!important;box-shadow:none!important}
#view-home{max-width:1280px!important;margin:0 auto!important;padding:18px 22px 54px!important;overflow:visible!important}
#view-home>section:first-child{position:relative!important;isolation:isolate!important;max-width:1220px!important;margin:12px auto 34px!important;padding:clamp(28px,5vw,62px)!important;overflow:hidden!important;border-radius:28px!important;border:1px solid #dfeae1!important;background:linear-gradient(125deg,#edf5ef 0%,#f8faf7 58%,#f2f7f1 100%)!important;box-shadow:var(--rf-shadow)!important}
#view-home>section:first-child::after{display:none!important}
#view-home h1{max-width:820px!important;margin:0 0 18px!important;color:var(--rf-ink)!important;font-size:clamp(2.35rem,5.4vw,4.35rem)!important;line-height:1.04!important;letter-spacing:-.055em!important;font-weight:850!important;text-wrap:balance}
#view-home h1 strong,#view-home h1 span,#view-home h1 .text-brand,#view-home h1 [class*="orange"]{color:var(--rf-green)!important;background:none!important;-webkit-background-clip:initial!important;background-clip:initial!important;-webkit-text-fill-color:var(--rf-green)!important}
#view-home h2,#view-home h3,#view-home h4{color:var(--rf-ink)!important;letter-spacing:-.035em!important;font-weight:780!important}
#view-home h2{font-size:clamp(1.45rem,3vw,2rem)!important;line-height:1.2!important}
#view-home h3{font-size:1.12rem!important;line-height:1.3!important}
#view-home p{color:var(--rf-muted)!important;font-size:1rem!important;line-height:1.72!important;text-wrap:pretty}
#view-home section{scroll-margin-top:94px}
#ruleta{max-width:1080px!important;margin:0 auto 34px!important;padding:clamp(18px,3vw,30px)!important;border:1px solid var(--rf-line)!important;border-radius:26px!important;background:var(--rf-card)!important;box-shadow:var(--rf-shadow)!important;filter:none!important}
#wheel{box-shadow:0 0 0 8px #fff,0 0 0 9px #e4ece5,0 16px 34px rgba(28,66,47,.13)!important}
#spinBtn,button#spinBtn,a#spinBtn{min-height:56px!important;padding:14px 30px!important;border-radius:14px!important;border:0!important;background:var(--rf-green)!important;color:#fff!important;font-size:1rem!important;font-weight:800!important;letter-spacing:0!important;box-shadow:0 8px 18px rgba(23,107,80,.18)!important;transition:background .18s ease,transform .18s ease!important}
#spinBtn::before{display:none!important}
#spinBtn:hover{background:var(--rf-green-dark)!important;transform:translateY(-1px)!important;box-shadow:0 10px 22px rgba(23,107,80,.22)!important}
#spinBtn:active{transform:translateY(0)!important}
#result{border:1px solid #dce9df!important;border-radius:18px!important;background:#f3f8f4!important;box-shadow:none!important}
#ruleta button:not(#spinBtn){border:1px solid var(--rf-line)!important;border-radius:12px!important;background:#fff!important;color:#43594c!important;box-shadow:none!important;font-weight:650!important}
#ruleta button:not(#spinBtn):hover{border-color:#a9cbb4!important;background:#f2f7f3!important;color:var(--rf-green)!important;transform:none!important}
#home-explore{max-width:1120px!important;margin:0 auto!important;padding:16px 0 22px!important}
#home-explore>div{border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}
#home-explore a,.seo-card{min-height:100%!important;border:1px solid var(--rf-line)!important;border-radius:18px!important;background:#fff!important;box-shadow:0 5px 18px rgba(28,66,47,.045)!important;transition:border-color .18s ease,box-shadow .18s ease,transform .18s ease!important}
#home-explore a:hover,.seo-card:hover{border-color:#b9d1c0!important;background:#fff!important;box-shadow:0 10px 24px rgba(28,66,47,.085)!important;transform:translateY(-2px)!important}
#rfSeparatedGuidePicker{max-width:1080px!important;margin:24px auto 48px!important;padding:0 4px 12px!important}
#rfSeparatedGuidePicker .rf-guide-step{position:relative!important;overflow:hidden!important;margin:16px 0!important;padding:24px!important;border:1px solid var(--rf-line)!important;border-radius:20px!important;background:#fff!important;box-shadow:0 6px 22px rgba(28,66,47,.045)!important}
#rfSeparatedGuidePicker .rf-guide-step:before{display:none!important}
#rfSeparatedGuidePicker .rf-guide-step-title{display:flex!important;align-items:center!important;gap:12px!important;margin:0 0 18px!important;color:var(--rf-ink)!important;font-size:1.12rem!important;font-weight:800!important;letter-spacing:-.025em!important}
#rfSeparatedGuidePicker .rf-guide-step-number{width:34px!important;height:34px!important;flex:0 0 34px!important;border-radius:11px!important;background:var(--rf-green-soft)!important;color:var(--rf-green)!important;box-shadow:none!important;font-size:.95rem!important}
#rfSeparatedGuidePicker .rf-guide-options{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(118px,1fr))!important;gap:9px!important;max-height:270px!important;padding:2px!important}
#rfSeparatedGuidePicker .rf-guide-option{display:flex!important;align-items:center!important;justify-content:center!important;min-height:43px!important;padding:10px 13px!important;border:1px solid #e4ebe5!important;border-radius:12px!important;background:#fff!important;color:#43594c!important;font:650 .9rem/1.25 Inter,ui-sans-serif,system-ui,sans-serif!important;text-align:center!important;box-shadow:none!important;transition:border-color .16s ease,background .16s ease,color .16s ease!important}
#rfSeparatedGuidePicker .rf-guide-option:hover{transform:none!important;border-color:#a8c9b2!important;background:#f5f9f5!important;box-shadow:none!important}
#rfSeparatedGuidePicker .rf-guide-option.is-active{background:var(--rf-green)!important;border-color:var(--rf-green)!important;color:#fff!important;box-shadow:none!important}
#rfGuideCitySearch{width:100%!important;min-height:48px!important;margin:0 0 14px!important;padding:12px 15px!important;border:1px solid #dce6de!important;border-radius:12px!important;background:#fbfdfb!important;color:var(--rf-ink)!important;font:inherit!important;box-shadow:none!important}
#rfGuideCitySearch:focus{outline:3px solid rgba(23,107,80,.12)!important;border-color:var(--rf-green)!important}
#rfGuideResult a{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:46px!important;padding:12px 22px!important;border-radius:12px!important;background:var(--rf-green)!important;color:#fff!important;box-shadow:none!important;font-weight:800!important;text-decoration:none!important}
#rfGuideResult a:hover{background:var(--rf-green-dark)!important;transform:translateY(-1px)!important}
#rfGuideResultHint{color:var(--rf-muted)!important}
#view-home details{margin:10px 0!important;border:1px solid var(--rf-line)!important;border-radius:14px!important;background:#fff!important;box-shadow:none!important}
#view-home details summary{padding:16px 18px!important;color:var(--rf-ink)!important}
#view-home details p{padding:0 18px 16px!important}
.rf-product-card{border:1px solid var(--rf-line)!important;border-radius:20px!important;background:#fff!important;box-shadow:var(--rf-shadow)!important}
.rf-product-field select{border:1px solid #dce6de!important;border-radius:11px!important;background:#fbfdfb!important}
.rf-product-actions button{border:1px solid #dce6de!important;border-radius:11px!important;background:#f4f8f4!important;color:var(--rf-green)!important}
.rf-product-actions button.rf-primary{background:var(--rf-green)!important;color:#fff!important}
.rf-product-result{border:1px solid #dce9df!important;background:#f3f8f4!important}
.rf-final-footer{margin-top:60px!important;border-top:1px solid rgba(255,255,255,.1)!important;background:#183d30!important}
#seo-map-ciudades{background:#183d30!important;border-top:1px solid rgba(255,255,255,.1)!important}
#seo-map-ciudades a{border-color:rgba(255,255,255,.18)!important;background:rgba(255,255,255,.08)!important;color:#e5f1e8!important}
#seo-map-ciudades a:hover{border-color:rgba(190,225,199,.55)!important;background:rgba(190,225,199,.14)!important;color:#fff!important}
@media(max-width:767px){
  #view-home{padding:12px 13px 40px!important}
  header .mx-auto{padding:8px 12px!important}
  header nav{gap:2px!important;padding:0!important;border:0!important;background:transparent!important}
  header nav a{min-height:36px!important;padding:7px 10px!important;font-size:.8rem!important}
  #view-home>section:first-child{margin:6px auto 22px!important;padding:28px 20px!important;border-radius:22px!important}
  #view-home h1{font-size:clamp(2.25rem,10vw,3.2rem)!important;line-height:1.04!important}
  #ruleta{padding:17px!important;margin-bottom:25px!important;border-radius:20px!important}
  #ruleta .relative.w-full{max-width:min(86vw,340px)!important}
  #spinBtn{width:min(100%,320px)!important;min-height:54px!important}
  #rfSeparatedGuidePicker{padding:0!important;margin:18px auto 34px!important}
  #rfSeparatedGuidePicker .rf-guide-step{padding:17px!important;border-radius:17px!important;margin:12px 0!important}
  #rfSeparatedGuidePicker .rf-guide-step-title{margin-bottom:14px!important}
  #rfSeparatedGuidePicker .rf-guide-options{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;max-height:240px!important}
  #rfSeparatedGuidePicker .rf-guide-option{min-height:41px!important;padding:9px 8px!important;font-size:.82rem!important}
  #home-explore{padding-top:8px!important}
  #seo-map-ciudades{padding:22px 14px 88px!important}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
</style>`;

if (!fs.existsSync(file)) throw new Error('No existe dist/index.html');
let html=fs.readFileSync(file,'utf8');
html=html.replace(/<style id="rf-home-visual-refresh">[\s\S]*?<\/style>/i,'');
if (/<\/head>/i.test(html)) html=html.replace(/<\/head>/i,STYLE+'\n</head>');
else throw new Error('No se encontró </head> en la portada');
fs.writeFileSync(file,html,'utf8');
console.log('[homepage-visual-refresh] Nuevo diseño limpio aplicado: verde natural, superficies claras, jerarquía ordenada y responsive.');
