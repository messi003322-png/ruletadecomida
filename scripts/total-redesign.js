'use strict';
const fs=require('fs');
const path=require('path');
const DIST=path.join(__dirname,'..','dist');
const CSS=`<style id="rf-total-redesign">
:root{--rf-ink:#17231f;--rf-muted:#66746d;--rf-paper:#f6f7f4;--rf-white:#fff;--rf-line:#e4e9e3;--rf-green:#176b50;--rf-green-dark:#10523d;--rf-lime:#d8f36a;--rf-orange:#f16a35;--rf-shadow:0 16px 48px rgba(24,43,33,.08);--rf-radius:24px}
*{box-sizing:border-box}html{background:var(--rf-paper)!important;scroll-behavior:smooth;scroll-padding-top:90px}body{margin:0!important;background:var(--rf-paper)!important;color:var(--rf-ink)!important;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important;-webkit-font-smoothing:antialiased;line-height:1.6;overflow-x:hidden}body:before,body:after{pointer-events:none}
header{position:sticky!important;top:0!important;z-index:100!important;background:rgba(255,255,255,.92)!important;border-bottom:1px solid var(--rf-line)!important;box-shadow:0 4px 22px rgba(23,35,31,.045)!important;backdrop-filter:blur(18px)!important;-webkit-backdrop-filter:blur(18px)!important}
header .mx-auto{max-width:1280px!important;min-height:72px!important;padding:10px 24px!important}
header nav{display:flex!important;align-items:center!important;gap:5px!important;padding:5px!important;border:1px solid var(--rf-line)!important;border-radius:999px!important;background:#f7f9f6!important}
header nav a{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:42px!important;padding:8px 15px!important;border-radius:999px!important;color:#42564b!important;font-size:.9rem!important;font-weight:700!important;text-decoration:none!important;transition:background .2s,color .2s,transform .2s!important}
header nav a:hover{background:#eaf2eb!important;color:var(--rf-green)!important;transform:translateY(-1px)!important}
header nav a:last-child{background:var(--rf-green)!important;color:#fff!important;box-shadow:0 6px 16px rgba(23,107,80,.18)!important}
main{max-width:100%!important;overflow:visible!important}h1,h2,h3,h4{color:var(--rf-ink)!important;letter-spacing:-.04em!important;line-height:1.15!important}h1{font-weight:900!important}h2{font-weight:850!important}h3,h4{font-weight:800!important}p{color:var(--rf-muted)!important;line-height:1.72!important}a{touch-action:manipulation}button,input,select,textarea{font:inherit}button{cursor:pointer;touch-action:manipulation}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid rgba(23,107,80,.28)!important;outline-offset:3px}
#view-home{max-width:1320px!important;margin:0 auto!important;padding:24px clamp(14px,3vw,34px) 64px!important}
#view-home>section:first-child{position:relative!important;isolation:isolate!important;max-width:1260px!important;margin:12px auto 28px!important;padding:clamp(24px,4vw,54px)!important;border:1px solid #dfe8df!important;border-radius:32px!important;background:linear-gradient(130deg,#eef5ed 0%,#f8faf5 54%,#e9f2e7 100%)!important;box-shadow:var(--rf-shadow)!important;overflow:hidden!important}
#view-home>section:first-child:before{content:"";position:absolute;z-index:-1;right:-110px;top:-150px;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle,#d8f36a 0%,rgba(216,243,106,.22) 38%,transparent 70%);opacity:.7;pointer-events:none}
#view-home>section:first-child:after{content:"";position:absolute;z-index:-1;right:13%;bottom:-230px;width:420px;height:420px;border-radius:50%;border:1px solid rgba(23,107,80,.12);box-shadow:0 0 0 35px rgba(23,107,80,.025),0 0 0 75px rgba(23,107,80,.02);pointer-events:none}
#view-home h1{max-width:780px!important;font-size:clamp(2.5rem,5.6vw,5rem)!important;line-height:1.01!important;letter-spacing:-.065em!important;margin:0 0 20px!important}
#view-home h1 strong,#view-home h1 span,#view-home h1 [class*=orange],#view-home h1 [class*=brand]{color:var(--rf-green)!important;-webkit-text-fill-color:var(--rf-green)!important;background:none!important}
#view-home h2{font-size:clamp(1.55rem,3vw,2.25rem)!important}
#view-home section{scroll-margin-top:96px}
#ruleta{max-width:1100px!important;margin:0 auto 34px!important;padding:clamp(18px,3vw,34px)!important;border:1px solid var(--rf-line)!important;border-radius:28px!important;background:#fff!important;box-shadow:0 18px 50px rgba(23,35,31,.075)!important;filter:none!important}
#ruleta h2,#ruleta h3{text-align:center!important}
#ruleta #wheel{display:block!important;max-width:100%!important;border-radius:50%!important;background:#fff!important;box-shadow:0 0 0 9px #fff,0 0 0 10px #e6ece5,0 18px 44px rgba(23,35,31,.14)!important}
#spinBtn{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:10px!important;min-width:220px!important;min-height:58px!important;padding:15px 28px!important;border:0!important;border-radius:16px!important;background:var(--rf-green)!important;color:#fff!important;font-size:1.02rem!important;font-weight:850!important;box-shadow:0 12px 24px rgba(23,107,80,.2)!important;transition:transform .18s,background .18s,box-shadow .18s!important}
#spinBtn:hover{background:var(--rf-green-dark)!important;transform:translateY(-2px)!important;box-shadow:0 16px 30px rgba(23,107,80,.24)!important}
#spinBtn:disabled{opacity:.72!important;cursor:wait!important;transform:none!important}
#result{display:none!important;margin:22px auto 0!important;max-width:700px!important;padding:24px!important;border:1px solid #d5e5d7!important;border-radius:22px!important;background:linear-gradient(135deg,#f0f7ef,#fff)!important;box-shadow:0 12px 30px rgba(23,107,80,.08)!important;filter:none!important;text-align:center!important}
#result.rf-result-visible{display:block!important;animation:rfResultIn .35s ease-out both}
#resultName{display:block!important;margin:8px 0!important;color:var(--rf-green-dark)!important;font-size:clamp(1.7rem,4vw,2.5rem)!important;font-weight:900!important;line-height:1.1!important;letter-spacing:-.045em!important}
#resultBadge{display:inline-flex!important;padding:6px 12px!important;border-radius:999px!important;background:#e2f0e2!important;color:var(--rf-green)!important;font-size:.76rem!important;font-weight:850!important;text-transform:uppercase!important;letter-spacing:.07em!important}
#resultDesc{margin:8px auto!important;max-width:560px!important}
#resultTags{display:flex!important;justify-content:center!important;gap:8px!important;flex-wrap:wrap!important}
#resultTags span{padding:7px 12px!important;border-radius:999px!important;background:#eaf0e9!important;color:#3e5546!important;font-weight:750!important}
#home-explore{max-width:1160px!important;margin:30px auto!important;padding:16px 0 28px!important}
#home-explore a,.seo-card,.rf-guide-step,.card,.seo-hub-grid>*{border:1px solid var(--rf-line)!important;border-radius:20px!important;background:#fff!important;box-shadow:0 8px 24px rgba(23,35,31,.045)!important}
#home-explore a:hover,.seo-card:hover{border-color:#b9d1c0!important;box-shadow:0 14px 32px rgba(23,35,31,.09)!important;transform:translateY(-2px)!important}
#rfSeparatedGuidePicker{max-width:1120px!important;margin:34px auto 52px!important;padding:0 4px 16px!important}
.rf-guide-step{padding:22px!important;margin:16px 0!important}
.rf-guide-step-title{font-size:1.1rem!important;color:var(--rf-ink)!important}
.rf-guide-option{min-height:42px!important;border:1px solid var(--rf-line)!important;border-radius:999px!important;background:#fff!important;color:#42564b!important;padding:10px 15px!important;font-weight:700!important}
.rf-guide-option:hover,.rf-guide-option.is-active{background:#eaf3eb!important;border-color:#a9cbb4!important;color:var(--rf-green)!important}
.rf-guide-city-search{min-height:48px!important;border:1px solid var(--rf-line)!important;border-radius:14px!important;background:#fff!important}
.seo-hub{max-width:1200px!important;margin:0 auto!important;padding:44px 20px!important}.seo-hub-grid{gap:16px!important}.seo-card{padding:22px!important;color:var(--rf-ink)!important;text-decoration:none!important}
.rf-final-footer{margin-top:64px!important;background:#172b23!important;color:#fff!important;border-radius:30px 30px 0 0!important}
.rf-final-footer p,.rf-final-footer a{color:rgba(255,255,255,.78)!important}.rf-final-footer a:hover{color:#d8f36a!important}
input,select,textarea{max-width:100%;border-color:var(--rf-line)!important;border-radius:12px!important}
@keyframes rfResultIn{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
@media(max-width:767px){
 header .mx-auto{min-height:62px!important;padding:7px 12px!important;gap:6px!important}
 header nav{gap:2px!important;padding:3px!important;max-width:100%;overflow-x:auto;scrollbar-width:none}
 header nav a{min-height:38px!important;padding:7px 10px!important;font-size:.78rem!important;white-space:nowrap!important}
 #view-home{padding:12px 12px 44px!important}
 #view-home>section:first-child{margin:4px auto 20px!important;padding:24px 18px!important;border-radius:24px!important}
 #view-home h1{font-size:clamp(2.25rem,11vw,3.35rem)!important}
 #ruleta{padding:16px 12px!important;border-radius:22px!important}
 #ruleta .relative.w-full{max-width:min(82vw,340px)!important}
 #wheel{width:100%!important;height:auto!important;aspect-ratio:1!important}
 #spinBtn{width:100%!important;max-width:330px!important;min-width:0!important}
 #result{padding:18px 14px!important}
 #rfSeparatedGuidePicker{padding-left:0!important;padding-right:0!important}
 .rf-guide-step{padding:16px!important;border-radius:18px!important}
 .seo-hub{padding:30px 14px!important}.seo-hub-grid{grid-template-columns:1fr!important;gap:12px!important}
 .rf-final-footer{border-radius:24px 24px 0 0!important}
}
/* Mobile: conservar una composición de escritorio, compacta y legible */
@media(max-width:767px){
 html{font-size:14px!important;scroll-padding-top:72px}
 body{font-size:14px!important;line-height:1.5!important}
 header .mx-auto{display:flex!important;flex-wrap:nowrap!important;justify-content:space-between!important;min-width:0!important}
 header nav{flex:1 1 auto!important;min-width:0!important;justify-content:flex-end!important}
 header nav a{font-size:.76rem!important;padding:6px 9px!important}
 #view-home{width:100%!important;max-width:760px!important;margin:0 auto!important;padding:12px 12px 38px!important}
 #view-home>section:first-child{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:10px!important;padding:22px 18px!important}
 #view-home>section:first-child p{max-width:58ch!important;font-size:.95rem!important}
 #view-home h1{font-size:clamp(2rem,8vw,2.8rem)!important;max-width:15ch!important;line-height:1.05!important}
 #ruleta{width:100%!important;max-width:720px!important;margin:0 auto 22px!important;padding:16px!important}
 #ruleta>div{min-width:0!important}
 #ruleta .flex,.rf-roulette-controls{gap:8px!important;flex-wrap:wrap!important}
 #ruleta button{min-height:42px!important;padding:9px 12px!important;font-size:.88rem!important}
 #ruleta #wheel{width:min(68vw,290px)!important;height:auto!important;aspect-ratio:1!important}
 #spinBtn{width:auto!important;min-width:190px!important;max-width:100%!important;min-height:48px!important;padding:11px 20px!important}
 #result{max-width:100%!important;margin-top:14px!important;padding:16px!important}
 #home-explore{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;margin:18px auto!important;padding:8px 0 18px!important}
 #home-explore>a{min-width:0!important;padding:13px!important;border-radius:15px!important;font-size:.88rem!important;line-height:1.35!important}
 #rfSeparatedGuidePicker{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;width:100%!important;max-width:760px!important;margin:22px auto 34px!important}
 #rfSeparatedGuidePicker>.rf-guide-step:first-child{grid-column:1/-1!important}
 #rfSeparatedGuidePicker>.rf-guide-step{min-width:0!important;margin:0!important;padding:13px!important;border-radius:16px!important}
 .rf-guide-step-title{font-size:.98rem!important}
 .rf-guide-step button,.rf-guide-option{min-height:36px!important;padding:7px 10px!important;font-size:.78rem!important;line-height:1.25!important}
 .rf-guide-step .grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:7px!important}
 .rf-guide-city-search{min-height:42px!important;font-size:.9rem!important}
 .seo-hub{width:100%!important;max-width:760px!important;margin:0 auto!important;padding:26px 12px!important}
 .seo-hub-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
 .seo-card{min-width:0!important;padding:13px!important;border-radius:15px!important;font-size:.86rem!important;line-height:1.4!important}
 .rf-guide-step,.seo-card,#home-explore>a{overflow-wrap:anywhere!important}
 section{scroll-margin-top:76px!important}
}
@media(max-width:390px){
 header nav a{padding:6px 7px!important;font-size:.7rem!important}
 #view-home{padding-left:9px!important;padding-right:9px!important}
 #home-explore,#rfSeparatedGuidePicker,.seo-hub-grid{column-gap:7px!important;row-gap:8px!important}
 #rfSeparatedGuidePicker>.rf-guide-step{padding:10px!important}
 #ruleta #wheel{width:min(64vw,250px)!important}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}
</style>`;
const CLEAN_CSS=`<style id="rf-clean-layout">
:root{--rf-ink:#202a25;--rf-muted:#718078;--rf-green:#246b50;--rf-green-dark:#194f3d;--rf-border:#e8ece8;--rf-bg:#f7f8f6;--rf-surface:#fff;--rf-radius:18px;--rf-soft-shadow:0 4px 18px rgba(22,42,31,.045)}
html,body{background:var(--rf-bg)!important;color:var(--rf-ink)!important}
body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif!important;font-size:16px!important;line-height:1.6!important}
header{position:sticky!important;top:0!important;background:rgba(255,255,255,.96)!important;border-bottom:1px solid var(--rf-border)!important;box-shadow:none!important;backdrop-filter:blur(14px)!important}
header .mx-auto{max-width:1180px!important;min-height:68px!important;padding:10px 22px!important}
header nav{border:0!important;background:transparent!important;gap:4px!important}
header nav a{min-height:40px!important;padding:8px 13px!important;border-radius:10px!important;color:#536159!important;font-size:.9rem!important;font-weight:650!important}
header nav a:last-child{background:#edf4ef!important;color:var(--rf-green)!important;box-shadow:none!important}
main{width:100%!important}
#view-home{max-width:1180px!important;margin:0 auto!important;padding:30px 24px 70px!important}
#view-home>section:first-child{max-width:none!important;margin:0 auto 30px!important;padding:48px 46px!important;border:1px solid var(--rf-border)!important;border-radius:22px!important;background:#fff!important;box-shadow:var(--rf-soft-shadow)!important}
#view-home>section:first-child:before,#view-home>section:first-child:after{display:none!important}
#view-home h1{max-width:760px!important;font-size:clamp(2.6rem,5vw,4.35rem)!important;line-height:1.05!important;letter-spacing:-.055em!important;margin:0 0 18px!important}
#view-home h1 strong,#view-home h1 span,#view-home h1 [class*=orange],#view-home h1 [class*=brand]{color:var(--rf-green)!important;-webkit-text-fill-color:var(--rf-green)!important}
#view-home h2{font-size:clamp(1.55rem,2.7vw,2.1rem)!important;letter-spacing:-.035em!important}
#view-home p{max-width:68ch!important;font-size:1rem!important;color:var(--rf-muted)!important}
#ruleta{max-width:920px!important;margin:0 auto 34px!important;padding:28px!important;border:1px solid var(--rf-border)!important;border-radius:20px!important;background:#fff!important;box-shadow:var(--rf-soft-shadow)!important}
#ruleta h2,#ruleta h3{text-align:left!important}
#ruleta #wheel{box-shadow:0 0 0 6px #fff,0 0 0 7px var(--rf-border),0 10px 28px rgba(22,42,31,.09)!important}
#spinBtn{min-height:50px!important;border-radius:12px!important;background:var(--rf-green)!important;box-shadow:none!important;font-size:.96rem!important}
#spinBtn:hover{background:var(--rf-green-dark)!important;transform:translateY(-1px)!important;box-shadow:none!important}
#result{border-radius:16px!important;background:#f4f8f4!important;box-shadow:none!important}
#home-explore{max-width:1040px!important;margin:28px auto!important}
#home-explore a,.seo-card,.rf-guide-step,.card,.seo-hub-grid>*{border:1px solid var(--rf-border)!important;border-radius:16px!important;background:#fff!important;box-shadow:var(--rf-soft-shadow)!important}
#home-explore a:hover,.seo-card:hover{border-color:#c7d8cb!important;box-shadow:0 7px 22px rgba(22,42,31,.07)!important;transform:translateY(-1px)!important}
#rfSeparatedGuidePicker{max-width:1040px!important;margin:30px auto 48px!important}
.rf-guide-step{padding:22px!important;margin:14px 0!important}
.rf-guide-step-title{font-size:1rem!important;font-weight:750!important}
.rf-guide-option{min-height:40px!important;border:1px solid var(--rf-border)!important;border-radius:10px!important;background:#fff!important;color:#47564d!important;padding:9px 13px!important;font-weight:650!important}
.rf-guide-option:hover,.rf-guide-option.is-active{background:#edf4ef!important;border-color:#b9d1c0!important;color:var(--rf-green)!important}
.rf-guide-city-search{min-height:46px!important;border:1px solid var(--rf-border)!important;border-radius:11px!important}
.seo-hub{max-width:1120px!important;margin:0 auto!important;padding:40px 22px!important}
.seo-hub-grid{gap:14px!important}
.seo-card{padding:20px!important;text-decoration:none!important}
input,select,textarea{border:1px solid var(--rf-border)!important;border-radius:11px!important;background:#fff!important}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid rgba(36,107,80,.2)!important;outline-offset:2px!important}
.rf-final-footer{border-radius:20px 20px 0 0!important;background:#20372c!important}
@media(min-width:768px){
 #view-home>section:first-child{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:32px!important}
 #home-explore{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important}
 #rfSeparatedGuidePicker{display:block!important}
 .seo-hub-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important}
}
@media(max-width:767px){
 body{font-size:15px!important}
 header .mx-auto{min-height:60px!important;padding:7px 12px!important;gap:6px!important}
 header nav{max-width:100%!important;overflow-x:auto!important;scrollbar-width:none!important}
 header nav a{min-height:36px!important;padding:7px 9px!important;font-size:.77rem!important;white-space:nowrap!important}
 #view-home{width:100%!important;max-width:620px!important;padding:16px 14px 46px!important}
 #view-home>section:first-child{display:block!important;margin:0 0 20px!important;padding:25px 20px!important;border-radius:18px!important}
 #view-home h1{font-size:clamp(2.1rem,9vw,3rem)!important;max-width:14ch!important}
 #view-home p{font-size:.94rem!important}
 #ruleta{width:100%!important;max-width:620px!important;margin:0 auto 22px!important;padding:18px 14px!important;border-radius:17px!important}
 #ruleta h2,#ruleta h3{text-align:center!important}
 #ruleta #wheel{width:min(72vw,290px)!important;height:auto!important;aspect-ratio:1!important}
 #spinBtn{width:100%!important;max-width:320px!important;min-height:48px!important}
 #result{padding:16px!important}
 #home-explore{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;margin:18px auto!important;padding:4px 0 18px!important}
 #home-explore>a{min-width:0!important;padding:13px!important;border-radius:13px!important;font-size:.86rem!important;line-height:1.4!important}
 #rfSeparatedGuidePicker{display:block!important;width:100%!important;max-width:620px!important;margin:22px auto 34px!important}
 #rfSeparatedGuidePicker>.rf-guide-step{display:block!important;margin:12px 0!important;padding:16px!important;border-radius:15px!important}
 .rf-guide-step-title{font-size:.98rem!important}
 .rf-guide-step .grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}
 .rf-guide-option,.rf-guide-step button{min-height:38px!important;padding:8px 10px!important;font-size:.82rem!important}
 .rf-guide-city-search{min-height:44px!important}
 .seo-hub{padding:26px 14px!important}
 .seo-hub-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
 .seo-card{min-width:0!important;padding:14px!important;border-radius:13px!important;font-size:.86rem!important}
 .rf-final-footer{border-radius:17px 17px 0 0!important}
}
/* FIX MOBILE CENTERING: prevent narrow, left-aligned inner wrappers */
@media(max-width:767px){
 #view-home{width:100%!important;max-width:none!important;margin-left:auto!important;margin-right:auto!important}
 #view-home>*{box-sizing:border-box!important}
 #view-home #home-explore{display:block!important;width:100%!important;max-width:620px!important;margin:22px auto!important;padding:4px 0 18px!important;position:relative!important;left:auto!important;right:auto!important;transform:none!important}
 #view-home #home-explore>div{display:grid!important;width:100%!important;max-width:none!important;min-width:0!important;margin-left:auto!important;margin-right:auto!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
 #view-home #home-explore>a{display:flex!important;width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important;flex-direction:column!important;align-items:flex-start!important;justify-content:flex-start!important}
 #view-home #home-explore h2,#view-home #home-explore h3,#view-home #home-explore p{width:100%!important;max-width:none!important}
 #view-home #rfSeparatedGuidePicker{width:100%!important;max-width:620px!important;margin-left:auto!important;margin-right:auto!important}
 #view-home #ruleta{width:100%!important;max-width:620px!important;margin-left:auto!important;margin-right:auto!important}
}
@media(max-width:380px){
 #view-home{padding-left:10px!important;padding-right:10px!important}
 header nav a{padding:6px 7px!important;font-size:.72rem!important}
 #home-explore,.seo-hub-grid{gap:7px!important}
 #rfSeparatedGuidePicker>.rf-guide-step{padding:13px!important}
}

/* RUleta 2026 — editorial visual system */
:root{--rf-ink:#20251f;--rf-muted:#737a70;--rf-green:#245b43;--rf-green-dark:#183f30;--rf-lime:#d8e6a3;--rf-cream:#f6f5ef;--rf-paper:#fffefa;--rf-line:#e7e5dc;--rf-orange:#e87543}
html,body{background:var(--rf-cream)!important}
body{color:var(--rf-ink)!important;font-family:Inter,"Avenir Next",Avenir,ui-sans-serif,system-ui,sans-serif!important;letter-spacing:-.012em}
#view-home{width:min(100% - 40px,1120px)!important;max-width:1120px!important;margin-inline:auto!important;padding:34px 0 76px!important}
#view-home>section:first-child{position:relative!important;overflow:hidden!important;min-height:300px!important;padding:clamp(28px,5vw,62px)!important;border:1px solid #e8e4d8!important;border-radius:28px!important;background:linear-gradient(112deg,#fffefa 0%,#fffefa 62%,#edf1e4 100%)!important;box-shadow:0 12px 40px rgba(39,53,37,.055)!important}
#view-home>section:first-child:after{content:"";position:absolute;right:-90px;bottom:-180px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,#dce8c2 0%,#e9efdd 48%,transparent 70%);pointer-events:none;opacity:.8}
#view-home h1{position:relative;z-index:1;max-width:760px!important;font-family:Georgia,"Times New Roman",serif!important;font-weight:600!important;letter-spacing:-.055em!important;line-height:1.02!important;color:#23372b!important}
#view-home h1 strong,#view-home h1 span{color:var(--rf-green)!important;-webkit-text-fill-color:var(--rf-green)!important}
#view-home>section:first-child p{position:relative;z-index:1;max-width:510px!important;color:#687368!important;font-size:1.05rem!important}
#ruleta{width:100%!important;max-width:900px!important;margin:28px auto 34px!important;padding:clamp(18px,3vw,34px)!important;border:1px solid var(--rf-line)!important;border-radius:24px!important;background:var(--rf-paper)!important;box-shadow:0 10px 34px rgba(39,53,37,.055)!important}
#spinBtn{background:var(--rf-green)!important;border-radius:999px!important;padding:14px 28px!important;letter-spacing:.01em!important}
#spinBtn:hover{background:var(--rf-green-dark)!important}
#home-explore{width:100%!important;max-width:1040px!important;margin:34px auto 46px!important}
#home-explore>div{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important}
#home-explore a{min-width:0!important;min-height:150px!important;padding:22px!important;border:1px solid var(--rf-line)!important;border-radius:18px!important;background:var(--rf-paper)!important;box-shadow:0 5px 18px rgba(39,53,37,.035)!important;transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease!important}
#home-explore a:hover{transform:translateY(-3px)!important;border-color:#c8d3bd!important;box-shadow:0 12px 25px rgba(39,53,37,.08)!important}
#home-explore a h3,#home-explore a strong{color:#26372c!important;font-weight:750!important}
#home-explore a p{color:#7b8177!important;line-height:1.55!important}
#rfSeparatedGuidePicker{width:100%!important;max-width:1040px!important;margin:42px auto 56px!important}
.rf-guide-step{border:1px solid var(--rf-line)!important;border-radius:20px!important;background:var(--rf-paper)!important;box-shadow:0 5px 20px rgba(39,53,37,.035)!important}
.rf-guide-option{border-radius:999px!important}
.seo-hub{max-width:1120px!important;margin-inline:auto!important}
.seo-card{border-radius:18px!important;background:var(--rf-paper)!important}
footer,.rf-final-footer{background:#203b2e!important}
@media(min-width:768px){
 #view-home>section:first-child{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:40px!important}
 #view-home>section:first-child>*{flex:1 1 0;min-width:0}
}
@media(max-width:767px){
 #view-home{box-sizing:border-box!important;width:100%!important;max-width:100%!important;margin:0 auto!important;padding:18px 16px 54px!important}
 #view-home>section:first-child{box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-height:0!important;margin:0 auto 20px!important;padding:28px 22px!important;border-radius:22px!important}
 #view-home>section:first-child:after{right:-190px;bottom:-230px;width:340px;height:340px}
 #view-home h1{font-size:clamp(2.35rem,10vw,3.35rem)!important;max-width:13ch!important}
 #view-home>section:first-child p{font-size:.98rem!important}
 #ruleta{box-sizing:border-box!important;width:100%!important;max-width:100%!important;margin:20px auto 24px!important;padding:20px 14px!important;border-radius:20px!important}
 #ruleta #wheel{width:min(78vw,310px)!important;height:auto!important;aspect-ratio:1!important}
 #home-explore{box-sizing:border-box!important;display:block!important;width:100%!important;max-width:100%!important;margin:28px auto 36px!important;padding:0!important}
 #home-explore>div{display:grid!important;width:100%!important;max-width:100%!important;margin:0!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
 #home-explore a{display:flex!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;min-height:150px!important;padding:16px 14px!important;border-radius:16px!important;overflow-wrap:anywhere!important}
 #home-explore a h3,#home-explore a strong,#home-explore a p{width:100%!important;max-width:none!important}
 #rfSeparatedGuidePicker{box-sizing:border-box!important;display:block!important;width:100%!important;max-width:100%!important;margin:30px auto 42px!important}
 #rfSeparatedGuidePicker .rf-guide-step{box-sizing:border-box!important;width:100%!important;margin:12px auto!important;padding:16px!important}
 #rfSeparatedGuidePicker .rf-guide-options{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}
 #rfSeparatedGuidePicker .rf-guide-option{box-sizing:border-box!important;width:100%!important;min-width:0!important;white-space:normal!important}
 .seo-hub{box-sizing:border-box!important;width:100%!important;max-width:100%!important;padding:28px 16px!important}
 .seo-hub-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
}
@media(max-width:360px){#view-home{padding-inline:12px!important}#home-explore>div,.seo-hub-grid{grid-template-columns:1fr!important}}
</style>`;
const SCRIPT=`<script id="rf-roulette-result-reliable">
(function(){
'use strict';
var COLORS=['#176b50','#f16a35','#d8a83f','#547eae','#8c6ab0','#e18a9a','#4e9c91','#d77d43','#7894b9','#b6a04e'];
var FALLBACK=[
{name:'Tostadas con tomate',meal:'Desayuno',time:8,budget:'€',desc:'Un desayuno clásico, sencillo y rápido.'},
{name:'Huevos revueltos',meal:'Desayuno',time:10,budget:'€',desc:'Una opción caliente y saciante.'},
{name:'Avena con fruta',meal:'Desayuno',time:7,budget:'€',desc:'Avena cremosa con fruta fresca.'},
{name:'Yogur con granola',meal:'Desayuno',time:5,budget:'€',desc:'Una combinación fresca y crujiente.'},
{name:'Tortilla de patatas',meal:'Comida',time:25,budget:'€',desc:'Un clásico que siempre apetece.'},
{name:'Pasta al pesto',meal:'Comida',time:15,budget:'€',desc:'Pasta rápida con pesto y queso.'},
{name:'Arroz con verduras',meal:'Comida',time:25,budget:'€',desc:'Arroz sabroso con verduras.'},
{name:'Ensalada completa',meal:'Comida',time:12,budget:'€€',desc:'Una ensalada variada y completa.'},
{name:'Yogur con fruta',meal:'Merienda',time:5,budget:'€',desc:'Una merienda ligera y fresca.'},
{name:'Batido de plátano',meal:'Merienda',time:8,budget:'€',desc:'Batido casero de plátano.'},
{name:'Tostada con mermelada',meal:'Merienda',time:5,budget:'€',desc:'Una merienda dulce y sencilla.'},
{name:'Frutos secos y fruta',meal:'Merienda',time:2,budget:'€',desc:'Un tentempié sin preparación.'},
{name:'Tacos de pollo',meal:'Cena',time:25,budget:'€€',desc:'Tacos con pollo y verduras.'},
{name:'Pizza de sartén',meal:'Cena',time:20,budget:'€',desc:'Pizza rápida sin encender el horno.'},
{name:'Ensalada de garbanzos',meal:'Cena',time:10,budget:'€',desc:'Una cena fresca con legumbres.'},
{name:'Pasta cremosa de limón',meal:'Cena',time:18,budget:'€',desc:'Pasta con una salsa suave de limón.'},
{name:'Quesadillas de verduras',meal:'Cena',time:15,budget:'€',desc:'Tortillas doradas con verduras y queso.'},
{name:'Hamburguesa casera',meal:'Cena',time:25,budget:'€€',desc:'Hamburguesa preparada a tu gusto.'}
];
function nameOf(x){if(typeof x==='string')return x.trim();if(!x||typeof x!=='object')return '';return String(x.name||x.food||x.title||x.plato||x.label||'').trim();}
function normalise(x){if(typeof x==='string')return {name:x,meal:'Idea',time:15,budget:'€',desc:'Una idea para tu próxima comida.'};var n=nameOf(x);return n?{name:n,meal:x.meal||x.moment||x.category||'Idea',time:x.time||x.minutes||15,budget:x.budget||x.price||'€',desc:x.desc||x.description||'Una idea para salir de la rutina.'}:null;}
function getDishes(){
 var raw=window.__RF_DISHES_ALL;
 if(!Array.isArray(raw)||!raw.length){var banks=window.__RF_DISH_BANKS||{};raw=Object.keys(banks).reduce(function(a,k){return a.concat(Array.isArray(banks[k])?banks[k]:[])},[]);}
 var out=(Array.isArray(raw)?raw:[]).map(normalise).filter(Boolean);
 return out.length>=2?out:FALLBACK.slice();
}
function ensureResult(){
 var result=document.getElementById('result');
 if(!result){result=document.createElement('section');result.id='result';var wheel=document.getElementById('wheel');(wheel&&wheel.parentElement?wheel.parentElement:document.getElementById('ruleta')).appendChild(result);}
 result.innerHTML='<span id="resultBadge">TU RESULTADO</span><div id="resultName" aria-live="polite"></div><p id="resultDesc"></p><div id="resultTags"></div>';
 result.setAttribute('aria-live','polite');result.setAttribute('role','status');
 return result;
}
function draw(ctx,size,dishes,rotation){
 var c=size/2,r=size/2-5,n=dishes.length,arc=Math.PI*2/n;
 ctx.clearRect(0,0,size,size);
 for(var i=0;i<n;i++){
  var start=rotation+i*arc,end=start+arc;
  ctx.beginPath();ctx.moveTo(c,c);ctx.arc(c,c,r,start,end);ctx.closePath();
  ctx.fillStyle=COLORS[i%COLORS.length];ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2;ctx.stroke();
  ctx.save();ctx.translate(c,c);ctx.rotate(start+arc/2);ctx.textAlign='right';ctx.textBaseline='middle';ctx.fillStyle='#fff';
  ctx.font='800 '+Math.max(9,Math.min(15,r/(n>16?17:13)))+'px system-ui,sans-serif';
  var label=dishes[i].name;ctx.fillText(label.length>18?label.slice(0,16)+'…':label,r-13,0);ctx.restore();
 }
 ctx.beginPath();ctx.arc(c,c,r*.16,0,Math.PI*2);ctx.fillStyle='#17372a';ctx.fill();
 ctx.beginPath();ctx.arc(c,c,r*.105,0,Math.PI*2);ctx.fillStyle='#d8f36a';ctx.fill();
}
function showResult(d){
 var box=ensureResult(),name=document.getElementById('resultName'),badge=document.getElementById('resultBadge'),desc=document.getElementById('resultDesc'),tags=document.getElementById('resultTags');
 badge.textContent=d.meal||'TU RESULTADO';name.textContent=d.name;desc.textContent=d.desc||'¡Ya tienes una idea para tu próxima comida!';
 tags.innerHTML='<span>⏱ '+d.time+' min</span><span>Presupuesto '+d.budget+'</span>';
 box.classList.remove('hidden');box.classList.add('rf-result-visible');box.style.setProperty('display','block','important');
 box.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
}
function init(){
 var canvas=document.getElementById('wheel'),oldButton=document.getElementById('spinBtn');
 if(!canvas||!oldButton||!canvas.getContext)return false;
 if(oldButton.dataset.rfNewWheel==='1')return true;
 var button=oldButton.cloneNode(true);oldButton.parentNode.replaceChild(button,oldButton);button.dataset.rfNewWheel='1';
 var ctx=canvas.getContext('2d');if(!ctx)return false;
 var dishes=getDishes(),rotation=0,spinning=false,size=300,selected=null;
 var label=document.getElementById('spinLabel');
 function resize(){
  var parent=canvas.parentElement,available=parent?parent.getBoundingClientRect().width:320;
  size=Math.max(230,Math.min(420,Math.floor(available||320)));
  var dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.floor(size*dpr);canvas.height=Math.floor(size*dpr);
  canvas.style.width=size+'px';canvas.style.height=size+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);draw(ctx,size,dishes,rotation);
 }
 function spin(){
  if(spinning)return;
  dishes=getDishes();if(!dishes.length)return;
  spinning=true;button.disabled=true;button.setAttribute('aria-busy','true');
  if(label)label.textContent='Girando…';
  var result=document.getElementById('result');if(result){result.classList.remove('rf-result-visible');result.classList.add('hidden');}
  var index=Math.floor(Math.random()*dishes.length),arc=Math.PI*2/dishes.length;
  var target=-Math.PI/2-(index+.5)*arc;
  var delta=5*Math.PI*2+((target-rotation)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
  var start=rotation,began=performance.now(),duration=window.matchMedia('(prefers-reduced-motion: reduce)').matches?350:3600;
  function frame(now){
   var p=Math.min(1,(now-began)/duration),ease=1-Math.pow(1-p,4);
   rotation=start+delta*ease;draw(ctx,size,dishes,rotation);
   if(p<1){requestAnimationFrame(frame);return;}
   rotation=rotation%(Math.PI*2);selected=dishes[index];showResult(selected);
   spinning=false;button.disabled=false;button.removeAttribute('aria-busy');
   if(label)label.textContent='Girar otra vez';
  }
  requestAnimationFrame(frame);
 }
 button.addEventListener('click',function(e){e.preventDefault();spin();});
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Ruleta de comida. Pulsa Girar ruleta para elegir un plato.');
 resize();
 if(window.ResizeObserver){new ResizeObserver(resize).observe(canvas.parentElement||canvas);}else window.addEventListener('resize',resize,{passive:true});
 window.addEventListener('pageshow',resize);
 button.disabled=false;
 return true;
}
var tries=0;function boot(){if(init())return;if(++tries<30)setTimeout(boot,150);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
</script>`;
function walk(dir,cb){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p,cb);else if(/\.html$/i.test(e.name))cb(p);}}
function run(){
 if(!fs.existsSync(DIST))throw new Error('No existe dist/. Ejecuta el build antes del rediseño.');
 let pages=0;
 walk(DIST,file=>{
  let html=fs.readFileSync(file,'utf8');
  html=html.replace(/<style id="rf-total-redesign">[\s\S]*?<\/style>/i,'');
  html=html.replace(/<script id="rf-roulette-result-reliable">[\s\S]*?<\/script>/i,'');
  html=html.replace(/<\/head\s*>/i,CSS+'\n'+CLEAN_CSS+'\n</head>');
  if(path.relative(DIST,file).replace(/\\/g,'/')==='index.html')html=html.replace(/<\/body\s*>/i,SCRIPT+'\n</body>');
  fs.writeFileSync(file,html,'utf8');pages++;
 });
 console.log('[total-redesign] new design applied to '+pages+' pages; roulette result controller installed.');
}
if(require.main===module)run();module.exports={run};
