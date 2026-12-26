// 1) Look preview: applies a model's learned tone + colour to any photo, locally.
function loadImg(src){return new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=src})}
function applyLook(img,id,max=1400){
  const L=LOOKS[id],w0=img.naturalWidth||img.width,h0=img.naturalHeight||img.height,k=Math.min(1,max/Math.max(w0,h0)),w=Math.round(w0*k),h=Math.round(h0*k);
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,w,h);
  if(!L)return c;const d=x.getImageData(0,0,w,h),p=d.data;
  // A soft, blurred copy tells us how bright each area is, so shadows lift while windows hold
  const bw=36,bh=Math.max(8,Math.round(36*h/w)),b=document.createElement('canvas');b.width=bw;b.height=bh;const bx=b.getContext('2d');bx.imageSmoothingQuality='high';bx.drawImage(c,0,0,bw,bh);
  const B=document.createElement('canvas');B.width=w;B.height=h;const Bx=B.getContext('2d',{willReadFrequently:true});Bx.imageSmoothingQuality='high';Bx.drawImage(b,0,0,w,h);const q=Bx.getImageData(0,0,w,h).data;
  const curve=v=>{const f=Math.min(254.9,Math.max(0,v))/16,i=f|0;return L.c[i]+(L.c[i+1]-L.c[i])*(f-i)},lut=new Float32Array(256);for(let i=0;i<256;i++)lut[i]=curve(i);
  for(let i=0;i<p.length;i+=4){let r=p[i],g=p[i+1],l=p[i+2];const y=.299*r+.587*g+.114*l,by=.299*q[i]+.587*q[i+1]+.114*q[i+2];
    const gain=(lut[by|0]+6)/(by+6),yy=.55*y*gain+.45*lut[y|0],m=(yy+2)/(y+2);
    let Y=yy>235?235+(yy-235)*.35:yy;const cb=((l-y)*.564*m*.62+ (l-y)*.564*.38)*L.s+L.cb*.6,cr=((r-y)*.713*m*.62+(r-y)*.713*.38)*L.s+L.cr*.6;
    p[i]=Y+1.402*cr;p[i+1]=Y-.344*cb-.714*cr;p[i+2]=Y+1.772*cb}
  x.putImageData(d,0,0);return c}

// Light, contrast, colour and warmth, -50 to 50 each. Works in every browser, unlike canvas filters.
function applyAdj(c,a){if(!a||!(a.light||a.contrast||a.color||a.warm))return c;const x=c.getContext('2d',{willReadFrequently:true}),d=x.getImageData(0,0,c.width,c.height),p=d.data,g=Math.pow(2,-a.light/45),k=1+a.contrast/80,s=1+a.color/50,w=a.warm*.55,lut=new Float32Array(256);
  for(let i=0;i<256;i++)lut[i]=(Math.pow(i/255,g)*255-128)*k+128;
  for(let i=0;i<p.length;i+=4){const r=lut[p[i]]+w,q=lut[p[i+1]]+w*.15,b=lut[p[i+2]]-w,y=.299*r+.587*q+.114*b;p[i]=y+(r-y)*s;p[i+1]=y+(q-y)*s;p[i+2]=y+(b-y)*s}
  x.putImageData(d,0,0);return c}

// 2) Quick checks on a chosen photo. Honest pixel checks only: size, shape, light and sky.
function inspect(img,need){const w=img.naturalWidth,h=img.naturalHeight,c=document.createElement('canvas');c.width=48;c.height=32;const x=c.getContext('2d');x.drawImage(img,0,0,48,32);const d=x.getImageData(0,0,48,32).data;let sky=0,hi=0,sum=0;
  for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],y=.3*r+.59*g+.11*b;sum+=y;if(y>205)hi++;if(i<d.length*.4&&(b>r+8||y>195)&&b>=g-6&&y>90)sky++}
  const n=48*32;if(h>w*1.05)return 'Works best sideways';if(Math.max(w,h)<900)return 'A bit small';if(need==='sky'&&sky/(n*.4)<.12)return 'Not much sky';if(need==='light'&&hi/n<.02)return 'Looks a little dark';if(need==='sky'&&sum/n<60)return 'Already dark';return ''}

// 3) The signature moment: pixels break into 0s and 1s, then become the result.
const calm=matchMedia('(prefers-reduced-motion: reduce)');
function reveal(host,from,to,ms=2600){return new Promise(done=>{
  const r=host.getBoundingClientRect();if(calm.matches||!r.width)return done();
  const dpr=Math.min(1.5,devicePixelRatio||1),W=Math.round(r.width*dpr),H=Math.round(r.height*dpr),cv=document.createElement('canvas');cv.className='reveal';cv.width=W;cv.height=H;host.append(cv);const x=cv.getContext('2d');
  const fit=im=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');if(!im){return c}const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,contain=host.dataset.fit==='contain',s=(contain?Math.min:Math.max)(W/iw,H/ih);g.drawImage(im,(W-iw*s)/2,(H-ih*s)/2,iw*s,ih*s);return c};
  const A=fit(from),B=fit(to),cs=Math.round((r.width<600?9:12)*dpr),cols=Math.ceil(W/cs),rows=Math.ceil(H/cs);
  const small=document.createElement('canvas');small.width=cols;small.height=rows;small.getContext('2d').drawImage(B,0,0,cols,rows);const px=small.getContext('2d').getImageData(0,0,cols,rows).data;
  const cell=[];for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const n=(j*cols+i)*4,l=1.25;cell.push({x:i*cs,y:j*cs,d:(1-j/rows)*.42+Math.random()*.16,c:`rgb(${Math.min(255,px[n]*l+18)},${Math.min(255,px[n+1]*l+18)},${Math.min(255,px[n+2]*l+18)})`,g:Math.random()>.5?'1':'0',e:0})}
  x.font=`600 ${cs*.98}px Geist,monospace`;x.textAlign='center';x.textBaseline='middle';x.drawImage(A,0,0);
  const t0=performance.now();(function f(now){const t=(now-t0)/ms;if(!cv.isConnected)return done();
    for(const c of cell){const p=(t-c.d)/.42;if(p<0||c.e===3)continue;
      if(p>=1){c.e=3;x.drawImage(B,c.x,c.y,cs,cs,c.x,c.y,cs,cs);continue}
      const phase=p<.45?1:2;if(phase===c.e&&Math.random()>.1)continue;c.e=phase;x.fillStyle='#000';x.fillRect(c.x,c.y,cs,cs);x.fillStyle=phase===1?'#30d4f1':c.c;if(Math.random()>.85)c.g=c.g==='1'?'0':'1';x.fillText(c.g,c.x+cs/2,c.y+cs/2)}
    if(t<1.02)requestAnimationFrame(f);else{done();cv.classList.add('gone');setTimeout(()=>cv.remove(),350)}})(t0)})}
