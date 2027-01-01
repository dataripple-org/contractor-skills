# Shared Dashboard Theme (`dataripple-theme.css`)

Write this file verbatim as `dataripple-theme.css` in the contractor's approved local dashboard folder (default `./dataripple-skills/`) whenever it is missing or outdated. Do not change the palette, typography settings, spacing, or component rules.

```css
/* DataRipple local skill theme. Pair with dataripple-fonts.css. */
:root{--navy:#1b2433;--ink:#0b1220;--text:#18293b;--muted:#5a6b7b;--border:#cdd8e8;--line:1px solid var(--border);--tint:#eef2f7;--soft:#f6f8fb;--field:#2f3c4e;--red:#cc0c1f;--green:#166534;--sky:#5189ad;--ui:Ubuntu,system-ui,sans-serif;--mono:"Ubuntu Mono",ui-monospace,monospace;--body:Inter,system-ui,sans-serif}
*{box-sizing:border-box}
body,h1,h2,h3,h4,h5,p,ul,blockquote{margin:0}
body{background:white;color:var(--text);font:15px/1.6 var(--body);-webkit-font-smoothing:antialiased}
h1,h2,h3,h4,h5,b,strong{font-family:var(--ui);color:var(--ink);font-weight:700}
h1,h2,h3,h4,h5{line-height:1.2;text-wrap:balance}
a,button,label,input[type=checkbox],summary{cursor:pointer}
a,button{display:inline-flex;align-items:center;justify-content:center;gap:7px;text-decoration:none;color:inherit;font:500 14px/1.25 var(--ui)}
button,.bf-cta{min-block-size:34px;border:1px solid var(--field);background:white;padding:7px 12px;border-radius:3px}
button:active,a:active,summary:active{opacity:.76}
:focus-visible{outline:3px solid var(--sky);outline-offset:2px}
[hidden],#printout{display:none!important}
::selection{background:#cde3f2;color:var(--ink)}
.icon{display:inline-block;width:16px;height:16px;vertical-align:middle;flex:none}
.browser-footer,.modalbar,.topbar,.crumb,.switcher,.apphead,.heading,.actions,.filters,.line,.progress,.strip,.strip>span,.person,.readiness{display:flex;align-items:center;gap:10px;min-width:0}
.browser-footer,.modalbar,.topbar,.apphead{justify-content:space-between}
code,.num{font-family:var(--mono);font-variant-numeric:tabular-nums}
code{font-size:14px;overflow-wrap:anywhere;color:#3d5369}
.dr-main,dialog,#printout{font:14px/1.45 var(--ui);color:var(--text);font-variant-numeric:tabular-nums}
.topbar{background:var(--navy);min-height:44px;padding:6px 18px;color:#cdd8e8;font-size:13px}
.mark{width:27px;height:28px;flex:none;object-fit:cover;object-position:left center;margin-inline-end:3px}
.crumb b,.quote b{color:white}
.crumb .icon{color:#9caeca;width:13px}
.switcher{gap:18px}
.project{border-color:#536175;background:#2f3c4e;color:white;min-height:30px;padding:5px 9px;font-size:13px}
.workspace{padding:22px max(24px,calc((100% - 1392px)/2)) 24px}
.apphead{gap:14px;flex-wrap:wrap;margin-block-end:18px}
.heading,.actions,.filters,.strip{flex-wrap:wrap}
h4{font-size:20px;letter-spacing:-.01em}
h5{font-size:16px;margin-block-end:12px}
.meta{color:var(--muted);font-size:13px;line-height:1.45}
.apphead .meta{margin-block-start:3px;font-size:15px}
.actions{margin-inline-start:auto;gap:8px}
.primary,.bf-cta{background:var(--red);border-color:var(--red);color:white;font-weight:700}
.browser-footer{gap:24px;background:var(--soft);border-block-start:var(--line);padding:14px max(24px,calc((100% - 1392px)/2))}
.bf-copy{display:grid;gap:2px;flex:1 1 0;min-width:0}
.bf-eyebrow{display:inline-flex;align-items:center;gap:7px;color:var(--muted);font:600 11px/1.3 var(--ui);letter-spacing:.08em;text-transform:uppercase}
.bf-eyebrow::before{content:"";inline-size:6px;block-size:6px;border-radius:50%;background:var(--sky);flex:none}
.bf-head{margin-block-start:2px;font-size:16px;line-height:1.25;letter-spacing:-.005em;text-wrap:balance}
.bf-sub{max-inline-size:92ch;color:#435266;font:14px/1.45 var(--body);text-wrap:pretty}
.bf-cta{flex:none;align-self:center;white-space:nowrap;min-block-size:38px;padding:8px 16px;font-size:14px}
.tag,.count{display:inline-flex;align-items:center;background:var(--tint);color:#384961;white-space:nowrap;font-size:12px;line-height:1.25;font-weight:500;padding:4px 8px;border-radius:4px}
.count{border:var(--line);font:bold 13px/1.2 var(--mono);border-radius:20px;min-width:20px;justify-content:center;padding:1px 5px;background:white}
.need{color:white;background:var(--red);font-weight:700;border-radius:20px;padding:4px 10px;font-family:var(--mono);font-size:14px}
.done{background:#e6f3eb;color:var(--green)}
.red{background:#fce9eb;color:#a90d1c}
.blue{background:#e8f1f8;color:#335e7d}
.positive,.tick .icon{color:var(--green)}
.danger{color:var(--red);font-weight:700}
.filters{gap:8px;margin-block-end:15px}
.filters button{font-size:13px;font-weight:700}
.filters button[aria-pressed=true]:not([data-action]){background:var(--navy);color:white}
.filters .num{font-size:14px;font-weight:400}
.filters [data-action]{margin-inline-start:auto;border:none;background:transparent;padding-inline:3px}
.toggle{border-radius:14px;background:var(--muted);width:30px;height:17px;padding:3px}
.toggle:after{content:"";display:block;width:11px;height:11px;background:white;border-radius:50%}
[aria-pressed=true] .toggle{background:var(--navy)}
[aria-pressed=true] .toggle:after{margin-inline-start:auto}
.scroll,nav{overflow-x:auto;overscroll-behavior-inline:contain;scrollbar-color:#9aaabc var(--tint)}
.scroll,.money,.box,.rfx-split nav{border:var(--line);border-radius:10px;min-width:0;background:white;box-shadow:0 1px 2px #0b12200a}
table{border-collapse:collapse;text-align:start;width:100%;font-size:14px;white-space:nowrap}
th,td{padding:12px 15px;text-align:start}
th,.gRow:first-child,.days,.calendar>b{font-size:12px;font-weight:700;color:#465973;background:var(--soft)}
th{text-transform:uppercase;letter-spacing:.04em;border-block-end:var(--line)}
tbody tr+tr,details+details,.line+.line{border-block-start:1px solid #e6ebf2}
tfoot{background:var(--soft);border-block-start:var(--line);font-weight:700}
td .num,.gRow>.num,.progress,.strip .num{font-size:15px}
.ledger :is(th,td):nth-child(n+3),.time :is(th,td):nth-child(n+3){text-align:end}
.progress{gap:10px;justify-content:end}
.meter{display:block;width:86px;height:7px;border-radius:3px;background:#e1e8f1;overflow:clip}
.meter i{display:block;background:var(--field);height:100%;border-radius:3px}
.meter.over i{background:var(--red)}
.meter.highlight i{background:var(--sky)}
.progress .num{min-width:4ch;text-align:end}
.money{display:flex;flex-wrap:wrap;gap:16px 24px;padding:15px 18px;margin-block-end:16px}
.money>div{flex:1 1 125px}
.money b{display:block;font-size:23px;line-height:1.2}
nav{display:flex;gap:24px;border-block-end:var(--line);margin-block-end:18px;padding-inline:2px}
nav button{border:none;border-block-end:2px solid transparent;color:var(--muted);border-radius:0;padding:10px 2px 12px;white-space:nowrap}
nav button[aria-pressed=true]{border-color:var(--red);color:var(--ink);font-weight:700}
nav button:focus-visible,.scroll:focus-visible{outline-offset:-3px}
.strip{background:var(--soft);padding:13px 16px;border-radius:6px;margin-block-start:14px;gap:10px 26px;font-size:13px}
.strip>span{gap:7px;flex-wrap:wrap}
.strip>span:last-child{margin-inline-start:auto}
.strip .icon{color:#496583}
.schedule{min-width:1060px;display:grid;grid-template-columns:550px 1fr}
.ganttLabels{border-inline-end:var(--line)}
.gRow{display:grid;grid-template-columns:44px 200px 124px 56px auto;align-items:center;height:56px;padding-inline:13px;font-size:13px}
.gRow:first-child,.days{height:45px}
.gRow+.gRow,.lane{border-block-start:1px solid #e3eaf2}
.gRow .meta{font-size:12px}
.days,.plot{position:relative}
.days{display:grid;grid-template-columns:repeat(10,1fr);align-items:center;text-align:center}
.days .num{font-size:14px}
.gridline,.today{position:absolute;inset-block:0;border-inline-start:1px solid #dfe6ef}
.gridline:nth-child(5){border-color:#a4b5c9}
.today{left:45%;border-color:var(--red);z-index:2;pointer-events:none}
.today span{position:absolute;top:-7px;left:-19px;background:var(--red);color:white;font:500 12px/16px var(--ui);padding-inline:4px;border-radius:3px}
.lane{height:56px;position:relative}
.bar,.ghost{position:absolute;border-radius:3px}
.ghost{top:36px;height:11px;border:1px dashed #798ba1;background:#eef2f780}
.bar{top:12px;height:23px;background:var(--field);color:white;font:bold 14px/23px var(--mono);text-align:center}
.b0{background:var(--green)}
.b1{background:var(--red)}
.b4{transform:translateX(-50%) rotate(45deg);height:14px;top:16px;border-radius:2px;background:#3f6e90}
.links{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.filtered .links,.noBase .ghost{display:none}
.split,.stack,.samples,.photos,.rfx-split{display:grid;gap:16px;align-items:start;grid-template-columns:repeat(2,minmax(0,1fr))}
.wide{grid-template-columns:minmax(0,1.9fr) minmax(0,1fr)}
.stack{grid-template-columns:minmax(0,1fr);gap:14px}
.stack>h5{margin:0}
.box{padding:18px}
.box .strip:first-of-type{margin-block-start:0}
.box p,details p,#panel p{margin-block:8px;color:#374b60;line-height:1.55}
.box p:last-child{margin-block-end:0}
.line{padding-block:12px;gap:12px}
.line:first-of-type{padding-block-start:0}
.line:last-child{padding-block-end:0}
.line>:last-child:not(:only-child){margin-inline-start:auto}
.line>.num{flex:none}
.line>.num:not(:only-child){font-size:15px}
button:disabled{opacity:.55;cursor:default}
.weather>.num:last-child{margin-inline-start:0;flex:1;font-size:15px}
.attention,.quote,.post{position:relative;overflow:clip}
.attention::before,.quote::before,.post::before{content:"";position:absolute;inset-block:0;inset-inline-start:0;inline-size:var(--stripe-w,3px);background:var(--stripe,var(--sky))}
.attention{--stripe:var(--red)}
.attention .line{align-items:start}
.tick{font-size:14px;padding-block:8px}
.tint{background:var(--soft)}
.grow{flex:1}
.photos,.samples{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.photo,.sample{border:var(--line);border-radius:6px;overflow:clip;background:white;box-shadow:0 1px 2px #0b12200a}
.art{display:block;width:100%}
.photo>div{position:relative}
.photo b,.photo .num{position:absolute;background:#0b1220d9;color:white;inset-inline-start:8px;padding:2px 7px;font-size:12px;border-radius:3px}
.photo b{inset-block-start:8px}
.photo .num{inset-block-end:8px;font-size:13px}
label{display:flex;align-items:center;gap:9px}
.photo label{font-size:13px;padding:10px}
input[type=checkbox]{accent-color:var(--navy);width:16px;height:16px;flex:none;margin:0}
.photo:has(input:not(:checked)) .art{opacity:.48}
.sample>div{padding:13px 15px}
.sample h5{margin-block:3px 9px}
.sample .line{justify-content:space-between;padding-block:7px;flex-wrap:wrap;font-size:15px}
.sample .line:last-child{padding-block-end:0;font-size:14px}
.rfx-split{grid-template-columns:290px minmax(0,1fr);gap:20px}
.rfx-split nav{display:grid;gap:0;margin:0;padding:0}
.rfx-split button{display:grid;justify-content:stretch;gap:3px;text-align:start;padding:13px 14px 13px 17px;white-space:normal;border:none;border-radius:0;font-size:13px}
.rfx-split button+button{border-block-start:var(--line)}
.rfx-split button[aria-pressed=true]{background:var(--soft);box-shadow:inset 3px 0 var(--navy)}
.rfx-split button[aria-pressed=true]:has(.danger){box-shadow:inset 3px 0 var(--red)}
.rfx-split h5{font-size:18px}
.rfx-split p+h5{border-block-start:var(--line);padding-block-start:16px;margin-block-start:18px;font-size:15px}
.readiness{display:grid;font-size:15px;gap:5px}
.readiness .meter{width:100%}
.inspection{display:block;width:68px;height:46px;border-radius:4px;overflow:clip}
[data-dr-skill=punch-list] td{padding-block:8px}
[data-dr-skill=punch-list] td .meta{font-size:14px;color:#455568}
.person{gap:8px}
.person i{background:#e4ecf4;color:#36546f;font:700 12px/26px var(--ui);width:26px;border-radius:50%;text-align:center}
.action-row .person{margin-block-start:5px;font-size:13px}
.action-row .tag{min-width:68px;justify-content:center}
.time tbody tr:last-child{background:#fff8f8}
.time td[colspan]{text-align:start!important}
.seo td,.seo th{padding:14px 9px;text-transform:none;letter-spacing:0}
.seo .meter{width:62px}
.seo .progress{justify-content:start;gap:4px}
.seo .num{min-width:2.4ch}
.seo tbody tr:first-child{background:#f1f6fa}
summary{list-style:none;display:flex;gap:8px;align-items:center;font-weight:500;min-height:65px;padding-block:9px}
summary::-webkit-details-marker{display:none}
summary .num{font-size:16px}
summary .tag{margin-inline-start:auto}
details[open] .icon{transform:rotate(180deg)}
.workflow>nav{gap:0}
.workflow>nav button{padding-inline:22px}
.workflow>nav button[aria-pressed=true] .count{color:white;background:var(--navy);border-color:var(--navy)}
.curate h5{margin:0;background:var(--soft);padding:8px 12px;font-size:14px;border-radius:4px}
.curate label{padding:10px 12px}
.curate label:has(input:not(:checked)){color:var(--muted)}
#summary{margin-block-end:16px}
#summary strong{font:bold 22px/1.2 var(--mono)}
#summary p{margin-block:4px;font-size:13px}
#summary b,#email b{display:block;margin-block:14px 4px}
.emailbox{max-width:760px;margin:auto}
#email{margin-block-end:20px}
.emailbox button+button{margin-inline-start:8px}
.calendar{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));min-width:660px}
.calendar>b{padding:8px 12px}
.calendar>div{border-block-start:var(--line);padding:9px;font-size:14px}
.calendar>div:not(:nth-child(5n)){border-inline-end:var(--line)}
.post{background:#eef4f7;padding:7px 8px 7px 11px;margin-block-start:6px;border-radius:3px}
.post b{display:block;font-size:13px;margin-block-start:5px}
.post .meta{font-size:12px}
.post .tag{padding:2px 4px;background:#d6e5ef;font-family:var(--mono);font-weight:700}
.IG{background:#f4f1ed;--stripe:#937551}
.IG .tag{background:#e9e0d4}
.FB{background:#eef1f8;--stripe:#3f5c88}
.LI{background:#edf1f3;--stripe:#35485b}
.quote{background:var(--navy);padding:23px;padding-inline-start:28px;color:white;border-radius:6px;--stripe:var(--red);--stripe-w:5px}
.quote .icon{width:19px;height:19px;margin-inline-end:4px;color:#ffdb8a}
.quote blockquote{font:500 20px/1.4 var(--ui);margin-block:14px 18px}
.quote .meta{color:#d5e0ed;margin-block-start:4px}
#sms{margin-block-end:15px}
dialog{border:0;padding:0;border-radius:10px;max-height:94dvh;width:min(610px,94vw);max-width:none;box-shadow:0 15px 60px #0b122033}
dialog::backdrop{background:#0b1220b8}
html:has(dialog[open]){overflow:hidden}
.modalbar{padding:12px 20px;background:var(--soft);position:sticky;top:0;z-index:5;border-block-end:var(--line)}
.modalbar b{font-size:17px}
.modalbar button{flex:none}
#panel{padding:22px}
#panel h5{margin-block:14px}
form,form label{display:grid;gap:14px;align-items:start}
form label{gap:6px}
form input{border:1px solid var(--field);padding:10px;border-radius:3px;font:inherit;min-width:0}
.signature{margin-block:46px 22px;border-block-start:1px solid var(--field);padding-block-start:8px}
@media(hover:hover) and (pointer:fine){
button:hover,summary:hover,.curate label:hover,.filters button:hover{background:var(--tint);color:var(--ink)}
.primary:hover,.bf-cta:hover{background:#e65328;border-color:#e65328;color:white}
tbody tr:hover{background:var(--soft)}
nav button:hover{border-color:var(--red)}
}
@container app (max-width:1000px){
.wide{grid-template-columns:minmax(0,1fr)}
.samples{grid-template-columns:repeat(2,minmax(0,1fr))}
.apphead .actions{margin-inline-start:0}
}
@container app (max-width:760px){
.split,.rfx-split{grid-template-columns:minmax(0,1fr)}
.workspace,.browser-footer{padding:16px}
.browser-footer{flex-direction:column;align-items:stretch;gap:12px}
.bf-cta{align-self:start}
.money{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;padding:13px}
.money b{font-size:20px}
.topbar{align-items:start;flex-wrap:wrap;padding:10px 14px}
.switcher{flex-wrap:wrap;gap:10px}
.strip>span:last-child,.filters [data-action]{margin-inline-start:0}
nav{gap:15px}
.workflow>nav button{padding-inline:10px}
}
@container app (max-width:550px){
.photos,.samples{grid-template-columns:minmax(0,1fr)}
.crumb,.switcher{gap:6px;flex-wrap:wrap}
.crumb{font-size:12px}
.project{font-size:12px}
.project{padding:5px 6px;gap:4px}
.mark{width:21px;height:22px}
.box{padding:14px}
.line,.action-row,summary{flex-wrap:wrap;gap:8px}
.action-row .grow,.decision .grow{flex-basis:100%}
summary>span:nth-child(2){flex:1 1 70%}
.apphead{align-items:start}
.workspace,.browser-footer{padding:14px 12px}
.filters button{padding-inline:9px}
.money>div{min-width:0}
.money .meta{font-size:12px}
.money b{font-size:18px}
nav{flex-wrap:wrap;gap:0 15px}
.workflow>nav{justify-content:space-between}
.workflow>nav button{padding-inline:0;font-size:13px;gap:4px}
.bf-cta{align-self:stretch}
.quote{padding:19px;padding-inline-start:24px}
}
@media(max-width:600px){
.modalbar{padding:10px}
.modalbar b{font-size:14px}
}
@page{size:landscape;margin:10mm}
@media print{
html:has(dialog[open]){overflow:visible}
body>*:not(#printout),dialog[open],#printout button,#printout .actions,#printout .filters,#printout nav,#printout label,#printout .photo:has(input:not(:checked)){display:none!important}
#printout{display:block!important;zoom:.82;print-color-adjust:exact}
#printout .scroll{overflow:visible}
#printout .box,#printout tr,#printout .sample{break-inside:avoid}
}
.milestones-strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 18px}
.milestones-strip>span:last-child{margin-inline-start:0}
.note-line{justify-content:flex-start!important;align-items:flex-start!important;flex-wrap:nowrap!important;gap:12px!important}
.note-line>div{margin-inline-start:0!important;flex:1}
.note-line .icon{margin-top:3px;color:var(--muted);flex-shrink:0}
.note-line p{margin:3px 0 0}
.oac-next-queue{margin-top:16px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.oac-next-queue h5{margin:0}
.oac-next-queue p{margin:0}
@media (max-width:640px){
.milestones-strip{grid-template-columns:1fr}
}

/* Local skill shell: sidebar, topbar save, inline edits */
.dr-shell{display:grid;grid-template-columns:248px minmax(0,1fr);min-height:100dvh}
.dr-main{display:flex;flex-direction:column;min-width:0;min-height:100dvh;container:app/inline-size}
.dr-main>.workspace{flex:1}
.topbar{position:sticky;top:0;z-index:20}
.project{display:inline-flex;align-items:center;gap:7px;border:1px solid #536175;border-radius:3px;white-space:nowrap}
.project .icon{color:#9caeca}
.dr-menu{display:none;min-block-size:30px;padding:5px 7px;border-color:#536175;background:var(--field);color:white}

.dr-sidebar{position:sticky;top:0;height:100dvh;display:flex;flex-direction:column;background:var(--soft);box-shadow:inset -1px 0 var(--border);font:14px/1.45 var(--ui);color:var(--text);overflow-y:auto;overscroll-behavior:contain;scrollbar-color:#9aaabc var(--soft)}
.dr-side-brand{display:flex;align-items:center;flex:none;min-height:44px;padding:6px 16px;background:var(--navy)}
.dr-side-brand img{display:block;width:118px;height:auto}
.dr-side-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 8px;padding:18px 16px 4px}
.dr-side-head b{font-size:14px;white-space:nowrap}
.dr-side-count{border:var(--line);background:white;color:#384961;border-radius:20px;padding:0 7px;font:700 11px/1.6 var(--mono);white-space:nowrap}
.dr-side-label{padding:16px 16px 6px;font:700 12px/1.3 var(--ui);color:#465973;text-transform:uppercase;letter-spacing:.04em}
.dr-side-nav ul{list-style:none;padding:0}
.dr-side-nav a{display:flex;justify-content:flex-start;gap:10px;min-block-size:38px;margin-inline-end:1px;padding:8px 14px 8px 13px;border-inline-start:3px solid transparent;color:var(--text);font-size:14px}
.dr-side-nav .icon{color:#496583}
.dr-side-nav a[aria-current=page]{background:white;border-inline-start-color:var(--red);color:var(--ink);font-weight:700;margin-inline-end:0;box-shadow:inset 0 1px var(--border),inset 0 -1px var(--border)}
.dr-side-nav a[aria-current=page] .icon{color:var(--red)}
.dr-side-nav a:focus-visible{outline-offset:-3px}
.dr-side-foot{margin-block-start:auto;padding:16px;border-block-start:var(--line);color:var(--muted);font-size:12px;line-height:1.45}
.dr-scrim{position:fixed;inset:0;z-index:55;background:#0b1220b8}

.dr-save{display:flex;align-items:center;gap:8px}
.dr-save button{min-block-size:30px;padding:5px 10px;font-size:13px;border-color:#536175;background:transparent;color:#e0e8f4}
.dr-save .dr-export{border-color:transparent;color:#9caeca;font-weight:500}
.dr-save .dr-save-btn{background:var(--field);color:white;font-weight:700}
.dr-save .dr-save-btn[data-dirty]{background:var(--red);border-color:var(--red)}
.dr-status{display:flex;align-items:center;gap:7px;font-size:12px;white-space:nowrap;color:#9caeca;border-inline-start:1px solid #ffffff24;padding-inline-start:12px;margin-inline-start:4px}
.dr-status:before{content:"";display:block;width:7px;height:7px;border-radius:50%;background:#9abbd2;flex:none;transition:background-color .2s,box-shadow .2s}
.dr-status[data-state=dirty]{color:white}
.dr-status[data-state=dirty]:before{background:#e65328;box-shadow:0 0 0 3px #e6532840}
.dr-status[data-state=done]{color:white}
.dr-status[data-state=done]:before{background:#7fcf98;box-shadow:0 0 0 3px #7fcf9840}
.dr-status[data-state=error]{color:#ffb3ab}

[contenteditable=true]{border-radius:2px;outline:1px solid transparent;outline-offset:1px;cursor:text;transition:background-color .15s,outline-color .15s}
[contenteditable=true]:focus{outline:2px solid var(--sky);outline-offset:1px;background-color:#5189ad12}
[data-dr-multiline]{white-space:pre-line}
[data-dr-cycle]{cursor:pointer;user-select:none}
[data-dr-cycle]:focus-visible{outline:2px solid var(--sky);outline-offset:1px}
.line>.dr-text:last-child{margin-inline-start:0}

@media(hover:hover) and (pointer:fine){
[contenteditable=true]:hover:not(:focus){background-color:#5189ad14;outline-color:#5189ad59}
[data-dr-cycle]:hover{box-shadow:inset 0 0 0 1px currentColor}
.dr-side-nav a:hover{background:var(--tint);color:var(--ink)}
.dr-side-nav a[aria-current=page]:hover{background:white}
.dr-save button:hover,.dr-menu:hover{background:#34435a;color:white}
.dr-save .dr-save-btn[data-dirty]:hover{background:#e65328;border-color:#e65328}
}
@media(min-width:1024px){.mark,.dr-scrim{display:none}}
@media(max-width:1023px){
.dr-shell{grid-template-columns:minmax(0,1fr)}
.dr-menu{display:inline-flex}
.dr-sidebar{position:fixed;inset:0 auto 0 0;z-index:60;width:min(264px,86vw);height:100dvh;transform:translateX(-100%);visibility:hidden;transition:transform .2s ease,visibility 0s .2s}
.dr-nav-open .dr-sidebar{transform:none;visibility:visible;transition:transform .2s ease;box-shadow:0 15px 60px #0b122033}
}
@container app (max-width:550px){
.dr-save{flex-wrap:wrap;gap:6px}
.dr-save button{font-size:12px;padding:5px 8px}
}
@media(prefers-reduced-motion:reduce){.dr-sidebar,[contenteditable=true],.dr-status:before{transition:none!important}}
@media print{#printout [contenteditable]{outline:0;background:none}}
.dr-brand-wordmark{display:inline-flex;align-items:center;gap:8px;color:white;font:700 15px/1 var(--ui);letter-spacing:-.02em}
.dr-brand-wordmark svg{width:22px;height:22px;flex:none}
```
