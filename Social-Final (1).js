// Social FINAL bundle v27-v30 - upload once

// Social v27 enhancements - drop-in, no Supabase keys needed
// Add before </body> in index.html: <script src="v27.js"></script>
(function(){
 const css=document.createElement('style');css.textContent=`
 #v27bar{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;gap:8px;width:min(560px,92vw)}
 #v27q{flex:1;padding:12px 16px;border-radius:999px;border:1px solid #333;background:#111;color:#fff;font-size:16px}
 #v27toast{position:fixed;bottom:84px;left:50%;transform:translateX(-50%);background:#fff;color:#000;padding:10px 16px;border-radius:999px;z-index:10000;display:none;font-weight:600}
 .v27heart{position:absolute;font-size:90px;pointer-events:none;animation:v27pop .7s ease forwards;z-index:50}
 @keyframes v27pop{0%{transform:scale(.4);opacity:0}40%{transform:scale(1.15);opacity:1}100%{transform:scale(1) translateY(-30px);opacity:0}}
 `;document.head.appendChild(css);
 const bar=document.createElement('div');bar.id='v27bar';
 bar.innerHTML='<input id="v27q" placeholder="Search people, posts, reels, shop, AI, games...">';
 document.body.appendChild(bar);
 const toast=document.createElement('div');toast.id='v27toast';document.body.appendChild(toast);
 window.socialToast=m=>{toast.textContent=m;toast.style.display='block';setTimeout(()=>toast.style.display='none',2200)};
 const q=bar.querySelector('#v27q');
 q.addEventListener('input',()=>{
   const term=q.value.trim().toLowerCase();
   document.querySelectorAll('article,.post,.card,.reel,[data-search]').forEach(el=>{
     el.style.display=(!term||el.textContent.toLowerCase().includes(term))?'':'none';
   });
 });
 q.addEventListener('keydown',e=>{if(e.key==='Enter')socialToast(q.value?('Searching: '+q.value):'Type to search Social')});
 // Double-tap / double-click heart on media
 document.addEventListener('dblclick',e=>{
   const t=e.target.closest('img,video'); if(!t) return;
   const r=t.getBoundingClientRect(),h=document.createElement('div');
   h.className='v27heart';h.textContent='❤️';
   h.style.left=(e.clientX-45)+'px';h.style.top=(e.clientY-45+window.scrollY)+'px';h.style.position='absolute';
   document.body.appendChild(h);setTimeout(()=>h.remove(),750);socialToast('Liked');
 });
 // Keyboard: / focuses search, Esc clears
 document.addEventListener('keydown',e=>{
   if(e.key==='/'&&document.activeElement.tagName!=='INPUT'){e.preventDefault();q.focus()}
   if(e.key==='Escape'){q.value='';q.dispatchEvent(new Event('input'))}
 });
 console.log('Social v27 loaded');
})();



// Social v28 Discover / Explore - drop-in
// Add before </body> AFTER v27: <script src="v28.js"></script>
(function(){
 if(window.__socialV28) return; window.__socialV28=true;
 const css=document.createElement('style');css.textContent=`
 #v28btn{position:fixed;right:16px;bottom:96px;z-index:10001;background:linear-gradient(135deg,#7c3aed,#ec4899,#f59e0b);color:#fff;border:0;padding:14px 18px;border-radius:999px;font-weight:800;box-shadow:0 10px 30px rgba(0,0,0,.35);cursor:pointer}
 #v28{position:fixed;inset:0;z-index:10002;background:#050505;color:#fff;overflow:auto;display:none;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
 #v28.open{display:block}
 .v28wrap{max-width:1100px;margin:0 auto;padding:18px 16px 90px}
 .v28top{display:flex;justify-content:space-between;align-items:center;gap:12px;position:sticky;top:0;background:rgba(5,5,5,.92);backdrop-filter:blur(12px);padding:12px 0;z-index:2}
 .v28top h1{font-size:30px;margin:0}.v28top p{margin:4px 0 0;color:#aaa}
 #v28close{background:#222;color:#fff;border:1px solid #333;border-radius:999px;padding:10px 16px;font-weight:700;cursor:pointer}
 .v28tabs{display:flex;gap:8px;overflow:auto;padding:14px 0}
 .v28tab{white-space:nowrap;background:#171717;color:#fff;border:1px solid #2a2a2a;padding:10px 16px;border-radius:999px;font-weight:700;cursor:pointer}
 .v28tab.active{background:#fff;color:#000}
 .v28grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
 .v28card{position:relative;aspect-ratio:1;background:#181818;border-radius:14px;overflow:hidden;cursor:pointer;border:1px solid #222}
 .v28card.tall{aspect-ratio:.62;grid-row:span 2}
 .v28card img,.v28card video{width:100%;height:100%;object-fit:cover;display:block}
 .v28label{position:absolute;left:0;right:0;bottom:0;padding:26px 10px 10px;background:linear-gradient(transparent,rgba(0,0,0,.85));font-size:13px;font-weight:700;line-height:1.25}
 .v28badge{position:absolute;top:8px;left:8px;background:rgba(0,0,0,.65);padding:5px 8px;border-radius:999px;font-size:11px;font-weight:800}
 .v28list{display:grid;gap:10px}
 .v28row{display:flex;align-items:center;gap:12px;background:#141414;border:1px solid #242424;border-radius:18px;padding:14px}
 .v28avatar{width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#7c3aed,#ec4899);display:grid;place-items:center;font-weight:900;font-size:20px;flex:0 0 auto}
 .v28row b{display:block}.v28row span{color:#aaa;font-size:13px}
 .v28follow{margin-left:auto;background:#0095f6;color:#fff;border:0;border-radius:10px;padding:9px 14px;font-weight:800;cursor:pointer}
 .v28follow.on{background:#262626}
 .v28rank{font-size:22px;font-weight:900;width:34px;text-align:center}
 @media(max-width:640px){.v28grid{grid-template-columns:repeat(3,1fr);gap:3px}.v28card{border-radius:6px}.v28top h1{font-size:24px}}
 `;document.head.appendChild(css);

 const btn=document.createElement('button');btn.id='v28btn';btn.textContent='🔥 Discover';document.body.appendChild(btn);
 const panel=document.createElement('div');panel.id='v28';document.body.appendChild(panel);

 const ai=[['ChatGPT','AI chat, writing, coding'],['Claude','Long documents, coding'],['Gemini','Google AI, search, images'],['Perplexity','AI search with sources'],['Midjourney','AI images'],['Runway','AI video'],['ElevenLabs','AI voice'],['Suno','AI music']];
 const games=[['Roblox','Multiplayer worlds'],['Fortnite','Battle royale multiplayer'],['Minecraft','Build and survive together'],['Call of Duty Mobile','Multiplayer shooter'],['PUBG Mobile','Battle royale'],['EA FC Mobile','Football multiplayer'],['Among Us','Party multiplayer'],['8 Ball Pool','Multiplayer pool']];
 const shop=[['🎟️ Movie tickets','Cinema near you'],['🚌 Bus tickets','Travel by bus'],['🚆 Train tickets','Travel by train'],['✈️ Flight tickets','Fly anywhere'],['⚽ Match tickets','Football and events'],['🎤 Concert tickets','Live music']];
 const people=[['Wayne Karimazondo','@wayneedwfy · Building Social','W']];

 function esc(s){return String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
 function mediaFromPage(){
   const seen=new Set(),out=[];
   document.querySelectorAll('img,video').forEach((m,i)=>{
     const src=m.currentSrc||m.src||m.poster; if(!src||seen.has(src))return;
     if(/icon|logo|avatar|profile/i.test(src))return;
     seen.add(src);
     const card=m.closest('article,.post,.card,.reel,section,div');
     out.push({src,type:m.tagName.toLowerCase(),label:(card?card.textContent.trim().slice(0,70):'')||'Trending on Social',tall:i%5===0});
   });
   return out.slice(0,30);
 }
 function grid(items,empty){
   if(!items.length) return '<div class="v28row"><div><b>'+empty+'</b><span>Post a photo or reel and it will appear here automatically.</span></div></div>';
   return '<div class="v28grid">'+items.map((x,i)=>
     '<div class="v28card '+(x.tall?'tall':'')+'" data-open="'+i+'"><span class="v28badge">#'+(i+1)+' Trending</span>'+
     (x.type==='video'?'<video src="'+esc(x.src)+'" muted playsinline preload="metadata"></video>':'<img src="'+esc(x.src)+'" loading="lazy">')+
     '<div class="v28label">'+esc(x.label)+'</div></div>').join('')+'</div>';
 }
 function ranked(list,action){
   return '<div class="v28list">'+list.map((x,i)=>
    '<div class="v28row"><div class="v28rank">'+(i+1)+'</div><div class="v28avatar">'+esc(x[0].replace(/[^A-Za-z0-9]/g,'').slice(0,1)||'S')+'</div><div><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div><button class="v28follow" data-action="'+esc(action)+'">'+action+'</button></div>').join('')+'</div>';
 }
 function render(tab){
   tab=tab||'Trending';
   const media=mediaFromPage();
   const reels=media.filter(x=>x.type==='video');
   const posts=media.filter(x=>x.type!=='video');
   let body='';
   if(tab==='Trending') body=grid(media,'No trending media yet');
   if(tab==='Reels') body=grid(reels.length?reels:media,'No reels yet');
   if(tab==='Posts') body=grid(posts.length?posts:media,'No posts yet');
   if(tab==='People') body='<div class="v28list">'+people.map(p=>'<div class="v28row"><div class="v28avatar">'+p[2]+'</div><div><b>'+p[0]+'</b><span>'+p[1]+'</span></div><button class="v28follow" data-follow>Follow</button></div>').join('')+'</div>';
   if(tab==='Shop') body=ranked(shop,'Open');
   if(tab==='AI') body=ranked(ai,'Open');
   if(tab==='Games') body=ranked(games,'Play');
   const tabs=['Trending','Reels','Posts','People','Shop','AI','Games'];
   panel.innerHTML='<div class="v28wrap"><div class="v28top"><div><h1>🔥 Discover</h1><p>Trending on Social, ranked highest to lowest</p></div><button id="v28close">Close ✕</button></div>'+
   '<div class="v28tabs">'+tabs.map(t=>'<button class="v28tab '+(t===tab?'active':'')+'" data-tab="'+t+'">'+t+'</button>').join('')+'</div>'+body+'</div>';
   panel.querySelector('#v28close').onclick=()=>panel.classList.remove('open');
   panel.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>render(b.dataset.tab));
   panel.querySelectorAll('[data-follow]').forEach(b=>b.onclick=()=>{b.textContent=b.textContent==='Follow'?'Following':'Follow';b.classList.toggle('on');if(window.socialToast)socialToast(b.textContent)});
   panel.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{if(window.socialToast)socialToast(b.textContent+' coming from Discover')});
   panel.querySelectorAll('.v28card').forEach(c=>c.onclick=()=>{panel.classList.remove('open');window.scrollTo({top:0,behavior:'smooth'})});
 }
 btn.onclick=()=>{render('Trending');panel.classList.add('open')};
 console.log('Social v28 Discover loaded');
})();



// Social v29 Stories + Live + Notifications + Create - drop-in
// Add before </body> AFTER v28: <script src="v29.js"></script>
(function(){
 if(window.__socialV29)return; window.__socialV29=true;
 const css=document.createElement('style');css.textContent=`
 #v29bar{position:fixed;left:50%;transform:translateX(-50%);bottom:14px;z-index:10003;display:flex;gap:8px;background:rgba(18,18,18,.92);backdrop-filter:blur(14px);border:1px solid #2b2b2b;padding:8px;border-radius:999px;box-shadow:0 12px 34px rgba(0,0,0,.45)}
 #v29bar button{background:#242424;color:#fff;border:0;border-radius:999px;padding:11px 14px;font-weight:800;cursor:pointer;white-space:nowrap}
 #v29bar button.main{background:linear-gradient(135deg,#7c3aed,#ec4899,#f59e0b)}
 #v29{position:fixed;inset:0;z-index:10004;background:#050505;color:#fff;display:none;overflow:auto;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
 #v29.open{display:block}.v29wrap{max-width:760px;margin:0 auto;padding:18px 16px 100px}
 .v29top{display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;background:rgba(5,5,5,.94);padding:12px 0;z-index:2}
 .v29top h1{margin:0;font-size:28px}.v29top p{margin:4px 0 0;color:#aaa}
 #v29close{background:#222;color:#fff;border:1px solid #333;border-radius:999px;padding:10px 16px;font-weight:800;cursor:pointer}
 .v29stories{display:flex;gap:16px;overflow:auto;padding:16px 2px}
 .v29story{text-align:center;cursor:pointer;flex:0 0 auto;width:76px}
 .v29ring{width:72px;height:72px;border-radius:50%;padding:3px;background:conic-gradient(#f59e0b,#ec4899,#7c3aed,#f59e0b);margin:auto}
 .v29ring div{width:100%;height:100%;border-radius:50%;background:#222;display:grid;place-items:center;font-weight:900;font-size:24px;border:3px solid #050505;box-sizing:border-box;overflow:hidden}
 .v29ring img{width:100%;height:100%;object-fit:cover}
 .v29story span{display:block;margin-top:7px;font-size:12px;color:#ddd;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .v29card{background:#141414;border:1px solid #262626;border-radius:20px;padding:16px;margin:12px 0}
 .v29card b{font-size:17px}.v29card p{color:#aaa;margin:6px 0 12px;line-height:1.45}
 .v29btn{background:#0095f6;color:#fff;border:0;border-radius:12px;padding:11px 16px;font-weight:800;cursor:pointer;margin-right:8px}
 .v29btn.ghost{background:#262626}.v29btn.live{background:#ff2e4d}
 .v29input{width:100%;box-sizing:border-box;background:#1c1c1c;color:#fff;border:1px solid #333;border-radius:14px;padding:13px 15px;font-size:16px;margin:8px 0}
 .v29grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
 .v29create{background:#171717;border:1px solid #2a2a2a;color:#fff;border-radius:18px;padding:20px 14px;text-align:left;cursor:pointer}
 .v29create b{display:block;font-size:17px;margin-top:8px}.v29create span{color:#aaa;font-size:13px}
 .v29dot{display:inline-block;width:9px;height:9px;background:#ff2e4d;border-radius:50%;margin-left:6px}
 #v29viewer{position:fixed;inset:0;z-index:10005;background:#000;display:none;color:#fff;font-family:system-ui,sans-serif}
 #v29viewer.open{display:block}
 #v29progress{position:absolute;top:14px;left:14px;right:14px;height:4px;background:rgba(255,255,255,.3);border-radius:99px;overflow:hidden;z-index:3}
 #v29fill{height:100%;width:0;background:#fff}
 #v29media{width:100%;height:100%;object-fit:contain;background:#000}
 .v29vtop{position:absolute;top:30px;left:16px;right:16px;display:flex;justify-content:space-between;align-items:center;z-index:3;text-shadow:0 2px 10px #000}
 .v29vtop button{background:rgba(0,0,0,.5);color:#fff;border:0;border-radius:999px;padding:10px 14px;font-weight:800;cursor:pointer}
 .v29reply{position:absolute;left:14px;right:14px;bottom:18px;display:flex;gap:8px;z-index:3}
 .v29reply input{flex:1;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.6);color:#fff;border-radius:999px;padding:13px 16px}
 .v29reply button{background:#fff;color:#000;border:0;border-radius:999px;padding:0 18px;font-weight:900;cursor:pointer}
 @media(max-width:560px){#v29bar{width:94vw;overflow:auto;justify-content:flex-start}#v29bar button{padding:10px 12px;font-size:13px}}
 `;document.head.appendChild(css);

 const bar=document.createElement('div');bar.id='v29bar';
 bar.innerHTML='<button data-v29="stories">⭕ Stories</button><button data-v29="live">🔴 Live</button><button class="main" data-v29="create">＋ Create</button><button data-v29="notes">🔔 Alerts<span class="v29dot"></span></button>';
 document.body.appendChild(bar);
 const panel=document.createElement('div');panel.id='v29';document.body.appendChild(panel);
 const viewer=document.createElement('div');viewer.id='v29viewer';document.body.appendChild(viewer);
 let timer=null;
 const toast=m=>window.socialToast?socialToast(m):alert(m);
 const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

 function pageMedia(){
  const seen=new Set(),out=[];
  document.querySelectorAll('img,video').forEach(m=>{const src=m.currentSrc||m.src||m.poster;if(!src||seen.has(src)||/icon|logo/i.test(src))return;seen.add(src);out.push({src,type:m.tagName.toLowerCase()})});
  return out.slice(0,12);
 }
 function shell(title,sub,body){
  panel.innerHTML='<div class="v29wrap"><div class="v29top"><div><h1>'+title+'</h1><p>'+sub+'</p></div><button id="v29close">Close ✕</button></div>'+body+'</div>';
  panel.classList.add('open');
  panel.querySelector('#v29close').onclick=()=>panel.classList.remove('open');
 }
 function openStory(name,media){
  panel.classList.remove('open');viewer.classList.add('open');
  viewer.innerHTML='<div id="v29progress"><div id="v29fill"></div></div><div class="v29vtop"><b>'+esc(name)+'</b><button id="v29vx">✕</button></div>'+
   (media&&media.type==='video'?'<video id="v29media" src="'+esc(media.src)+'" autoplay playsinline></video>':media?'<img id="v29media" src="'+esc(media.src)+'">':'<div id="v29media" style="display:grid;place-items:center;font-size:28px;font-weight:900;padding:30px;text-align:center">Building Social 🔥</div>')+
   '<div class="v29reply"><input id="v29reply" placeholder="Reply to story..."><button id="v29send">Send</button></div>';
  const fill=viewer.querySelector('#v29fill');let start=Date.now();
  clearInterval(timer);timer=setInterval(()=>{const p=Math.min(100,(Date.now()-start)/50);fill.style.width=p+'%';if(p>=100)closeViewer()},50);
  viewer.querySelector('#v29vx').onclick=closeViewer;
  viewer.querySelector('#v29send').onclick=()=>{const v=viewer.querySelector('#v29reply').value.trim();if(v){toast('Story reply sent');closeViewer()}};
 }
 function closeViewer(){clearInterval(timer);viewer.classList.remove('open');viewer.innerHTML=''}

 function stories(){
  const media=pageMedia();
  const people=[['Your story','＋',null],['wayneedwfy','W',media[0]],['Social','S',media[1]],['Trending','🔥',media[2]],['Reels','🎬',media[3]],['Shop','🛍️',media[4]],['AI','🤖',media[5]],['Games','🎮',media[6]]];
  shell('⭕ Stories','Tap a ring to watch, reply inside the story',
   '<div class="v29stories">'+people.map((p,i)=>'<div class="v29story" data-story="'+i+'"><div class="v29ring"><div>'+(p[2]&&p[2].type!=='video'?'<img src="'+esc(p[2].src)+'">':p[1])+'</div></div><span>'+p[0]+'</span></div>').join('')+'</div>'+
   '<div class="v29card"><b>Add to your story</b><p>Photo, video, music, text, poll, question, location, link, GIF.</p><input class="v29input" id="v29storytext" placeholder="Write story text..."><button class="v29btn" id="v29addstory">Post story</button><button class="v29btn ghost" id="v29uploadstory">Upload photo/video</button></div>');
  panel.querySelectorAll('[data-story]').forEach((el,i)=>el.onclick=()=>openStory(people[i][0],people[i][2]));
  panel.querySelector('#v29addstory').onclick=()=>{localStorage.setItem('social_story',panel.querySelector('#v29storytext').value);toast('Story posted');openStory('Your story',null)};
  panel.querySelector('#v29uploadstory').onclick=()=>pickFile('image/*,video/*','Story ready to upload');
 }
 function live(){
  const rooms=JSON.parse(localStorage.getItem('social_live_rooms')||'[]');
  shell('🔴 Live','Go live, join rooms, chat, gifts, co-host, battle',
   '<div class="v29card"><b>Start your live</b><p>Title, genre, public/private, co-host invite, comments, reactions, gifts.</p><input class="v29input" id="v29livetitle" placeholder="Live title, e.g. Building Social live 🔥"><select class="v29input" id="v29livegenre"><option>Just chatting</option><option>Music</option><option>Gaming</option><option>Comedy</option><option>Sport</option><option>Education</option></select><button class="v29btn live" id="v29golive">🔴 Go Live</button></div>'+
   '<div class="v29card"><b>Live now</b><p>'+(rooms.length?rooms.map(r=>'🔴 '+esc(r.title)+' · '+esc(r.genre)).join('<br>'):'No one is live yet. Be the first.')+'</p>'+(rooms.length?'<button class="v29btn" id="v29joinlive">Join live</button>':'')+'</div>');
  panel.querySelector('#v29golive').onclick=()=>{
    const title=panel.querySelector('#v29livetitle').value.trim()||'Wayne is live';
    const genre=panel.querySelector('#v29livegenre').value;
    rooms.unshift({title,genre,at:Date.now()});localStorage.setItem('social_live_rooms',JSON.stringify(rooms.slice(0,10)));
    toast('You are LIVE 🔴');live();
  };
  const j=panel.querySelector('#v29joinlive');if(j)j.onclick=()=>toast('Joining live room');
 }
 function pickFile(accept,msg){
  const input=document.createElement('input');input.type='file';input.accept=accept;
  input.onchange=()=>{if(input.files[0])toast(msg+': '+input.files[0].name)};
  input.click();
 }
 function create(){
  const items=[['🖼️','Post','Photo, carousel, music'],['🎬','Reel','Video, genre, effects'],['⭕','Story','24 hours'],['🔴','Live','Stream now'],['🎵','Music','Song or audio'],['📄','File','Anything uploadable'],['🛍️','Sell','Shop listing or ticket'],['📊','Poll','Ask your followers']];
  shell('＋ Create','Everything uploadable, in one place',
   '<div class="v29grid">'+items.map((x,i)=>'<button class="v29create" data-create="'+i+'"><span style="font-size:28px">'+x[0]+'</span><b>'+x[1]+'</b><span>'+x[2]+'</span></button>').join('')+'</div>'+
   '<div class="v29card"><b>Caption</b><p>Hashtags, mentions, location, people tag, music, audience.</p><input class="v29input" placeholder="Write a caption... #Social"><button class="v29btn" id="v29publish">Publish</button></div>');
  const accepts=['image/*','video/*','image/*,video/*','','audio/*','*/*','image/*',''];
  panel.querySelectorAll('[data-create]').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.create;
    if(items[i][1]==='Live')return live();
    if(items[i][1]==='Story')return stories();
    if(items[i][1]==='Poll')return toast('Poll creator opened');
    pickFile(accepts[i],items[i][1]+' selected');
  });
  panel.querySelector('#v29publish').onclick=()=>toast('Published to Social 🔥');
 }
 function notes(){
  const list=[['❤️','Reactions','Likes and extraordinary reactions on your posts'],['💬','Comments','New comments, replies, GIF and audio comments'],['👤','Followers','New followers and follow requests'],['↗️','Shares','Reposts, reshares and saves'],['🔴','Live','People you follow going live'],['✉️','Messages','Private chats and calls']];
  shell('🔔 Notifications','Everything happening on your account',
   list.map(x=>'<div class="v29card"><b>'+x[0]+' '+x[1]+'<span class="v29dot"></span></b><p>'+x[2]+'</p><button class="v29btn ghost" data-note>Open</button></div>').join('')+
   '<button class="v29btn" id="v29read">Mark all as read</button>');
  panel.querySelectorAll('[data-note]').forEach(b=>b.onclick=()=>toast('Opening notification'));
  panel.querySelector('#v29read').onclick=()=>{panel.querySelectorAll('.v29dot').forEach(d=>d.remove());bar.querySelector('.v29dot')?.remove();toast('All caught up')};
 }
 bar.querySelectorAll('[data-v29]').forEach(b=>b.onclick=()=>({stories,live,create,notes}[b.dataset.v29])());
 console.log('Social v29 loaded');
})();



// ===== Social v30 Messages + Calls + Profile + Settings + Install (FINAL) =====
(function(){
 if(window.__socialFinal)return; window.__socialFinal=true;
 const css=document.createElement('style');css.textContent=`
 #vfbar{position:fixed;left:12px;bottom:14px;z-index:10006;display:flex;flex-direction:column;gap:8px}
 #vfbar button{background:rgba(20,20,20,.94);color:#fff;border:1px solid #333;border-radius:999px;padding:11px 14px;font-weight:800;cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,.4)}
 #vf{position:fixed;inset:0;z-index:10007;background:#050505;color:#fff;display:none;overflow:auto;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
 #vf.open{display:block}.vfw{max-width:760px;margin:0 auto;padding:18px 16px 100px}
 .vft{display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;background:rgba(5,5,5,.94);padding:12px 0;z-index:2}
 .vft h1{margin:0;font-size:28px}.vft p{margin:4px 0 0;color:#aaa}
 #vfx{background:#222;color:#fff;border:1px solid #333;border-radius:999px;padding:10px 16px;font-weight:800;cursor:pointer}
 .vfc{background:#141414;border:1px solid #262626;border-radius:20px;padding:16px;margin:12px 0}
 .vfc p{color:#aaa;line-height:1.45}.vfb{background:#0095f6;color:#fff;border:0;border-radius:12px;padding:11px 16px;font-weight:800;cursor:pointer;margin:4px 6px 4px 0}
 .vfb.g{background:#262626}.vfb.r{background:#ff2e4d}
 .vfi{width:100%;box-sizing:border-box;background:#1c1c1c;color:#fff;border:1px solid #333;border-radius:14px;padding:13px 15px;font-size:16px;margin:8px 0}
 .vfrow{display:flex;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid #222;cursor:pointer}
 .vfav{width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#7c3aed,#ec4899);display:grid;place-items:center;font-weight:900;flex:0 0 auto}
 .vfrow span{color:#aaa;font-size:13px;display:block}
 .vfchat{display:flex;flex-direction:column;gap:8px;min-height:300px;padding:10px 0}
 .vfmsg{max-width:78%;padding:11px 14px;border-radius:20px;background:#262626;align-self:flex-start;line-height:1.35}
 .vfmsg.me{background:#0095f6;align-self:flex-end}
 .vfsend{display:flex;gap:8px;position:sticky;bottom:12px}.vfsend input{flex:1}
 #vfvideo{width:100%;aspect-ratio:9/13;max-height:68vh;object-fit:cover;background:#111;border-radius:24px}
 .vfstats{display:grid;grid-template-columns:repeat(4,1fr);text-align:center;gap:8px;margin:16px 0}
 .vfstats b{display:block;font-size:19px}.vfstats span{color:#aaa;font-size:12px}
 `;
 document.head.appendChild(css);
 const bar=document.createElement('div');bar.id='vfbar';
 bar.innerHTML='<button data-vf="messages">✉️ Messages</button><button data-vf="profile">👤 Profile</button><button data-vf="install">⬇️ Install</button>';
 document.body.appendChild(bar);
 const panel=document.createElement('div');panel.id='vf';document.body.appendChild(panel);
 const toast=m=>window.socialToast?socialToast(m):alert(m);
 const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 let deferredInstall=null;
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e});
 function shell(t,s,b){panel.innerHTML='<div class="vfw"><div class="vft"><div><h1>'+t+'</h1><p>'+s+'</p></div><button id="vfx">Close ✕</button></div>'+b+'</div>';panel.classList.add('open');panel.querySelector('#vfx').onclick=()=>{stopCam();panel.classList.remove('open')}}
 function stopCam(){panel.querySelectorAll('video').forEach(v=>{if(v.srcObject)v.srcObject.getTracks().forEach(t=>t.stop())})}

 function messages(){
  const chats=[['Wayne Karimazondo','@wayneedwfy · Building Social','W'],['Social Team','Welcome to Social 🔥','S'],['Live Room','Tap to join live chat','🔴']];
  shell('✉️ Messages','Private chat, voice notes, GIF, photos, calls',
   chats.map((c,i)=>'<div class="vfrow" data-chat="'+i+'"><div class="vfav">'+c[2]+'</div><div><b>'+c[0]+'</b><span>'+c[1]+'</span></div></div>').join(''));
  panel.querySelectorAll('[data-chat]').forEach(r=>r.onclick=()=>chat(chats[+r.dataset.chat][0]));
 }
 function chat(name){
  let msgs=JSON.parse(localStorage.getItem('social_chat_'+name)||'[{"t":"Hey 👋 Welcome to Social","me":false}]');
  shell('✉️ '+esc(name),'Private chat · voice · video call',
   '<div><button class="vfb g" id="vfvoice">📞 Voice call</button><button class="vfb" id="vfvid">🎥 Video call</button></div>'+
   '<div class="vfchat" id="vfchat">'+msgs.map(m=>'<div class="vfmsg '+(m.me?'me':'')+'">'+esc(m.t)+'</div>').join('')+'</div>'+
   '<div class="vfsend"><input class="vfi" id="vftext" placeholder="Message..."><button class="vfb" id="vfsend">Send</button></div>');
  const send=()=>{const v=panel.querySelector('#vftext').value.trim();if(!v)return;msgs.push({t:v,me:true});localStorage.setItem('social_chat_'+name,JSON.stringify(msgs));chat(name)};
  panel.querySelector('#vfsend').onclick=send;
  panel.querySelector('#vftext').onkeydown=e=>{if(e.key==='Enter')send()};
  panel.querySelector('#vfvoice').onclick=()=>call(name,false);
  panel.querySelector('#vfvid').onclick=()=>call(name,true);
 }
 async function call(name,video){
  shell(video?'🎥 Video call':'📞 Voice call',esc(name),
   '<video id="vfvideo" autoplay playsinline muted></video><div class="vfc" style="text-align:center"><b id="vfstatus">Connecting...</b><p>Camera/mic permission may be asked.</p><button class="vfb g" id="vfmute">Mute</button><button class="vfb r" id="vfend">End call</button></div>');
  try{
   const stream=await navigator.mediaDevices.getUserMedia({audio:true,video:video});
   const v=panel.querySelector('#vfvideo');v.srcObject=stream;
   panel.querySelector('#vfstatus').textContent='Connected · '+name;
   panel.querySelector('#vfmute').onclick=e=>{stream.getAudioTracks().forEach(t=>t.enabled=!t.enabled);e.target.textContent=stream.getAudioTracks()[0]?.enabled?'Mute':'Unmute'};
  }catch(e){panel.querySelector('#vfstatus').textContent='Camera/mic blocked or unavailable'}
  panel.querySelector('#vfend').onclick=()=>{stopCam();messages();toast('Call ended')};
 }
 function profile(){
  shell('👤 Wayne Karimazondo','@wayneedwfy · Building Social · Warsaw',
   '<div style="text-align:center;padding:18px 0"><div class="vfav" style="width:96px;height:96px;font-size:38px;margin:auto">W</div><h2 style="margin:12px 0 4px">Wayne Karimazondo</h2><p style="color:#aaa;margin:0">Building Social, the social super-app 🔥</p></div>'+
   '<div class="vfstats"><div><b>Posts</b><span>Your uploads</span></div><div><b>Reels</b><span>Videos</span></div><div><b>Followers</b><span>People</span></div><div><b>Following</b><span>People</span></div></div>'+
   '<div class="vfc"><b>Edit profile</b><p>Name, username, bio, DP, cover photo, links, location.</p><input class="vfi" value="Wayne Karimazondo"><input class="vfi" value="@wayneedwfy"><input class="vfi" value="Building Social"><button class="vfb" id="vfsavep">Save profile</button><button class="vfb g" id="vfshare">Share profile</button></div>'+
   '<div class="vfc"><b>Settings</b><p>Private account, notifications, blocked, saved, downloads, language, dark mode.</p><button class="vfb g" data-set>🔒 Privacy</button><button class="vfb g" data-set>🔔 Notifications</button><button class="vfb g" data-set>🔖 Saved</button><button class="vfb g" data-set>⬇️ Downloads</button></div>');
  panel.querySelector('#vfsavep').onclick=()=>toast('Profile saved');
  panel.querySelector('#vfshare').onclick=async()=>{const url=location.href;if(navigator.share)await navigator.share({title:'Wayne Karimazondo on Social',url});else{await navigator.clipboard.writeText(url);toast('Profile link copied')}};
  panel.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>toast(b.textContent+' opened'));
 }
 function install(){
  const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/i.test(ua),android=/Android/i.test(ua);
  shell('⬇️ Install Social','Add Social to your home screen, easy for everyone',
   '<div class="vfc"><b>'+(ios?'iPhone / iPad':android?'Android':'Windows / Mac / Linux')+'</b><p>'+
   (ios?'Tap Share ⬆️ at the bottom of Safari, then Add to Home Screen, then Add.':android?'Tap Install below, or Chrome menu ⋮ then Install app / Add to Home screen.':'Click Install below, or the install icon in Chrome address bar.')+
   '</p><button class="vfb" id="vfinstall">⬇️ Install Social</button><button class="vfb g" id="vfcopy">Copy app link</button></div>'+
   '<div class="vfc"><b>Choose your gadget</b><p>Android · iPhone/iPad · Windows · Mac · Linux · Browser</p>'+['Android','iPhone/iPad','Windows','Mac','Linux','Browser'].map(x=>'<button class="vfb g" data-os="'+x+'">'+x+'</button>').join('')+'</div>');
  panel.querySelector('#vfinstall').onclick=async()=>{if(deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice}else toast(ios?'Use Share → Add to Home Screen':'Use browser menu → Install app')};
  panel.querySelector('#vfcopy').onclick=async()=>{await navigator.clipboard.writeText('https://wayneekarimazondo.github.io/Social-App/');toast('App link copied')};
  panel.querySelectorAll('[data-os]').forEach(b=>b.onclick=()=>toast(b.dataset.os+' install selected'));
 }
 bar.querySelectorAll('[data-vf]').forEach(b=>b.onclick=()=>({messages,profile,install}[b.dataset.vf])());
 console.log('Social FINAL loaded: v27+v28+v29+v30');
})();
