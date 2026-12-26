// Your house: the rooms, the points that build it, and the motion that ties pages together.
const ROOMS=[
 ['studio','Studio','m13-082',()=>`${shootList().length} shoots`],
 ['create','Make a tool','m16-002',()=>S.mytools.length?`${S.mytools.length} of yours`:'Your own look'],
 ['automations','Automations','m01-010',()=>{const n=S.auto.filter(r=>r.on).length;return n?`${n} running`:'Paused'}],
 ['saved','Saved','m12-011',()=>{const n=Object.keys(S.saved).length+Object.keys(S.likes).length;return n?`${n} kept`:'Nothing yet'}],
 ['ai','AI and API','m14-027',()=>'Just ask'],
 ['settings','Settings','m13-026',()=>T[S.set.inside]?`Your look: ${T[S.set.inside].name}`:'Your look'],
 ['pricing','Pricing','m03-028',()=>`${S.credits} credits left`],
 ['help','Help','m13-002',()=>'Quick answers']];
const roomPic=k=>K.assets[ROOMS.find(r=>r[0]===k)[2]].out,roomOf=r=>r==='shoot'?'studio':r;
S.rooms=S.rooms||{};const litCount=()=>ROOMS.filter(r=>S.rooms[r[0]]).length;
const PAGES=()=>[['#/feed','Feed',I.feed],['#/faceoff','Face-off',I.duel],['#/leaders','Leaderboard',I.board],['#/tools','All tools',I.tools],...Object.entries(C.types).map(([k,t])=>[`#/tools?type=${k}`,t.label,I[t.icon]]),['#/u/You','Your house',KI.home],['#/settings/guests','Invite a friend',KI.home],['#/settings/plan','Your credits',W_.tag],['#/settings/brand','Your logo and brand',W_.set],...ROOMS.map(([k,l])=>['#/'+k,l,ROOMICON[k]])];
const ROOMICON={studio:W_.studio,create:W_.wand,automations:W_.auto,saved:W_.save,ai:W_.code,settings:W_.set,pricing:W_.tag,help:W_.help};

/* ---------- rooms: dark until you open them ---------- */
const roomsHTML=()=>`<section class="rooms"><header><h2>Rooms</h2>${pillBlue(`${litCount()} of ${ROOMS.length} lit`,'w-fit')}</header><div class="plan">${ROOMS.map(([k,l,,s])=>`<a class="${CB('categoryCard')} kcat room${S.rooms[k]?' lit':''}" href="#/${k}" data-room="${k}"><img class="off" src="${roomPic(k)}" alt=""><img class="torch" src="${roomPic(k)}" alt="">${trace(false)}<span><b>${l}</b><small>${s()}</small></span></a>`).join('')}</div></section>`;
document.addEventListener('pointermove',e=>{const r=e.target.closest?.('.room,.side');if(!r||e.pointerType==='touch')return;const b=r.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;r.style.setProperty('--mx',x*100+'%');r.style.setProperty('--my',y*100+'%');r.style.setProperty('--rx',(.5-y)*5+'deg');r.style.setProperty('--ry',(x-.5)*5+'deg')},{passive:true});
const hallHTML=()=>{const k=roomOf(document.body.dataset.route);if(!ROOMS.some(r=>r[0]===k))return '';const shoot=document.body.dataset.route==='shoot';
  return `<div class="roombg${S.rooms[k]?'':' first'}" aria-hidden="true"><img src="${roomPic(k)}" alt=""></div>${shoot?'':`<nav class="hall" aria-label="Rooms">${icb(KI.home,'href="#/u/You" aria-label="Your house"')}${glassTabs(ROOMS.map(([r,l])=>[r,l,`href="#/${r}"`]),k)}</nav>`}`};
function enterRoom(route){const h=$('.hall [aria-current]');if(h){const s=h.parentNode;s.scrollLeft=h.offsetLeft-s.clientWidth/2+h.offsetWidth/2}
  const k=roomOf(route),r=ROOMS.find(r=>r[0]===k);if(!r||S.rooms[k])return;S.rooms[k]=1;store.save();const all=litCount()===ROOMS.length;
  setTimeout(()=>{if(document.body.dataset.route!==route)return;gain(all?110:10,$('.roombg'));toast(all?'Every light is on. +110':`${r[1]} is lit. +10`)},750)}

/* ---------- points: 0s and 1s fly home and build the house ---------- */
const buzz=p=>{try{if(navigator.userActivation?.hasBeenActive)navigator.vibrate?.(p)}catch(e){}};
function count(el,to,ms=600,end='',from=0){if(calm.matches||document.hidden){el.textContent=nf(to)+end;return}const t0=performance.now();(function f(n){const t=Math.min(1,(n-t0)/ms);el.textContent=nf(Math.round(from+(to-from)*(1-Math.pow(1-t,3))))+end;if(t<1&&el.isConnected)requestAnimationFrame(f)})(t0)}
const levelPart=()=>{const l=levelOf(S.points),a=C.levels[l],b=C.levels[l+1];return b?(S.points-a.at)/(b.at-a.at):1};
function homePaint(from){const m=$('.mine');if(!m)return;$('.ring',m).style.setProperty('--p',levelPart());const b=$('b',m);from==null?b.textContent=nf(S.points):count(b,S.points,500,'',from)}
function fly(n,el,from){const m=$('.mine .ring');if(!m)return;const done=()=>{homePaint(from);const h=$('.mine');h.classList.remove('hit');void h.offsetWidth;h.classList.add('hit');buzz(12)};
  if(calm.matches||document.hidden||!el?.isConnected)return done();
  const a=el.getBoundingClientRect(),z=m.getBoundingClientRect(),x0=a.left+a.width/2,y0=Math.min(innerHeight-60,a.top+a.height/2),x1=z.left+z.width/2,y1=z.top+z.height/2,k=Math.min(18,6+Math.round(n/5));const box=document.createElement('div');box.className='bitsfly';box.setAttribute('aria-hidden','true');document.body.append(box);
  for(let i=0;i<k;i++){const s=document.createElement('i');s.textContent=i%2;box.append(s);const an=Math.random()*6.28,r=40+Math.random()*90,mx=x0+Math.cos(an)*r,my=y0+Math.sin(an)*r;
    s.animate([{transform:`translate(${x0}px,${y0}px) scale(.3)`,opacity:0},{transform:`translate(${mx}px,${my}px) scale(1.5)`,opacity:1,offset:.32,easing:'cubic-bezier(.6,0,.8,.4)'},{transform:`translate(${x1}px,${y1}px) scale(.5)`,opacity:.9}],{duration:720+i*22,easing:'cubic-bezier(.2,.8,.3,1)',fill:'both'})}
  setTimeout(done,700);setTimeout(()=>box.remove(),1300)}
function gain(n,el,{level=true}={}){const p=S.points,a=levelOf(p);S.points+=n;store.save();fly(n,el,p);const b=levelOf(S.points);if(level&&b>a)setTimeout(()=>levelUp(a,b),1350)}

/* ---------- the photo you tap becomes the page you land on ---------- */
let heroFrom=null;
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');heroFrom=null;if(!a||e.metaKey||e.ctrlKey||layer.contains(a))return;const mc=a.closest('.mcard'),m=mc?$('[data-slot=model-card-media]',mc):a.matches('.withtool')?$('img',a):a.matches('.tile,.kcat,.pod')?a:null;if(m)heroFrom=m;
  if(a.matches('.room:not(.lit)')&&!calm.matches){e.preventDefault();a.classList.add('lit','strike');buzz(8);setTimeout(()=>{heroFrom=a;nav='push';location.hash=a.getAttribute('href')},420)}},true);
function morph(run){const el=heroFrom;heroFrom=null;if(!el||!el.isConnected||!document.startViewTransition||calm.matches||document.hidden)return run();
  el.style.viewTransitionName='hero';let t;const v=document.startViewTransition(()=>{el.style.viewTransitionName='';run();t=$('.stage,.roombg,.gallery figure,.haves [aria-current]',view);if(t)t.style.viewTransitionName='hero'});const end=()=>{if(t)t.style.viewTransitionName=''};v.ready.catch(()=>{});v.finished.then(end,end)}
