// Choosing a tool: wishes (quick starts), sorting, and bringing photos over from Studio.

/* Cards glide to their new places instead of blinking */
function flip(box,draw,sel='.mcard'){const key=e=>e.dataset.k||$('a',e)?.getAttribute('href')||e.getAttribute('href'),was={};$$(sel,box).forEach(e=>was[key(e)]=e.getBoundingClientRect());draw();if(calm.matches)return;
  $$(sel,box).forEach((e,i)=>{const a=was[key(e)],b=e.getBoundingClientRect();if(a){const x=a.left-b.left,y=a.top-b.top;if((x||y)&&(b.top<innerHeight+200||a.top<innerHeight))e.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)',delay:Math.min(i,8)*14,fill:'backwards'})}else e.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})})}

/* ---------- wishes: say what you want, watch a house become it ---------- */
const WISH=[['Twilight','melt-blue-hour'],['Pink sky','pink-silk'],['Golden','golden-edge'],['Sunbeam','skyfall'],['People','nantucket-summer-hosting'],['Black & white','noir-echo'],['A quick clip','pool-pullback-and-whip'],['A full tour','the-one']];
const wishHTML=()=>`<section class="wish" aria-label="Quick start"><div class="wishpic" data-fit="cover"><img alt=""></div><div class="shade"></div><div class="wishfoot"><h2>Make it</h2>${glassTabs(WISH.map(([l],i)=>[String(i),l,`data-wish="${i}"`]),'0',{label:'Make it'})}${btn('','white','default',`href="${toolHref(WISH[0][1])}"`,'wishgo')}</div></section>`;
function bindWish(){const el=$('.wish');if(!el)return;const pic=$('.wishpic',el),im=$('img',pic),go=$('.wishgo',el);let at=-1,run=0,seen=false,touched=false,timer;
  async function show(i){at=i;const my=++run,t=T[WISH[i][1]],before=t.ex.in[0],after=t.ex.poster||t.ex.out;clearTimeout(timer);const b=$(`[data-wish="${i}"]`,el);setTab(b.closest('.gtabs'),b);const bar=b.closest('.gtabs');bar.scrollTo({left:b.offsetLeft-bar.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});
    go.href=toolHref(t.id);go.innerHTML=`<span>Use ${esc(t.name)}</span>`;let A,B;try{[A,B]=await Promise.all([loadImg(before),loadImg(after)])}catch(e){return}if(my!==run||!el.isConnected)return;
    $$('canvas,video',pic).forEach(x=>x.remove());im.src=before;im.alt=`${t.name}: ${t.desc}`;await new Promise(r=>setTimeout(r,650));if(my!==run||!el.isConnected)return;
    const done=reveal(pic,A,B,1500);im.src=after;await done;if(my!==run||!el.isConnected)return;
    if(t.video){const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.poster=after;v.src=t.ex.out;pic.append(v);play(v)}
    if(!touched&&!calm.matches)timer=setTimeout(next,t.video?6500:3800)}
  const next=()=>{if(!el.isConnected||touched)return;if(!seen||document.hidden||layer.innerHTML)return void(timer=setTimeout(next,1500));show((at+1)%WISH.length)};
  $$('[data-wish]',el).forEach(b=>b.onclick=()=>{touched=true;buzz(6);show(+b.dataset.wish)});
  const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;const v=$('video',pic);if(v)seen?play(v):v.pause();if(seen&&at<0)show(0)},{threshold:.35});io.observe(el);onLeave(()=>{run++;clearTimeout(timer);io.disconnect()})}

/* ---------- sorting ---------- */
const TSORT={'':'Our picks',hot:'Hot this week',top:'Top rated',used:'Just used',short:'Shortest',few:'Fewest photos'};
const PICKS=['pink-silk','courtyard-sunrise-and-coastal-rush-montage','melt-blue-hour','skyfall','exterior-lights-out-and-interior-reveal','noir-echo','golden-penthouse','luxe','pool-terrace-lifestyle'];
const usesOf=id=>POSTS.filter(p=>p.tool===id&&!p.byMaker&&p.kind!=='shoot');
function sortTools(l,by,picks){const r=t=>toolStats(t.id).r,week=t=>usesOf(t.id).filter(p=>within(p,'week')),last=t=>Math.max(0,...usesOf(t.id).map(p=>p.at)),pi=t=>{const i=PICKS.indexOf(t.id);return i<0?99:i};
  const S_={hot:t=>week(t).reduce((n,p)=>n+pts(p),0),top:r,used:last,short:t=>t.video?-t.ex.dur:-1e4,few:t=>-t.ex.in.length};
  const f=S_[by]||(picks?t=>-pi(t):r);l=l.slice().sort((a,b)=>f(b)-f(a)||r(b)-r(a));
  const note={hot:t=>`${week(t).length} this week`,used:t=>last(t)?ago(last(t))==='now'?'Just now':ago(last(t))+' ago':'',short:t=>t.video?Math.round(t.ex.dur)+' seconds':'',few:t=>`${t.ex.in.length} photo${t.ex.in.length>1?'s':''}`}[by];
  return l.map(t=>[t,note?.(t)])}

/* ---------- photos carried from Studio to a tool ---------- */
let brought=null;
const broughtBar=()=>brought?`<div class="${GLASS} tray broughtbar"><span class="mini">${brought.slice(0,3).map(a=>`<img src="${a.out}" alt="">`).join('')}</span><span>${brought.length} photo${brought.length>1?'s':''} ready. Pick a tool.</span>${icb(KI.close,'data-unbring aria-label="Put them back"')}</div>`:'';
document.addEventListener('click',e=>{if(e.target.closest('[data-unbring]')){brought=null;$('.broughtbar')?.remove()}});

/* One picker for every "from Studio" moment. Numbers show the order they'll be used in. */
function photoSheet({title='Your photos',max=99,verb='Use',without,device,done}){const shoots=shootList().filter(s=>s.id!==without&&s.items.some(a=>!a.poster));let at=0;const pick=[];
  const s=sheet('','shareup photos');const cur=()=>shoots[at].items.filter(a=>!a.poster);
  const draw=()=>{s.innerHTML=`${closeBtn}<h2>${title}</h2><div class="photobar">${shoots.length?dropdown('from',shoots.map((x,i)=>[String(i),esc(x.name)]),String(at),'Shoot'):''}${device?btn('This device','outline','sm','data-device'):''}${btn('Dropbox','outline','sm','href="#/automations"')}</div>
    <div class="picks">${shoots.length?cur().map((a,i)=>`<button type="button" class="${CB('categoryCard')}" data-p="${i}" aria-pressed="false" aria-label="Photo ${i+1}"><img src="${a.out}" alt="" loading="lazy"><i class="dt-slot-close mark grad-border grad-white-5 before:opacity-50"></i></button>`).join(''):''}</div>
    <div class="pfoot">${max>1?btn('Whole shoot','glass','default','data-all'):'<span></span>'}${btn('Pick one','white','default','data-next disabled')}</div>`;paint();
    const d=$('[data-pick=from]',s);if(d)d.onchange=()=>{at=+d.value;draw()}};
  const paint=()=>{const l=shoots.length?cur():[];$$('[data-p]',s).forEach(b=>{const n=pick.indexOf(l[+b.dataset.p]);const has=pick.findIndex(x=>x.id===l[+b.dataset.p].id);b.setAttribute('aria-pressed',has>=0);$('.mark',b).textContent=has>=0?has+1:''});const b=$('[data-next]',s);b.disabled=!pick.length;b.textContent=pick.length?`${verb} ${pick.length} photo${pick.length>1?'s':''}`:'Pick one'};
  const flipIn=a=>{const i=pick.findIndex(x=>x.id===a.id);if(i>=0)pick.splice(i,1);else{if(pick.length>=max){if(max===1)pick.length=0;else return toast(`This tool takes ${max}`)}pick.push(a)}buzz(5)};
  s.onclick=e=>{const p=e.target.closest('[data-p]');if(p){flipIn(cur()[+p.dataset.p]);paint()}
    if(e.target.closest('[data-all]')){const l=cur(),all=l.every(a=>pick.some(x=>x.id===a.id))||pick.length>=max;if(all)pick.length=0;else for(const a of l)if(pick.length<max&&!pick.some(x=>x.id===a.id))pick.push(a);paint()}
    if(e.target.closest('[data-device]')){closeSheet();device()}
    if(e.target.closest('[data-next]')&&pick.length){const l=pick.slice();closeSheet();done(l)}};draw()}
