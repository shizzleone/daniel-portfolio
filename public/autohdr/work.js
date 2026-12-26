// The rooms of the house: studio, saved, make a tool, automations, AI, pricing, settings, help, notifications.
const W_=(()=>{const s=p=>`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;return{
 studio:s('<path d="M3 7.5A2.5 2.5 0 0 1 5.500 5H9l2 2.500h7.500A2.500 2.500 0 0 1 21 10v7a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 17z"/>'),
 save:s('<path d="M6.500 4h11v16.500L12 16.500l-5.500 4z"/>'),house:KI.home,wand:s('<path d="m4 20 11-11M13.500 7.500l3 3M18 3v4M16 5h4M7 4v3M5.500 5.500h3M19 14v3M17.500 15.500h3"/>'),
 auto:s('<path d="M13 3 5 13.500h6L10.500 21 19 10.500h-6z"/>'),code:s('<path d="m8.500 7-5 5 5 5M15.500 7l5 5-5 5"/>'),tag:s('<path d="M4 4h8l8.500 8.500-8 8L4 12z"/><circle cx="8.500" cy="8.500" r="1.200"/>'),
 set:s('<path d="M4 8h8M18 8h2M4 16h2M12 16h8"/><circle cx="15" cy="8" r="2.500"/><circle cx="9" cy="16" r="2.500"/>'),help:s('<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .800-1 1.700M12 16.700v.1"/>'),
 bell:s('<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7zM10 20h4"/>'),side:s('<rect x="3" y="4.500" width="18" height="15" rx="3.500"/><path d="M9 4.500v15"/>'),down:s('<path d="M12 4v11M7.500 11 12 15.500 16.500 11M5 20h14"/>'),out:s('<path d="M8 16 17 7M9.500 7H17v7.500"/>')}})();

document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-bell]'))inbox();
  const sv=t.closest('[data-save]');if(sv){const id=sv.dataset.save;if(S.saved[id])delete S.saved[id];else S.saved[id]=1;store.save();sv.setAttribute('aria-pressed',!!S.saved[id]);toast(S.saved[id]?'Saved':'Removed')}
  const cp=t.closest('[data-cp]');if(cp){navigator.clipboard?.writeText(cp.dataset.cp).then(()=>toast('Copied'),()=>toast('Couldn’t copy. Select the text instead.'))}});
const saveBtn=id=>icb(W_.save,`data-save="${id}" aria-pressed="${!!S.saved[id]}" aria-label="Save this tool"`,!!S.saved[id],'savebtn');

/* ---------- notifications: only things that are true for this visitor ---------- */
function notes(){const l=[];if(S.duel.n<10)l.push(['duel-'+new Date().toDateString(),'#/faceoff',I.duel,'Today’s Face-off is open',`${10-S.duel.n} rounds to go`]);
  S.posts.slice(0,3).forEach(p=>l.push([p.id,postHref(p.id),I.feed,`${p.title} is live`,'In the feed '+ago(p.at)]));
  const lv=levelOf(S.points);if(lv)l.push(['lv'+lv,'#/u/You',W_.house,`Your house reached ${C.levels[lv].name}`,`${S.points} points`]);
  Object.keys(S.follow).map(n=>lastPost(n)).filter(p=>p&&NOW-p.at<3*DAY).slice(0,3).forEach(p=>l.push(['near-'+p.id,postHref(p.id),I.photo,`${p.author} posted ${p.title}`,'On your street']));
  const top=rank('people','week')[0];if(top)l.push(['top-'+top.name,'#/leaders',I.board,`${top.name} leads this week`,'See who’s close']);
  if(S.credits<50)l.push(['low','#/pricing',W_.tag,'Credits are running low',`${S.credits} left`]);return l.filter(n=>allows(n[0]))}
const unread=()=>S.set.notify===false?0:notes().filter(n=>!S.read[n[0]]).length;
function inbox(){const l=notes();sheet(`${closeBtn}<h2>What’s new</h2><div class="inbox">${l.map(n=>`<a href="${n[1]}" data-close class="${rowClass(0)} ${S.read[n[0]]?'':'new'}">${n[2]}<span><b>${esc(n[3])}</b><i>${esc(n[4])}</i></span></a>`).join('')||'<p class="none">You’re all caught up.</p>'}</div>`,'mini-sheet inboxsheet');l.forEach(n=>S.read[n[0]]=1);store.save();$$('.dot').forEach(d=>d.remove())}

/* ---------- small pieces ---------- */
const page=(title,cls,html)=>{document.title=title+' · AutoHDR';view.className='work '+cls;view.innerHTML=hallHTML()+html};
const onSw=f=>$$('[data-sw]').forEach(b=>b.onclick=()=>{setTab(b.closest('.gtabs'),b);f(b.dataset.sw,b.dataset.v==='1')});
const pickOne=(k,opts,cur,label)=>dropdown(k,opts.map(([v,l])=>[v,esc(l)]),cur,label);
const models=()=>K.tools.filter(t=>t.type==='photo-models').map(t=>[t.id,t.name]);
const ADJ=[['light','Light'],['contrast','Contrast'],['color','Color'],['warm','Warmth']];
const sliders=a=>`<div class="sliders">${ADJ.map(([k,l])=>`<label><span>${l}<output>${a[k]>0?'+':''}${a[k]}</output></span>${seek(`data-adj="${k}" aria-label="${l}"`,-50,50,a[k])}</label>`).join('')}</div>`;
const compare=b=>`<div class="stage dt-compare" style="--r:1.5;--x:50%" data-fit="cover">${comparison(b,b)}</div>`;
const bindCompare=()=>{const s=$('.work .stage'),r=$('input',s);r.oninput=()=>s.style.setProperty('--x',r.value+'%')};
const toURL=(c,q=.85)=>c.toDataURL('image/jpeg',q);
const edit=(im,look,adj,max=1200)=>applyAdj(look?applyLook(im,look,max):applyLook(im,'',max),adj);

/* ---------- saved ---------- */
function pageSaved(){const t=K.tools.filter(t=>S.saved[t.id]),p=POSTS.filter(p=>isLiked(p.id));page('Saved','saved',`<header class="wh"><h1>Saved</h1></header>${t.length?`<div class="cards">${t.map(card).join('')}</div>`:''}${p.length?`<section class="made"><header><h2>Posts you liked</h2></header><div class="wall">${p.map(tile).join('')}</div></section>`:''}${!t.length&&!p.length?emptyBox('Keep the good ones.','Save a tool or like a post and it waits here.',btn('Browse tools','white','md','href="#/tools"')+btn('See the feed','glass','md','href="#/feed"')):''}`);hoverVideos(view)}

/* ---------- make a tool: a look anyone can really publish and use ---------- */
function pageCreate(q={}){const mine=q.from==='look',st={base:mine?S.set.inside:'true',adj:mine?{...S.set.adj}:{light:0,contrast:0,color:0,warm:0},src:T['luxe'].ex.in[0]};let im,job;
  page('Make a tool','create',`<div class="bench"><div class="stagecol">${compare(st.src)}<div class="under">${btn('Use my photo','outline','sm','data-own')}</div></div><aside class="${ASIDE} panel"><header><h1>Make a tool</h1><p class="desc">Shape a look. Other photographers can use it, and you climb with them.</p></header>
   <section class="kv"><label>Start from ${pickOne('base',models(),st.base,'Look to start from')}</label></section>${sliders(st.adj)}
   <form>${field('name="n" maxlength="28" placeholder="Name your look" aria-label="Name your look" autocomplete="off"')}${btn('Publish tool','white','big','type="submit"')}</form>${out_('Train a full model on your edits',LINK.train)}</aside></div>`);bindCompare();
  const draw=()=>{clearTimeout(job);job=setTimeout(async()=>{im=im||await loadImg(st.src);if(!$('.create .aftimg'))return;$('.create .aftimg').src=toURL(edit(im,st.base,st.adj,1100))},30)};draw();
  $('[data-pick=base]').onchange=e=>{st.base=e.currentTarget.value;draw()};
  $$('[data-adj]').forEach(r=>r.oninput=()=>{st.adj[r.dataset.adj]=+r.value;$('output',r.closest('label')).textContent=(r.value>0?'+':'')+r.value;draw()});
  $('[data-own]').onclick=()=>{const p=$('#picker');p.multiple=false;p.value='';p.onchange=async()=>{if(!p.files[0])return;try{const u=URL.createObjectURL(p.files[0]),i=await loadImg(u);im=i;st.src=toURL(edit(i,'',{light:0,contrast:0,color:0,warm:0},1000));$('.create .b').src=st.src;$('.create .stage').style.setProperty('--r',i.naturalWidth/i.naturalHeight);draw()}catch(e){toast('That photo couldn’t be opened')}};p.click()};
  $('.create form').onsubmit=async e=>{e.preventDefault();const name=e.target.n.value.trim();if(!name){e.target.n.focus();return toast('Give it a name first')}im=im||await loadImg(st.src);const id='my-'+Date.now().toString(36),t={id,name,type:'photo-presets',desc:`Starts from ${T[st.base].name}, tuned by you.`,maker:'You',cats:[],tags:['Yours'],credits:0,base:st.base,adj:{...st.adj},ex:{id,in:[st.src],out:toURL(edit(im,st.base,st.adj,1000),.82)},ratio:1.5,video:false};
    S.mytools.push(t);addMine(t);gain(50,$('.create form'));location.hash=toolHref(id);setTimeout(()=>toast('Published. +50'),300)}}
