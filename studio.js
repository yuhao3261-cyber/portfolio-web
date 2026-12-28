'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=x=>Math.min(1,Math.max(0,x)),mix=(a,b,q)=>a+(b-a)*q, smooth=x=>(x=clamp(x),x*x*(3-2*x));
const pad=n=>String(n).padStart(2,'0'),cover=id=>matchMedia('(max-width:760px),(pointer:coarse)').matches?'lite/'+id+'.webp':'assets/covers/'+id+'.jpg';
const show=$('#viewer'),cv=$('#cv'),nav=$('#nav'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
let previewTimer;let filtered=picks,limit=10,playlist=[],isData=false,idx=0,focusReturn,hovered=null;
const reelId='reel',from=id=>posts[id]?'https://www.tiktok.com/@'+posts[id][0]+'/video/'+posts[id][1]:'';
function piece(id){return '<button class="piece" data-id="'+id+'"><span class="shot"><img draggable="false" src="'+cover(id)+'" loading="lazy" alt=""></span><b>'+titles[id]+'</b><time>00:'+pad(Math.round(times[id]))+'</time><small>'+kind(id)+'</small></button>'}
$$('[data-count]').forEach(el=>el.textContent=all.length);
const gallery=$('#gallery');
const onlyTouch=matchMedia('(max-width:760px)');onlyTouch.addEventListener('change',()=>{if(onlyTouch.matches)$('#tiles').click();menu(false)});
function stopPreview(){clearTimeout(previewTimer);if(hovered){hovered.pause();hovered.removeAttribute('src');hovered.load();hovered.remove();hovered=null}}
function paint(append=false){
 stopPreview();const start=append?gallery.children.length:0;if(!append)gallery.replaceChildren();
 gallery.insertAdjacentHTML('beforeend',filtered.slice(start,limit).map(piece).join(''));
 $('#more').hidden=limit>=filtered.length;$('#more').textContent='再看 '+Math.min(10,filtered.length-limit)+' 支 ↓';
}
function category(i){filtered=i===0?picks:i===1?all:i===5?Object.keys(posts):all.filter(k=>kind(k)===groups[i]);limit=10;$$('#filters button').forEach((b,n)=>b.setAttribute('aria-pressed',i===n));paint()}
groups.forEach((g,i)=>{let b=document.createElement('button');b.textContent=g;b.onclick=()=>category(i);$('#filters').append(b)});
category(0);$(".walltext a").addEventListener("click",()=>category(1));$('#more').onclick=()=>{limit+=10;paint(true)};
for(let id of ['tiles','lines'])$('#'+id).onclick=()=>{gallery.classList.toggle('list',id==='lines');$$('.layout button').forEach(b=>b.setAttribute('aria-pressed',b.id===id))}
$('#social').innerHTML=piece('f14')+piece('f15');
$('#evidence').innerHTML=data.map(([id,val,title,note],i)=>'<button data-proof="'+i+'"><b>'+val+'</b><span>'+title+'</span><small>'+note+'</small><i>↗</i></button>').join('');
$('#timeline').innerHTML=jobs.map(([d,n,r,t])=>'<div class="job"><small>'+d+'</small><h3>'+n+'<small>'+r+'</small></h3><p>'+t+'</p></div>').join('');
$('article').innerHTML='<h2>龚雨豪</h2><p>深圳　/　TikTok 内容运营 · 拍摄剪辑<br>yuhao3261@gmail.com　·　微信 1905396071</p><h3>个人简介</h3><p>2 年短视频拍摄剪辑经验，独立完成选题、脚本、拍摄、剪辑与数据复盘。擅长美区电商内容、产品实拍和 AIGC 达人视频。</p><h3>项目成果</h3><p>2026 年 7 月达人号归因 GMV $5.1K，售出 221 件。10 月 1–26 日官号归因 GMV $6.6K，售出 110 件。美区女装项目 11 月 16 日至 12 月 15 日，商家视频占店铺 GMV 的 68.56%。</p>'+jobs.map(([d,n,r,t])=>'<h3>'+n+'　<small>'+d+'</small></h3><p>'+r+'　·　'+t+'</p>').join('')+'<h3>技能与资质</h3><p>剪映、CapCut、单反与手机拍摄、即梦、Seedance、GPT、Gemini、Flow、Excel。普通话二级乙等。</p>';


const stories=[
 ['f04','猫眼换装','从门外的猫眼看进去。咖啡杯、酒杯和帽子轮流靠近镜头，遮住画面的一瞬间，衣服也换了颜色。'],
 ['v14','宠物凉感垫','从缝线和包边的近景切到整张垫子。等狗狗走进画面，再把镜头落在爪子踩下去的地方。'],
 ['f14','绿裙夜行','以背影开场，等人物回头，再拍领口和腰线。最后留一个全身镜头，让观众看清走动时的裙摆。'],
 ['v13','床品焕新','先看铺好的整张床，再拉近看花纹。掀开被角，让观众在一个动作里看清正反两面的颜色。']
];
let currentStory=0,stripReady=false;
const strip=$('#strip');
function pickStory(n){
 currentStory=(n+stories.length)%stories.length;
 const [id,title,note]=stories[currentStory];
 strip.dataset.id=id;strip.setAttribute('aria-label','播放'+title);
 strip.innerHTML=[0,1,2].map(i=>'<img '+(stripReady?'src':'data-src')+'="assets/frames/'+id+'-'+i+'.webp" loading="lazy" alt="" draggable="false">').join('')+'<span aria-hidden="true">▶</span>';
 $('#story').innerHTML='<small>'+kind(id)+'　/　00:'+pad(Math.round(times[id]))+'</small><h3>'+title+'</h3><p>'+note+'</p>';
 $('#storyIndex').textContent=pad(currentStory+1)+'  /  '+pad(stories.length)
}
pickStory(0);
const stripWatch=new IntersectionObserver(entries=>{
 if(!entries.some(e=>e.isIntersecting))return;
 stripReady=true;
 for(const im of strip.querySelectorAll('img[data-src]')){im.src=im.dataset.src;im.removeAttribute('data-src')}
 stripWatch.disconnect()
},{rootMargin:'360px 0px'});
stripWatch.observe(strip);
$('#backStory').onclick=()=>pickStory(currentStory-1);
$('#nextStory').onclick=()=>pickStory(currentStory+1);
function swipe(target,fn){
 let origin;
 target.addEventListener('touchstart',e=>{
   const p=e.touches[0];origin=e.touches.length===1&&(!e.target.matches('video')||p.clientY<e.target.getBoundingClientRect().bottom-74)?[p.clientX,p.clientY]:null
 },{passive:true});
 target.addEventListener('touchcancel',()=>origin=null);
 target.addEventListener('touchend',e=>{
  if(!origin||e.touches.length)return;
  const p=e.changedTouches[0],dx=p.clientX-origin[0],dy=p.clientY-origin[1];origin=null;
  if(target!==$('#stage')&&e.target.closest('#strip')&&Math.hypot(dx,dy)<10&&e.cancelable){
   e.preventDefault();strip.click();return
  }
  if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6){
   if(e.cancelable)e.preventDefault();fn(dx<0?1:-1)
  }
 },{passive:false})
}
swipe($('.feature'),d=>pickStory(currentStory+d));
swipe($('#stage'),d=>{if(!$('#stage img.zoom')&&playlist.length>1)change(d)});
function videoElement(){
 const v=document.createElement('video');
 v.playsInline=true;v.setAttribute('controlslist','nodownload noremoteplayback');
 v.disableRemotePlayback=true;v.draggable=false;return v
}
for(const ev of ['contextmenu','dragstart'])document.addEventListener(ev,e=>{
 if(e.target.closest('video,#stage,.shot,.tile,.strip'))e.preventDefault()
});

document.addEventListener('pointerover',e=>{
 let el=e.target.closest('.piece');if(!el||el.contains(e.relatedTarget)||reduced.matches||e.pointerType!='mouse'||navigator.connection?.saveData)return;
 clearTimeout(previewTimer);stopPreview();previewTimer=setTimeout(()=>{if(!el.matches(':hover')||show.open||cv.open)return;let v=videoElement();hovered=v;v.src='assets/videos/'+el.dataset.id+'.mp4';v.playsInline=v.muted=v.loop=true;v.poster=cover(el.dataset.id);el.firstElementChild.append(v);v.play().catch(()=>{})},320)
});
document.addEventListener('pointerout',e=>{let el=e.target.closest('.piece');if(el&&!el.contains(e.relatedTarget)){clearTimeout(previewTimer);stopPreview()}})
function clearMedia(){releaseFilm($('#stage'))}
function modal(d){
 stopPreview();focusReturn=document.activeElement;document.body.classList.add('lock');d.showModal();d.scrollTop=0;
}
for(let d of [show,cv]){
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){let b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}}
 d.onclose=()=>{document.body.classList.remove('lock');clearMedia();focusReturn?.focus({preventScroll:true});wake()}
}
function display(){
 const id=playlist[idx],stage=$('#stage'),cap=$('#mediaInfo');clearMedia();cap.replaceChildren();
 $('#next').hidden=$('#prev').hidden=playlist.length<2;
 if(isData){
  let [name,val,category,note]=data[id];$('#mediaTitle').textContent=category+'　'+val;$('#mediaSub').textContent=note;
  let img=new Image();img.alt=category;img.src='assets/data/'+name+'.jpg';img.onclick=()=>img.classList.toggle('zoom');img.onpointermove=e=>{let r=img.getBoundingClientRect();img.style.setProperty('--pos',100*(e.clientX-r.x)/r.width+'% '+100*(e.clientY-r.y)/r.height+'%')};stage.append(img);cap.textContent='仅供面试查看　·　点击图片放大';return
 }
 const reel=id===reelId;
 $('#mediaTitle').textContent=reel?'龚雨豪 · 作品混剪':titles[id];
 $('#mediaSub').textContent=reel?'实拍与 AIGC　/　00:24':kind(id)+'　/　'+pad(idx+1)+' — '+pad(playlist.length);
 mountFilm(stage,id,cover(reel?'f04':id));
 if(posts[id]){let a=document.createElement('a');a.href=from(id);a.textContent='@'+posts[id][0]+'　原帖 ↗';a.target='_blank';a.rel='noopener';cap.append(a)}else cap.textContent='作品仅供展示，请勿转载';

}
document.addEventListener('click',e=>{
 let el=e.target.closest('[data-id],[data-proof]');if(!el)return;
 isData=el.hasAttribute('data-proof');const id=isData?Number(el.dataset.proof):el.dataset.id;
 playlist=isData?data.map((_,i)=>i):id===reelId?[id]:el===strip?stories.map(s=>s[0]):el.closest('#social')?['f14','f15']:el.closest('#gallery')?filtered:all;idx=playlist.indexOf(id);modal(show);display()
})
function change(n){idx=(idx+n+playlist.length)%playlist.length;display()}
$('#prev').onclick=()=>change(-1);$('#next').onclick=()=>change(1);
document.addEventListener('keydown',e=>{if(show.open&&playlist.length>1&&e.target.tagName!='VIDEO'&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();change(e.key==='ArrowRight'?1:-1)}if(e.key==='Escape')menu(false)})
$('#resume').onclick=()=>modal(cv);$('#print').onclick=()=>window.print();
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('1905396071');$('#copy span').textContent='已复制';setTimeout(()=>$('#copy span').textContent='复制',2300)}catch{window.prompt('复制微信号','1905396071')}};
function menu(on){nav.classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on);$('#menu').setAttribute('aria-label',on?'收起导航':'展开导航')}
$('#menu').onclick=()=>menu(!nav.classList.contains('open'));document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
const scene=$('.scene'),home=$('#home'),flow=$('#vortex'),intro=$$('.intro'),wall=$('.walltext'),motion=$('#motion');
let paused=reduced.matches,clock=0,last=0,raf=0,progress=0,goal=0,width,height,phone,pointer=[0,0],mx=0,my=0,over=-1,active=true;
const seq='f14 f03 v14 f13 v17 f09 f05 c01 f11 v16 f16 v08 f02 f10 f07 v07 f12 v09 f04 v13 f06 f15 v12 c02 v18 v15 f01 v06 v05 c05 c04 v03 f08 c11 v11 v01'.split(' ');
const cards=seq.map((id,i)=>{
 const b=document.createElement('button');b.className='tile';b.dataset.id=id;b.tabIndex=-1;b.setAttribute('aria-label','播放'+titles[id]);b.innerHTML='<span class="frame" aria-hidden="true"></span>';flow.append(b);
 b.onpointerenter=e=>{if(e.pointerType==='mouse')over=i};b.onpointerleave=()=>over=-1;
 return b
});
function measure(){
 width=scene.clientWidth;height=scene.clientHeight;phone=width/height<.96 || (width<=760&&height>560);scene.classList.toggle('portrait',phone);scene.classList.toggle('landscape',!phone);
 for(let i=0;i<cards.length;i++){let b=cards[i];b.hidden=phone&&i>=16;
  const cells=phone?4:6;
  b.firstElementChild.style.backgroundPosition=(100*(i%cells)/(cells-1))+'% '+(100*Math.floor(i/cells)/(cells-1))+'%';
  let w=phone?Math.min(width*.20,height*.114):Math.min(width*.091,height*.154);b.style.width=w+'px';b.style.height=w*1.26+'px'}
 onScroll()
}
function onScroll(){
 const y=window.scrollY;active=y<home.offsetHeight+20;
 goal=reduced.matches?0:clamp(y/Math.max(1,home.offsetHeight-height));
 if(!active)progress=goal;
 let id='home';for(let k of ['work','results','about'])if($('#'+k).getBoundingClientRect().top<innerHeight*.43)id=k;
 $$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id));wake()
}
function wake(){if(!raf&&active&&!document.hidden&&!show.open&&!cv.open)raf=requestAnimationFrame(tick)}
function tick(now){
 raf=0;if(!active||document.hidden||show.open||cv.open)return;
 if(phone&&now-last<31&&progress===goal&&!paused&&clock>.6){wake();return}
 let dt=Math.min(.05,(now-last)/1000);last=now;
 if(!paused)clock+=dt*(over<0?1:.18);
 let ease=1-Math.exp(-dt*11);progress+=ease*(goal-progress);
 if(Math.abs(progress-goal)<.0003)progress=goal;
 mx+=ease*((paused?0:pointer[0])-mx);my+=ease*((paused?0:pointer[1])-my);
 let p=progress,fade=smooth(p/.24),gather=smooth((p-.035)/.375),showWall=smooth((p-.63)/.21);
 let enter=paused?1:smooth(clock/(phone?.42:.9));
 for(let el of intro){el.style.opacity=1-fade;el.style.visibility=fade>=1?'hidden':'visible';el.style.filter=!phone&&fade>0&&fade<1?'blur('+fade*12+'px)':'none'}
 wall.style.opacity=showWall;wall.style.visibility=showWall?'visible':'hidden';wall.style.pointerEvents=showWall>.85?'auto':'none';wall.style.translate=(1-showWall)*50+'px 0';
 const w=width,h=height,pi=Math.PI,t=clock,d=Math.min(w*.59,h*.95);
 const count=phone?16:cards.length;
 for(let i=0;i<count;i++){
  const b=cards[i],n=i/count;
  const z=(n+t*.047)%1;
  const a=i*2.39996-t*.32+z*1.24+gather*1.84;
  let size=.22+.54*z+1.22*z**4,dist=(.138+.18*z+.53*z**4)*(.93+.09*Math.cos(i*34.4))*(.6+.4*enter);
  let x=Math.cos(a)*dist*(phone?Math.min(w*1.13,h*.77):d*1.18)+mx*size*22;
  let y=Math.sin(a)*dist*(phone?Math.min(w*.92,h*.56):d*.92)+my*size*20+(phone?h*.015:0);
  let rz=Math.cos(i*17.1+t*.49)*29+Math.sin(a)*18,rx=Math.sin(i*4.31+t*.42)*32,ry=42*Math.cos(a+1.4*i+t*.44);
  let alpha=(.38+.62*smooth(z*3))*smooth(z*15)*(1-smooth((z-.886)*8.77));
  if(phone)alpha*=1-.99*smooth((Math.abs(y)-h*.139)/(h*.091));
  else alpha*=1-.992*smooth((Math.abs(x)-w*.168)/(w*.092))*smooth((-y+h*.083)/(h*.146));
  if(phone){
   // One hero still and two concentric paths. Keep the typography clear.
   const inner=i<=6,k=inner?i-1:i-7,theta=k*pi*2/(inner?6:9)+(inner?.37:-.19)*t+(inner?.32:.06);
   const radius=Math.min(w*.328,h*.163)*(inner?1:1.52);
   x=Math.cos(theta)*radius*(.86+.14*enter);
   y=Math.sin(theta)*radius*.84+h*.023;
   rz=Math.sin(theta*2+.41)*17;ry=Math.cos(theta)*-29;rx=Math.sin(theta)*14;
   size=(inner?.93:.62)+.15*Math.sin(theta+.75);
   alpha=(inner?.94:.52)*(1-.83*smooth((Math.abs(y-h*.023)-h*.158)/(h*.066)));
   if(i===0){x=0;y=h*.023;size=1.47;alpha=1;ry=8*Math.sin(t*.71);rx=3;rz=-5+Math.sin(t*.77)*3}
  }
  const focus=over===i&&p<.02||over===i&&p>.96;
  if(!phone)alpha*=1-.78*smooth((y-h*.24)/(h*.15))*smooth((Math.abs(x)-w*.18)/(w*.11));
  let blur=(smooth((z-.76)/.24)*4.7+(1-smooth(z/.18))*1.8)*(1-gather);
  const spin=n*pi*2+t*.42+p*7;
  let rad=phone?Math.min(w*.378,h*.277):d*.415;
  let peel=smooth((p-.51-.245*((i*7)%count)/(count-1))/.21);
  x=mix(x,rad*Math.sin(spin),gather);y=mix(y,rad*.187*Math.cos(spin),gather);
  size=mix(size,.89+.16*Math.cos(spin),gather);
  rz=mix(rz,6*Math.sin(spin),gather);rx=mix(rx,-12,gather);ry=mix(ry,67*Math.cos(spin)+14,gather);
  alpha=mix(alpha,.68+.32*(.5+.5*Math.cos(spin)),gather);
  let cols=phone?4:6,column=i%cols,row=Math.floor(i/cols);
  let step=phone?Math.min(w*.265,h*.164):w*.112;
  let ty=(row-(cols-1)/2)*step*1.31+Math.sin(t*.32)*step*.12;
  let tx=(column-(cols-1)/2)*step;
  let wallX=phone?tx:tx-w*.275+ty*.155;
  let wallY=phone?ty-h*.16:ty*.955-tx*.151;
  if(phone){wallX+=ty*.144;wallY-=tx*.13}
  x=mix(x,wallX,peel);y=mix(y,wallY,peel);rx=mix(rx,phone?10:-17,peel);ry=mix(ry,-16,peel);rz=mix(rz,-8,peel);
  size=mix(size,step/parseFloat(b.style.width)*.856,peel);
  alpha=mix(alpha,phone?1-smooth((wallY-Math.min(h*.028,h*.41-244))/(h*.13)):1,peel);
  b.style.opacity=alpha*enter;b.style.zIndex=phone&&i===0&&p<.31?155:focus?200:Math.round(mix(100*z,55+40*Math.cos(spin),gather));b.style.pointerEvents=alpha>.4?'auto':'none';
  b.style.filter=phone||focus||blur<(phone?1.6:.42)?'none':'blur('+Math.round(blur)+'px)';
  b.style.transform='translate3d(calc(-50% + '+x.toFixed(2)+'px),calc(-50% + '+y.toFixed(2)+'px),0) perspective(750px) rotateZ('+rz.toFixed(2)+'deg) rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg) scale('+(size*(focus?1.12:1)*(.72+.28*enter)).toFixed(4)+')'
 }
 if((!paused&&progress<.999)||progress!==goal)wake();
}
function syncPause(){motion.classList.toggle('off',paused);motion.title=paused?'播放动效':'暂停动效';motion.setAttribute('aria-label',motion.title);wake()}
motion.onclick=()=>{paused=!paused;syncPause()};
addEventListener('resize',measure);addEventListener('scroll',onScroll,{passive:true});document.addEventListener('visibilitychange',wake);
scene.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')pointer=[e.clientX/width-.5,e.clientY/height-.5]});
scene.onpointerleave=()=>{pointer=[0,0];over=-1};
reduced.onchange=()=>{paused=reduced.matches;syncPause();measure()};measure();syncPause();


// Reuse a single metadata request for the featured film. Never preload the gallery.
const qualityButton=document.querySelector('#quality');
const isHandheld=matchMedia('(pointer:coarse), (max-width:760px)');
const network=navigator.connection;
let preferLite=isHandheld.matches||network?.saveData||/2g|3g/.test(network?.effectiveType);
const variants=new Set(["c01", "c02", "c03", "c04", "c05", "c06", "c07", "c08", "c09", "c10", "c11", "c12", "f03", "f04", "f05", "f06", "f07", "f08", "f09", "f10", "f11", "f13", "f14", "f15", "f16", "reel", "v01", "v03", "v04", "v05", "v06", "v07", "v08", "v09", "v10", "v11", "v12", "v13", "v14", "v15", "v16", "v17", "v18"]);
let standby=null;
function sourceFor(id,lite){
 return lite&&variants.has(String(id))?'lite/'+id+'.mp4':(id==='reel'?'assets/reel.mp4':'assets/videos/'+id+'.mp4')
}
function warmFeature(){
 if(!isHandheld.matches||document.hidden||scrollY>innerHeight*.6||location.hash||network?.saveData||/2g|3g/.test(network?.effectiveType)||document.querySelector('dialog[open]'))return;
 standby=document.createElement('video');standby.preload='metadata';standby.playsInline=true;
 standby.src=sourceFor('reel',preferLite)
}
window.addEventListener('load',()=>setTimeout(warmFeature,450),{once:true});
function mountFilm(stage,id,poster,ended){
 const supported=variants.has(String(id));
 let lite=preferLite&&supported;
 qualityButton.hidden=!supported;
 const src=sourceFor(id,lite);
 const warmed=standby&&!standby.error&&standby.getAttribute('src')===src;
 const v=warmed?standby:document.createElement('video');
 if(standby&&!warmed){standby.removeAttribute('src');standby.load()}
 standby=null;
 v.playsInline=v.controls=true;v.preload='auto';v.poster=poster;v.draggable=false;
 v.setAttribute('controlslist','nodownload noremoteplayback');v.disableRemotePlayback=true;
 stage.append(v);
 const busy=()=>stage.classList.toggle('buffering',!v.paused&&v.readyState<3);
 v.onwaiting=v.onplay=busy;
 v.onplaying=v.onpause=v.oncanplay=()=>stage.classList.remove('buffering');
 v.onended=ended||null;
 let fallback=false,at=0;
 function start(reuse,resume,position){
  at=position;
  qualityButton.textContent=lite?'流畅':'原画';
  qualityButton.setAttribute('aria-label',lite?'流畅播放，切换到原画':'原画播放，切换到流畅');
  if(!reuse)v.src=sourceFor(id,lite);
  if(at>0)v.currentTime=at;
  if(resume)v.play().catch(()=>{if(v.isConnected&&v.paused)stage.classList.remove('buffering')});
  busy()
 }
 qualityButton.onclick=()=>{
  fallback=false;preferLite=lite=!lite;
  start(false,!v.paused,v.currentTime)
 };
 v.onerror=()=>{
  if(!v.isConnected)return;
  if(supported&&!fallback){fallback=true;lite=!lite;start(false,true,v.currentTime||at);return}
  stage.classList.remove('buffering');qualityButton.hidden=true;
  const retry=document.createElement('button');retry.className='retry';retry.textContent='加载失败，点此重试';
  retry.onclick=()=>mountFilmAfterError();
  function mountFilmAfterError(){stage.replaceChildren();mountFilm(stage,id,poster,ended)}
  stage.replaceChildren(retry)
 };
 start(warmed,true,0)
}
function releaseFilm(stage){
 qualityButton.hidden=true;qualityButton.onclick=null;stage.classList.remove('buffering');
 const v=stage.querySelector('video');
 if(v){
  v.onwaiting=v.onplay=v.onplaying=v.onpause=v.oncanplay=v.onerror=v.onended=null;
  v.pause();v.removeAttribute('src');v.load()
 }
 stage.replaceChildren()
}
