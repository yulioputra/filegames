let blkPts=0;
/* ===== LEVEL BUILD ===== */
function blk(x,y,w,h,m){const M=MT[m],b=Bodies.rectangle(x,y,w,h,{density:M.d,friction:M.f??.6,restitution:.1,label:'blk'});b.hp=b.mhp=M.hp;b.m=m;b.w=w;b.h=h;Composite.add(E.world,b);blocks++;blkPts+=M.pt;return b}
function pig(x,y,r,hp){const p=Bodies.circle(x,y,r,{density:.002,friction:.6,restitution:.1,label:'pig'});p.hp=p.mhp=hp;p.r=r;Composite.add(E.world,p);pigs++}
function mk(x,y,t,s){const b=Bodies.circle(x,y,14,{density:.004,restitution:.35,friction:.6,label:'bird',isStatic:!!s,collisionFilter:{group:-1}});b.t=t;Composite.add(E.world,b);return b}
function play(n){lv=n;const w=((n-1)/10|0)%10,k=(n-1)%10+1,r=rng(n*977),boss=k==10,M=WD[w][3];
E=Engine.create();Events.on(E,'collisionStart',cs);
Composite.add(E.world,Bodies.rectangle(W/2,GY+40,W*3,80,{isStatic:true,friction:1,label:'ground'}));
pigs=blocks=blkPts=0;score=0;parts=[];tick=0;fx.reset();fin=0;aimOn=0;paused=0;drag=0;fl=[];
let T=Math.min(4,1+(n/20|0)+(k>5?1:0));if(EDU)T=Math.max(T,2);if(boss)T=Math.min(T,2);
const P=EDU?Math.min(2*T,4):Math.min(2*T,1+(n/12|0)+(k>4?1:0)),pos=boss?[560,860]:{1:[650],2:[580,760],3:[540,670,800],4:[530,630,730,830]}[T];let pl=0;
const mat=()=>M[r()*M.length|0];
for(let i=0;i<pos.length;i++){const x0=pos[i],F=Math.min(4,1+(r()*(1+(w>>1)+(k>5?1:0)+1)|0));let base=GY;
for(let f=0;f<F;f++){const m=mat();blk(x0,base-23,12,46,m);blk(x0+70,base-23,12,46,m);blk(x0+35,base-52,92,12,mat());
if(f==0&&pl<P){pig(x0+35,GY-16,16,20+w*3);pl++}base-=58}
if(pl<P&&!boss){pig(x0+35,base-16,16,20+w*3);pl++}if(w>=1&&r()<.5)blk(x0+66,base-11,22,22,'t')}
if(boss){const m=M[M.length-1];blk(700,GY-45,14,90,m);blk(830,GY-45,14,90,m);blk(765,GY-97,160,14,m);pig(765,GY-34,34,110+w*25)}
if(!pigs)pig(pos[0]+35,GY-16,16,20);
pig0=pigs;blk0=blocks;
const sl=(S.pick?S.sel:Object.keys(BS)).filter(owned);if(!sl.length)sl.push('r');
nb0=(EDU?7:5)+(n<8?1:0)+(pig0>4?1:0)+(boss?1:0)+(w>6?1:0);q=[];for(let i=0;i<nb0;i++)q.push(sl[i%sl.length]);
mode='game';AU.music(k==10?'boss':'world'+(w+1));hud.style.display='block';scr('');updHud();if(EDU)eduInit();spawn();fx.banner(boss?'👑 BOSS: '+BOSS[w]:'Level '+n,(EDU?'🎓 '+EDN[EDU]+' · ':'')+WD[w][0]+(n>100?' · Endless':''),boss?'#ff5252':'#ffd23f')}
function updHud(){document.getElementById('na').textContent=S.pu.aim;document.getElementById('ne').textContent=S.pu.ex}
function usePu(k){if(mode!='game'||paused||st!='aim')return;if(S.pu[k]<1){toast('Beli di Toko dulu!');return}if(k=='aim'){if(aimOn)return;aimOn=1}else q.push('r');S.pu[k]--;save();updHud();toast(k=='aim'?'Target Aim aktif!':'+1 burung!')}
function spawn(){fl.forEach(b=>Composite.remove(E.world,b));fl=[];cur=mk(SX,SY,q.shift(),1);st='aim'}
