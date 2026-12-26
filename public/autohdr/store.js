// Data model: sample posts from the kit + whatever the visitor does, kept in this browser only.
const K=window.KIT,C=window.CONTENT;
const T=Object.fromEntries(K.tools.map(t=>[t.id,t]));
// Lead each tool with its clearest full-size pair (the kit's own preset previews are only 512px)
const LEAD={true:'m01-000',melt:'m12-000',luxe:'m13-013','kasl-balanced':'m04-142',pulse:'m15-009',brut:'m16-002',folio:'m07-007','editorial-moody':'m08-016',fuse:'m09-002',iris:'m20-012',
  'pink-silk':'p14-001',skyfall:'p08-016','nantucket-summer-hosting':'p05-094','melt-descent':'p03-010','melt-construction':'p18-007'};
K.tools.forEach(t=>{t.maker0=t.ex;if(LEAD[t.id])t.ex={...K.assets[LEAD[t.id]]};if(/\?\?/.test(t.maker))t.maker='AutoHDR';t.tags=C.tags[t.id]||[];t.video=/^video/.test(t.type);t.ratio=K.ratios[(t.ex.poster||t.ex.out).replace('media/','')]||1.5});
const ratio=s=>K.ratios[String(s).replace('media/','')]||1.5;
const DAY=864e5,NOW=Date.now();
const store=(()=>{let s;try{s=JSON.parse(localStorage.getItem('autohdr-v1'))}catch(e){}
  s=Object.assign({likes:{},stars:{},posts:[],duel:{day:'',n:0,total:0},streak:0,points:0,seen:{},saved:{},read:{},paid:{},mytools:[],credits:500,auto:[{from:'dropbox',look:'kasl-balanced',to:'dropbox',on:true}],set:{inside:'true',outside:'melt',adj:{light:0,contrast:0,color:0,warm:0},tv:true,fire:true,grass:false,tidy:false,mPosts:true,mRank:true,mShoot:true}},s||{});
  return {s,save(){try{localStorage.setItem('autohdr-v1',JSON.stringify(s))}catch(e){ /* storage full: keep working for this visit */ }}}})();
const S=store.s;

const hash=str=>{let h=2166136261;for(const c of String(str))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const shootById=Object.fromEntries(K.shoots.map(s=>[s.id,s]));

function build(p){
  const shoot=shootById[p.shoot],whole=p.type==='shoot';
  if(whole){const as=shoot.assets.map(i=>K.assets[i]),ph=as.filter(a=>!a.poster);
    ph.sort((a,b)=>lead(b.id)-lead(a.id));
    return {...p,kind:'shoot',title:shoot.name,tool:as.find(a=>T[a.tool].type==='photo-models').tool,assets:as,photos:ph,out:ph[0].out,in:ph[0].in,ratio:ratio(ph[0].out)}}
  const a=K.assets[p.asset];if(!a)return null;
  return {...p,kind:a.poster?'video':'photo',title:shoot?shoot.name:T[a.tool].name,tool:a.tool,assetObj:a,out:a.out,poster:a.poster,in:a.in,tl:a.tl,dur:a.dur,ratio:ratio(a.poster||a.out)}}
function lead(id){const i=C.lead.indexOf(id);return i<0?0:C.lead.length-i}

const seenAsset=new Set();
let POSTS=K.posts.map(p=>{// Sample dates are fictional, so spread them over the last ten weeks to make every time filter meaningful
    return build({...p,at:NOW-3e6-Math.pow((hash(p.id+'t')%1000)/1000,1.6)*70*DAY})}).filter(Boolean)
  .filter(p=>{if(p.kind==='shoot')return true;if(seenAsset.has(p.asset))return false;seenAsset.add(p.asset);return true});
// The creators' own catalogue examples are some of the best frames in the kit. Show them credited to their maker.
K.tools.forEach(t=>{const ex=t.maker0;const none=!POSTS.some(p=>p.tool===t.id&&p.kind!=='shoot');if(none||(!seenAsset.has(ex.id)&&!ex.shoot)){seenAsset.add(ex.id);const h=hash(t.id);
  POSTS.push({id:'maker-'+t.id,type:t.type,kind:t.video?'video':'photo',author:t.maker,byMaker:true,title:t.name,tool:t.id,out:ex.out,poster:ex.poster,in:ex.in,tl:ex.tl,dur:ex.dur,likes:240+h%420,rating:4.5+(h%5)/10,at:NOW-(h%200)/10*DAY-4e6,ratio:ratio(ex.poster||ex.out),asset:ex.id,soft:/media\/cp/.test(ex.out)})}});
// Tools the visitor made join the catalogue
function addMine(t){if(!T[t.id]){K.tools.push(t);T[t.id]=t}}
S.mytools.forEach(addMine);
S.posts.forEach(p=>POSTS.unshift(p));
POSTS=POSTS.filter(p=>p.tool);
const postById=id=>POSTS.find(p=>p.id===id);

const isLiked=id=>!!S.likes[id],likesOf=p=>(p.likes||0)+(isLiked(p.id)?1:0);
const pts=p=>Math.round((p.likes||0)*(p.rating||4)/5);
const WINDOWS={day:1,week:7,month:30,all:1e5};
const within=(p,w,shift=0)=>{const a=(NOW-p.at)/DAY;return a<WINDOWS[w]*(shift+1)&&a>=WINDOWS[w]*shift-1};

function rank(who,w,shift=0){const m={};
  for(const p of POSTS){if(p.mine||!within(p,w,shift))continue;const k=who==='makers'?T[p.tool].maker:p.author;if(who==='people'&&p.byMaker)continue;if(who==='makers'&&k==='AutoHDR'&&w!=='all')continue;
    const r=m[k]||(m[k]={name:k,points:0,posts:[],tools:{}});r.points+=pts(p);r.posts.push(p);r.tools[p.tool]=1}
  const l=Object.values(m).sort((a,b)=>b.points-a.points);l.forEach((r,i)=>{r.rank=i+1;r.posts.sort((a,b)=>(lead(b.asset)-lead(a.asset))||pts(b)-pts(a));r.best=r.posts[0]});return l}
const lifetime=Object.fromEntries(rank('people','all').map(r=>[r.name,r]));
const makersAll=Object.fromEntries(rank('makers','all').map(r=>[r.name,r]));
const levelOf=n=>{let i=0;C.levels.forEach((l,k)=>{if(n>=l.at)i=k});return i};
const personLevel=n=>n==='You'?levelOf(S.points):levelOf((lifetime[n]||makersAll[n]||{points:0}).points);

function trophies(name){const o=[];const inn=(w,label,n)=>{for(let k=0;k<n;k++){const c=POSTS.filter(p=>!p.mine&&!p.byMaker&&p.kind!=='shoot'&&within(p,w,k));const b=c.sort((a,b)=>pts(b)-pts(a))[0];if(b&&b.author===name)o.push({label,when:k?`${k} ${w}${k>1?'s':''} ago`:`This ${w}`,post:b})}};
  inn('month','Photo of the month',1);inn('week','Photo of the week',5);inn('day','Photo of the day',12);return o}

function query(q){let l=POSTS.slice();
  if(q.kind)l=l.filter(p=>p.kind===q.kind);
  if(q.type)l=l.filter(p=>T[p.tool].type===q.type);
  if(q.tool)l=l.filter(p=>p.tool===q.tool&&p.kind!=='shoot');
  if(q.by)l=l.filter(p=>p.author===q.by);
  if(q.from==='street')l=l.filter(p=>S.follow?.[p.author]);
  if(q.time&&q.time!=='all')l=l.filter(p=>p.mine||within(p,q.time));
  if(+q.min)l=l.filter(p=>p.mine||(p.rating||0)>=+q.min);
  const s=q.sort||'you';
  if(s==='new')l.sort((a,b)=>b.at-a.at);
  else if(s==='top')l.sort((a,b)=>b.rating-a.rating||b.likes-a.likes);
  else if(s==='loved')l.sort((a,b)=>likesOf(b)-likesOf(a));
  else{const sc=p=>(p.mine?1e6:0)+lead(p.asset)*40+(p.kind==='shoot'?210+Math.max(0,6-(C.leadShoots.indexOf(p.id)+1||9))*70:0)-(p.soft?400:0)+pts(p)*.35-(NOW-p.at)/DAY*3+hash(p.id+new Date().toDateString())%130;
    l.forEach(p=>p._s=sc(p));l.sort((a,b)=>b._s-a._s);
    // Flow: never two in a row from the same person or tool
    const out=[],pool=l.slice();while(pool.length){const a=out[out.length-1],b=out[out.length-2];let i=pool.findIndex(p=>!a||(p.author!==a.author&&p.tool!==a.tool&&(p.kind!==a.kind||p.kind==='photo')&&(!b||p.tool!==b.tool)));if(i<0||i>40)i=0;out.push(pool.splice(i,1)[0])}l=out;const best=l.filter(p=>!p.mine&&p.kind!=='shoot'&&isNewbie(p.author)).sort((a,b)=>pts(b)-pts(a))[0],at=l.indexOf(best),seat=l.findIndex(p=>!p.mine)+2;if(at>seat)l.splice(seat,0,l.splice(at,1)[0])}
  return l}
const toolStats=id=>{const l=POSTS.filter(p=>p.tool===id&&p.rating);return {n:l.length,r:l.length?l.reduce((s,p)=>s+p.rating,0)/l.length:4.5}};
const ago=t=>{const h=(Date.now()-t)/36e5;return h<1?'now':h<24?Math.floor(h)+'h':h<168?Math.floor(h/24)+'d':Math.floor(h/168)+'w'};
const nf=n=>n>=10000?(n/1000).toFixed(1)+'k':n.toLocaleString('en-US');
