
(function(){
"use strict";
function $(id){return document.getElementById(id)}
function esc(s){return s.replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function copyText(t,btn){function done(){if(btn){var o=btn.textContent;btn.textContent='Copied ✓';setTimeout(function(){btn.textContent=o},1400)}}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done).catch(function(){fallback()})}else fallback();
 function fallback(){var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove();done()}}
window.__ttpCopy=copyText;
function pick(a,n){var c=a.slice(),o=[];while(c.length&&o.length<n){o.push(c.splice(Math.floor(Math.random()*c.length),1)[0])}return o}
function results(el,items,limit){el.innerHTML=items.map(function(t,i){return '<div class="result"><button class="copy" data-copy="'+i+'">Copy</button>'+esc(t)+'<div class="meta">'+[...t].length+(limit?' / '+limit:'')+' characters</div></div>'}).join('');
 el.querySelectorAll('[data-copy]').forEach(function(b){b.onclick=function(){copyText(items[+b.dataset.copy],b)}})}

/* ---------- Bio Generator (80 char limit) ---------- */
var BIO={
 professional:["{role} | {niche} tips that actually work","Helping you master {niche} | {role}","{role} sharing {niche} lessons daily","{niche} made simple | New videos weekly"],
 funny:["Professional {niche} overthinker 😅","I post {niche} so you don't have to","{role} by day, {niche} menace by night","Here for {niche} and questionable decisions"],
 aesthetic:["✨ {niche} diaries ✨","soft days, {niche} ways 🌙","{role} · {niche} · slow living","curating little {niche} moments 🤍"],
 business:["{role} | DM 'START' to work with me","We help brands grow with {niche}","{niche} services | Link below 👇","Building {niche} brands that sell"],
 creator:["🎬 Daily {niche} videos","{role} | Posting {niche} every day","Join the {niche} journey 🚀","New {niche} video every day at 6pm"]};
function genBios(role,niche,style,emoji,kw){
 role=(role||'Creator').trim();niche=(niche||'content').trim();
 var pool=style==='all'?Object.values(BIO).flat():(BIO[style]||BIO.creator);
 return pick(pool,4).map(function(t){
  var b=t.replaceAll('{role}',role).replaceAll('{niche}',niche);
  if(kw&&[...b].length+kw.length+3<=80)b+=' | '+kw;
  if(!emoji)b=b.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,'').replace(/\s+/g,' ').trim();
  if([...b].length>80)b=[...b].slice(0,80).join('').trim();
  return b;});}

/* ---------- Hashtags ---------- */
var CATS={fitness:['fitness','gymtok','workout','fitnesstips','gymmotivation','healthylifestyle','training','strengthtraining'],
 food:['foodtok','recipe','easyrecipes','foodie','cooking','homecooking','foodlover','dinnerideas'],
 beauty:['beautytok','makeup','skincare','grwm','beautytips','makeuptutorial','glowup','hairtok'],
 comedy:['comedy','funny','fyp','humor','relatable','skit','funnyvideos','lol'],
 business:['smallbusiness','entrepreneur','businesstips','marketing','sidehustle','ecommerce','startup','moneytok'],
 travel:['travel','traveltok','wanderlust','travelvlog','hiddenplaces','traveltips','vacation','explore'],
 gaming:['gaming','gametok','gamer','videogames','gamingclips','streamer','pcgaming','mobilegaming'],
 education:['learnontiktok','education','studytok','didyouknow','facts','learning','school','knowledge'],
 dance:['dance','dancetok','dancechallenge','choreography','dancer','trendingdance','dancevideo','moves'],
 pets:['pettok','dogtok','cattok','pets','dogsoftiktok','catsoftiktok','cuteanimals','puppy']};
function genTags(keyword,cat,count){
 var base=(keyword||'').toLowerCase().replace(/[^a-z0-9 ]/g,'').trim();
 var words=base.split(/\s+/).filter(Boolean),tags=[];
 if(words.length){tags.push(words.join(''));words.forEach(function(w){if(w.length>2)tags.push(w)});
  ['tips','tok','challenge','daily','viral','foryou','community'].forEach(function(s){tags.push(words.join('')+s)})}
 tags=tags.concat(CATS[cat]||[],['fyp','foryou','foryoupage','viral','trending','tiktokmademebuyit','creator','newvideo','tiktok','video','watchthis','mustwatch','daily','community','follow','share','like','comment','explore','discover','smallcreator','contentcreator','creatorlife','postoftheday']);
 var seen={},out=[];
 tags.forEach(function(t){t=t.replace(/[^a-z0-9]/g,'');if(t&&!seen[t]){seen[t]=1;out.push('#'+t)}});
 return out.slice(0,count);}

/* ---------- Captions ---------- */
var CAP={
 funny:["POV: you said 'just one more {kw}' three hours ago 😭","Nobody: … Me: {kw} again. Send help.","This {kw} was not in the plan but here we are 😂","Tell me you love {kw} without telling me you love {kw}"],
 viral:["Wait for the end… this {kw} changes everything 👀","I tried {kw} for 7 days and did NOT expect this","Stop scrolling. This {kw} trick actually works 🔥","Day 1 of {kw} until it works. Follow the journey."],
 professional:["Three {kw} lessons I wish I knew earlier. Save this for later.","A simple {kw} framework you can use today — full breakdown in the video.","Consistency beats intensity in {kw}. Here's the routine that works.","{Kw} explained in 60 seconds. Questions? Drop them below 👇"],
 promotional:["New {kw} just dropped 🚀 Link in bio to get yours.","We made {kw} easier. Tap the link in bio to start today.","Limited offer on {kw} — details in bio, don't miss it.","Your {kw} upgrade is here. Check the link in bio ✨"]};
function genCaptions(kw,style,long,emoji){
 kw=(kw||'this').trim();
 return pick(CAP[style]||CAP.viral,4).map(function(t){
  var c=t.replaceAll('{kw}',kw).replace('{Kw}',kw.charAt(0).toUpperCase()+kw.slice(1));
  if(long)c+='\n\nFull details are in the video — watch till the end, save this post, and tell me in the comments what you want to see next. Follow for a new video every day.';
  if(!emoji)c=c.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu,'').replace(/[ \t]+/g,' ').trim();
  return c;});}

/* ---------- Image resizers ---------- */
function coverFit(img,W,H,zoom,ox,oy){
 var scale=Math.max(W/img.naturalWidth,H/img.naturalHeight)*zoom;
 var dw=img.naturalWidth*scale,dh=img.naturalHeight*scale;
 var x=Math.min(0,Math.max(W-dw,(W-dw)/2+ox)),y=Math.min(0,Math.max(H-dh,(H-dh)/2+oy));
 return{dx:x,dy:y,dw:dw,dh:dh};}
function initResizer(cfg){
 var drop=$(cfg.drop),file=$(cfg.file),cv=$(cfg.canvas),zoom=$(cfg.zoom),bg=$(cfg.bg),err=$(cfg.err),dl=$(cfg.download),fmt=$(cfg.format);
 if(!drop)return;
 var img=null,ox=0,oy=0,drag=null;
 function draw(){if(!img)return;var ctx=cv.getContext('2d');ctx.fillStyle=bg?bg.value:'#000';ctx.fillRect(0,0,cv.width,cv.height);
  var f=coverFit(img,cv.width,cv.height,+zoom.value,ox,oy);ctx.drawImage(img,f.dx,f.dy,f.dw,f.dh);}
 function load(f){if(!f)return;if(!/^image\//.test(f.type)){err.textContent='Please choose an image file (JPG, PNG or WebP).';return}
  err.textContent='';var url=URL.createObjectURL(f),im=new Image();
  im.onload=function(){img=im;ox=oy=0;zoom.value=1;draw();dl.disabled=false;URL.revokeObjectURL(url)};
  im.onerror=function(){err.textContent='That image could not be read. Try a JPG or PNG.'};
  im.src=url;}
 drop.onclick=function(){file.click()};
 drop.ondragover=function(e){e.preventDefault();drop.classList.add('over')};
 drop.ondragleave=function(){drop.classList.remove('over')};
 drop.ondrop=function(e){e.preventDefault();drop.classList.remove('over');load(e.dataTransfer.files[0])};
 file.onchange=function(){load(file.files[0])};
 zoom.oninput=draw;if(bg)bg.oninput=draw;
 cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,ox:ox,oy:oy};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',function(e){if(!drag||!img)return;var r=cv.getBoundingClientRect(),k=cv.width/r.width;
  ox=drag.ox+(e.clientX-drag.x)*k;oy=drag.oy+(e.clientY-drag.y)*k;draw()});
 cv.addEventListener('pointerup',function(){drag=null});
 dl.onclick=function(){if(!img)return;var type=fmt&&fmt.value==='jpg'?'image/jpeg':'image/png';
  cv.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);
   a.download=cfg.name+(type==='image/jpeg'?'.jpg':'.png');a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)},type,.92)};}

/* ---------- Page wiring ---------- */
document.addEventListener('DOMContentLoaded',function(){
 if($('bioBtn')){var runBio=function(){results($('bioOut'),genBios($('bioRole').value,$('bioNiche').value,$('bioStyle').value,$('bioEmoji').checked,$('bioKw').value.trim()),80)};
  $('bioBtn').onclick=runBio;$('bioAgain').onclick=runBio;runBio();}
 if($('tagBtn')){var runTags=function(){var tags=genTags($('tagKw').value,$('tagCat').value,+$('tagCount').value);
   $('tagOut').innerHTML=tags.map(function(t){return '<button class="tag" type="button">'+esc(t)+'</button>'}).join('');
   $('tagOut').querySelectorAll('.tag').forEach(function(b){b.onclick=function(){copyText(b.textContent,b)}});
   $('tagAll').onclick=function(){copyText(tags.join(' '),$('tagAll'))};
   $('tagMeta').textContent=tags.length+' hashtags · tap one to copy it';};
  $('tagBtn').onclick=runTags;runTags();}
 if($('capBtn')){var runCap=function(){results($('capOut'),genCaptions($('capKw').value,$('capStyle').value,$('capLen').value==='long',$('capEmoji').checked),2200)};
  $('capBtn').onclick=runCap;$('capAgain').onclick=runCap;runCap();}
 initResizer({drop:'coverDrop',file:'coverFile',canvas:'coverCanvas',zoom:'coverZoom',bg:'coverBg',err:'coverErr',download:'coverDl',format:'coverFmt',name:'tiktok-cover-1080x1920'});
 initResizer({drop:'pfpDrop',file:'pfpFile',canvas:'pfpCanvas',zoom:'pfpZoom',bg:'pfpBg',err:'pfpErr',download:'pfpDl',format:'pfpFmt',name:'tiktok-profile-1080x1080'});
});
if(typeof module!=='undefined')module.exports={genBios:genBios,genTags:genTags,genCaptions:genCaptions,coverFit:coverFit};
})();
