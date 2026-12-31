const cd=document.getElementById('count'),ny=new Date(2027,0,1).getTime();
function tick(){const s=Math.ceil((ny-Date.now())/1000);
cd.textContent=s>0?'New Year 2027 in '+Math.floor(s/86400)+'d '+Math.floor(s/3600)%24+'h '+Math.floor(s/60)%60+'m '+s%60+'s':'Happy New Year 2027!'}
tick();setInterval(tick,1000);
function skyClock(){const m=Math.floor((360+performance.now()/80000*1440)%1440),h=Math.floor(m/60),
g=h>=6&&h<12?'Good Morning':h>=12&&h<16?'Good Afternoon':h>=16&&h<18?'Good Evening':'Good Night';
document.documentElement.style.setProperty('--l','"'+g+' · '+(h%12||12)+':'+String(m%60).padStart(2,'0')+(h<12?' AM':' PM')+'"')}
skyClock();setInterval(skyClock,200);

let ac,out,loop,step=0,playing=false,chosen=false;
const mb=document.getElementById('music'),tune='c2 f3 f1 f2 a2 g3 f1 g2 a2 f3 f1 a2 C2 D6 D2 C3 a1 a2 f2 g3 f1 g2 a2 f3 d1 d2 c2 f6 D2 C3 a1 a2 f2 g3 f1 g2 D2 C3 a1 a2 C2 D6 D2 C3 a1 a2 f2 g3 f1 g2 a2 f3 d1 d2 c2 f8'.split(' '),
hz={c:262,d:294,f:349,g:392,a:440,C:523,D:587};let pos=0,hold=0;
function note(f,d,v){const t=ac.currentTime;
[[1,1,1],[2,.45,.6],[3,.2,.4],[4,.08,.3]].forEach(([m,a,len])=>{const o=ac.createOscillator(),g=ac.createGain(),end=t+d*len+.3;o.frequency.value=f*m;
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.008);g.gain.exponentialRampToValueAtTime(.001,end);o.connect(g).connect(out);o.start(t);o.stop(end)})}
function music(on){playing=on;mb.textContent=on?'Stop music':'Play music';clearInterval(loop);
if(!on){if(ac)ac.suspend();return}
try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.destination}ac.resume()}catch(e){playing=false;mb.hidden=true;return}
loop=setInterval(()=>{const run=ac.state==='running';mb.textContent=run?'Stop music':'Play music';if(!run)return;
if(!hold){const n=tune[pos];hold=+n.slice(1);note(hz[n[0]],hold*.3+.6,.06);pos=(pos+1)%tune.length}
if(step%8===2)note(step%16===2?175:131,2.2,.03);hold--;step++},300)}
mb.onclick=()=>{if(playing&&ac.state!=='running'){ac.resume();return}music(!playing)};
const wake=e=>{if(e.target!==mb&&playing&&ac.state!=='running')ac.resume()};
document.addEventListener('pointerdown',wake);document.addEventListener('pointerup',wake);document.addEventListener('keydown',wake);
music(true);
document.addEventListener('visibilitychange',()=>{if(ac&&playing)document.hidden?ac.suspend():ac.resume()});

const c=document.getElementById('c'),x=c.getContext('2d'),gift=document.getElementById('gift'),card=document.getElementById('card'),tag=document.getElementById('tag'),head=document.getElementById('head');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,open=false,sparks=[],timer;
function size(){W=c.width=innerWidth;H=c.height=innerHeight}size();onresize=size;
const flakes=Array.from({length:calm?50:220},()=>({x:Math.random()*2000,y:Math.random()*1200,z:.3+Math.random()*1.7}));
function burst(){const bx=W*(.15+Math.random()*.7),by=H*(.1+Math.random()*.35),h=Math.random()*360;
for(let i=0;i<60;i++){const a=i/60*6.283,v=1+Math.random()*3;sparks.push({x:bx,y:by,dx:Math.cos(a)*v,dy:Math.sin(a)*v,life:1,h})}}
function statue(t){if(open)return;
const p=Math.min(t/30000,1),g=(from,to)=>Math.max(0,Math.min((p-from)/(to-from),1)),k=Math.max(.55,Math.min(W,H)/800);
x.save();x.translate(70*k+8,H-12);x.scale(k,k);
const ball=(y,r,q)=>{if(!q)return;const R=r*q,cy=y-R,s=x.createRadialGradient(-R/3,cy-R/3,1,0,cy,R);s.addColorStop(0,'#fff');s.addColorStop(1,'#b7cdea');x.fillStyle=s;x.beginPath();x.arc(0,cy,R,0,7);x.fill()};
const dot=(px,py,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(px,py,r,0,7);x.fill()};
x.fillStyle='#eef6ff';x.beginPath();x.ellipse(0,6,40+35*p,6+12*p,0,0,7);x.fill();
ball(0,46,g(0,.4));ball(-78,33,g(.4,.65));ball(-132,24,g(.65,.85));
if(p>.9){dot(-8,-161,3,'#1b2438');dot(8,-161,3,'#1b2438');
x.fillStyle='#f08a24';x.beginPath();x.moveTo(0,-157);x.lineTo(24,-152);x.lineTo(0,-148);x.fill();
for(const y of[-122,-108,-94])dot(0,y,3.5,'#1b2438');
x.fillStyle='#9e1f3a';x.fillRect(-21,-141,42,10);x.fillRect(8,-136,11,30);
x.fillStyle='#1b2438';x.fillRect(-24,-179,48,7);x.fillRect(-16,-205,32,28);
x.strokeStyle='#6b4a32';x.lineWidth=4;x.beginPath();x.moveTo(-28,-118);x.lineTo(-62,-142);x.moveTo(28,-118);x.lineTo(62,-142);x.stroke()}
x.restore()}
function kids(t){if(open)return;
const k=Math.max(.55,Math.min(W,H)/800),y=H-64,l=Math.max(W*.46,150*k+30),r=W-30*k-8,T=calm?.5:t/1400,n=Math.floor(T),u=T-n,right=n%2===0;
const line=(a,b,c,d,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
const dot=(a,b,s,col)=>{x.fillStyle=col;x.beginPath();x.arc(a,b,s,0,7);x.fill()};
const kid=(px,dir,coat,hat,throwing)=>{x.save();x.translate(px,y-(calm?0:Math.abs(Math.sin(t/260+px))*4));x.scale(k*dir,k);
line(-8,-24,-13,0,'#26324f',9);line(8,-24,13,0,'#26324f',9);
line(0,-52,0,-28,coat,30);
const lift=throwing?Math.max(0,1-u*3):0;
line(8,-50,32,-42-34*lift,coat,9);line(-8,-50,-27,-34,coat,9);dot(32,-42-34*lift,5,'#fff');
dot(0,-79,15,'#e8b48e');dot(6,-80,2,'#26324f');
line(-10,-64,10,-64,'#e4c483',6);
x.fillStyle=hat;x.beginPath();x.arc(0,-84,16,Math.PI,0);x.fill();dot(0,-101,5,'#fff');x.restore()};
const d=r-l;
x.save();x.translate(0,-58*k);
kid(l+d*.2,1,'#7b4fa3','#e08a2e',!right);kid(l+d*.55,-1,'#2e8b57','#2f6fb0',right);kid(l+d*.9,-1,'#d46a9a','#7b4fa3',!right);
const a=right?l+d*.55-32*k:l+d*.2+32*k,b=right?l+d*.2:l+d*.55;
dot(a+(b-a)*u,y-(50+Math.sin(u*Math.PI)*55)*k,6*k,'#fff');x.restore();
kid(l,1,'#c0392b','#2e8b57',right);kid(l+d*.5,1,'#e0a526','#c0392b',false);kid(r,-1,'#2f6fb0','#c0392b',!right);
const from=right?l+32*k:r-32*k,to=right?r:l;
dot(from+(to-from)*u,y-(50+Math.sin(u*Math.PI)*70)*k,6*k,'#fff')}
function draw(t){x.clearRect(0,0,W,H);
const wind=Math.sin(t/4000);
for(const f of flakes){f.y+=f.z*(calm?.3:1);f.x+=wind*f.z*.6+Math.sin(t/900+f.z*9)*.3;
if(f.y>H){f.y=-5;f.x=Math.random()*W}f.x=(f.x+W)%W;
x.fillStyle=`rgba(255,255,255,${.25+f.z*.35})`;x.beginPath();x.arc(f.x,f.y,f.z*1.9,0,7);x.fill()}
statue(t);kids(t);
sparks=sparks.filter(s=>s.life>0);
for(const s of sparks){s.x+=s.dx;s.y+=s.dy;s.dy+=.025;s.life-=.012;x.fillStyle=`hsla(${s.h},100%,70%,${Math.max(s.life,0)})`;x.fillRect(s.x,s.y,3,3)}
requestAnimationFrame(draw)}requestAnimationFrame(draw);
if(!calm){burst();setInterval(()=>{if(!document.hidden)burst()},1800)}
const quotes=[
'Small steps taken every day become the year you are proud of.',
'A new year is a fresh page. Write it with courage.',
'Progress begins the moment you decide to start.',
'Let your effort be steady and your hopes be bold.',
'Every challenge ahead is a chance to grow stronger.',
'Success is built quietly, one honest day at a time.',
'Keep learning, and new doors will keep opening.',
'Begin where you are, and give it your best.',
'Patience and persistence turn plans into results.',
'May your kindness travel as far as your ambition.',
'Yesterday taught you; today is yours to use.',
'The best goals are the ones that help you become yourself.'];
let last;
function nextQuote(){
try{last=last||localStorage.getItem('lastQuote')}catch(e){}
const pool=quotes.filter(q=>q!==last);
last=pool[Math.floor(Math.random()*pool.length)];try{localStorage.setItem('lastQuote',last)}catch(e){}
return '“'+last+'”'}
function set(v){open=v;if(v){const q=document.getElementById('quote');q.textContent=nextQuote();
const u=document.createElement('span');u.id='urdu';u.lang='ur';u.dir='rtl';u.textContent=urdu[quotes.indexOf(last)];q.append(u)}gift.classList.toggle('open',v);clearInterval(timer);
if(v){setTimeout(()=>{if(!open)return;card.classList.add('show');gift.style.visibility=tag.style.visibility=head.style.visibility='hidden'},800);
if(!calm){burst();timer=setInterval(burst,900)}}
else{card.classList.remove('show');gift.style.visibility=tag.style.visibility=head.style.visibility='';sparks=[]}}
gift.onclick=()=>{if(!open)set(true)};tag.onclick=()=>{if(!open)set(true)};
document.getElementById('again').onclick=()=>{set(false);gift.hidden=tag.hidden=true;
head.textContent='A New Year greeting';input.value='';
document.getElementById('start').hidden=false;input.focus()};
const input=document.getElementById('name');
input.addEventListener('input',e=>{if(e.isComposing)return;
const v=input.value,u=v.replace(/(^|\s)(\S)/g,(m,s,ch)=>s+ch.toUpperCase());
if(u!==v){const a=input.selectionStart,b=input.selectionEnd;input.value=u;input.setSelectionRange(a,b)}});
const places=document.querySelectorAll('.place'),dots=document.getElementById('dots'),hues=[0,35,75,-35];let spot=0,auto;
function slide(i){spot=i;places.forEach((p,j)=>p.classList.toggle('on',i===j));
[...dots.children].forEach((d,j)=>d.setAttribute('aria-current',i===j));
document.getElementById('bg').style.filter='hue-rotate('+hues[i]+'deg)'}
function play(){clearInterval(auto);if(!calm)auto=setInterval(()=>slide((spot+1)%places.length),6000)}
places.forEach((p,i)=>{const d=document.createElement('button');d.setAttribute('aria-label','Show '+p.querySelector('text').textContent);d.onclick=()=>{slide(i);play()};dots.append(d)});
slide(0);play();
const urdu=[
'ہر روز اٹھایا گیا چھوٹا قدم ایک قابلِ فخر سال بن جاتا ہے۔',
'نیا سال ایک نیا صفحہ ہے، اسے ہمت سے لکھیے۔',
'ترقی اسی لمحے شروع ہوتی ہے جب آپ آغاز کا فیصلہ کرتے ہیں۔',
'آپ کی کوشش مسلسل اور امیدیں بلند رہیں۔',
'آنے والا ہر چیلنج مضبوط بننے کا ایک موقع ہے۔',
'کامیابی خاموشی سے، ایک ایک دیانت دار دن سے بنتی ہے۔',
'سیکھتے رہیے، نئے دروازے کھلتے رہیں گے۔',
'جہاں ہیں وہیں سے شروع کیجیے اور اپنی پوری کوشش کیجیے۔',
'صبر اور استقامت منصوبوں کو نتائج میں بدل دیتے ہیں۔',
'آپ کی مہربانی آپ کے خوابوں جتنی دور تک پہنچے۔',
'گزرے کل نے سکھایا، آج آپ کے ہاتھ میں ہے۔',
'بہترین مقصد وہ ہیں جو آپ کو اپنی اصل پہچان تک لے جائیں۔'];
function start(){const n=input.value.trim().replace(/(^|\s)(\S)/g,(m,s,ch)=>s+ch.toUpperCase());
if(!n){document.getElementById('error').textContent='Please enter your name to continue.';input.focus();return}
head.textContent=n+', your gift is ready';
document.getElementById('wish').textContent='Happy New Year 2027, '+n;
document.getElementById('start').hidden=true;gift.hidden=tag.hidden=false;gift.focus()}
document.getElementById('go').onclick=start;
input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();start()}};

const topBox=document.getElementById('top');
new ResizeObserver(()=>document.querySelector('main').style.setProperty('padding-top',topBox.offsetHeight+24+'px','important'),document.documentElement.style.setProperty('--th',topBox.offsetHeight+22+'px')).observe(topBox);
