const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

let scale = 1;
function resize() {
  const maxW = Math.min(window.innerWidth, 960);
  const maxH = Math.min(window.innerHeight, 560);
  const aspect = 960 / 560;
  if (maxW / maxH > aspect) { canvas.height = maxH; canvas.width = maxH * aspect; }
  else { canvas.width = maxW; canvas.height = maxW / aspect; }
  scale = canvas.width / 960;
}
resize();
window.addEventListener('resize', resize);

// ── GUNS ────────────────────────────────────────────────────────────────
const GUNS = [
  {
    name: 'Plasma Ray',
    color: '#e8900a', barrel: '#333', glow: '#ffe066',
    bulletColor: '#ffe066', bulletGlow: '#ffaa00',
    fireRate: 1, spread: 0, bulletSpeed: 18,
    desc: 'Balanced starter gun',
    draw(s) {
      ctx.fillStyle = this.color;
      ctx.beginPath(); ctx.roundRect(-28*s,-14*s,58*s,28*s,6*s); ctx.fill();
      ctx.fillStyle = '#333';
      ctx.fillRect(22*s,-8*s,42*s,16*s);
      for(let i=0;i<5;i++){ctx.fillStyle=i%2?'#222':'#555';ctx.fillRect((24+i*7)*s,-8*s,6*s,16*s);}
      ctx.fillStyle='#c07008';ctx.beginPath();ctx.roundRect(-20*s,10*s,22*s,22*s,4*s);ctx.fill();
      ctx.fillStyle='#4af';ctx.beginPath();ctx.arc(-2*s,0,5*s,0,Math.PI*2);ctx.fill();
    }
  },
  {
    name: 'Frost Cannon',
    color: '#2299dd', barrel: '#0a4466', glow: '#88eeff',
    bulletColor: '#88eeff', bulletGlow: '#44aaff',
    fireRate: 0.7, spread: 0.08, bulletSpeed: 20,
    desc: 'Fast shots, slight spread',
    draw(s) {
      ctx.fillStyle = '#2299dd';
      ctx.beginPath(); ctx.roundRect(-30*s,-16*s,60*s,32*s,8*s); ctx.fill();
      ctx.fillStyle='#0a4466';
      ctx.fillRect(20*s,-10*s,50*s,20*s);
      ctx.fillStyle='#88eeff';
      ctx.fillRect(55*s,-4*s,18*s,8*s);
      ctx.fillStyle='#44aaff';ctx.beginPath();ctx.arc(0,0,8*s,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#1166aa';ctx.beginPath();ctx.roundRect(-24*s,12*s,24*s,24*s,5*s);ctx.fill();
      ctx.strokeStyle='#88eeff';ctx.lineWidth=2*s;
      ctx.beginPath();ctx.arc(-4*s,17*s,8*s,0,Math.PI);ctx.stroke();
    }
  },
  {
    name: 'Inferno',
    color: '#cc3300', barrel: '#661100', glow: '#ff6600',
    bulletColor: '#ff6600', bulletGlow: '#ffaa00',
    fireRate: 0.5, spread: 0.18, bulletSpeed: 15,
    desc: 'Triple burst, heavy spread',
    burst: 3,
    draw(s) {
      ctx.fillStyle='#cc3300';ctx.beginPath();ctx.roundRect(-28*s,-18*s,56*s,36*s,7*s);ctx.fill();
      for(let i=0;i<3;i++){
        ctx.fillStyle='#440000';
        ctx.fillRect(18*s,(-12+i*10)*s,46*s,8*s);
        ctx.fillStyle='#882200';
        ctx.fillRect(56*s,(-11+i*10)*s,14*s,6*s);
      }
      ctx.fillStyle='#993300';ctx.beginPath();ctx.roundRect(-22*s,14*s,20*s,26*s,5*s);ctx.fill();
      ctx.fillStyle='#ff6600';ctx.beginPath();ctx.arc(0,0,6*s,0,Math.PI*2);ctx.fill();
    }
  },
  {
    name: 'Volt Striker',
    color: '#9933ff', barrel: '#440088', glow: '#cc88ff',
    bulletColor: '#cc88ff', bulletGlow: '#9933ff',
    fireRate: 1.5, spread: 0, bulletSpeed: 22,
    desc: 'Slow but powerful shot',
    bigBullet: true,
    draw(s) {
      ctx.fillStyle='#9933ff';ctx.beginPath();ctx.roundRect(-32*s,-15*s,60*s,30*s,8*s);ctx.fill();
      ctx.fillStyle='#440088';ctx.fillRect(20*s,-9*s,44*s,18*s);
      ctx.fillStyle='#cc88ff';
      for(let i=0;i<3;i++){ctx.fillRect((22+i*12)*s,-5*s,8*s,10*s);}
      ctx.fillStyle='#6600cc';ctx.beginPath();ctx.roundRect(-26*s,12*s,22*s,26*s,5*s);ctx.fill();
      ctx.strokeStyle='#cc88ff';ctx.lineWidth=3*s;
      ctx.beginPath();ctx.arc(4*s,18*s,9*s,0,Math.PI);ctx.stroke();
      ctx.fillStyle='#ff88ff';ctx.beginPath();ctx.arc(4*s,0,7*s,0,Math.PI*2);ctx.fill();
    }
  },
  {
    name: 'Shadow Mk2',
    color: '#222233', barrel: '#111122', glow: '#44ff88',
    bulletColor: '#44ff88', bulletGlow: '#00cc55',
    fireRate: 0.3, spread: 0.05, bulletSpeed: 25,
    desc: 'Rapid fire sniper',
    draw(s) {
      ctx.fillStyle='#222233';ctx.beginPath();ctx.roundRect(-30*s,-12*s,58*s,24*s,5*s);ctx.fill();
      ctx.fillStyle='#111122';ctx.fillRect(16*s,-7*s,56*s,14*s);
      ctx.fillStyle='#33ff77';ctx.fillRect(64*s,-3*s,12*s,6*s);
      ctx.fillStyle='#1a1a2e';ctx.beginPath();ctx.roundRect(-24*s,10*s,20*s,22*s,4*s);ctx.fill();
      ctx.fillStyle='#44ff88';
      ctx.beginPath();ctx.arc(-4*s,0,4*s,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#00cc44';
      ctx.fillRect(0,-2*s,20*s,4*s);
      ctx.strokeStyle='#44ff88';ctx.lineWidth=2*s;
      ctx.beginPath();ctx.arc(8*s,-12*s,8*s,0,Math.PI*2);ctx.stroke();
      ctx.beginPath();ctx.moveTo(4*s,-12*s);ctx.lineTo(12*s,-12*s);ctx.stroke();
      ctx.beginPath();ctx.moveTo(8*s,-16*s);ctx.lineTo(8*s,-8*s);ctx.stroke();
    }
  }
];

let selectedGun = 0;
let currentGun = GUNS[0];

// ── STATE ───────────────────────────────────────────────────────────────
let state = 'home';
let score=0, highScore=0, lives=3, combo=0, maxCombo=0, newHigh=false;
let boxes=[], bullets=[], particles=[], floaters=[];
let gunAngle=0, gunFlash=0, fireTimer=0;
let spawnTimer=0, spawnInterval=120, speedMult=1, frameCount=0;

const GUN_X=110, GUN_Y=280;

// ── BOX TYPES ────────────────────────────────────────────────────────────
const BOX_TYPES = [
  { type:'wood',  color:'#8B5E3C', accent:'#6B3E1C', border:'#fff',    label:'',    pts:10,  hp:1 },
  { type:'bonus', color:'#22aa44', accent:'#115522', border:'#55ff88', label:'100', pts:100, hp:1 },
  { type:'metal', color:'#7a8fa8', accent:'#4a5f78', border:'#aaddff', label:'⊕',  pts:25,  hp:2 },
  { type:'bomb',  color:'#cc2222', accent:'#881111', border:'#ff6666', label:'💥', pts:50,  hp:1 },
  { type:'gold', color:'#FFD700', accent:'#a18900', border:'#f8e36a', label: '⭐', pts:200, hp:5 }
];
function weightedType(){const r=Math.random();return r<0.45?BOX_TYPES[0]:r<0.65?BOX_TYPES[2]:r<0.80?BOX_TYPES[1]:r<0.92?BOX_TYPES[3]:BOX_TYPES[4];}

function spawnBox(){
  const t=weightedType();
  const lanes=[130,195,265,335];
  const y=lanes[Math.floor(Math.random()*lanes.length)]*scale+(Math.random()-0.5)*20*scale;
  boxes.push({x:canvas.width+50,y,w:72*scale,h:72*scale,type:t,hp:t.hp,maxHp:t.hp,
    speed:(2.2+Math.random()*0.8)*scale*speedMult,id:Math.random()});
}

function spawnParticles(x,y,color,count=8){
  for(let i=0;i<count;i++){
    const a=(Math.PI*2*i)/count+Math.random()*0.5;
    const spd=(2+Math.random()*4)*scale;
    particles.push({x,y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,life:1,decay:0.04+Math.random()*0.03,r:(4+Math.random()*6)*scale,color});
  }
}
function floatText(x,y,text,color='#fff'){floaters.push({x,y,text,color,life:1,vy:-1.5*scale});}

// ── DRAW HELPERS ─────────────────────────────────────────────────────────
function drawBG(){
  ctx.fillStyle='#1a6b7a';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle='rgba(0,200,220,0.18)';ctx.lineWidth=1;
  const gs=38*scale;
  for(let x=0;x<canvas.width;x+=gs){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke();}
  for(let y=0;y<canvas.height;y+=gs){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(canvas.width,y);ctx.stroke();}
}

function drawGun(){
  const gx=GUN_X*scale, gy=GUN_Y*scale;
  ctx.save();
  ctx.translate(gx,gy);
  ctx.rotate(gunAngle);
  currentGun.draw(scale);
  if(gunFlash>0){
    ctx.globalAlpha=gunFlash;
    ctx.fillStyle=currentGun.glow;
    ctx.shadowColor=currentGun.glow;ctx.shadowBlur=20*scale;
    ctx.beginPath();ctx.ellipse(68*scale,0,20*scale*gunFlash,10*scale*gunFlash,0,0,Math.PI*2);ctx.fill();
    ctx.globalAlpha=1;ctx.shadowBlur=0;
  }
  ctx.restore();
}

function drawBox(b){
  const t=b.type;
  ctx.save();ctx.translate(b.x,b.y);
  ctx.fillStyle='rgba(0,0,0,0.3)';ctx.fillRect(-b.w/2+4*scale,-b.h/2+4*scale,b.w,b.h);
  ctx.fillStyle=t.color;ctx.strokeStyle=t.border;ctx.lineWidth=3*scale;
  ctx.beginPath();ctx.roundRect(-b.w/2,-b.h/2,b.w,b.h,8*scale);ctx.fill();ctx.stroke();
  ctx.fillStyle=t.accent;
  ctx.beginPath();ctx.roundRect(-b.w/2+8*scale,-b.h/2+8*scale,b.w-16*scale,b.h-16*scale,4*scale);ctx.fill();
  if(t.label){
    ctx.fillStyle='#fff';ctx.font=`bold ${18*scale}px Arial Black`;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(t.label,0,0);
  } else if(t.type==='wood'){
    ctx.strokeStyle='rgba(255,255,255,0.15)';ctx.lineWidth=2*scale;
    for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(-b.w/2+10*scale,i*14*scale);ctx.lineTo(b.w/2-10*scale,i*14*scale);ctx.stroke();}
  }
  if(b.maxHp>1){
    const bw=b.w-10*scale;
    ctx.fillStyle='#222';ctx.fillRect(-bw/2,b.h/2-10*scale,bw,6*scale);
    ctx.fillStyle='#4af';ctx.fillRect(-bw/2,b.h/2-10*scale,bw*(b.hp/b.maxHp),6*scale);
  }
  const rv=5*scale;
  [[-b.w/2+rv,-b.h/2+rv],[b.w/2-rv,-b.h/2+rv],[-b.w/2+rv,b.h/2-rv],[b.w/2-rv,b.h/2-rv]].forEach(([cx,cy])=>{
    ctx.fillStyle='rgba(255,255,255,0.4)';ctx.beginPath();ctx.arc(cx,cy,3*scale,0,Math.PI*2);ctx.fill();
  });
  ctx.restore();
}

function drawBullet(b){
  ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));
  ctx.shadowColor=b.glow;ctx.shadowBlur=12*scale;
  const sz=b.big?2:1;
  ctx.fillStyle=b.color;ctx.fillRect(-12*scale,-3*sz*scale,22*scale,6*sz*scale);
  ctx.fillStyle='#fff';ctx.fillRect(-8*scale,-2*sz*scale,14*scale,4*sz*scale);
  ctx.restore();
}

function drawHUD(){
  for(let i=0;i<3;i++){
    ctx.font=`bold ${28*scale}px Arial Black`;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillStyle=i<lives?'#ffffff':'#334';
    ctx.fillText('✕',(canvas.width/2-60*scale)+i*54*scale,36*scale);
  }
  ctx.textAlign='left';ctx.fillStyle='#aaa';ctx.font=`${12*scale}px Arial`;ctx.fillText('SCORE',18*scale,20*scale);
  ctx.fillStyle='#ffe066';ctx.font=`bold ${26*scale}px Arial Black`;ctx.fillText(score,18*scale,44*scale);
  ctx.fillStyle=currentGun.bulletGlow;ctx.font=`bold ${11*scale}px Arial`;ctx.textAlign='left';
  ctx.fillText('🔫 '+currentGun.name,18*scale,canvas.height-12*scale);
  if(combo>1){
    ctx.textAlign='right';
    ctx.fillStyle='#4af';ctx.font=`bold ${11*scale}px Arial`;ctx.fillText('COMBO',canvas.width-14*scale,20*scale);
    ctx.fillStyle=combo>=5?'#ff6':'#4af';ctx.font=`bold ${28*scale}px Arial Black`;
    ctx.fillText(`×${combo}`,canvas.width-14*scale,48*scale);
  }
  ctx.textAlign='right';ctx.fillStyle='rgba(255,255,255,0.3)';ctx.font=`${11*scale}px Arial`;
  ctx.fillText(`BEST: ${highScore}`,canvas.width-12*scale,canvas.height-10*scale);
  if(newHigh && state==='play'){
    ctx.save();ctx.globalAlpha=0.5+0.5*Math.sin(frameCount*0.1);
    ctx.fillStyle='#ffe066';ctx.font=`bold ${18*scale}px Arial Black`;ctx.textAlign='center';
    ctx.fillText('✦ NEW HIGHSCORE ✦',canvas.width/2,canvas.height-16*scale);
    ctx.restore();
  }
  ctx.fillStyle='rgba(100,200,255,0.7)';
  const px=canvas.width/2-18*scale, py=canvas.height-38*scale;
  ctx.fillRect(px,py,8*scale,22*scale);ctx.fillRect(px+13*scale,py,8*scale,22*scale);
  ctx.fillStyle='rgba(255,200,100,0.8)';ctx.font=`bold ${16*scale}px Arial`;ctx.textAlign='center';
  ctx.fillText('⌂',canvas.width/2+40*scale,canvas.height-22*scale);
}

function drawParticles(){
  particles.forEach(p=>{ctx.globalAlpha=p.life;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.r*p.life,0,Math.PI*2);ctx.fill();});
  ctx.globalAlpha=1;
}
function drawFloaters(){
  floaters.forEach(f=>{ctx.globalAlpha=f.life;ctx.fillStyle=f.color;ctx.font=`bold ${16*scale}px Arial Black`;ctx.textAlign='center';ctx.fillText(f.text,f.x,f.y);});
  ctx.globalAlpha=1;
}

// ── SHOOT ────────────────────────────────────────────────────────────────
function shoot(mx,my){
  if(state!=='play') return;
  if(fireTimer>0) return;
  fireTimer=currentGun.fireRate*30;
  const gx=GUN_X*scale, gy=GUN_Y*scale;
  const dx=mx-gx, dy=my-gy;
  const len=Math.sqrt(dx*dx+dy*dy)||1;
  gunAngle=Math.atan2(dy,dx)*0.4;
  gunFlash=1;
  const count=currentGun.burst||1;
  for(let b=0;b<count;b++){
    const spread=(Math.random()-0.5)*currentGun.spread*2;
    const spd=currentGun.bulletSpeed*scale;
    const ang=Math.atan2(dy,dx)+spread;
    const barrel=68*scale;
    bullets.push({
      x:gx+Math.cos(gunAngle)*barrel, y:gy+Math.sin(gunAngle)*barrel,
      vx:Math.cos(ang)*spd, vy:Math.sin(ang)*spd,
      color:currentGun.bulletColor, glow:currentGun.bulletGlow,
      big:currentGun.bigBullet||false
    });
  }
}

// ── UPDATE ───────────────────────────────────────────────────────────────
function update(){
  if(state!=='play') return;
  frameCount++;
  gunFlash=Math.max(0,gunFlash-0.15);
  gunAngle*=0.92;
  if(fireTimer>0) fireTimer--;
  speedMult=1+Math.floor(score/200)*0.1;
  spawnInterval=Math.max(45,120-Math.floor(score/100)*7);
  spawnTimer++;
  if(spawnTimer>=spawnInterval){spawnBox();spawnTimer=0;}
  boxes.forEach(b=>{b.x-=b.speed;});
  bullets.forEach(b=>{b.x+=b.vx;b.y+=b.vy;});
  bullets=bullets.filter(b=>b.x<canvas.width+30&&b.x>-30&&b.y>-30&&b.y<canvas.height+30);
  for(let bi=bullets.length-1;bi>=0;bi--){
    const bull=bullets[bi];
    for(let xi=boxes.length-1;xi>=0;xi--){
      const box=boxes[xi];
      if(Math.abs(bull.x-box.x)<box.w/2&&Math.abs(bull.y-box.y)<box.h/2){
        bullets.splice(bi,1);
        box.hp--;
        spawnParticles(box.x,box.y,box.type.border,6);
        if(box.hp<=0){
          combo++;if(combo>maxCombo)maxCombo=combo;
          const pts=box.type.pts*Math.max(1,Math.floor(combo/3));
          score+=pts;if(score>highScore){highScore=score;newHigh=true;}
          floatText(box.x,box.y-30*scale,`+${pts}`,box.type.border);
          spawnParticles(box.x,box.y,box.type.color,14);
          boxes.splice(xi,1);
        }
        break;
      }
    }
  }
  for(let i=boxes.length-1;i>=0;i--){
    if(boxes[i].x<-boxes[i].w){boxes.splice(i,1);lives--;combo=0;if(lives<=0){state='over';return;}}
  }
  particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=0.1*scale;p.life-=p.decay;});
  particles=particles.filter(p=>p.life>0);
  floaters.forEach(f=>{f.y+=f.vy;f.life-=0.025;});
  floaters=floaters.filter(f=>f.life>0);
}

// ── SCREENS ──────────────────────────────────────────────────────────────
function drawHome(){
  drawBG();
  ctx.fillStyle='rgba(0,0,0,0.62)';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.textAlign='center';
  ctx.shadowColor='#ffe066';ctx.shadowBlur=30*scale;
  ctx.fillStyle='#ffe066';ctx.font=`bold ${50*scale}px Arial Black`;
  ctx.fillText('SHOOT THE BOX',canvas.width/2,100*scale);
  ctx.shadowBlur=0;
  ctx.fillStyle='#4af';ctx.font=`${16*scale}px Arial`;
  ctx.fillText('Destroy boxes before they reach the gun!',canvas.width/2,138*scale);
  const legend=[['🟫','Wood','10pts'],['🟩','Bonus','100pts'],['⬜','Metal','25pts (2 HP)'],['🟥','Bomb','50pts'],['⭐','Golden','200pts']];
  legend.forEach(([ico,name,pts],i)=>{
    const lx=canvas.width/2-200*scale+i*120*scale;
    ctx.fillStyle='rgba(255,255,255,0.08)';
    ctx.beginPath();ctx.roundRect(lx-44*scale,158*scale,90*scale,54*scale,8*scale);ctx.fill();
    ctx.font=`${20*scale}px Arial`;ctx.fillText(ico,lx,182*scale);
    ctx.fillStyle='#fff';ctx.font=`bold ${10*scale}px Arial`;ctx.fillText(name,lx,198*scale);
    ctx.fillStyle='#ffe066';ctx.font=`${10*scale}px Arial`;ctx.fillText(pts,lx,210*scale);
  });
  btn(canvas.width/2-100*scale,234*scale,200*scale,50*scale,'▶  PLAY','#22cc55','#fff',22*scale);
  btn(canvas.width/2-100*scale,296*scale,200*scale,50*scale,'🔫  SELECT GUN','#2266cc','#fff',18*scale);
  if(highScore>0){
    ctx.fillStyle='rgba(255,255,255,0.35)';ctx.font=`${13*scale}px Arial`;
    ctx.fillText(`Best Score: ${highScore}`,canvas.width/2,370*scale);
  }
}

function btn(x,y,w,h,label,bg,fg,fs){
  ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(x,y,w,h,10*scale);ctx.fill();
  ctx.fillStyle=fg;ctx.font=`bold ${fs}px Arial Black`;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(label,x+w/2,y+h/2);ctx.textBaseline='alphabetic';
}

function drawGunSelect(){
  drawBG();
  ctx.fillStyle='rgba(0,0,0,0.75)';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.textAlign='center';ctx.fillStyle='#ffe066';ctx.font=`bold ${32*scale}px Arial Black`;
  ctx.fillText('SELECT YOUR GUN',canvas.width/2,50*scale);
  const cols=3;
  const cardW=240*scale, cardH=160*scale;
  const startX=canvas.width/2-(cols*cardW+(cols-1)*18*scale)/2;
  const startY=80*scale;
  GUNS.forEach((g,i)=>{
    const col=i%cols, row=Math.floor(i/cols);
    const cx=startX+col*(cardW+18*scale);
    const cy=startY+row*(cardH+14*scale);
    const sel=i===selectedGun;
    ctx.fillStyle=sel?'rgba(255,220,50,0.18)':'rgba(255,255,255,0.06)';
    ctx.strokeStyle=sel?'#ffe066':g.bulletGlow;
    ctx.lineWidth=sel?3*scale:1.5*scale;
    ctx.beginPath();ctx.roundRect(cx,cy,cardW,cardH,10*scale);ctx.fill();ctx.stroke();
    ctx.save();
    ctx.translate(cx+cardW*0.38,cy+cardH*0.44);
    g.draw(scale*0.75);
    ctx.restore();
    ctx.fillStyle=sel?'#ffe066':g.bulletGlow;
    ctx.font=`bold ${13*scale}px Arial Black`;ctx.textAlign='left';
    ctx.fillText(g.name,cx+8*scale,cy+cardH-36*scale);
    ctx.fillStyle='rgba(255,255,255,0.6)';ctx.font=`${10*scale}px Arial`;
    ctx.fillText(g.desc,cx+8*scale,cy+cardH-20*scale);
    if(sel){
      ctx.fillStyle='#ffe066';ctx.font=`bold ${10*scale}px Arial`;ctx.textAlign='right';
      ctx.fillText('SELECTED ✓',cx+cardW-8*scale,cy+cardH-24*scale);
    }
  });
  btn(canvas.width/2-90*scale,canvas.height-62*scale,180*scale,44*scale,'✓  CONFIRM','#22cc55','#fff',18*scale);
  btn(18*scale,canvas.height-62*scale,100*scale,44*scale,'← BACK','#555','#fff',14*scale);
}

function drawPause(){
  ctx.fillStyle='rgba(0,0,0,0.65)';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font=`bold ${36*scale}px Arial Black`;
  ctx.fillText('PAUSED',canvas.width/2,canvas.height/2-30*scale);
  btn(canvas.width/2-90*scale,canvas.height/2+10*scale,180*scale,44*scale,'▶ RESUME','#22cc55','#fff',18*scale);
  btn(canvas.width/2-90*scale,canvas.height/2+66*scale,180*scale,44*scale,'⌂ HOME','#cc8800','#fff',16*scale);
}

function drawOver(){
  drawBG();
  ctx.fillStyle='rgba(0,0,0,0.72)';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.textAlign='center';
  ctx.shadowColor='#ff4444';ctx.shadowBlur=30*scale;
  ctx.fillStyle='#ff4444';ctx.font=`bold ${46*scale}px Arial Black`;
  ctx.fillText('GAME OVER',canvas.width/2,canvas.height/2-90*scale);
  ctx.shadowBlur=0;
  ctx.fillStyle='#ffe066';ctx.font=`bold ${30*scale}px Arial Black`;
  ctx.fillText(`Score: ${score}`,canvas.width/2,canvas.height/2-40*scale);
  if(newHigh){ctx.fillStyle='#ffcc00';ctx.font=`bold ${18*scale}px Arial`;ctx.fillText('★ NEW HIGHSCORE! ★',canvas.width/2,canvas.height/2-4*scale);}
  ctx.fillStyle='rgba(255,255,255,0.5)';ctx.font=`${13*scale}px Arial`;
  ctx.fillText(`Best: ${highScore}   Max Combo: ×${maxCombo}   Gun: ${currentGun.name}`,canvas.width/2,canvas.height/2+28*scale);
  btn(canvas.width/2-100*scale,canvas.height/2+54*scale,200*scale,48*scale,'↺  PLAY AGAIN','#22cc55','#fff',20*scale);
  btn(canvas.width/2-100*scale,canvas.height/2+114*scale,200*scale,48*scale,'⌂  HOME','#cc8800','#fff',18*scale);
}

// ── GAME LOOP ─────────────────────────────────────────────────────────────
function gameLoop(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  if(state==='home') drawHome();
  else if(state==='gunselect') drawGunSelect();
  else if(state==='play'){
    update();
    drawBG();boxes.forEach(drawBox);bullets.forEach(drawBullet);
    drawGun();drawParticles();drawFloaters();drawHUD();
  } else if(state==='pause'){
    drawBG();boxes.forEach(drawBox);drawGun();drawHUD();drawPause();
  } else if(state==='over') drawOver();
  requestAnimationFrame(gameLoop);
}

function startGame(){
  score=0;lives=3;combo=0;maxCombo=0;boxes=[];bullets=[];particles=[];floaters=[];
  spawnTimer=0;spawnInterval=120;speedMult=1;frameCount=0;gunAngle=0;gunFlash=0;fireTimer=0;
  newHigh=false;currentGun=GUNS[selectedGun];state='play';
}

// ── INPUT ─────────────────────────────────────────────────────────────────
function getPos(e){
  const r=canvas.getBoundingClientRect();
  if(e.touches) return{x:(e.touches[0].clientX-r.left)*(canvas.width/r.width),y:(e.touches[0].clientY-r.top)*(canvas.height/r.height)};
  return{x:(e.clientX-r.left)*(canvas.width/r.width),y:(e.clientY-r.top)*(canvas.height/r.height)};
}

function handleInput(x,y){
  if(state==='home'){
    if(inRect(x,y,canvas.width/2-100*scale,234*scale,200*scale,50*scale)){startGame();return;}
    if(inRect(x,y,canvas.width/2-100*scale,296*scale,200*scale,50*scale)){state='gunselect';return;}
  }
  else if(state==='gunselect'){
    const cols=3,cardW=240*scale,cardH=160*scale;
    const startX=canvas.width/2-(cols*cardW+(cols-1)*18*scale)/2;
    const startY=80*scale;
    GUNS.forEach((g,i)=>{
      const col=i%cols,row=Math.floor(i/cols);
      const cx=startX+col*(cardW+18*scale),cy=startY+row*(cardH+14*scale);
      if(inRect(x,y,cx,cy,cardW,cardH)) selectedGun=i;
    });
    if(inRect(x,y,canvas.width/2-90*scale,canvas.height-62*scale,180*scale,44*scale)){state='home';return;}
    if(inRect(x,y,18*scale,canvas.height-62*scale,100*scale,44*scale)){state='home';return;}
  }
  else if(state==='play'){
    const ppx=canvas.width/2-18*scale,ppy=canvas.height-38*scale;
    if(inRect(x,y,ppx-5*scale,ppy-5*scale,50*scale,34*scale)){state='pause';return;}
    if(inRect(x,y,canvas.width/2+28*scale,canvas.height-36*scale,30*scale,24*scale)){state='home';return;}
    shoot(x,y);
  }
  else if(state==='pause'){
    if(inRect(x,y,canvas.width/2-90*scale,canvas.height/2+10*scale,180*scale,44*scale)){state='play';return;}
    if(inRect(x,y,canvas.width/2-90*scale,canvas.height/2+66*scale,180*scale,44*scale)){state='home';return;}
  }
  else if(state==='over'){
    if(inRect(x,y,canvas.width/2-100*scale,canvas.height/2+54*scale,200*scale,48*scale)){startGame();return;}
    if(inRect(x,y,canvas.width/2-100*scale,canvas.height/2+114*scale,200*scale,48*scale)){state='home';return;}
  }
}

function inRect(x,y,rx,ry,rw,rh){return x>=rx&&x<=rx+rw&&y>=ry&&y<=ry+rh;}

canvas.addEventListener('click',e=>{const{x,y}=getPos(e);handleInput(x,y);});
canvas.addEventListener('touchstart',e=>{e.preventDefault();const{x,y}=getPos(e);handleInput(x,y);},{passive:false});

gameLoop();
