// The people side of the house: your street (following), takes (what others made with the same tool) and badges.
S.follow=S.follow||{};S.badges=S.badges||{};S.runBest=S.runBest||0;S.streakBest=Math.max(S.streakBest||0,S.streak||0);
const PEOPLE=()=>Object.keys(lifetime).filter(n=>n!=='AutoHDR'),isNear=n=>!!S.follow[n],lastPost=n=>POSTS.filter(p=>p.author===n&&!p.byMaker).sort((a,b)=>b.at-a.at)[0];

// New neighbors: photographers in their first five weeks. The feed always seats one near the top. The first like you give them earns 5 points.
const firstPost={};POSTS.forEach(p=>{if(!p.byMaker&&p.author!=='You')firstPost[p.author]=Math.min(firstPost[p.author]??1/0,p.at)});
const isNewbie=n=>(NOW-firstPost[n])/DAY<35;
function welcome(p,el){S.met=S.met||{};if(!isNewbie(p.author)||S.met[p.author])return;S.met[p.author]=1;gain(5,el);toast(`You welcomed ${p.author.split(' ')[0]} to the street`)}

/* ---------- following: they move onto your street ---------- */
const followBtn=(n,v='outline',s='xs')=>n==='You'||!lifetime[n]&&!makersAll[n]||n==='AutoHDR'?'':btn(isNear(n)?'Following':'Follow',v,s,`data-follow="${esc(n)}" aria-pressed="${isNear(n)}" aria-label="${isNear(n)?'Following':'Follow'} ${esc(n)}"`,'follow');
document.addEventListener('click',e=>{const b=e.target.closest('[data-follow]');if(!b)return;e.preventDefault();const n=b.dataset.follow,on=!isNear(n);if(on)S.follow[n]=Date.now();else delete S.follow[n];store.save();buzz(8);
  $$('[data-follow]').filter(x=>x.dataset.follow===n).forEach(x=>{x.textContent=on?'Following':'Follow';x.setAttribute('aria-pressed',on);x.setAttribute('aria-label',(on?'Following ':'Follow ')+n);const lot=x.closest('.lot');if(lot){lot.classList.toggle('lit',on);lot.classList.toggle('strike',on)}});
  toast(on?`${n} moved onto your street`:`${n} moved off your street`);const c=$('.street .pillc');if(c)c.innerHTML=streetPill()});
const streetPill=()=>{const n=Object.keys(S.follow).length;return pillBlue(n?`${n} neighbor${n>1?'s':''}`:'Empty','w-fit')};
function streetHTML(){const near=Object.keys(S.follow).sort((a,b)=>(lastPost(b)?.at||0)-(lastPost(a)?.at||0)),ideas=PEOPLE().filter(n=>!isNear(n)).sort((a,b)=>hash(today+a)-hash(today+b)).slice(0,Math.max(2,5-near.length));
  const lot=n=>{const l=lastPost(n);return `<div class="${CB('categoryCard')} kcat lot${isNear(n)?' lit':''}"><img class="off" src="brand/level-${Math.max(1,personLevel(n))}.jpg" alt="" loading="lazy"><a class="cover" href="${userHref(n)}" aria-label="${esc(n)}’s house"></a><span><b>${esc(n)}</b><small>${l?`Posted ${ago(l.at)}${/^\d/.test(ago(l.at))?' ago':''}`:C.levels[personLevel(n)].name}</small></span>${followBtn(n,'glass')}</div>`};
  return `<section class="street rooms"><header><h2>Your street</h2><span class="pillc">${streetPill()}</span>${near.length?btn('See their posts','outline','sm','href="#/feed?from=street"','seeall'):''}</header><div class="lots">${near.map(lot).join('')}${ideas.map(lot).join('')}</div></section>`}

/* ---------- takes: everyone's version, one best each, oldest first ---------- */
function takes(p){if(!p||p.kind==='shoot')return[];const by={};POSTS.filter(x=>x.tool===p.tool&&x.kind===p.kind&&!x.shared&&(!x.soft||x===p)).forEach(x=>{const o=by[x.author];if(!o||x===p||(o!==p&&(x.mine?x.at>o.at:pts(x)>pts(o))))by[x.author]=x});if(p.shared)by['*']=p;
  let l=Object.values(by).sort((a,b)=>(b.byMaker?1:0)-(a.byMaker?1:0)||a.at-b.at);while(l.length>7){const i=l.findLastIndex(x=>x!==p&&!x.mine&&!x.byMaker);l.splice(i,1)}return l}
const takeWord=n=>`${n} take${n===1?'':'s'}`;
function takesHTML(p){const l=takes(p);if(!l.length)return'';const t=T[p.tool];
  return `<section class="chain"><header><h2>${l.length>1?`${takeWord(l.length)} on ${esc(t.name)}`:`First take on ${esc(t.name)}`}</h2></header><div class="links">${l.map(x=>categoryCard(`<b>${esc(x.author)}</b><small>${x===p?'You’re here':x.byMaker?'Made the tool':ago(x.at)==='now'?'Just now':ago(x.at)+' ago'}</small>`,`<img src="${x.poster||x.out}" alt="${esc(x.title)}" loading="lazy">`,`href="${postHref(x.id)}"`,x===p)).join('')}${createCard(l.some(x=>x.mine)?'Another take':'Your take',`href="${toolHref(p.tool,'?from='+p.id)}"`)}</div></section>`}

/* ---------- badges: earned by playing, never bought ---------- */
const isNight=p=>!!(T[p.tool]?.tags.includes('Twilight')||C.scenes.dusk.includes(p.asset));
const BADGES=[
 ['first','Ground broken','Post your first photo',()=>I.photo,()=>[S.posts.length,1],'#/tools'],
 ['take','Good take','Recreate someone’s shot',()=>I.stack,()=>[S.posts.filter(p=>p.from).length,1],'#/feed'],
 ['night','Blue hour','Post a twilight shot',()=>I.split,()=>[S.posts.filter(isNight).length,1],'#/tool/melt-blue-hour'],
 ['film','Rolling','Post a video',()=>I.film,()=>[S.posts.filter(p=>p.kind==='video').length,1],'#/tools?type=video-presets'],
 ['shoot','Open house','Post a whole shoot',()=>W_.studio,()=>[S.posts.filter(p=>p.kind==='shoot').length,1],'#/studio'],
 ['eye','Sharp eye','Match the crowd 5 times in a row',()=>I.duel,()=>[S.runBest,5],'#/faceoff'],
 ['week','Regular','Finish Face-off 7 days in a row',()=>I.flame,()=>[S.streakBest,7],'#/faceoff'],
 ['rooms','Moved in','Light every room',()=>KI.home,()=>[litCount(),ROOMS.length],'#/u/You'],
 ['street','Good neighbor','Follow 3 photographers',()=>KI.heart,()=>[Object.keys(S.follow).length,3],'#/leaders'],
 ['maker','Toolmaker','Publish a tool',()=>W_.wand,()=>[S.mytools.length,1],'#/create']];
const coin=(icon,on,part=0)=>`<span class="coin${on?' on':''}" style="--p:${on?1:part}"><span class="${SRC('glassButton')} grad-border back-blur grad-white-6 before:opacity-40 after:bg-mint/4">${icon}</span></span>`;
function theirBadges(n){const l=POSTS.filter(p=>p.author===n),has={first:l.length,night:l.some(isNight),film:l.some(p=>p.kind==='video'),shoot:l.some(p=>p.kind==='shoot'),maker:K.tools.some(t=>t.maker===n)};return BADGES.filter(b=>has[b[0]])}
function badgesHTML(name){if(name!=='You'){const l=theirBadges(name);return l.length?`<section class="badges rooms theirs"><header><h2>Badges</h2></header><div class="coins">${l.map(b=>`<div class="${FRAME} bdg">${coin(b[3](),true)}<b>${b[1]}</b></div>`).join('')}</div></section>`:''}
  const got=BADGES.filter(b=>S.badges[b[0]]).length;return `<section class="badges rooms"><header><h2>Badges</h2>${pillBlue(`${got} of ${BADGES.length}`,'w-fit')}</header><div class="coins">${BADGES.map(b=>{const on=!!S.badges[b[0]],[n,of]=b[4]();return `<a class="${FRAME} ${ACTIVE} bdg${on?' got':''}" href="${b[5]}">${coin(b[3](),on,Math.min(1,n/of))}<b>${b[1]}</b><small>${on?'Earned':of>1&&n?`${Math.min(n,of)} of ${of}`:b[2]}</small></a>`}).join('')}</div></section>`}
const save0=store.save;let badgeT,showing=false;const badgeQ=[];
function checkBadges(){for(const b of BADGES){if(S.badges[b[0]])continue;const[n,of]=b[4]();if(n>=of){S.badges[b[0]]=Date.now();badgeQ.push([b,S.points]);S.points+=25}}if(badgeQ.length){save0();const g=$('.badges:not(.theirs)',view);if(g)g.outerHTML=badgesHTML('You');nextBadge()}}
store.save=()=>{save0();clearTimeout(badgeT);badgeT=setTimeout(checkBadges,1500)};
function nextBadge(){if(showing||!badgeQ.length)return;if(layer.innerHTML)return void setTimeout(nextBadge,700);showing=true;const [b,was]=badgeQ.shift(),d=document.createElement('a');d.className=`${PANEL} earned`;d.href='#/u/You';d.setAttribute('role','status');d.innerHTML=`${coin(`<i class="d0">0</i><i class="d1">1</i><i class="ic">${b[3]()}</i>`,true)}<span><small>New badge</small><b>${b[1]}</b></span>${pillBlue('+25','min-w-0!')}`;document.body.append(d);
  requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('on')));buzz([10,60,14]);setTimeout(()=>fly(25,$('.coin',d),was),900);const l0=levelOf(was),l1=levelOf(was+25);if(l1>l0)setTimeout(()=>levelUp(l0,l1),4700);const end=()=>{if(!showing)return;d.classList.remove('on');setTimeout(()=>{d.remove();showing=false;nextBadge()},400)};setTimeout(end,4200)}
setTimeout(checkBadges,2500);
