document.getElementById('share').onclick=async e=>{const d={title:'YN TECH – New Year 2027',url:location.href};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);e.target.textContent='Link copied'}}catch{}};
const online=document.getElementById('online'),board=document.getElementById('board');
try{const f=await import('./firebase.js'),{login}=await import('./auth.js'),{showTop}=await import('./leaderboard.js');
const uid=await login();showTop(board);
f.onValue(f.ref(f.db,'.info/connected'),async s=>{if(!s.val())return;const me=f.push(f.ref(f.db,'presence/'+uid));await f.onDisconnect(me).remove();f.set(me,true)});
f.onValue(f.ref(f.db,'presence'),s=>online.textContent=s.size);
}catch(e){online.textContent='unavailable';board.textContent=e.message}
