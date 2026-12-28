const $=id=>document.getElementById(id);
$('tapStart').onclick=()=>{let n=0,left=10;const t=$('target');$('tapStart').disabled=true;t.hidden=false;
const move=()=>{t.style.left=Math.random()*($('arena').clientWidth-64)+'px';t.style.top=Math.random()*196+'px'};
const show=()=>$('tapInfo').textContent=`Time ${left}s, hits ${n}`;
t.onpointerdown=()=>{n++;move();show()};move();show();
const i=setInterval(()=>{left--;show();if(!left){clearInterval(i);t.hidden=true;$('tapStart').disabled=false;$('tapInfo').textContent=`Time's up! You hit ${n}.`}},1000)};
