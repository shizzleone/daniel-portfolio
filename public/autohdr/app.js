const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const view=$('#view'),layer=$('#layer');
const phone=matchMedia('(max-width:767px)'),portrait=matchMedia('(orientation:portrait)');
const I=(()=>{const s=(p,x='')=>`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ${x}>${p}</svg>`;return{
 feed:KI.feed,
 tools:s('<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16v4M17 18h4"/>'),
 duel:s('<rect x="2.5" y="5" width="8" height="14" rx="2.5"/><rect x="13.5" y="5" width="8" height="14" rx="2.5"/>'),
 board:s('<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H3.5v1A3.5 3.5 0 0 0 7 10.5M17 6h3.5v1a3.5 3.5 0 0 1-3.5 3.5M12 14v4M8.5 20.5h7"/>'),
 plus:KI.plus,heart:KI.heart,
 send:KI.share,split:s('<rect x="3" y="4.5" width="18" height="15" rx="3.5"/><path d="M12 4.5v15"/><path d="M12 5h5.5A3.5 3.5 0 0 1 21 8.5v7a3.5 3.5 0 0 1-3.5 3.5H12z" fill="currentColor" stroke="none" opacity=".35"/>'),
 search:s('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'),filter:KI.filter,
 grid:s('<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>'),
 one:s('<rect x="3.5" y="5" width="17" height="14" rx="3"/>'),x:KI.close,back:KI.right('rotate-180'),next:KI.right(),check:s('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
 sound:KI.sound,mute:KI.mute,
 camera:KI.camera,
 photo:s('<rect x="3" y="4.5" width="18" height="15" rx="3.5"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 17 5-4.5 3.5 3 3-2.5 5 4"/>'),
 stack:s('<rect x="3" y="8" width="14" height="12" rx="3"/><path d="M7 4.5h10.5A3.5 3.5 0 0 1 21 8v8"/>'),film:s('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M8 5v14M16 5v14M3 12h18"/>'),
 rec:s('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4" fill="currentColor"/>'),flame:s('<path d="M12 21a6.5 6.5 0 0 0 6.5-6.5c0-4.5-4-6-4.5-11-3 1.5-4.5 4.5-4 7.5-1.2-.5-2-1.5-2-3C6.5 9.5 5.5 12 5.5 14.5A6.5 6.5 0 0 0 12 21z"/>'),
 menu:KI.menu,link:s('<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>')}})();

/* ---------- shared bits ---------- */
const toolHref=(t,q='')=>`#/tool/${t}${q}`,postHref=id=>`#/post/${id}`,userHref=n=>`#/u/${encodeURIComponent(n)}`;
const face=(n,c='')=>{if(n==='You')return `<span class="${OF('avatar')} face me ${c}">${S.points?`<img src="brand/level-${Math.max(1,levelOf(S.points))}.jpg" alt="">`:'You'}</span>`;const r=lifetime[n]||makersAll[n],b=r&&r.best;return `<span class="${OF('avatar')} face ${c}">${n==='AutoHDR'?'<img class="logo" src="brand/autohdr.svg" alt="">':b?`<img src="${b.poster||b.out}" alt="" loading="lazy">`:esc(n[0])}</span>`};
const madeWith=p=>`<a class="tool-link" href="${toolHref(p.tool,'?from='+p.id)}">${esc(T[p.tool].name)}</a>`;
const media=(p,o='')=>p.poster||p.kind==='video'?`<video muted loop playsinline preload="none" poster="${p.poster}" src="${p.out}" ${o}></video>`:`<img src="${p.out}" alt="${esc(p.title)}, made with ${esc(T[p.tool].name)}" ${o}>`;
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.className=TIP+' on';($('dialog',layer)||document.body).append(t);clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)}
function play(v){v.play().catch(()=>{})}
let cleanup=[];const onLeave=f=>cleanup.push(f);

function like(p,force){const was=isLiked(p.id);if(was&&force)return;if(was)delete S.likes[p.id];else S.likes[p.id]=1;store.save();if(!was)welcome(p,$$(`[data-like="${p.id}"]`)[0]);
  $$(`[data-like="${CSS.escape(p.id)}"]`).forEach(b=>{b.setAttribute('aria-pressed',!was);b.classList.toggle(OF('liked'),!was);const n=$('span',b);if(n)n.textContent=nf(likesOf(p));if(!was){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}})}
const likeBtn=p=>social(KI.heart,nf(likesOf(p)),`data-like="${p.id}" aria-pressed="${isLiked(p.id)}" aria-label="Like"`,isLiked(p.id));

/* ---------- modal: the kit's Modal ---------- */
const closeBtn=icb(KI.close,'data-close aria-label="Close"',false,'close');
let lastFocus;function sheet(html,cls=''){closeSheet();lastFocus=document.activeElement;layer.innerHTML=`<dialog class="m-auto max-h-[calc(100vh-5rem)] min-h-0 w-fit max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden border-0 bg-transparent p-0 outline-0 backdrop:bg-transparent open:flex dlg ${cls}-dlg" aria-label="${cls||'Dialog'}"><div class="fixed inset-0 bg-black/20 backdrop-blur-md scrim" data-close></div><div class="${PANEL} sheet ${cls}" tabindex="-1">${html}</div></dialog>`;document.body.classList.add('locked');const d=$('dialog',layer),s=$('.sheet',layer);d.addEventListener('close',e=>{if(e.target===d&&$('dialog',layer)===d)closeSheet()});d.showModal();requestAnimationFrame(()=>{d.classList.add('on');s.focus({preventScroll:true})});return s}
function closeSheet(){if(!layer.innerHTML)return;closeMenu();document.body.append($('#toast'));$$('video',layer).forEach(v=>v.pause());layer.innerHTML='';document.body.classList.remove('locked');lastFocus?.focus?.({preventScroll:true})}
layer.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeSheet()});

/* ---------- chrome ---------- */
function chrome(route){const on=k=>k===route?' aria-current="page"':'';
  const n=unread(),NAV=[['feed','Feed'],['tools','Tools'],['faceoff','Face-off'],['leaders','Leaderboard']],lv=levelOf(S.points),home=route==='u'||ROOMS.some(r=>r[0]===roomOf(route));
  $('#top').innerHTML=`<a class="brand body-text-16-20 font-medium" href="#/feed" aria-label="AutoHDR"><img src="brand/autohdr.svg" width="36" height="36" alt=""><span>AutoHDR</span></a>
   <nav class="topnav" aria-label="Main">${glassTabs(NAV.map(([k,l])=>[k,l,`href="#/${k}"`]),route)}</nav>
   <div class="right">${icb(I.search,'data-search aria-label="Search"')}${icb(W_.bell+(n?'<i class="dot"></i>':''),`data-bell aria-label="Notifications${n?`, ${n} new`:''}"`)}${btn('Share your work','white','sm','data-share-work','wide')}<a class="${GLASS} mine${home?' here':''}" href="#/u/You" aria-label="Your house, ${S.points} points"><span class="ring" style="--p:${levelPart()}">${lv?`<img src="brand/level-${lv}.jpg" alt="">`:KI.home}</span><span class="wide">Your house</span><b>${nf(S.points)}</b></a></div>`;
  const D=[['feed','#/feed','Feed',KI.feed],['tools','#/tools','Tools',I.tools],['','','Share your work',KI.plus],['faceoff','#/faceoff','Face-off',I.duel],['leaders','#/leaders','Leaderboard',I.board]],at=D.findIndex(d=>d[0]===route),dk=$('#dock');dk.className=GLASS+' '+DK('nav');
  dk.innerHTML=`${at<0?'':`<span aria-hidden="true" class="grad-border bg-white/10 glass-shadow-6 grad-glass-4 before:opacity-50 ${DK('selection')}" style="transform:translateX(${at*100}%)"></span>`}${D.map(([k,u,l,i])=>u?`<a href="${u}"${on(k)} aria-label="${l}" class="${DK('link')}${k===route?' '+DK('active'):''}">${i}</a>`:`<button type="button" data-share-work aria-label="${l}" class="${DK('link')} post">${i}</button>`).join('')}`}
document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-share-work]')){e.preventDefault();return shareWork()}
  if(t.closest('[data-search]'))return search();
  const l=t.closest('[data-like]');if(l){e.preventDefault();const p=postById(l.dataset.like);if(p)like(p);return}
  const s=t.closest('[data-share]');if(s){e.preventDefault();const p=postById(s.dataset.share);if(p)sharePost(p)}});
addEventListener('keydown',e=>{if(e.key==='Escape'){closeSheet();return}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}});

function search(){const s=sheet(`<div class="searchbox">${I.search}${field('type="search" placeholder="Twilight, pool, a photographer…" aria-label="Search" autocomplete="off"')}${icb(KI.close,'data-close aria-label="Close"')}</div><div class="results"></div>`,'search');const inp=$('input',s),res=$('.results',s);
  const people=[...new Set([...Object.keys(lifetime),...Object.keys(makersAll)])];
  const run=()=>{const q=inp.value.trim().toLowerCase(),m=x=>!q||x.toLowerCase().includes(q);
    const tl=K.tools.filter(t=>m(t.name)||(!!q&&m(C.types[t.type].label))||m(t.maker)||m(t.desc)||t.tags.some(m)||t.cats.some(m)).sort((a,b)=>toolStats(b.id).r-toolStats(a.id).r).slice(0,q?8:5),pl=people.filter(m).slice(0,q?5:3),sl=q?K.shoots.filter(x=>m(x.name)).slice(0,4):[];
    const pg=q?PAGES().filter(x=>m(x[1])).slice(0,4):[];res.innerHTML=(pg.length?`<h3>Pages</h3>`+pg.map(x=>`<a href="${x[0]}" data-close class="${rowClass(0)} pg">${x[2]}<span><b>${x[1]}</b></span></a>`).join(''):'')+(tl.length?`<h3>Tools</h3>`+tl.map(t=>`<a href="${toolHref(t.id)}" data-close class="${rowClass(0)}"><img src="${t.ex.poster||t.ex.out}" alt=""><span><b>${esc(t.name)}</b><i>${C.types[t.type].have} → ${C.types[t.type].get.toLowerCase()}</i></span></a>`).join(''):'')+(pl.length?`<h3>Photographers</h3>`+pl.map(n=>`<a href="${userHref(n)}" data-close class="${rowClass(0)}">${face(n)}<span><b>${esc(n)}</b><i>${C.levels[personLevel(n)].name}</i></span></a>`).join(''):'')+(sl.length?`<h3>Shoots</h3>`+sl.map(x=>{const p=POSTS.find(p=>p.kind==='shoot'&&p.shoot===x.id);return `<a href="${postHref(p.id)}" data-close class="${rowClass(0)}"><img src="${p.out}" alt=""><span><b>${esc(x.name)}</b><i>${esc(x.author)}</i></span></a>`}).join(''):'')||`<p class="none">Nothing yet for “${esc(inp.value)}”. Try “twilight” or “pool”.</p>`};
  inp.oninput=run;run();inp.focus();inp.onkeydown=e=>{if(e.key==='Enter'){const a=$('a',res);if(a){location.hash=a.getAttribute('href');closeSheet()}}}}

/* ---------- feed ---------- */
const enc=q=>{const s=new URLSearchParams(Object.entries(q).filter(([,v])=>v&&v!=='all'&&v!=='you')).toString();return s?'?'+s:''};
const SORT={you:'For you',new:'New',top:'Top rated',loved:'Most loved'},TIME={day:'Today',week:'This week',month:'This month',all:'All time'},KIND={'':'All',shoot:'Shoots',photo:'Photos',video:'Videos'};
function filterSummary(q){const a=[];if(q.kind)a.push(KIND[q.kind]);if(q.tool)a.push(T[q.tool]?.name);else if(q.type)a.push(C.types[q.type].label);if(q.sort&&q.sort!=='you')a.push(SORT[q.sort]);if(q.time&&q.time!=='all')a.push(TIME[q.time]);if(q.min)a.push(q.min+'★+');if(q.from==='street')a.unshift('Your street');return a.join(' · ')}
function feedBar(q){const sum=filterSummary(q);return `<div class="feedbar">${btn(`${KI.filter}<span>${esc(sum||'Filter')}</span>`,'glass','sm',`data-filter aria-label="Filter${sum?': '+esc(sum):''}"`,cx('pill',sum&&'set'))}${sum?btn(KI.close,'glass','icon',`href="#/feed${enc({view:q.view})}" aria-label="Clear the filter"`):''}${btn(q.view==='grid'?I.one:I.grid,'glass','icon',`href="#/feed${enc({...q,view:q.view==='grid'?'':'grid'})}" aria-label="${q.view==='grid'?'One at a time':'See as a grid'}"`)}</div>`}
function filterSheet(q){q={...q};const row=(name,opts,cur)=>`<fieldset><legend>${name}</legend>${glassTabs(opts.map(([v,l])=>[String(v),l,`data-k="${name}" data-v="${v}"`]),String(cur),{label:name})}</fieldset>`;
  const s=sheet('','filter');const draw=()=>{const n=query(q).length;const top=$('.toolpick',s)?.scrollTop||0;s.innerHTML=`${closeBtn}
    ${row('Show',Object.entries(KIND),q.kind||'')}${row('From',[['','Everyone'],['street','Your street']],q.from||'')}${row('Sort',Object.entries(SORT),q.sort||'you')}${row('When',Object.entries(TIME),q.time||'all')}${row('Rating',[['','Any'],['4','4+'],['4.5','4.5+']],q.min||'')}
    <fieldset><legend>Made with</legend>${glassTabs([['','Anything','data-k="Type" data-v=""'],...Object.entries(C.types).map(([k,t])=>[k,t.label,`data-k="Type" data-v="${k}"`])],q.type||'',{label:'Made with'})}
    ${q.type?`<div class="toolpick">${K.tools.filter(t=>t.type===q.type).map(t=>`<button data-k="Tool" data-v="${t.id}" aria-pressed="${q.tool===t.id}" class="${rowClass(q.tool===t.id)}"><img src="${t.ex.poster||t.ex.out}" alt="" loading="lazy"><span>${esc(t.name)}</span></button>`).join('')}</div>`:''}</fieldset>
    ${btn(n?`Show ${n}`:'Nothing matches','white','default',`data-go ${n?'':'disabled'}`)}`;const tp=$('.toolpick',s);if(tp)tp.scrollTop=top};draw();
  s.onclick=e=>{const b=e.target.closest('[data-k]');if(b){const v=b.dataset.v;({Show:()=>q.kind=v,From:()=>q.from=v,Sort:()=>q.sort=v,When:()=>q.time=v,Rating:()=>q.min=v,Type:()=>{q.type=v;q.tool=''},Tool:()=>q.tool=q.tool===v?'':v})[b.dataset.k]();draw()}if(e.target.closest('[data-go]')){closeSheet();location.hash='#/feed'+enc(q)}}}

// Different rooms first, so a shoot never opens on the same view twice
const scenes5=l=>{const k=a=>a.id.replace(/^\D+/,''),seen=new Set(),a=[],b=[];l.forEach(x=>seen.has(k(x))?b.push(x):(seen.add(k(x)),a.push(x)));return a.concat(b).slice(0,5)};
const pieces=l=>{const v=l.filter(a=>a.poster).length,n=l.length-v;return [n&&`${n} photo${n>1?'s':''}`,v&&`${v} video${v>1?'s':''}`].filter(Boolean).join(', ')};
function slide(p){const t=T[p.tool],isShoot=p.kind==='shoot',v=p.kind==='video',tall=p.ratio<1;
  const pic=isShoot?`<a class="mosaic" href="${postHref(p.id)}" aria-label="Open ${esc(p.title)}">${scenes5(p.photos).map((a,i)=>`<img src="${a.out}" alt="" loading="lazy" style="--i:${i}">`).join('')}</a>`
   :v?`<img class="ambient" src="${p.poster}" alt="" loading="lazy"><div class="pic video ${tall?'tall':'land'}" style="--r:${p.ratio}">${media(p)}</div>`
   :`<img class="ambient" src="${p.out}" alt="" loading="lazy"><div class="pic photo" style="--r:${p.ratio}">${media(p,'loading="lazy" class="after"')}<img class="before" data-src="${p.in[0]}" alt="The original photo"></div><span class="was">${badge('Original')}</span>`;
  const tk=takes(p);const feeds=v&&p.in.length>1&&p.in.length<=6?inputStrip(p.in):'';
  return `<article class="slide ${p.kind}" data-id="${p.id}" aria-label="${esc(p.title)} by ${esc(p.author)}">${pic}<div class="shade"></div>
   <div class="${OF('socialButtons')} rail">${likeBtn(p)}${p.kind==='photo'?social(I.split,'Hold','data-hold aria-label="Hold to see the original"'):''}${v?social(KI.mute,'Sound','data-sound aria-label="Sound"'):''}${tk.length>1?social(I.stack,takeWord(tk.length),`data-take aria-label="Next of ${takeWord(tk.length)}"`):''}${social(KI.share,'Share',`data-share="${p.id}" aria-label="Share"`)}</div>
   <div class="foot">${feeds}${tk.length>1?`<div class="dots" role="img" aria-label="Take ${tk.indexOf(p)+1} of ${tk.length}">${dotsRow(tk.length,tk.indexOf(p))}</div>`:''}<div class="whorow"><a class="who" href="${userHref(p.author)}">${face(p.author)}<span><b>${esc(p.author)}</b><i>${p.mine?`${C.levels[levelOf(S.points)].name} · ${ago(p.at)}`:`${stars(p.rating)} ${ago(p.at)}`}</i></span></a>${isNear(p.author)?'':followBtn(p.author)}${isNewbie(p.author)?pillBlue('New neighbor','newbie'):''}</div>
   <h2><a href="${postHref(p.id)}">${esc(p.title)}</a>${isShoot?`<small>${pieces(p.assets)}</small>`:''}</h2>
   ${btn(`<span>Recreate<i> with ${esc(t.name)}</i></span>`,'white','default',`href="${toolHref(p.tool,'?from='+p.id)}"`,'recreate')}</div></article>`}

function bindHold(btn,pic,on){const set=x=>{const b=$('.before',pic);if(x&&b&&!b.src)b.src=b.dataset.src;on.classList.toggle('orig',x)};
  btn.addEventListener('pointerdown',e=>{e.preventDefault();try{btn.setPointerCapture(e.pointerId)}catch(_){ }set(true)});for(const k of['pointerup','pointercancel','lostpointercapture'])btn.addEventListener(k,()=>set(false));btn.addEventListener('contextmenu',e=>e.preventDefault());
  btn.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')){e.preventDefault();set(true)}});btn.addEventListener('keyup',()=>set(false))}
function syncFeeds(v,p,root){const im=$$('[data-in]',root);if(!im.length||!p.tl)return;const f=()=>{const t=v.currentTime,s=p.tl.find(x=>x[1]<=t&&t<x[2])||p.tl.at(-1);im.forEach(i=>{const on=+i.dataset.in===s[0];if(on===i.classList.contains(OF('inputActive')))return;i.classList.toggle(OF('inputActive'),on);if(on){const w=i.parentNode;w.scrollTo({left:i.offsetLeft-w.clientWidth/2+i.offsetWidth/2,behavior:'smooth'})}})};v.addEventListener('timeupdate',f);f()}

const emptyBox=(h,p,b)=>`<div class="${OF('empty')} empty"><h2>${h}</h2>${p?`<p>${p}</p>`:''}<div>${b}</div></div>`;
let soundOn=false,opened=false;
function pageFeed(q){const list=query(q);document.title='Feed · AutoHDR';
  const empty=q.from==='street'&&!Object.keys(S.follow).length?emptyBox('Your street is empty.','Follow photographers and they move in.',btn('Meet some','white','md','href="#/leaders"')+btn('See everything','glass','md','href="#/feed"')):emptyBox('Nothing here yet.','Be the first.',btn('Share your work','white','md','data-share-work')+btn('See everything','glass','md','href="#/feed"'));
  if(q.view==='grid'){view.className='gridview';view.innerHTML=feedBar(q)+(list.length?`<div class="wall">${''}</div><div class="end"></div>`:empty);
    let n=0;const w=$('.wall');if(w){const more=()=>{w.insertAdjacentHTML('beforeend',list.slice(n,n+=24).map(tile).join(''));hoverVideos(w)};more();const io=new IntersectionObserver(e=>{if(e[0].isIntersecting&&n<list.length)more()},{rootMargin:'900px'});io.observe($('.end'));onLeave(()=>io.disconnect())}
    return bindBar(q)}
  view.className='feedview';view.innerHTML=feedBar(q)+(list.length?`<div class="reel" tabindex="0" aria-label="Feed. Use the arrow keys to move."></div>`:empty);bindBar(q);if(!list.length)return;
  const reel=$('.reel');let n=0,cur;
  const plain=!filterSummary(q)&&!q.kind&&!q.by;
  const more=()=>{const chunk=list.slice(n,n+8);chunk.forEach((p,i)=>{reel.insertAdjacentHTML('beforeend',slide(p));const el=reel.lastElementChild;wire(el,p);seen.observe(el);if(plain&&(n+i===3||(n+i>3&&(n+i-3)%14===0))){const d=document.createElement('section');d.className='slide duelslide';reel.append(d);duel(d,{inline:true});seen.observe(d)}});n+=8};
  const seen=new IntersectionObserver(es=>es.forEach(e=>{const v=$('.pic video',e.target);e.target.classList.toggle('live',e.isIntersecting);
    if(e.isIntersecting){cur=e.target;if(v){v.muted=!soundOn;play(v)}if(n<list.length&&[...reel.children].indexOf(cur)>reel.children.length-5)more()}else if(v)v.pause()}),{root:reel,threshold:.6});
  // Sideways: the same tool in someone else's hands. The picture rebuilds itself in place.
  let turning=false;async function turn(el,dir){const p=postById(el?.dataset.id),l=takes(p);if(turning||l.length<2)return;turning=true;try{const q=l[(l.indexOf(p)+dir+l.length)%l.length],[a,b]=await Promise.all([loadImg(p.poster||p.out),loadImg(q.poster||q.out)]);if(!el.isConnected)return;
    const box=document.createElement('div');box.innerHTML=slide(q);const ne=box.firstElementChild,had=el.contains(document.activeElement);ne.classList.add('taking');seen.unobserve(el);$$('video',el).forEach(v=>v.pause());el.replaceWith(ne);wire(ne,q);cur=ne;seen.observe(ne);if(had)$('[data-take]',ne)?.focus({preventScroll:true});buzz(6);await reveal(ne,a,b,850);ne.classList.remove('taking')}catch(e){}finally{turning=false}}
  function wire(el,p){const tk=$('[data-take]',el);if(tk){tk.onclick=()=>turn(el,1);const pc=$('.pic',el);let x0=null,y0;pc.classList.add('sideways');pc.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});pc.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){pc._swiped=Date.now();turn(el,dx<0?1:-1)}});pc.addEventListener('pointercancel',()=>x0=null)}
    const h=$('[data-hold]',el),pic=$('.pic',el),v=$('.pic video',el);
    if(h){bindHold(h,pic,el)}
    if(v){syncFeeds(v,p,el);const s=$('[data-sound]',el),paint=()=>{s.firstElementChild.outerHTML=soundOn?I.sound:I.mute;s.setAttribute('aria-pressed',soundOn)};paint();s.onclick=()=>{soundOn=!soundOn;$$('.pic video',reel).forEach(x=>x.muted=!soundOn);$$('[data-sound]',reel).forEach(b=>{b.firstElementChild.outerHTML=soundOn?I.sound:I.mute})}}
    if(pic){let tap=0,timer;pic.addEventListener('click',e=>{const now=Date.now();if(now-(pic._swiped||0)<400)return;if(now-tap<300){clearTimeout(timer);like(p,true);const b=document.createElement('span');b.className='burst';b.innerHTML=I.heart;b.style.left=e.clientX-el.getBoundingClientRect().left+'px';b.style.top=e.clientY-el.getBoundingClientRect().top+'px';el.append(b);setTimeout(()=>b.remove(),900);tap=0}else{tap=now;timer=setTimeout(()=>el.classList.toggle('whole'),300)}})}}
  more();
  onLeave(()=>{seen.disconnect();$$('video',reel).forEach(v=>v.pause())});
  const key=e=>{if(layer.innerHTML||/INPUT|TEXTAREA/.test(e.target.tagName))return;const el=cur;if(['ArrowDown','j','PageDown'].includes(e.key)){e.preventDefault();el?.nextElementSibling?.scrollIntoView({behavior:'smooth'})}else if(['ArrowUp','k','PageUp'].includes(e.key)){e.preventDefault();el?.previousElementSibling?.scrollIntoView({behavior:'smooth'})}else if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&el?.dataset.id){e.preventDefault();turn(el,e.key==='ArrowRight'?1:-1)}else if(e.key==='l'&&el?.dataset.id)like(postById(el.dataset.id))};
  addEventListener('keydown',key);onLeave(()=>removeEventListener('keydown',key));
  // Opening moment: the first photo assembles itself from 0s and 1s, once per visit.
  if(!S.peeked&&plain&&list[1]&&!calm.matches){const t=setTimeout(()=>{if(reel.scrollTop||layer.innerHTML)return;S.peeked=1;store.save();[...reel.children].slice(0,2).forEach(c=>c.animate([{transform:'none'},{transform:'translateY(-72px)',offset:.45},{transform:'none'}],{duration:1100,easing:'cubic-bezier(.3,.7,.2,1)'}))},4200);onLeave(()=>clearTimeout(t))}
  if(!opened&&list[0].kind==='photo'){opened=true;const f=reel.firstElementChild;f.classList.add('opening');loadImg(list[0].out).then(im=>reveal(f,null,im,1900)).finally(()=>f.classList.remove('opening'))}}
function bindBar(q){$('[data-filter]').onclick=()=>filterSheet(q)}
const tile=p=>`<a class="${OF('tile')} tile" href="${postHref(p.id)}" style="--r:${Math.max(.6,p.ratio)}">${p.kind==='video'?media(p):`<img src="${p.out}" alt="${esc(p.title)}" loading="lazy">`}${p.kind!=='photo'?`<span class="kind">${p.kind==='shoot'?I.stack:I.film}</span>`:''}<span class="${OF('tileCaption')} cap"><b>${esc(p.author)}</b>${p.rating?stars(p.rating):''}</span></a>`;
function hoverVideos(r){$$('video',r).forEach(v=>{if(v._h)return;v._h=1;const h=v.closest('a,button')||v;h.addEventListener('pointerenter',()=>play(v));h.addEventListener('pointerleave',()=>v.pause())})}

/* ---------- face-off ---------- */
const today=new Date().toDateString();if(S.duel.day!==today){const y=new Date(Date.now()-DAY).toDateString();if(S.duel.day&&S.duel.day!==y)S.streak=0;S.duel={day:today,n:0,total:S.duel.total||0}}
const ROUNDS=10;let used=new Set(),run=0;
const ORDER=['dusk','pool','moody','kitchen','front','living','bath','aerial','bed','dining'];
function pair(){const by=Object.fromEntries(POSTS.filter(p=>p.kind==='photo').map(p=>[p.asset,p])),free=k=>C.scenes[k].map(x=>by[x]).filter(p=>p&&!used.has(p.id));
  let round=S.duel.n%10,k,l;for(let i=0;i<10;i++){k=ORDER[(round+i)%10];l=free(k).sort((a,b)=>hash(today+a.id)-hash(today+b.id));if(l.length>1)break}
  if(l.length<2){used=new Set();l=free(ORDER[round])}
  // Your newest photo always goes in first, so a newcomer is seen on day one
  const mine=POSTS.find(p=>p.mine&&p.kind==='photo'&&!S.seen[p.id]);let [a,b]=l;if(mine)a=mine;
  used.add(a.id);used.add(b.id);return Math.random()>.5?[a,b]:[b,a]}
function duel(el,{inline}={}){let [a,b]=pair();const draw=()=>{const done=S.duel.n>=ROUNDS;
    el.innerHTML=`<div class="duel"><header><h2>Which one wins?</h2><div class="dots" role="img" aria-label="${Math.min(S.duel.n,ROUNDS)} of ${ROUNDS} today">${dotsRow(ROUNDS,S.duel.n)}</div></header><div class="pairup">${[a,b].map((p,i)=>`<button type="button" class="${CB('categoryCard')} side" data-i="${i}" aria-label="Pick the photo ${i?'on the right':'on the left'}"><img src="${p.out}" alt="">${trace(false)}<span class="res"><b></b></span><span class="by"></span></button>`).join('')}</div></div>`;
    $$('.side',el).forEach(s=>s.onclick=()=>pick(+s.dataset.i))};
  let busy;const pick=i=>{if(busy)return;busy=true;const w=[a,b][i],l=[a,b][1-i];if(w.mine||l.mine)S.seen[(w.mine?w:l).id]=1;
    const pct=w.mine?71:Math.round(100/(1+Math.pow(10,((l.rating||4)-(w.rating||4))*.45)));const sides=$$('.side',el);const w0=pct>=50?i:1-i;sides[w0].classList.add('win');sides[1-w0].classList.add('lose');$('.trace',sides[w0]).classList.add(TB('active'));run=pct>=50?run+1:0;S.runBest=Math.max(S.runBest,run);buzz(pct>=50?10:[6,40,6]);$('h2',el).textContent=!run?'Bold pick.':run===1?'Good eye.':`${run} in a row.`;$('.duel',el).classList.toggle('hot',run>2);
    [w,l].forEach((p,k)=>{const s=sides[k?1-i:i];count($('.res b',s),k?100-pct:pct,520,'%');$('.by',s).innerHTML=k?pill(esc(p.author)):pillBlue('Your pick: '+esc(p.author))});
    S.duel.n++;S.duel.total++;const fin=S.duel.n===ROUNDS;if(fin){S.streak++;S.streakBest=Math.max(S.streakBest,S.streak)}gain(fin?32:2,sides[i]);$('.dots',el).innerHTML=dotsRow(ROUNDS,S.duel.n);
    setTimeout(()=>{if(!el.isConnected)return;busy=false;if(fin||(S.duel.n>ROUNDS&&!inline&&S.duel.n===ROUNDS))return finish();[a,b]=pair();draw();el.classList.remove('swap');void el.offsetWidth;el.classList.add('swap')},1250)};
  const finish=()=>{el.innerHTML=`<div class="duel done"><img class="bgw" src="brand/level-${Math.max(1,levelOf(S.points))}.jpg" alt=""><div>${pillBlue(`${S.streak} day${S.streak>1?'s':''} in a row`)}<h2>That’s today’s ten.</h2><p>Now put one of yours in the ring.</p><div class="pair">${btn('Enter a photo','white','default','data-share-work')}${btn('Keep voting','glass','default','data-again')}</div></div></div>`;$('[data-again]',el).onclick=()=>{busy=false;[a,b]=pair();draw()}};
  if(S.duel.n===ROUNDS&&!inline)finish();else draw();
  if(!inline){const k=e=>{if(layer.innerHTML)return;if(e.key==='ArrowLeft'&&$('.side',el))pick(0);if(e.key==='ArrowRight'&&$('.side',el))pick(1)};addEventListener('keydown',k);onLeave(()=>removeEventListener('keydown',k))}}
function pageFaceoff(){document.title='Face-off · AutoHDR';view.className='faceoff';view.innerHTML='<section class="arena"></section>';duel($('.arena'))}

/* ---------- tools marketplace ---------- */
function pageTools(q){document.title='Tools · AutoHDR';view.className='toolsview';const type=q.type||'',tag=q.tag||'';
  let l=K.tools.filter(t=>(!type||t.type===type));const tags=[...new Set(l.flatMap(t=>t.tags))];if(tag)l=l.filter(t=>t.tags.includes(tag));
  const sort=TSORT[q.sort]?q.sort:'';let by=sort;const link=o=>'#/tools'+enc({type,tag,sort:by,...o});
  const sorts=Object.entries(TSORT).filter(([k])=>!((k==='short'&&/^photo/.test(type))||(k==='few'&&/^photo/.test(type))));
  view.innerHTML=`${intro('What do you have?','See what it becomes.')}
   <div class="haves">${Object.entries(C.types).map(([k,t])=>{const x=T[{'photo-models':'luxe','photo-presets':'pink-silk','video-presets':'courtyard-sunrise-and-coastal-rush-montage','video-templates':'the-one'}[k]].ex;return categoryCard(`<b>${t.have}</b><small>${t.get}</small>`,`<img src="${x.poster||x.out}" alt="">`,`href="#/tools${type===k?'':'?type='+k}"`,type===k)}).join('')}</div>
   ${type?'':wishHTML()}
   <div class="tags">${type?glassTabs([['','All',`href="${link({tag:''})}"`],...tags.map(x=>[x,x,`href="${link({tag:x})}"`])],tag,{label:'Style'}):'<h2>Every tool</h2>'}${dropdown('tsort',sorts,by,'Sort')}</div>
   <div class="cards ${type}"></div>${broughtBar()}`;
  const cards=$('.cards');let io;
  const draw=()=>{const mk=createCard('Create your own','href="#/create"');cards.innerHTML=(type==='photo-presets'?mk:'')+sortTools(l,by,!type&&!tag).map(([t,n])=>card(t,n)).join('')+(type?'':mk);hoverVideos(cards);io?.disconnect();
    if(!matchMedia('(hover:hover)').matches){io=new IntersectionObserver(es=>es.forEach(e=>{const v=$('video',e.target);e.target.classList.toggle('peek',e.isIntersecting);if(v)e.isIntersecting?play(v):v.pause()}),{rootMargin:'-35% 0px -35% 0px'});$$('.mcard',cards).forEach(c=>io.observe(c))}};
  draw();bindWish();onLeave(()=>io?.disconnect());
  $('[data-pick=tsort]').onchange=e=>{by=e.currentTarget.value;history.replaceState(null,'',link({}));lastHash=location.hash;$$('.tags .gtabs a').forEach((a,i)=>a.setAttribute('href',link({tag:i?tags[i-1]:''})));flip(cards,draw)}}
const need1=t=>t.type==='photo-models'?'Camera photos':t.type==='photo-presets'?'One edited photo':t.type==='video-presets'?`${t.ex.in.length} photo${t.ex.in.length>1?'s':''}`:`${t.ex.in.length}+ photos`;
const card=(t,note)=>{const s=toolStats(t.id);return modelCard({href:toolHref(t.id),title:esc(t.name),c:t.ratio<1?'tall':'',creator:esc(t.maker),rate:s.r,count:note||(s.n?`${s.n} post${s.n>1?'s':''}`:''),price:t.credits?`${t.credits} credit${t.credits>1?'s':''}`:'',badge:need1(t),media:`${t.ratio<1?`<img class="ambient" src="${t.ex.poster}" alt="">`:''}${t.video?`<video muted loop playsinline preload="none" poster="${t.ex.poster}" src="${t.ex.out}"></video>`:`<img src="${t.ex.out}" alt="" loading="lazy"><img class="orig" src="${t.ex.in[0]}" alt="" loading="lazy">`}`})};

/* ---------- tool page ---------- */
let carry=null; // a photo the visitor brought, kept when they switch looks
function pageTool(id,q){const t=T[id];if(!t)return go('#/tools');const ty=C.types[t.type],from=q.from&&postById(q.from);document.title=t.name+' · AutoHDR';view.className='toolview '+t.type+(t.type==='video-presets'&&C.slots[id].length>2?' many':'');
  const model=t.type==='photo-models',tour=t.type==='video-templates',clip=t.type==='video-presets',photo=!t.video,W=C.works[id]||C.works['*'],s=toolStats(id);
  const ex=from&&from.kind!=='shoot'&&from.in?{in:from.in,out:from.out,poster:from.poster,tl:from.tl,dur:from.dur}:t.ex,rt=ratio(ex.poster||ex.out);
  const slots=clip?C.slots[id].map((c,i)=>({name:c[0],cue:c[1],ex:t.ex.in[i]})):[];
  const need=clip?slots.length:tour?t.ex.in.length:1;const files=clip?Array(need).fill(null):[];
  const many=n=>['','one photo','two photos','three photos','four photos','five photos'][n];
  const ask=clip?`Add ${many(need)} like ${need>1?'these':'this'}`:tour?`Add your shoot`:model?'Add a photo like this':'Add one photo like this';
  const work=(src,ok,cap)=>`<figure class="${ok?'yes':'no'}"><img src="${src}" alt=""><figcaption>${KI.close}${esc(cap)}</figcaption></figure>`;
  const slotHTML=(x,i)=>slotBox({img:x.ex,n:need>1?i+1:'',label:esc(x.name),cue:esc(x.cue),a:`data-slot="${i}" aria-label="Add ${esc(x.name)}. ${esc(x.cue)}"`});
  const inputs=clip?`<div class="dt-slots slots n${need}">${slots.map(slotHTML).join('')}</div>`
   :tour?`<button type="button" class="dt-upload bulk" data-slot="0"><span class="dt-upload-icon">${KI.upload}</span><span class="tx"><b>${need} or more photos</b><small>Drop the whole shoot</small></span>${badge('Browse Files','dt-browse')}</button><p class="dt-hint">Include these</p><div class="dt-selection shots">${C.shots[id].map(([l,i])=>`<figure class="dt-thumbnail"><img src="${t.ex.in[i]}" alt=""><figcaption>${l}</figcaption></figure>`).join('')}</div>`
   :`<div class="dt-slots slots n1">${slotBox({img:W.good,label:esc(W.cue),cue:model?'One shot, or a bracket of three':'Already edited',a:'data-slot="0"'})}</div>${work(W.bad,false,W.why)}`;
  view.innerHTML=`<div class="bench"><div class="stagecol"><div class="stage${t.video?'':' dt-compare'}" data-fit="${rt<1?'contain':'cover'}" style="--r:${rt}">
     ${t.video?`${rt<1?`<img class="ambient" src="${ex.poster}" alt="">`:''}<video muted loop playsinline autoplay preload="auto" poster="${ex.poster}" src="${ex.out}"></video>${btn(KI.mute,'glass','icon','aria-label="Sound"','snd')}`
     :`${comparison(ex.in[0],ex.out)}`}</div>
     ${t.video&&!tour?`<div class="track">${glassTabs(ex.tl.map((x,i)=>[String(i),need>1?String(x[0]+1):'Play',`tabindex="-1" aria-hidden="true" data-t="${x[1]}" data-n="${x[0]}" style="flex:${(x[2]-x[1]).toFixed(2)}"`]),'0',{progress:true,item:''})}</div>`:tour?inputStrip(ex.in,'tourstrip'):''}</div>
   <aside class="${ASIDE} panel"><header>${from?`<a class="dt-back from" href="${postHref(from.id)}">${face(from.author)}<span>Recreating ${esc(from.author)}’s ${from.kind}</span></a>`:`<a class="dt-back" href="#/tools?type=${t.type}">${KI.right()}All ${ty.label.toLowerCase()}</a>`}
      <div class="h1row"><h1>${esc(t.name)}</h1>${saveBtn(id)}</div><p class="desc">${esc(t.desc)}</p><p class="meta"><a href="${userHref(t.maker)}">By <b>${esc(t.maker)}</b></a>${stars(s.r)}${t.video?`<span>${Math.round(t.ex.dur)}s</span><span>${t.ratio<1?'Vertical':'Widescreen'}</span>`:''}${t.credits?`<span>${t.credits} credit${t.credits>1?'s':''} a photo</span>`:''}</p></header>
      <section class="need"><h2>${ask}</h2>${inputs}</section>
      <div class="go">${btn(ask.replace(/ like.*/,''),'white','big','data-main')}${trace(false)}</div><div class="alt">${btn('Try it with ours','outline','sm','data-sample')}${btn('From Studio','outline','sm','data-studio')}${btn('Record','outline','sm','data-record')}${btn('Download','outline','sm','data-down hidden href="#"')}</div></aside>
   <div class="below">${model?`<section class="looks"><h2>Same photo, every look</h2><div class="strip"></div></section>`:''}
   <section class="made"><header><h2>Made with ${esc(t.name)}</h2>${btn(`View examples ${KI.right()}`,'outline','sm',`href="#/feed?tool=${id}"`,'h-auto gap-3 rounded-full px-5 py-2.5 font-normal')}</header><div class="wall small">${query({tool:id,sort:'loved'}).filter(p=>p.kind!=='shoot').slice(0,8).map(tile).join('')}</div></section></div></div>`;
  const wl=$('.made .wall');if(wl.children.length<4){wl.insertAdjacentHTML('beforeend',createCard('Yours next','href="#" data-yours'));$('[data-yours]').onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'});$('[data-main]').animate([{transform:'none'},{transform:'scale(1.05)'},{transform:'none'}],{duration:500,delay:450})}}
  hoverVideos($('.made'));
  const stage=$('.stage'),main=$('[data-main]'),vid=$('video',stage);let state='idle',result=null;
  // Before/after sweeps on its own until someone takes over
  if(photo){const r=$('input',stage);let touched=false,raf,t0=performance.now();const set=v=>stage.style.setProperty('--x',v+'%');const sweep=n=>{if(touched||!stage.isConnected)return;set(50+38*Math.sin((n-t0)/1500));raf=requestAnimationFrame(sweep)};if(calm.matches)set(50);else raf=requestAnimationFrame(sweep);const take=()=>{touched=true;set(r.value)};r.oninput=take;r.addEventListener('pointerdown',()=>{touched=true});onLeave(()=>cancelAnimationFrame(raf))}
  if(vid){play(vid);const sb=$('.snd',stage);sb.onclick=()=>{vid.muted=!vid.muted;sb.innerHTML=vid.muted?I.mute:I.sound};onLeave(()=>vid.pause());
    if(tour){syncFeeds(vid,{tl:ex.tl},$('.stagecol'));$$('.tourstrip button').forEach(b=>b.onclick=()=>{const x=ex.tl.find(x=>x[0]===+b.dataset.in);if(x){vid.currentTime=x[1]+.02;play(vid)}})}
    const seg=$$('.track button');let raf;const tick=()=>{if(!stage.isConnected)return;const c=vid.currentTime;let on=-1;seg.forEach((b,i)=>{const x=ex.tl[i],f=c<x[1]?0:c>=x[2]?1:(c-x[1])/(x[2]-x[1]),live=f>0&&f<1;$('u',b).style.transform=`scaleX(${f})`;if((b.getAttribute('aria-pressed')==='true')!==live)b.setAttribute('aria-pressed',live);if(live)on=x[0]});if(clip)$$('.slot').forEach((el,i)=>el.classList.toggle('on',i===on));raf=requestAnimationFrame(tick)};if(clip)tick();onLeave(()=>cancelAnimationFrame(raf));
    seg.forEach(b=>b.onclick=()=>{vid.currentTime=+b.dataset.t+.02;play(vid)})}
  // Choosing files
  const urls=[];onLeave(()=>{if(!carry||!urls.includes(carry.url))urls.forEach(u=>{if(u!==carry?.url)URL.revokeObjectURL(u)})});
  const count=()=>files.filter(Boolean).length;
  async function take(list,at=0){const im=[];for(const f of list){if(!/^image\//.test(f.type))continue;const url=URL.createObjectURL(f);urls.push(url);try{const img=await loadImg(url);im.push({url,img,warn:inspect(img,W.need),name:f.name})}catch(e){URL.revokeObjectURL(url)}}
    if(!im.length)return toast('Use a JPG, PNG or WebP photo');place(im,at)}
  async function fromStudio(l){const im=[];for(const a of l){const url=model?a.in[0]:a.out;try{const img=await loadImg(url);im.push({url,img,warn:inspect(img,W.need),name:a.id})}catch(e){}}if(im.length&&stage.isConnected)place(im,Math.max(0,files.findIndex(f=>!f)))}
  function place(im,at){if(state==='busy')return;if(state==='done'){state='idle';$('.chip',stage)?.remove();if(clip&&!files.includes(null))files.fill(null),at=0;if(tour)files.length=0;$('[data-sample]').textContent='Try it with ours';finished(false)}
    if(clip){let i=at;for(const x of im){while(im.length>1&&files[i]&&i<need)i++;if(i>=need)break;files[i++]=x}}else if(tour)files.push(...im);else{files.splice(0,files.length,...im)}after()}
  function sample(){if(clip)slots.forEach((x,i)=>files[i]={url:x.ex,sample:true});else if(tour)files.splice(0,files.length,...t.ex.in.map(u=>({url:u,sample:true})));else files.splice(0,files.length,{url:ex.in[0],sample:true});after()}
  function after(){paint();if(photo&&files[0]){const f=files[Math.floor((files.length-1)/2)];if(model&&!f.sample){carry=f;lookStrip()}run()}}
  function paint(){const n=count();
    const fill=(el,f,ex0,cue)=>{if(f&&!el.classList.contains('full')){el.classList.remove('just');void el.offsetWidth;el.classList.add('just');buzz(6)}el.classList.toggle('full',!!f);$('img',el).src=f?f.url:ex0;$('.mark',el).innerHTML=f?I.check:KI.plus;const w=$('.tx small',el);w.textContent=f?.warn||cue;w.classList.toggle('warn',!!f?.warn)};
    if(clip)$$('.slot').forEach((el,i)=>fill(el,files[i],slots[i].ex,slots[i].cue));
    if(tour){const b=$('.bulk');$('.tx b',b).textContent=n?`${n} of ${need}`:`${need} or more photos`;$('.tx small',b).textContent=n?(n>=need?'Ready':`${need-n} to go`):'Drop the whole shoot';b.style.setProperty('--p',Math.min(1,n/need));$$('.shots figure').forEach(f=>f.classList.toggle('full',n>=need))}
    if(photo&&files[0])fill($('.slot'),files[0],'',model?'One shot, or a bracket of three':'Already edited');
    const ready=n>=need;if(clip&&need>1)$('.need h2').textContent=n>1?'Wrong spot? Tap to move it.':ask;main.textContent=ready?ty.verb:n?(clip?`Add ${slots[files.findIndex(f=>!f)].name.toLowerCase()}`:`Add ${need-n} more`):ask.replace(/ like.*/,'');$('.go .trace').classList.toggle(TB('active'),ready);$('[data-sample]').hidden=n>0&&!files.every(f=>f?.sample)&&ready}
  let target=0;const pickFor=i=>{target=i;const p=$('#picker');p.multiple=!(clip&&files.some(Boolean))||tour;p.value='';p.onchange=()=>take(p.files,target);p.click()};
  $$('[data-slot]').forEach(b=>{b.onclick=()=>{const i=+b.dataset.slot;if(!clip||need<2||!files[i]||state==='busy')return pickFor(i);const to=slots.map((x,j)=>j).filter(j=>j!==i);openMenu(b,['Choose another photo',...to.map(j=>`Move to ${j+1}`)],-1,k=>{if(!k)return pickFor(i);swap(i,to[k-1])},'Photo '+(i+1))};
    if(clip){b.draggable=true;b.addEventListener('dragstart',e=>{if(!files[+b.dataset.slot])return e.preventDefault();e.dataTransfer.setData('text/slot',b.dataset.slot)})}
    b.addEventListener('dragover',e=>{e.preventDefault();b.classList.add('over')});b.addEventListener('dragleave',()=>b.classList.remove('over'));b.addEventListener('drop',e=>{e.preventDefault();e.stopPropagation();document.body.classList.remove('dropping');b.classList.remove('over');const i=+b.dataset.slot,j=e.dataTransfer.getData('text/slot');if(j!==''&&clip){swap(+j,i)}else take(e.dataTransfer.files,i)})});
  // Two photos trade places: each glides to the other's spot
  function swap(i,j){const el=$$('.slot'),a=el[i].getBoundingClientRect(),b=el[j].getBoundingClientRect();if(state==='done'){state='idle';$('.chip',stage)?.remove();$('[data-sample]').textContent='Try it with ours';finished(false)}[files[i],files[j]]=[files[j],files[i]];$$('.slot.just').forEach(x=>x.classList.remove('just'));paint();buzz([6,30,6]);
    if(!calm.matches)[[el[j],a,b],[el[i],b,a]].forEach(([x,f,g])=>x.animate([{transform:`translate(${f.left-g.left}px,${f.top-g.top}px) scale(1.04)`,zIndex:5},{transform:'none',zIndex:5}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'}))}
  const dz={dragover:e=>{e.preventDefault();if([...e.dataTransfer.types].includes('Files'))document.body.classList.add('dropping')},dragleave:e=>{if(!e.relatedTarget)document.body.classList.remove('dropping')},drop:e=>{e.preventDefault();document.body.classList.remove('dropping');if(e.dataTransfer.files.length)take(e.dataTransfer.files)}};for(const k in dz)addEventListener(k,dz[k]);onLeave(()=>{for(const k in dz)removeEventListener(k,dz[k])});
  main.onclick=()=>{if(state==='done')return publish(result);if(state==='busy')return;if(count()>=need)return run();pickFor(clip?files.findIndex(f=>!f):0)};
  $('[data-sample]').onclick=()=>{if(state==='done'){carry=null;return routeNow()}sample()};
  $('[data-record]').onclick=()=>record(t,slots);
  $('[data-studio]').onclick=()=>{photoSheet({title:'From Studio',max:clip?(need-count()||need):tour?99:1,done:fromStudio})};
  if(brought){const l=brought.slice(0,clip?need:tour?99:1);brought=null;fromStudio(l)}
  async function run(){if(state==='busy')return;state='busy';main.disabled=true;main.innerHTML='<span class="bits" aria-label="Working"></span>';$('.toolview')?.scrollIntoView?.();if(phone.matches)scrollTo({top:0,behavior:'smooth'});
    const f=files[Math.floor((files.length-1)/2)]||files[0];const own=files.some(x=>!x.sample);let src=await loadImg(f.url),out,live=false;
    if((model||t.adj)&&own){out=t.adj?edit(src,t.base,t.adj):applyLook(src,id);live=true}else out=await loadImg(ex.poster||ex.out);
    if(vid)vid.pause();await reveal(stage,src,out,t.video?3000:2600);if(!stage.isConnected)return;
    if(photo){const bu=f.url,au=live?out.toDataURL('image/jpeg',.88):ex.out;if(live){$('.b',stage).src=bu;$('.aftimg',stage).src=au;stage.style.setProperty('--r',src.naturalWidth/src.naturalHeight)}result={tool:id,out:au,in:[live?bu:ex.in[0]],live,ratio:live?src.naturalWidth/src.naturalHeight:rt,asset:live?null:(from?.asset||t.ex.id),from:from?.id}}
    else{vid.currentTime=0;play(vid);result={tool:id,out:ex.out,poster:ex.poster,in:ex.in,tl:ex.tl,dur:ex.dur,ratio:rt,asset:from?.asset||t.ex.id,from:from?.id}}
    $('.chip',stage)?.remove();stage.insertAdjacentHTML('beforeend',pillBlue(live?'Instant preview':own?'Demo result':'Done','chip'));
    state='done';main.disabled=false;main.textContent='Share it';const again=$('[data-sample]');again.hidden=false;again.textContent='Start over';const d=$('[data-down]');d.href=result.out;d.download=`${t.name}.${t.video?'mp4':'jpg'}`;finished(true)}
  function finished(on){$('[data-down]').hidden=!on;$('[data-studio]').hidden=on;$('[data-record]').hidden=on}
  function lookStrip(){const st=$('.strip');if(!st)return;const base=carry?carry.url:t.ex.in[0];st.innerHTML=K.tools.filter(x=>x.type==='photo-models').map(x=>`<a href="${toolHref(x.id)}" ${x.id===id?'aria-current="true"':''} data-look="${x.id}" class="${CB('categoryCard')} kcat"><canvas></canvas>${x.id===id?trace(true):''}<span><b>${esc(x.name)}</b><small>${esc(x.maker)}</small></span></a>`).join('');
    loadImg(base).then(async im=>{for(const a of $$('[data-look]',st)){if(!a.isConnected)return;const c=applyLook(im,a.dataset.look,420),d=$('canvas',a);d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);a.classList.add('ok');await new Promise(r=>setTimeout(r))}})}
  if(model){lookStrip();if(carry){files.push(carry);paint();run()}}
}

/* Clean, vertical, sound-off layout for creators filming themselves over the tool */
function record(t,slots){const W=C.works[t.id]||C.works['*'],ins=t.video?t.ex.in.slice(0,6):[t.ex.in[0]];const s=sheet(`<div class="recframe"><div class="rtop" style="--r:${t.ratio}">${t.video?`${t.ratio<1?`<img class="ambient" src="${t.ex.poster}" alt="">`:''}<video muted loop playsinline autoplay src="${t.ex.out}" poster="${t.ex.poster}"></video>`:`<img src="${t.ex.in[0]}" alt=""><img class="wipe" src="${t.ex.out}" alt="">`}</div><h2>${esc(t.name)}</h2>${inputStrip(ins,'rins')}${btn(slots.length>1?`Add ${slots.length} photos`:'Add your photo','white','default','data-close')}<div class="you">${I.camera}<span>You go here</span></div></div>${closeBtn}`,'rec');const v=$('video',s);if(v){play(v);syncFeeds(v,{tl:t.ex.tl},s)}setTimeout(()=>$('.you',s)?.classList.add('fade'),2600)}

/* ---------- publishing ---------- */
function levelUp(from,to){const lv=C.levels[to];const s=sheet(`<video muted playsinline src="brand/hero.mp4" poster="${from?`brand/level-${from}.jpg`:''}"></video><div class="lvtext"><h2>${lv.name}</h2><p>${to===1?'Your house just broke ground.':'Your house is growing.'}</p>${btn('Keep building','white','default','data-close')}</div>`,'level');
  const v=$('video',s),a=C.levels[from].film,b=lv.film;v.onloadedmetadata=()=>{v.currentTime=a;v.playbackRate=.8;play(v)};const w=setInterval(()=>{if(!v.isConnected)return clearInterval(w);if(v.currentTime>=b){v.pause();clearInterval(w);s.classList.add('ready')}},40);setTimeout(()=>s.classList.add('ready'),5200)}
function publish(r,preset){const t=T[r.tool];const s=sheet(`${closeBtn}<div class="pub"><div class="pv" style="--r:${r.ratio}">${r.poster?`<video muted loop autoplay playsinline poster="${r.poster}" src="${r.out}"></video>`:`<img src="${r.out}" alt="Your result">`}</div><form><label>Give it a name${field(`name="n" maxlength="40" placeholder="Sunset on Cedar Lane" autocomplete="off" value="${esc(preset||'')}"`)}</label><label>Shot by${field(`name="by" maxlength="30" placeholder="Your name" autocomplete="name" value="${esc(S.name||'')}"`)}</label><p class="credit">Made with <b>${esc(t.name)}</b> by <b>${esc(t.maker)}</b></p>${btn('Post to the feed','white','big','type="submit"')}</form></div>`,'publish');
  $('form',s).onsubmit=e=>{e.preventDefault();S.name=e.target.by.value.trim();const name=e.target.n.value.trim()||'Untitled';const before=levelOf(S.points);const p={id:'me-'+Date.now().toString(36),mine:true,author:'You',kind:r.poster?'video':r.assets?'shoot':'photo',title:name,tool:r.tool,out:r.out,poster:r.poster,in:r.in,tl:r.tl,dur:r.dur,ratio:r.ratio,asset:r.asset,from:r.from,at:Date.now(),likes:0,assets:r.assets,photos:r.photos};
    if(p.in&&String(p.in[0]).startsWith('blob:'))p.in=[shrink(r.in[0])||p.out];
    const from=$('.pv',s)?.getBoundingClientRect(),was=S.points;POSTS.unshift(p);S.posts.unshift(p);S.points+=50;store.save();const after=levelOf(S.points);closeSheet();location.hash==='#/feed'?route():location.hash='#/feed';opened=true;chrome('feed');$('.mine b').textContent=nf(was);setTimeout(()=>fly(50,$('.reel')||$('.gridview'),was),250);
    if(after>before)setTimeout(()=>levelUp(before,after),1500);else toast(p.kind==='photo'?'Posted. It’s up next in Face-off.':'Posted to the feed.')}}
function shrink(u){try{const im=$$('img').find(i=>i.src===u&&i.naturalWidth);if(!im)return;const k=Math.min(1,1000/im.naturalWidth),c=document.createElement('canvas');c.width=im.naturalWidth*k;c.height=im.naturalHeight*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.8)}catch(e){}}

function shareWork(){const demo=shootById['shoot-12'],as=[...demo.assets.map(i=>K.assets[i]).filter(a=>!a.poster),K.assets['p14-001'],K.assets['p11-001'],{...T['golden-penthouse'].ex,tool:'golden-penthouse',id:T['golden-penthouse'].ex.id}].filter(Boolean);const pick=new Set();
  const s=sheet(`${closeBtn}<h2>Pick your best</h2><div class="picks">${as.map((a,i)=>`<button type="button" class="${CB('categoryCard')}" data-p="${i}" aria-pressed="false" aria-label="${a.poster?'Video':'Photo'} ${i+1}"><img src="${a.poster||a.out}" alt="">${a.poster?`<b class="kind">${I.film}</b>`:''}<i class="dt-slot-close mark grad-border grad-white-5 before:opacity-50">${I.check}</i></button>`).join('')}</div><div class="pfoot">${btn('Whole shoot','glass','default','data-all')}${btn('Pick one','white','default','data-next disabled')}</div><p class="fine">Sample shoot. Or <a href="#/tools" data-close>edit your own</a>.</p>`,'shareup');
  const nx=$('[data-next]',s),paint=()=>{$$('[data-p]',s).forEach(b=>b.setAttribute('aria-pressed',pick.has(+b.dataset.p)));const n=pick.size;nx.disabled=!n;const one=n===1&&as[[...pick][0]];nx.textContent=!n?'Pick one':one?`Share ${one.poster?'video':'photo'}`:n===as.length?'Share whole shoot':`Share ${n} together`;$('[data-all]',s).textContent=n===as.length?'Clear':'Whole shoot'};
  s.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){const i=+b.dataset.p;pick.has(i)?pick.delete(i):pick.add(i);paint()}if(e.target.closest('[data-all]')){pick.size===as.length?pick.clear():as.forEach((_,i)=>pick.add(i));paint()}
    if(e.target.closest('[data-next]')&&pick.size){const l=[...pick].sort((a,b)=>a-b).map(i=>as[i]);if(l.length===1){const a=l[0];publish({tool:a.tool,out:a.out,poster:a.poster,in:a.in,tl:a.tl,dur:a.dur,ratio:ratio(a.poster||a.out),asset:a.id})}else{const ph=l.filter(a=>!a.poster);if(!ph.length)return;publish({tool:ph[0].tool,out:ph[0].out,in:ph[0].in,ratio:ratio(ph[0].out),assets:l,photos:ph})}}})}

const ownUpload=p=>p.mine&&String(p.out).startsWith('data:');
const linkFor=p=>{const b=location.href.split('#')[0];if(!p.mine)return b+postHref(p.id);if(ownUpload(p))return b+toolHref(p.tool);const q=new URLSearchParams({n:p.title,t:p.tool});if(S.name)q.set('by',S.name);p.kind==='shoot'?q.set('s',p.assets.map(x=>x.id).join('.')):q.set('a',p.asset);return b+'#/post/shared?'+q};
function sharePost(p){const url=linkFor(p),t=T[p.tool];const s=sheet(`${closeBtn}<div class="sharecard" style="--r:${p.kind==='shoot'?1.5:p.ratio}"><img src="${p.poster||p.out}" alt=""><div><img src="brand/autohdr.svg" alt="" width="22" height="22"><span><b>${esc(p.title)}</b><i>${p.mine?'Beat this with':'Made with'} ${esc(t.name)}</i></span></div></div><div class="copy">${field(`readonly value="${esc(url)}" aria-label="Link"`)}${btn('Copy link','white','md','data-copy')}</div>${ownUpload(p)?'<p class="fine">In this prototype your own upload stays on this device. The link opens the tool.</p>':''}${navigator.share?btn(KI.share+'Send to a friend','glass','md','data-native'):''}`,'share');
  $('[data-copy]',s).onclick=async e=>{const i=$('input',s);try{await navigator.clipboard.writeText(url)}catch(_){i.select();document.execCommand('copy')}e.target.textContent='Copied'};const n=$('[data-native]',s);if(n)n.onclick=()=>navigator.share({title:p.title,text:`${p.title}, made with ${t.name}`,url}).catch(()=>{})}

/* ---------- post ---------- */
function pagePost(id,q){let p=postById(id);
  if(id==='shared'){const by=(q.by||'A friend').slice(0,30),title=(q.n||'Untitled').slice(0,40),as=(q.s||'').split('.').map(x=>K.assets[x]).filter(Boolean),t=T[q.t]||T[K.assets[q.a]?.tool]||T[as[0]?.tool],a=K.assets[q.a]||(t&&t.ex);
    POSTS=POSTS.filter(x=>x.id!=='shared');p=null;const base={id:'shared',shared:true,author:by,title,likes:0,rating:0,at:NOW};
    if(as.length>1&&t){const ph=as.filter(x=>!x.poster);if(ph.length)p={...base,kind:'shoot',tool:t.id,assets:as,photos:ph,out:ph[0].out,in:ph[0].in,ratio:ratio(ph[0].out)}}
    else if(t&&a)p={...base,kind:a.poster?'video':'photo',tool:t.id,out:a.out,poster:a.poster,in:a.in,tl:a.tl,dur:a.dur,ratio:ratio(a.poster||a.out),asset:a.id};
    if(p)POSTS.push(p)}
  if(!p){view.className='';view.innerHTML=emptyBox('That post has moved.','',btn('See the feed','white','md','href="#/feed"'));return}
  const t=T[p.tool],shoot=p.kind==='shoot',orig=p.from&&postById(p.from);document.title=`${p.title} by ${p.author} · AutoHDR`;view.className='postview'+(shoot?' isshoot':'');
  const mine=S.stars[p.id]||0;const usedTools=shoot?[...new Set(p.assets.map(a=>a.tool))]:[p.tool];
  const n=p.in?.length||0;
  view.innerHTML=`<div class="bench"><div class="stagecol">${shoot?`<div class="gallery">${p.assets.map(a=>a.poster?`<figure style="--r:${ratio(a.poster)}"><video controls muted playsinline preload="none" poster="${a.poster}" src="${a.out}"></video></figure>`:`<figure style="--r:${ratio(a.out)}" class="hold"><img src="${a.out}" alt="" loading="lazy"><img class="before" data-src="${a.in[0]}" alt="">${icb(I.split,'data-hold aria-label="Hold to see the original"')}</figure>`).join('')}</div>`
    :`<div class="stage${p.poster?'':' dt-compare'}" data-fit="${p.ratio<1?'contain':'cover'}" style="--r:${p.ratio}">${p.poster?`${p.ratio<1?`<img class="ambient" src="${p.poster}" alt="">`:''}<video controls muted loop autoplay playsinline poster="${p.poster}" src="${p.out}"></video>`:`${comparison(p.in[0],p.out,12)}<div class="duo" hidden><img src="${p.in[0]}" alt="Before"><img src="${p.out}" alt="After"></div>`}</div>${p.poster?'':`<div class="viewas">${pick3('va',[['','Slide'],['1','Side by side']],'','How to compare')}</div>`}`}
    ${!shoot&&p.poster?`<div class="made-from"><h2>Made from ${n===1?'one photo':n+' photos'}</h2>${inputStrip(p.in,'bigstrip')}</div>`:''}</div>
   <aside class="${ASIDE} panel"><header><div class="whorow"><a class="who" href="${p.shared?'#/feed':userHref(p.author)}">${face(p.author)}<span><b>${esc(p.author)}</b><i>${p.shared?'sent you this':C.levels[personLevel(p.author)].name}</i></span></a>${p.shared?'':followBtn(p.author)}</div><h1>${esc(p.title)}</h1>
     ${orig?`<a class="from" href="${postHref(orig.id)}">${face(orig.author)}<span>Inspired by ${esc(orig.author)}</span></a>`:''}</header>
     <div class="acts"><div class="${OF('socialButtons')}">${likeBtn(p)}${social(KI.share,'Share',`data-share="${p.id}" aria-label="Share"`)}</div>${p.mine?'':rateRow(mine,p.rating?p.rating.toFixed(1):'Rate it')}</div>
     <section class="with">${usedTools.slice(0,6).map(x=>`<a class="${FRAME} ${ACTIVE} withtool" href="${toolHref(x,shoot?'':'?from='+p.id)}"><img src="${T[x].ex.poster||T[x].ex.out}" alt=""><span><b>${esc(T[x].name)}</b><i>by ${esc(T[x].maker)}</i></span>${I.next}</a>`).join('')}</section>
     <div class="go">${btn('Recreate','white','big',`href="${toolHref(p.tool,shoot?'':'?from='+p.id)}"`)}</div>${p.mine?btn('Take it down','outline','sm','data-takedown'):''}</aside></div>
   ${takesHTML(p)}<section class="made"><header><h2>More made with ${esc(t.name)}</h2>${btn(`View examples ${KI.right()}`,'outline','sm',`href="#/feed?tool=${t.id}"`,'h-auto gap-3 rounded-full px-5 py-2.5 font-normal')}</header><div class="wall small">${query({tool:t.id,sort:'loved'}).filter(x=>x.id!==p.id&&x.kind!=='shoot'&&x.id!=='shared').slice(0,8).map(tile).join('')}</div></section>`;
  onP3((k,v)=>$('.duo').hidden=!v);const td=$('[data-takedown]');if(td)td.onclick=()=>{const i=S.posts.indexOf(p),j=POSTS.indexOf(p);if(i>=0)S.posts.splice(i,1);POSTS.splice(j,1);store.save();location.hash='#/u/You';undoBar(`${p.title} taken down`,()=>{if(i>=0)S.posts.splice(i,0,p);POSTS.splice(j,0,p)})};
  hoverVideos($('.made'));const st=$('.stage'),r=st&&$('input',st);if(r){const set=()=>st.style.setProperty('--x',r.value+'%');r.oninput=set;set()}
  const v=$('.stage video');if(v){syncFeeds(v,p,view);$$('.strip-in [data-in]').forEach(i=>i.onclick=()=>{const s=p.tl?.find(x=>x[0]===+i.dataset.in);if(s){v.currentTime=s[1]+.02;play(v)}})}
  $$('.hold').forEach(f=>bindHold($('[data-hold]',f),f,f));
  $$('[data-star]').forEach(b=>b.onclick=()=>{S.stars[p.id]=+b.dataset.star;store.save();$$('[data-star]').forEach(x=>{x.classList.toggle(OF('ratedStar'),+x.dataset.star<=+b.dataset.star);x.setAttribute('aria-pressed',x===b)});toast('Rated')})}

/* ---------- leaderboard ---------- */
const PRIZE={week:'This week’s winner opens the AutoHDR homepage',month:'This month’s winner opens the AutoHDR homepage',all:'The all-time greats'};
function ends(w){const d=new Date();let e;if(w==='week'){e=new Date(d);e.setDate(d.getDate()+((7-d.getDay())%7||7));}else e=new Date(d.getFullYear(),d.getMonth()+1,1);e.setHours(0,0,0,0);const h=(e-d)/36e5;return h>48?Math.ceil(h/24)+' days left':Math.ceil(h)+' hours left'}
function pageLeaders(q){const w=q.time||'week',who=q.who||'people';document.title='Leaderboard · AutoHDR';view.className='leaders';
  let rows;if(who==='photos'){rows=POSTS.filter(p=>!p.mine&&!p.byMaker&&p.kind==='photo'&&within(p,w)).sort((a,b)=>pts(b)-pts(a)).map((p,i)=>({rank:i+1,name:p.author,points:pts(p),best:p,posts:[p],photo:true}))}else rows=rank(who,w).filter(r=>r.name!=='AutoHDR').map((r,i)=>({...r,rank:i+1})); // the house brand never competes with creators
  const prev=who!=='photos'&&w!=='all'?Object.fromEntries(rank(who,w,1).map(r=>[r.name,r.rank])):{};
  const usedBest=new Set();rows.slice(0,3).forEach(r=>{if(!r.photo){r.best=r.posts.find(p=>p.kind!=='shoot'&&p.ratio>1&&!usedBest.has(p.asset))||r.best;usedBest.add(r.best.asset)}});
  const href=r=>r.photo?postHref(r.best.id):who==='makers'&&Object.keys(r.tools).length===1?toolHref(Object.keys(r.tools)[0]):userHref(r.name);
  const delta=r=>{const o=prev[r.name];if(w==='all'||r.photo)return '';if(!o)return '<i class="d new">New</i>';const d=o-r.rank;return d?`<i class="d ${d>0?'up':'down'}">${d>0?'▲':'▼'}${Math.abs(d)}</i>`:'<i class="d">–</i>'};
  const pod=r=>`<a class="${CB('categoryCard')} pod p${r.rank}" href="${href(r)}">${r.rank===1?trace(true):''}<img src="${r.best.poster||r.best.out}" alt=""><span class="num">${r.rank}</span><span class="nm">${face(r.name)}<span><b>${esc(r.name)}</b><i>${r.photo?esc(r.best.title):nf(r.points)+' pts'}</i></span></span></a>`;
  const tail=rows.slice(3,20),cut=tail.at(-1)||rows.at(-1),need=cut?Math.max(1,cut.points-S.points+1):0;
  const seg=(o,cur,mk)=>glassTabs(o.map(([k,l])=>[k,l,`href="#/leaders${mk(k)}"`]),cur);const qs=(a,b)=>'?'+new URLSearchParams({who:a,time:b});
  view.innerHTML=`${intro({week:'This week’s best',month:'This month’s best',all:'Best of all time'}[w],w==='all'?'':ends(w),PRIZE[w])}<header class="lhead">${seg([['people','Photographers'],['makers','Tool makers'],['photos','Photos']],who,k=>qs(k,w))}${seg([['week','Week'],['month','Month'],['all','All time']],w,k=>qs(who,k))}</header>
   <div class="podium">${rows.slice(0,3).map(pod).join('')}</div>
   <ol class="rows" start="4">${tail.map(r=>`<li><a href="${href(r)}" class="${rowClass(0)}"><span class="num">${r.rank}</span>${delta(r)}${face(r.name)}<span class="nm"><b>${esc(r.name)}</b><i>${who==='makers'?esc(Object.keys(r.tools).slice(0,2).map(k=>T[k].name).join(', ')):r.photo?esc(r.best.title):C.levels[personLevel(r.name)].name}</i></span><span class="mini">${r.posts.filter(p=>p.kind!=='shoot').slice(0,r.photo?1:3).map(p=>`<img src="${p.poster||p.out}" alt="" loading="lazy">`).join('')}</span><b class="pts">${nf(r.points)}</b></a></li>`).join('')}</ol>
   ${who==='people'?`<a class="${GLASS} yourow" href="#/u/You">${face('You')}<span class="nm"><b>You</b><i>${S.points?`${nf(need)} points to the board`:'Post once to get on the board'}</i></span><b class="pts">${nf(S.points)}</b></a>`:''}<p class="fine">Names, ratings and points are sample data.</p>`}

/* ---------- a photographer's house ---------- */
function pageUser(name){const me=name==='You',r=me?{points:S.points}:lifetime[name]||makersAll[name];if(!r)return go('#/leaders');document.title=(me?'Your house':name)+' · AutoHDR';view.className='houseview';
  const lv=levelOf(r.points),L=C.levels[lv],N=C.levels[lv+1],prog=N?(r.points-L.at)/(N.at-L.at):1,film=L.film+(N?(N.film-L.film)*prog*.85:0);
  const work=POSTS.filter(p=>p.author===name).sort((a,b)=>(lead(b.asset)-lead(a.asset))||pts(b)-pts(a)),tr=me?[]:trophies(name),tl=K.tools.filter(t=>t.maker===name);
  const rk=!me&&lifetime[name]?.rank;
  const next=me?[[S.posts.length?1:0,'Post a photo','data-share-work',50],[S.duel.n>=ROUNDS,'Finish today’s Face-off','href="#/faceoff"',50],[S.posts.some(p=>p.from),'Recreate someone’s shot','href="#/feed"',50]]:[];
  view.innerHTML=`<section class="house${me?' own':''}"><video muted playsinline preload="auto" src="brand/hero.mp4" ${lv?`poster="brand/level-${lv}.jpg"`:''}></video><div class="shade"></div><div class="hinfo"><h1 class="${CB('introTitle')}">${me?'Your house':esc(name)}</h1><p class="lvl">${me&&!S.points?'Every like, win and recreate builds it.':`${L.name}${rk?` · #${rk} all time`:''}`}</p>${me?'':`<div class="pair">${followBtn(name,'white','sm')}${btn(KI.share+'Share','glass','sm',`data-cp="${esc(location.href.split('#')[0]+userHref(name))}"`)}</div>`}
     <div class="steps">${glassTabs(C.levels.map((l,i)=>[String(i),l.name,`data-lv="${i}"`]),String(lv),{progress:true,label:`Level ${lv+1} of ${C.levels.length}, ${L.name}. Preview any level`})}</div></div></section>
   ${me?`<section class="next"><h2>Build tonight</h2>${next.map(([d,l,a,n])=>`<${a.startsWith('href')?'a':'button'} class="${FRAME} ${ACTIVE} todo${d?' done':''}" ${a}>${d?I.check:KI.plus}<span>${l}</span>${pillBlue('+'+n,'min-w-0!')}</${a.startsWith('href')?'a':'button'}>`).join('')}${S.streak?`<p>${pillBlue(`${S.streak} day${S.streak>1?'s':''} in a row`,'w-fit')}</p>`:''}</section>`:''}
   ${me?roomsHTML()+streetHTML():''}${badgesHTML(name)}
   ${tr.length?`<section class="wins"><h2>Wins</h2><div>${tr.slice(0,8).map(x=>modelCard({href:postHref(x.post.id),title:x.label,price:x.when,media:`<img src="${x.post.poster||x.post.out}" alt="">`})).join('')}</div></section>`:''}
   ${tl.length?`<section class="wins tl"><h2>${me?'Your tools':`Tools by ${esc(name)}`}</h2><div>${tl.map(t=>card(t)).join('')}</div></section>`:''}
   ${work.length?`<section class="made"><header><h2>${me?'Your work':'Work'}</h2>${me?`<div class="tally">${pill(`${work.length} post${work.length>1?'s':''}`)}${pill(`${work.reduce((n,p)=>n+likesOf(p),0)} likes`)}${pill(`${POSTS.filter(x=>x.from&&work.some(p=>p.id===x.from)).length} recreated`)}</div>`:''}${me&&work.length>1?dropdown('mysort',[['','Best first'],['new','Newest'],['liked','Most liked']],'','Sort your work'):''}</header><div class="wall">${work.slice(0,24).map(tile).join('')}</div></section>`:''}`;const ms=$('[data-pick=mysort]');if(ms)ms.onchange=()=>{const l=work.slice();if(ms.value)l.sort(ms.value==='new'?(a,b)=>b.at-a.at:(a,b)=>likesOf(b)-likesOf(a));const w=$('.made .wall');flip(w,()=>w.innerHTML=l.slice(0,24).map(tile).join(''),'.tile');hoverVideos(w)};
  hoverVideos(view);const v=$('.house video');let stop=film;v.onloadedmetadata=()=>{if(calm.matches){v.currentTime=film;return}v.currentTime=Math.max(.6,film-2.2);v.playbackRate=.9;play(v)};const w=setInterval(()=>{if(v.currentTime>=stop){v.pause();clearInterval(w)}},40);onLeave(()=>clearInterval(w));const u=$('.steps [aria-pressed=true] u');if(u)u.style.transform=`scaleX(${prog})`;
  // Tap any level to watch the house grow (or come apart) to that point
  let raf;onLeave(()=>cancelAnimationFrame(raf));const p0=$('.lvl').textContent;$$('[data-lv]').forEach(b=>b.onclick=()=>{const i=+b.dataset.lv,l=C.levels[i],to=i===lv?film:Math.min(l.film,(v.duration||99)-.05),from=v.currentTime;clearInterval(w);v.pause();setTab(b.closest('.gtabs'),b);$('.lvl').textContent=i===lv?p0:`${l.name} at ${nf(l.at)} points`;buzz(6);cancelAnimationFrame(raf);if(calm.matches){v.currentTime=to;return}const t0=performance.now(),ms=700+Math.abs(to-from)*180;(function f(n){const t=Math.min(1,(n-t0)/ms),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;if(!v.seeking||t===1)v.currentTime=from+(to-from)*e;if(t<1)raf=requestAnimationFrame(f)})(t0)})}

/* ---------- router ---------- */
const go=h=>{location.replace(h)};const pos={};let lastHash='';
function route(){morph(routeNow)}
function routeNow(){const h=location.hash||'#/feed';if(lastHash)pos[lastHash]=scrollY;const same=lastHash.split('?')[0]===h.split('?')[0];cleanup.forEach(f=>{try{f()}catch(e){console.error(e)}});cleanup=[];if(layer.innerHTML)closeSheet();
  const [path,qs]=h.slice(2).split('?'),q=Object.fromEntries(new URLSearchParams(qs||'')),[a,...rest]=path.split('/'),id=decodeURIComponent(rest.join('/')||'');
  const R={feed:()=>pageFeed(q),tools:()=>pageTools(q),tool:()=>pageTool(id,q),faceoff:pageFaceoff,leaders:()=>pageLeaders(q),post:()=>pagePost(id,q),u:()=>pageUser(id),studio:()=>pageStudio(q),shoot:()=>pageShoot(id),saved:pageSaved,create:()=>pageCreate(q),automations:pageAutomations,ai:pageAI,pricing:pagePricing,settings:()=>pageSettings(id),help:pageHelp};
  document.body.dataset.route=a in R?a:'feed';chrome({tool:'tools',post:'feed'}[a]||a);(R[a]||R.feed)();enterRoom(a);
  const back=pos[h];if(!(same&&(a==='tools'||a==='leaders')))scrollTo(0,back&&nav==='pop'?back:0);nav='pop';lastHash=h;if(document.activeElement===document.body)view.focus({preventScroll:true})}
let nav='pop';document.addEventListener('click',e=>{if(e.target.closest('a[href^="#/"]'))nav='push'},true);
history.scrollRestoration='manual';addEventListener('hashchange',route);route();
