const $=id=>document.getElementById(id);
const items=[['Sing one line of a happy song',10],['Share a 2027 goal',10],['Do your best firework sound',15],['Compliment someone nearby',15],['Dance for 10 seconds',20],['Lucky spin, no challenge',5]];
let turn=0,pts=0;try{pts=+localStorage.getItem('pts')||0}catch{}$('pts').textContent=pts;
$('spinBtn').onclick=()=>{const i=Math.random()*6|0;turn+=1800+((360-(i*60+30)-turn%360)+360)%360;$('wheel').style.transform=`rotate(${turn}deg)`;$('spinBtn').disabled=true;$('spinOut').textContent='Spinning…';
setTimeout(()=>{pts+=items[i][1];$('pts').textContent=pts;try{localStorage.setItem('pts',pts)}catch{}$('spinOut').textContent=`${items[i][0]} (+${items[i][1]})`;$('spinBtn').disabled=false},3100)};
