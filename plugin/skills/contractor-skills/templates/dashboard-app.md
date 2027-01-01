# Shared Dashboard Runtime (`dataripple-app.js`)

Write this file verbatim as `dataripple-app.js` in the contractor's approved local dashboard folder (default `./dataripple-skills/`) whenever it is missing or outdated. Handles tabs, trade filters, baseline toggle, modals, CSV/TXT export, copy actions, print views, inline editing, live derived totals, and explicit manual Save / Export HTML (never auto-save).

```js
/* DataRipple local skill pages. Tabs, filters, exports, inline edits and manual save. No dependencies. */
(()=>{
const $=(q,r=document)=>r.querySelector(q),all=(q,r=document)=>[...r.querySelectorAll(q)]
const body=document.body,slug=body.dataset.drSkill||'skill',store='dr-skill-state:'+slug
const main=$('.dr-main')||body,drawer=$('#drawer'),panel=$('#panel'),scrim=$('.dr-scrim'),menu=$('[data-action="sidebar"]')
const statusEl=$('[data-dr-status]'),saveBtn=$('[data-action="save"]')
const txt=el=>el?el.textContent.trim():''
const num=t=>{const n=parseFloat(String(t).replace(/[^\d.-]/g,''));return isNaN(n)?0:n}
const money=n=>(n<0?'-':'')+'$'+Math.abs(Math.round(n)).toLocaleString('en-US')
const kebab=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||slug
const project=()=>txt($('.project [data-dr-editable]'))||txt($('h4'))
const title=()=>txt($('h4'))
const hhmm=d=>d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})
let saved='',dirty=false,leaving=false,savedAt=null,autoPrint=false,tm={}

/* Dialogs */
function show(heading,content,print=false){
  $('#panelTitle').textContent=heading
  panel.replaceChildren()
  if(typeof content==='string')panel.innerHTML=content
  else panel.append(content)
  if(print)panel.append($('#printButton').content.cloneNode(true))
  drawer.showModal()
  drawer.scrollTop=0
}
drawer.addEventListener('click',e=>{
  if(e.target!==drawer)return
  const r=drawer.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)drawer.close()
})
function chooseTab(b){
  const group=b.closest('.switch')
  all(':scope>nav>button',group).forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
  all(':scope>.pane',group).forEach((node,i)=>node.hidden=i!==+b.dataset.tab)
}

/* Weekly briefing */
function refresh(){
  const sum=$('#summary'),mail=$('#email')
  if(!sum)return
  const boxes=all('[data-note]'),picks=boxes.filter(x=>x.checked)
  sum.innerHTML='<strong>'+picks.length+' of '+boxes.length+' included</strong>'
  mail.innerHTML='<p>To · Leadership team</p><h5></h5>'
  $('h5',mail).textContent=title().replace(/^Weekly Leadership Briefing · /,'')+' · Monday operations briefing'
  all('.curate h5').forEach((h,i)=>{
    const lines=picks.filter(x=>+x.dataset.note===i)
    if(!lines.length)return
    for(const el of [sum,mail]){
      const b=document.createElement('b')
      b.textContent=h.textContent
      el.append(b,...lines.map(x=>{const p=document.createElement('p');p.textContent=x.parentElement.textContent.trim();return p}))
    }
  })
  if(!picks.length)mail.insertAdjacentHTML('beforeend','<p>Choose at least one item to prepare the briefing.</p>')
  all('[data-action="copyDigest"],[data-action="digest"]').forEach(b=>b.disabled=!picks.length)
}

/* Derived numbers per skill */
const meterTo=(m,p)=>{if(m)$('i',m).style.width=Math.max(0,Math.min(p,100))+'%'}
const recalc={
  'project-finances'(){
    let B=0,C=0,A=0,over=0
    const row=(c,b,cm,a)=>{
      const v=b-cm-a,p=b?Math.round((cm+a)/b*100):0,vn=$('.num',c[5])
      vn.textContent=money(v)+(v<0?' over':'')
      vn.classList.toggle('danger',v<0)
      const m=$('.meter',c[6])
      m.classList.toggle('over',p>100)
      meterTo(m,p)
      $('.progress>.num',c[6]).textContent=p+'%'
      return v
    }
    const rows=all('.ledger tbody tr')
    rows.forEach(r=>{
      const c=r.cells,b=num(txt(c[2])),cm=num(txt(c[3])),a=num(txt(c[4]))
      B+=b;C+=cm;A+=a
      if(row(c,b,cm,a)<0)over++
    })
    const f=$('.ledger tfoot tr')
    if(f){
      const c=f.cells
      ;[B,C,A].forEach((v,i)=>$('.num',c[i+2]).textContent=money(v))
      row(c,B,C,A)
    }
    const flag=$('.heading .tag')
    flag.textContent=over?over+' cost code'+(over>1?'s':'')+' over':'On budget'
    flag.classList.toggle('need',!!over)
    flag.classList.toggle('done',!over)
    const orders=all('.orders tbody tr')
    const approved=orders.filter(r=>txt(r.cells[4])==='Approved').reduce((s,r)=>s+num(txt(r.cells[3])),0)
    const cards=all('.money>div b .num'),orig=num(txt(cards[0])),rev=orig+approved,spent=C+A
    const margin=rev?(rev-spent)/rev*100:0
    cards[1].textContent='+'+money(approved)
    cards[2].textContent=money(rev)
    cards[3].textContent=money(spent)
    cards[4].textContent=margin.toFixed(1)+'%'
    cards[4].classList.toggle('positive',margin>=0)
    cards[4].classList.toggle('danger',margin<0)
    $('.switch>nav [data-tab="0"] .count').textContent=rows.length
    $('.switch>nav [data-tab="1"] .count').textContent=orders.length
  },
  'time-billing'(){
    const rows=all('.time tbody tr'),people=rows.filter(r=>$('.person',r)),mat=rows.find(r=>!$('.person',r))
    const days=[0,0,0,0,0]
    let reg=0,ot=0,labor=0
    people.forEach(r=>{
      for(let i=0;i<5;i++)days[i]+=num(txt(r.cells[i+2]))
      const [g,o]=txt(r.cells[7]).split('/').map(num)
      reg+=g||0;ot+=o||0;labor+=num(txt(r.cells[8]))
    })
    const billed=mat&&txt($('[data-dr-cycle]',mat))==='Billed'
    const mats=mat&&!billed?num(txt(mat.cells[mat.cells.length-1])):0,total=labor+mats
    const f=$('.time tfoot tr')
    if(f){
      days.forEach((d,i)=>$('.num',f.cells[i+2]).textContent=d.toFixed(1))
      $('.num',f.cells[7]).textContent=reg.toFixed(1)+' / '+ot.toFixed(1)
      $('.num',f.cells[8]).textContent=money(total)
    }
    const cards=all('.money>div b .num')
    cards[0].textContent=reg.toFixed(1)+' hrs'
    cards[1].textContent=ot.toFixed(1)+' hrs'
    cards[2].textContent=money(mats)
    cards[3].textContent=money(total)
    $('.strip>span:nth-child(2) .num').textContent='Labor '+money(labor)+' + Materials '+money(mats)+' = '+money(total)
    tm={hours:reg+ot,labor,mats,total,receipts:mat&&!billed?txt(mat.cells[4]):'0 receipts'}
  },
  selections(){
    let A=0,S=0
    all('.sample').forEach(s=>{
      const line=$('.line',s),[a,b]=txt($('.num',line)).split('→').map(num),d=(b||0)-(a||0),dn=line.lastElementChild
      A+=a||0;S+=b||0
      dn.textContent=(d>0?'+':'')+money(d)
      dn.classList.toggle('danger',d>0)
    })
    const cards=all('.money>div b .num'),v=S-A
    if(cards.length<3)return
    cards[0].textContent=money(A)
    cards[1].textContent=money(S)
    cards[2].textContent=v>0?'+'+money(v)+' over':v<0?money(-v)+' under':'On allowance'
    cards[2].classList.toggle('danger',v>0)
  },
  'punch-list'(){meterTo($('.readiness .meter'),num(txt($('.readiness .num'))))},
  'seo-audit'(){all('.seo tbody tr').forEach(r=>meterTo($('.meter',r),num(txt($('.progress .num',r)))))},
  'weekly-briefing':refresh
}
const update=()=>recalc[slug]&&recalc[slug]()

/* Status badges that cycle on click */
const states=el=>el.dataset.drCycle.split('|').map(x=>{const [t,c]=x.split(':');return {t,c:c||''}})
function paint(el){
  const list=states(el),cur=list.find(x=>x.t===txt(el))
  list.forEach(x=>x.c&&el.classList.remove(x.c))
  if(cur&&cur.c)el.classList.add(cur.c)
}
function cycle(el){
  const list=states(el),i=list.findIndex(x=>x.t===txt(el))
  el.textContent=list[(i+1)%list.length].t
  paint(el)
  changed()
}

/* Change orders */
function orderRow(id,v={}){
  const bodyRows=$('.orders tbody')
  if(!bodyRows)return
  const row=bodyRows.insertRow(),key='co-'+id.toLowerCase()
  row.dataset.drAdded=id
  const cell=(html,cls)=>{const c=row.insertCell();c.innerHTML=html;if(cls)c.className=cls;return c}
  cell('<span class="num"></span>')
  $('.num',row.cells[0]).textContent=id
  const fields=[['scope',v.scope||'','td'],['date',v.date||'','num'],['amount',v.amount||'','num']]
  for(const [k,value,kind] of fields){
    const c=cell(kind==='td'?'':'<span class="num"></span>'),el=kind==='td'?c:$('.num',c)
    el.dataset.drEditable=key+'-'+k
    el.contentEditable='true'
    el.textContent=value
  }
  const st=cell('<span class="tag red" role="button" tabindex="0" title="Click to change status" data-dr-cycle="Pending Signature:red|Approved:done|Declined:">Pending Signature</span>')
  const tag=$('.tag',st)
  tag.dataset.drEditable=key+'-status'
  if(v.status){tag.textContent=v.status;paint(tag)}
  row.insertCell().append($('#signButton').content.cloneNode(true))
  return row
}
function addOrder(form){
  const data=new FormData(form),scope=String(data.get('scope')).trim()
  if(!scope){form.elements.scope.focus();return}
  const id='CO-'+String($('.orders tbody').rows.length+1).padStart(2,'0')
  orderRow(id,{scope,date:new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'}),amount:'+'+money(Number(data.get('amount')))})
  drawer.close()
  chooseTab($('.switch>nav [data-tab="1"]'))
  changed()
}
document.addEventListener('submit',e=>{e.preventDefault();addOrder(e.target)})

/* Manual save */
function collect(){
  const s={fields:{},checks:{},rows:all('tr[data-dr-added]').map(r=>r.dataset.drAdded)}
  for(const el of all('[data-dr-editable]')){
    const k=el.dataset.drEditable
    if(el.type==='checkbox')s.checks[k]=el.checked
    else s.fields[k]=el.hasAttribute('data-dr-multiline')?el.innerText:el.textContent
  }
  return s
}
function apply(s){
  ;(s.rows||[]).forEach(id=>{if(!$('tr[data-dr-added="'+id+'"]'))orderRow(id)})
  for(const el of all('[data-dr-editable]')){
    const k=el.dataset.drEditable
    if(el.type==='checkbox'){if(s.checks&&k in s.checks)el.checked=!!s.checks[k]}
    else if(s.fields&&k in s.fields){el.textContent=s.fields[k];if(el.dataset.drCycle)paint(el)}
  }
}
const snap=()=>JSON.stringify(collect())
function status(state,label){
  if(!statusEl)return
  statusEl.dataset.state=state
  statusEl.textContent=label
}
function render(){status(dirty?'dirty':'saved',dirty?'Unsaved changes':savedAt?'Saved · '+hhmm(savedAt):'Saved')}
function setDirty(d){
  dirty=d
  saveBtn&&saveBtn.toggleAttribute('data-dirty',d)
  render()
}
function changed(){update();setDirty(snap()!==saved)}
let flashTimer
function flash(label){
  clearTimeout(flashTimer)
  status('done',label)
  flashTimer=setTimeout(render,1800)
}
function save(){
  const s=collect(),now=new Date()
  s.v=1
  s.savedAt=now.toISOString()
  try{localStorage.setItem(store,JSON.stringify(s))}
  catch{status('error','Save failed in this browser');return false}
  saved=snap()
  savedAt=now
  setDirty(false)
  flash('Saved · '+hhmm(now))
  return true
}
function pageHtml(){
  all('input[type=checkbox]').forEach(i=>i.toggleAttribute('checked',i.checked))
  const doc=document.documentElement.cloneNode(true),b=$('body',doc)
  b.classList.remove('dr-nav-open')
  all('dialog[open]',doc).forEach(d=>d.removeAttribute('open'))
  ;['#printout','#panel'].forEach(q=>{const n=$(q,doc);if(n)n.replaceChildren()})
  const sc=$('.dr-scrim',doc);if(sc)sc.hidden=true
  const st=$('[data-dr-status]',doc);if(st){st.dataset.state='saved';st.textContent='Saved'}
  const sv=$('[data-action="save"]',doc);if(sv)sv.removeAttribute('data-dirty')
  return '<!DOCTYPE html>\n'+doc.outerHTML
}
function download(file,content,type='text/plain'){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([content],{type:type+';charset=utf-8'}))
  a.download=file
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
async function saveHtml(){
  if(!save())return
  const html=pageHtml(),name=slug+'.html'
  if(window.showSaveFilePicker){
    try{
      const handle=await window.showSaveFilePicker({suggestedName:name,types:[{description:'HTML page',accept:{'text/html':['.html']}}]})
      const w=await handle.createWritable()
      await w.write(html)
      await w.close()
      flash('HTML exported · '+hhmm(new Date()))
      return
    }catch(e){if(e&&e.name==='AbortError')return}
  }
  download(name,html,'text/html')
  flash('HTML exported')
}

/* Copy, print, export */
function copyText(b,v){
  const label=b.innerHTML
  const done=()=>{b.textContent='Copied';b.disabled=true;setTimeout(()=>{b.innerHTML=label;b.disabled=false},1500)}
  const fallback=()=>{
    const area=document.createElement('textarea')
    area.value=v
    area.style.cssText='width:100%;height:180px;font:inherit'
    show('Select and copy the text',area)
    area.select()
    try{if(document.execCommand('copy')){drawer.close();done()}}catch{}
  }
  if(navigator.clipboard)navigator.clipboard.writeText(v).then(done,fallback)
  else fallback()
}
function printDoc(heading,...nodes){
  const out=$('#printout'),h=document.createElement('h4')
  h.textContent=heading
  out.replaceChildren(h,...nodes.filter(Boolean).map(x=>x.cloneNode(true)))
  all('details',out).forEach(x=>x.open=true)
  all('.photo',out).forEach(x=>{const i=$('input',x);if(i&&!i.checked)x.remove()})
  autoPrint=false
  window.print()
  out.replaceChildren()
}
addEventListener('beforeprint',()=>{const out=$('#printout');if(!out.children.length){autoPrint=true;out.append($('.workspace').cloneNode(true))}})
addEventListener('afterprint',()=>{if(autoPrint)$('#printout').replaceChildren();autoPrint=false})

/* Sidebar drawer on narrow screens */
function nav(open){
  body.classList.toggle('dr-nav-open',open)
  if(menu)menu.setAttribute('aria-expanded',String(open))
  if(scrim)scrim.hidden=!open
  if(open)($('.dr-sidebar a[aria-current]')||$('.dr-sidebar a')).focus()
  else if(menu&&getComputedStyle(menu).display!=='none')menu.focus()
}

/* Events */
document.addEventListener('click',e=>{
  const t=e.target
  if(t===scrim){nav(false);return}
  const link=t.closest('.dr-sidebar a[href]')
  if(link){
    if(dirty&&!link.hasAttribute('aria-current')){
      if(confirm('You have unsaved changes on this page. Leave without saving?'))leaving=true
      else e.preventDefault()
    }
    return
  }
  const cyc=t.closest('[data-dr-cycle]')
  if(cyc){e.preventDefault();cycle(cyc);return}
  if(t.closest('[contenteditable=true]')&&t.closest('label,summary')){e.preventDefault();return}
  const b=t.closest('button')
  if(!b)return
  const q=s=>$(s,main),qa=s=>all(s,main)
  if(b.dataset.tab!=null){chooseTab(b);return}
  if(b.dataset.trade){
    const trade=b.dataset.trade
    qa('[data-trade]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
    qa('[data-group]').forEach(x=>x.hidden=trade!=='all'&&x.dataset.group!==trade)
    main.classList.toggle('filtered',trade!=='all')
    return
  }
  switch(b.dataset.action){
    case 'save':save();break
    case 'save-html':saveHtml();break
    case 'sidebar':nav(!body.classList.contains('dr-nav-open'));break
    case 'close':b.closest('dialog').close();break
    case 'baseline':b.setAttribute('aria-pressed',String(!main.classList.toggle('noBase')));break
    case 'review':case 'choose':chooseTab(q('.switch>nav [data-tab="'+(b.dataset.action==='review'?2:1)+'"]'));break
    case 'sms':copyText(b,q('#sms').innerText);break
    case 'recap':copyText(b,[title(),...qa('.decision').map(r=>$('.grow',r).innerText),...qa('.action-row').map(r=>r.innerText.replace(/\n/g,' · '))].join('\n'));break
    case 'copyDigest':copyText(b,q('#email').innerText);break
    case 'add':show('Add Change Order',$('#form').content.cloneNode(true));break
    case 'sign':{
      const cells=[...b.closest('tr').cells].map(c=>c.textContent.trim())
      show('Change order · '+cells[0],'<h5></h5><p></p><p class="num"></p><p>By signing below, the owner authorizes this change to the contract.</p><div class="signature">Owner signature · Date</div>',true)
      $('h5',panel).textContent=project()
      $('p',panel).textContent=cells[1]
      $('p.num',panel).textContent=cells.slice(2,5).join(' · ')
      break
    }
    case 'csv':{
      const data=qa('.pane:not([hidden]) tr').map(tr=>[...tr.cells].filter(c=>!c.querySelector('button')&&c.textContent!=='Document').map(c=>{
        let v=c.innerText.trim()
        if(/^[+=@-]/.test(v)&&!/^[-+]\$[\d,]+(?: over)?$/.test(v))v="'"+v
        return '"'+v.replaceAll('"','""')+'"'
      }).join(',')).join('\r\n')
      download(kebab(project())+'-ledger.csv',data,'text/csv')
      break
    }
    case 'packet':{
      const list=q('.scroll').cloneNode(true),rows=all('tbody tr',list)
      rows.forEach(r=>r.hidden=false)
      const open=rows.filter(r=>txt(r.cells[5])!=='Verified').length
      show('Closeout packet · '+title().split(' · ')[0],'<p></p><div class="signature">Owner sign-off · Date</div>',true)
      $('p',panel).textContent='Final walk · '+rows.length+' items listed · '+open+' items remain open'
      panel.prepend(list)
      break
    }
    case 'invoice':{
      show('T and M invoice draft','<h5></h5><p class="num"></p><div class="line">Labor · <span></span> <b class="num"></b></div><div class="line">Materials · <span></span> <b class="num"></b></div><div class="line">Total due <b class="num"></b></div>',true)
      const lines=all('.line',panel)
      $('h5',panel).textContent=project()
      $('p',panel).textContent=title().split(' · ')[0]
      $('span',lines[0]).textContent=(+tm.hours.toFixed(1))+' hours'
      $('b',lines[0]).textContent=money(tm.labor)
      $('span',lines[1]).textContent=tm.receipts
      $('b',lines[1]).textContent=money(tm.mats)
      $('b',lines[2]).textContent=money(tm.total)
      break
    }
    case 'briefs':download(kebab(project())+'-page-briefs.txt',qa('details').map(d=>[...$('summary',d).children].map(v=>v.textContent).join(' ')+'\n'+$('p',d).textContent).join('\n\n'));break
    case 'social':{
      const entries=qa('.calendar>div').filter(x=>$('.post',x)).map(x=>x.innerText.replaceAll('\n',' · '))
      const month=(txt(q('.calendar .num')).split(' ')[0])||'May'
      const days=Array.from({length:30},(_,i)=>entries.find(x=>x.startsWith(month+' '+(i+1)+' ·'))||month+' '+(i+1)+' · Open')
      download(kebab(month)+'-30-day-pack.txt',days.join('\n')+'\n\n'+q('.quote').innerText+'\n\n'+q('#sms').innerText)
      break
    }
    case 'printPanel':printDoc($('#panelTitle').textContent,panel);break
    case 'owner':printDoc(title()+' · '+txt(q('.apphead .meta')),q('.pane>.split'));break
    case 'book':printDoc(title()+' · Selections',q('.money'),q('.samples'));break
    case 'digest':printDoc(title(),q('#email'));break
    case 'print':printDoc('',q('.workspace'));break
  }
})
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='s'){e.preventDefault();save();return}
  const t=e.target
  if(!t.closest)return
  const cyc=t.closest('[data-dr-cycle]')
  if(cyc&&(e.key==='Enter'||e.key===' ')){e.preventDefault();cycle(cyc);return}
  const ed=t.closest('[contenteditable=true]')
  if(ed&&e.key===' '&&ed.closest('summary')){e.preventDefault();document.execCommand('insertText',false,' ');return}
  if(ed&&(e.key==='Escape'||(e.key==='Enter'&&!ed.hasAttribute('data-dr-multiline')))){e.preventDefault();ed.blur();return}
  if(e.key==='Escape'&&body.classList.contains('dr-nav-open'))nav(false)
})
document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('[data-dr-editable]'))changed()})
document.addEventListener('change',e=>{if(e.target.matches('input[data-dr-editable]'))changed()})
document.addEventListener('paste',e=>{
  const ed=e.target.closest&&e.target.closest('[contenteditable=true]')
  if(!ed)return
  e.preventDefault()
  let text=(e.clipboardData||window.clipboardData).getData('text/plain')
  if(!ed.hasAttribute('data-dr-multiline'))text=text.replace(/\s*\n\s*/g,' ')
  document.execCommand('insertText',false,text)
})
addEventListener('beforeunload',e=>{if(dirty&&!leaving){e.preventDefault();e.returnValue=''}})
addEventListener('pageshow',()=>{leaving=false})

/* Restore the last manual save */
let snapshot=null
try{snapshot=JSON.parse(localStorage.getItem(store)||'null')}catch{}
if(snapshot&&snapshot.v===1){
  apply(snapshot)
  if(snapshot.savedAt)savedAt=new Date(snapshot.savedAt)
}
update()
saved=snap()
setDirty(false)
})()
```
