const $=id=>document.getElementById(id),say=t=>$('msg').textContent=t;
let f,uid,code,room,offset=0;
try{f=await import('./firebase.js');const {login}=await import('./auth.js');uid=await login();
f.onValue(f.ref(f.db,'.info/serverTimeOffset'),s=>offset=s.val()||0);
$('create').disabled=$('join').disabled=false;say('Enter a nickname to begin.');
try{$('name').value=localStorage.getItem('name')||''}catch{}
const q=new URLSearchParams(location.search).get('code');if(q){$('code').value=q;if($('name').value)enter(false)}}catch(e){say(e.message)}
const at=p=>f.ref(f.db,`rooms/${code}${p?'/'+p:''}`);
async function enter(create){const name=$('name').value.trim();if(!name)return say('Type a nickname first.');
try{localStorage.setItem('name',name)}catch{}
try{code=create?Array.from({length:6},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.random()*32|0]).join(''):$('code').value.trim().toUpperCase();
const me={name,ready:false,online:true,score:0};
if(create)await f.set(at(),{host:uid,status:'waiting',players:{[uid]:me}});
else{const s=(await f.get(at())).val();if(!s)return say('No room with that code.');
if(!s.players?.[uid]){if(s.status!=='waiting')return say('That game has already started.');await f.set(at('players/'+uid),me)}}
history.replaceState(0,'','?code='+code);$('entry').hidden=true;$('room').hidden=false;$('roomCode').textContent=code;say('');
f.onValue(f.ref(f.db,'.info/connected'),async s=>{if(!s.val())return say('Reconnecting…');say('');const o=at(`players/${uid}/online`);await f.onDisconnect(o).set(false);f.set(o,true)});
f.onValue(at(),s=>{room=s.val();render()})}catch(e){say('Could not enter the room: '+e.message)}}
$('create').onclick=()=>enter(true);$('join').onclick=()=>enter(false);
$('invite').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);say('Invite link copied.')}catch{say('Share this code: '+code)}};
$('ready').onclick=()=>f.update(at('players/'+uid),{ready:!room.players[uid].ready});
$('start').onclick=()=>{const p=Object.values(room.players);if(p.length<2||!p.every(x=>x.ready&&x.online))return say('Need 2 or more players, all online and ready.');f.update(at(),{status:'playing',startAt:f.serverTimestamp()})};
const clock=()=>room?.startAt?Date.now()+offset-room.startAt:-1;
$('hit').onpointerdown=()=>{const t=clock();if(t>=3000&&t<13000)f.set(at(`players/${uid}/score`),(room.players[uid].score||0)+1)};
function render(){if(!room)return;const playing=room.status==='playing';
$('players').replaceChildren(...Object.values(room.players).map(p=>Object.assign(document.createElement('li'),{textContent:`${p.name}: ${playing?p.score+' taps':p.ready?'Ready':'Not ready'}${p.online?'':' (offline)'}`})));
$('ready').hidden=playing;$('start').hidden=playing||room.host!==uid;$('ready').textContent=room.players[uid].ready?'Not ready':'Ready'}
setInterval(()=>{if(room?.status!=='playing')return;const t=clock();$('hit').hidden=t<3000||t>=13000;
if(t<3000)$('timer').textContent=`Get ready: ${Math.ceil((3000-t)/1000)}`;else if(t<13000)$('timer').textContent=`${Math.ceil((13000-t)/1000)}s left`;
else{const p=Object.values(room.players),m=Math.max(...p.map(x=>x.score));$('timer').textContent=m?`Winner: ${p.filter(x=>x.score===m).map(x=>x.name).join(' and ')} with ${m} taps!`:'No taps this round.'}},100);
