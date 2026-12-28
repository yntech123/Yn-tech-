const end=new Date(2027,0,1),el=document.getElementById('count');
function tick(){let s=Math.floor((end-Date.now())/1000);el.textContent=s<=0?'Happy New Year 2027! 🎉':`${Math.floor(s/86400)}d ${Math.floor(s/3600)%24}h ${Math.floor(s/60)%60}m ${s%60}s`}
tick();setInterval(tick,1000);
const c=document.getElementById('sky'),x=c.getContext('2d');let p=[];
const size=()=>{c.width=innerWidth;c.height=innerHeight};size();onresize=size;
setInterval(()=>{if(document.hidden)return;const a=Math.random()*c.width,b=Math.random()*c.height*.5,h=[270,190,45][Math.random()*3|0];for(let i=0;i<40;i++){const t=i/40*6.283,v=1+Math.random()*2;p.push({x:a,y:b,dx:Math.cos(t)*v,dy:Math.sin(t)*v,l:60,h})}},900);
(function draw(){x.clearRect(0,0,c.width,c.height);p=p.filter(q=>--q.l>0);for(const q of p){q.x+=q.dx;q.y+=q.dy;q.dy+=.03;x.fillStyle=`hsla(${q.h},95%,65%,${q.l/60})`;x.fillRect(q.x,q.y,3,3)}requestAnimationFrame(draw)})();
