/* ===== PHYSICS ===== */
function cs(ev){if(tick<60)return;for(const p of ev.pairs){const a=p.bodyA,b=p.bodyB,sp=Math.hypot(a.velocity.x-b.velocity.x,a.velocity.y-b.velocity.y);if(sp<3)continue;hit(a,b,sp);hit(b,a,sp);if(sp>7)AU.play('hit');if(sp>11)fx.shake(Math.min(10,sp*.5));(()=>{const s=p.collision&&p.collision.supports&&p.collision.supports[0];if(s&&sp>5)fx.puff(s.x,s.y,'#e8e0d0')})()}}
function hit(a,b,sp){if(a.egg)a.pop=1;if(a.label=='bird'&&!a.hit)a.hit=1;if(a.hp==null||a.dead)return;a.hp-=(sp-2.5)*Math.sqrt(Math.min(b.mass,6))*3}
function boom(x,y,R,src){AU.play('boom');fx.zm=1.05;fx.shake(9);fx.ring(x,y,R,'#ffb703');fx.puff(x,y,'#ffb703');for(let i=0;i<25;i++)parts.push({x,y,vx:(Math.random()-.5)*14,vy:(Math.random()-.5)*14,l:30,c:'#ff9f1c',s:5});
for(const b of Composite.allBodies(E.world)){if(b.isStatic||b===src)continue;const dx=b.position.x-x,dy=b.position.y-y,d=Math.hypot(dx,dy)||1;if(d<R){const s=1-d/R;Body.applyForce(b,b.position,{x:dx/d*b.mass*.07*s,y:dy/d*b.mass*.07*s-b.mass*.02*s});if(b.hp!=null)b.hp-=s*130}}
if(src){src.dead=1;Composite.remove(E.world,src)}}
function skill(b){if(b.used||b.dead)return;b.used=1;const v=b.velocity;AU.play('skill');mis('skill');fx.ring(b.position.x,b.position.y,45,BC[b.t]);
if(b.t=='b'){const s=Math.hypot(v.x,v.y),an=Math.atan2(v.y,v.x);[-.3,.3].forEach(a=>{const n=mk(b.position.x,b.position.y,'b');n.used=1;Body.setVelocity(n,{x:Math.cos(an+a)*s,y:Math.sin(an+a)*s});fl.push(n)})}
if(b.t=='y')Body.setVelocity(b,{x:v.x*2,y:v.y*2});
if(b.t=='k')boom(b.position.x,b.position.y,130,b);
if(b.t=='w'){const e=Bodies.circle(b.position.x,b.position.y+18,9,{density:.006,restitution:.1,label:'bird',collisionFilter:{group:-1}});e.t='w';e.used=1;e.egg=1;e.sc=.65;Composite.add(E.world,e);Body.setVelocity(e,{x:0,y:12});Body.setVelocity(b,{x:v.x*1.2,y:-6});fl.push(e)}
if(b.t=='o'){Body.scale(b,2.2,2.2);Body.setDensity(b,.009);b.sc=2.2;fx.ring(b.position.x,b.position.y,60,'#ff8f1f');fx.shake(3)}
if(b.t=='i')freeze(b.position.x,b.position.y,150);
if(b.t=='f'){ignite(b.position.x,b.position.y,150);boom(b.position.x,b.position.y,150,b)}}
function area(x,y,R,fn){for(const b of Composite.allBodies(E.world)){if(b.isStatic||b.label=='bird')continue;const d=Math.hypot(b.position.x-x,b.position.y-y);if(d<R)fn(b,1-d/R)}}
function freeze(x,y,R){fx.ring(x,y,R,'#9fe3ff');fx.puff(x,y,'#cfefff');fx.shake(4);area(x,y,R,(b,s)=>{b.frz=180;Body.setVelocity(b,{x:b.velocity.x*.2,y:b.velocity.y*.2});if(b.hp!=null)b.hp-=18*(b.label=='pig'?1.5:1)*(.5+s)})}
function ignite(x,y,R){fx.ring(x,y,R,'#ff7a1a');area(x,y,R,(b,s)=>{if(b.hp!=null)b.burn=240})}
function kill(b){b.dead=1;Composite.remove(E.world,b);const p=b.label=='pig';if(p){pigs--;if(EDU)eduKill(b);else score+=5000}else{blocks--;score+=MT[b.m].pt}
AU.play(p?'pig':'break');if(p){S.kp=(S.kp||0)+1;ach('first');if(S.kp>=50)ach('p50')}if(b.m=='t'){ach('tnt');mis('tnt')}if(p)mis('pig');if(b.m=='t')boom(b.position.x,b.position.y,110,null);fx.popup(b.position.x,b.position.y-10,'+'+(p?5000:MT[b.m].pt));if(p)fx.popup(b.position.x,b.position.y-34,['KENA!','POOF!','MANTAP!'][Math.random()*3|0],1);fx.puff(b.position.x,b.position.y,p?'#cfffc0':MT[b.m].c);if(p&&!pigs)fx.slow=40;for(let i=0;i<10;i++)parts.push({x:b.position.x,y:b.position.y,vx:(Math.random()-.5)*8,vy:-Math.random()*6,l:35,c:p?'#7ed957':MT[b.m].c,s:4})}
function step(){Engine.update(E,1000/60);tick++;fx.update();
for(const b of Composite.allBodies(E.world)){if(b.burn>0){b.burn--;b.hp-=.12;if(tick%6==0)parts.push({x:b.position.x,y:b.position.y-8,vx:0,vy:-2,l:20,c:'#ff7a1a',s:4})}if(b.hp!=null&&b.hp<=0&&!b.dead)kill(b)}
for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.3;p.l--}parts=parts.filter(p=>p.l>0);
if(st=='done')return;
if(!pigs&&!fin){fin=1;wait=70}
if(fin){if(--wait<=0)finish(pigs==0);return}
if(st=='fly'){ft++;let act=0;for(const b of fl){if(b.dead)continue;const p=b.position;if(p.x<-80||p.x>W+150||p.y>H+80){b.dead=1;Composite.remove(E.world,b);continue}
if(b.egg&&b.pop&&!b.dead){boom(b.position.x,b.position.y,95,b);continue}if(b.t=='k'&&b.hit&&++b.hit>45)skill(b);if(b.dead)continue;if(Math.hypot(b.velocity.x,b.velocity.y)>.5||ft<30)act++}
still=act?0:still+1;if(ft>500||still>45){st='next';wait2=40;if(!q.length){fin=1;wait=140}}}
else if(st=='next'&&--wait2<=0)spawn()}
function finish(win){st='done';hud.style.display='none';AU.play(win?'win':'lose');if(EDU)return eduFinish(win);
if(win){let s=1;if(score>=pig0*5000+blkPts*.4)s=2;if(s==2&&q.length>=Math.ceil(nb0/3))s=3;score+=q.length*10000;const co=30+s*15,nr=score>(S.bs[lv]||0);S.coin+=co;mis('lvl');mis('star',s);if(lv%10==0)mis('boss');if(s==3)ach('s3');if(lv==10)ach('b1');if(lv==100)ach('all');if(S.coin>=500)ach('rich');S.st[lv]=Math.max(S.st[lv]||0,s);S.bs[lv]=Math.max(S.bs[lv]||0,score);if(lv<100)S.un=Math.max(S.un,lv+1);if(lv>100)S.en=Math.max(S.en||0,lv+1);save();fx.confetti();
if(lv==100)return ending();setTimeout(()=>countUp('sc',score),400);
scr(`<h1>LEVEL SELESAI!</h1><div style="font-size:2.6em;color:#ffd23f">${[0,1,2].map(i=>'<span class="star" style="animation-delay:'+(i*.25)+'s">'+(i<s?'★':'☆')+'</span>').join('')}</div><div style="font-size:1.3em">Skor <b id=sc>0</b> · +${co} ${ic('coin')}</div>${nr?'<div style="color:#8aff6b;font-weight:800">REKOR BARU!</div>':''}<div class=r><button class="b big" onclick="play(${lv+1})">▶ Lanjut</button><button class=b onclick="play(lv)">Ulangi</button><button class=b onclick="levels()">Level</button></div>`)}
else scr(`<h1>GAME OVER</h1><div>Burung habis, masih ada ${pigs} babi!</div><div class=r>${S.pu.ex>0?'<button class=b onclick="cont()">Lanjut + burung ('+S.pu.ex+')</button>':''}<button class=b onclick="play(lv)">Coba Lagi</button><button class=b onclick="menu()">Menu Utama</button></div>`)}

function cont(){if(S.pu.ex<1)return;S.pu.ex--;save();q.push('r');fin=0;st='next';wait2=10;hud.style.display='block';scr('');updHud()}
