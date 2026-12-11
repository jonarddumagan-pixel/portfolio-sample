var R=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var TH=[['guardian','Crimson Guardian'],['vigilante','Night Vigilante'],['titan','Emerald Titan'],['armor','Golden Armor']],ti=0,tt=document.getElementById('toast');
document.getElementById('theme').onclick=function(){ti=(ti+1)%TH.length;R.dataset.theme=TH[ti][0];tt.textContent=TH[ti][1];tt.classList.add('show');clearTimeout(tt._t);tt._t=setTimeout(function(){tt.classList.remove('show')},1500);setTimeout(function(){(window.__gls||[]).forEach(function(f){f()})},0)};
function scr(el){var t=el.getAttribute('data-t')||el.textContent;el.setAttribute('data-t',t);if(reduce){el.textContent=t;return}var f=0,n=26,ch='ABCDEFGHJKLMNPRSTUVWXYZ#%&*?';clearInterval(el._i);el._i=setInterval(function(){f++;var k=Math.floor(f/n*t.length),o='';for(var i=0;i<t.length;i++)o+=(i<k||t[i]===' ')?t[i]:ch[Math.floor(Math.random()*ch.length)];el.textContent=o;if(f>=n){clearInterval(el._i);el.textContent=t}},34)}
function spw(el){[].slice.call(el.childNodes).forEach(function(n){if(n.nodeType===3){var f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w))f.appendChild(document.createTextNode(w));else{var s=document.createElement('span');s.className='wd';s.textContent=w;f.appendChild(s)}});n.parentNode.replaceChild(f,n)}else if(n.nodeType===1)spw(n)})}
document.querySelectorAll('.sub,.t p,.pd').forEach(function(e){spw(e);[].forEach.call(e.querySelectorAll('.wd'),function(w,i){w.style.setProperty('--w',i)})});
var views=[].slice.call(document.querySelectorAll('main .view')),nl=[].slice.call(document.querySelectorAll('#nav a'));
function go(id){id=(typeof id==='string'&&id)||(location.hash||'#home').slice(1);if(!views.some(function(v){return v.id===id}))id='home';views.forEach(function(v){var on=v.id===id;v.classList.toggle('on',on);if(on)[].forEach.call(v.querySelectorAll('.t,.fc'),function(t,n){t.style.setProperty('--i',n)})});nl.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+id)});window.scrollTo(0,0);var hh=document.querySelector('#'+id+'>h2');if(hh)scr(hh)}
var LB={home:'Home',about:'About',skills:'Skills',projects:'Projects',mobile:'Mobile Apps',certs:'Certifications',experience:'Experience',contact:'Contact'},busy=false,skip=false,cur='home',trr=document.getElementById('tr'),ttl=document.getElementById('ttl');
function curId(){var v=document.querySelector('main .view.on');return v?v.id:'home'}
function nav(id,x,y){if(busy||!LB[id]||id===curId())return;
 if(reduce){if(location.hash!=='#'+id){skip=true;location.hash='#'+id}go(id);return}
 busy=true;var W=innerWidth,H=innerHeight,cvt=document.getElementById('trc'),dpr=Math.min(devicePixelRatio||1,1.5);
 ttl.innerHTML='';LB[id].split('').forEach(function(c,i){var s=document.createElement('span');s.className='tl';s.style.setProperty('--i',i);s.innerHTML=c===' '?'&nbsp;':c;ttl.appendChild(s)});
 document.getElementById('kick').textContent='Now entering';
 var old=document.querySelector('main .view.on');if(old)old.classList.add('out');
 trr.classList.remove('unc');void trr.offsetWidth;trr.classList.add('cover');
 setTimeout(function(){document.body.classList.add('shk');setTimeout(function(){document.body.classList.remove('shk')},480)},650);
 setTimeout(function(){if(location.hash!=='#'+id){skip=true;location.hash='#'+id}if(old)old.classList.remove('out');go(id);trr.classList.remove('cover');void trr.offsetWidth;trr.classList.add('unc')},1250);
 setTimeout(function(){trr.classList.remove('unc');ttl.innerHTML='';document.getElementById('kick').textContent='';busy=false},2050);
 var c=cvt.getContext&&cvt.getContext('2d');if(!c)return;
 cvt.width=W*dpr;cvt.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0);
 var S=getComputedStyle(document.documentElement),ca=S.getPropertyValue('--ac').trim(),cb=S.getPropertyValue('--ac2').trim(),cc=S.getPropertyValue('--ac3').trim(),t0=performance.now();
 function bolt(x0,tx,ty){var n=16,p=[[x0,0]];for(var i=1;i<=n;i++){var k=i/n;p.push([x0+(tx-x0)*k+(Math.random()-.5)*90*(1-k*.4),ty*k+(Math.random()-.5)*20])}var br=[];for(var b=0;b<3;b++){var s=3+Math.floor(Math.random()*(n-6)),q=[p[s]],bx=p[s][0],by=p[s][1];for(var j=0;j<6;j++){bx+=(Math.random()-.35)*(b%2?-70:70);by+=18+Math.random()*24;q.push([bx,by])}br.push(q)}return{p:p,br:br}}
 var B=[{b:bolt(W*(.25+Math.random()*.2),W*.4,H*.6),s:60,d:260},{b:bolt(W*(.6+Math.random()*.2),W*.68,H*.5),s:220,d:260}],
  SP=[],SL=[],slam=false;
 function ln(p){c.beginPath();c.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length;i++)c.lineTo(p[i][0],p[i][1]);c.stroke()}
 function wv(yy,ph,A){return A*(Math.sin(yy*.012+ph*7)*.6+Math.sin(yy*.031-ph*11)*.3+Math.sin(yy*.006+ph*3)*.5)}
 function ez(p){return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2}
 function frame(){var t=performance.now()-t0;if(t>2100){c.clearRect(0,0,W,H);return}
  c.clearRect(0,0,W,H);c.globalCompositeOperation='source-over';c.globalAlpha=1;
  var flash=0;B.forEach(function(o){var k=(t-o.s)/o.d;if(k>0&&k<1){var a=(1-k)*(Math.random()>.3?1:.35);flash=Math.max(flash,a);c.save();c.lineJoin='round';c.strokeStyle=cb;c.shadowColor=cb;c.shadowBlur=30;c.globalAlpha=a;c.lineWidth=4;ln(o.b.p);c.lineWidth=2;o.b.br.forEach(ln);c.shadowBlur=0;c.strokeStyle='#fff';c.lineWidth=1.6;ln(o.b.p);c.restore()}});
  var inP=Math.min(1,Math.max(0,t/600)),outP=Math.min(1,Math.max(0,(t-1300)/650)),A=34,pts=[],full=t>=600&&t<1300;
  if(t>0&&t<1950){c.save();c.beginPath();
   if(t<1300){var L=(W+150)*(1-ez(inP))-90*ez(inP);c.moveTo(W+300,-10);for(var yy=-10;yy<=H+10;yy+=8)c.lineTo(L+wv(yy,inP,A),yy);c.lineTo(W+300,H+10);c.closePath();var ex=L,dir=1,ph=inP}
   else{var R=(W+150)*(1-ez(outP))-90*ez(outP)+W*0+0;R=(W+150)*(1-ez(outP))-90*ez(outP);c.moveTo(-300,-10);for(var y2=-10;y2<=H+10;y2+=8)c.lineTo(R+wv(y2,outP,A),y2);c.lineTo(-300,H+10);c.closePath();var ex=R,dir=-1,ph=outP}
   c.clip();var gx=dir>0?ex:ex-W,g=c.createLinearGradient(ex,0,ex+dir*W*.9,0);g.addColorStop(0,ca);g.addColorStop(1,ca);c.fillStyle=g;c.fillRect(-400,-20,W+800,H+40);
   var sh=c.createLinearGradient(ex,0,ex+dir*W*.9,0);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.7)');c.fillStyle=sh;c.fillRect(-400,-20,W+800,H+40);
   for(var k=1;k<9;k++){c.beginPath();for(var y3=-10;y3<=H+10;y3+=10){var xx=ex+dir*(k*95)+wv(y3,ph+k*.07,A*.8);y3<0?c.moveTo(xx,y3):c.lineTo(xx,y3)}c.strokeStyle=k%2?'rgba(0,0,0,.22)':'rgba(255,255,255,.07)';c.lineWidth=26;c.stroke()}
   c.globalAlpha=.13;c.fillStyle=cc;c.textAlign='center';c.textBaseline='middle';c.font='italic 800 '+Math.round(H*.95)+'px "Barlow Condensed",Impact,sans-serif';c.fillText('R',W/2,H*.52);c.globalAlpha=1;c.restore();
   c.save();c.beginPath();var first=true;for(var y4=-10;y4<=H+10;y4+=8){var xe=ex+wv(y4,ph,A);first?c.moveTo(xe,y4):c.lineTo(xe,y4);first=false}c.lineJoin='round';c.strokeStyle=cc;c.shadowColor=cc;c.shadowBlur=26;c.lineWidth=8;c.stroke();c.shadowBlur=0;c.strokeStyle='#fff';c.lineWidth=1.6;c.stroke();c.restore()}
  if(t>650&&!slam){slam=true;for(var i=0;i<80;i++){var a=Math.random()*6.283,v=3+Math.random()*9;SP.push({x:W/2,y:H/2,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,l:1})}for(var j=0;j<90;j++)SL.push({a:Math.random()*6.283,r:90+Math.random()*180,len:160+Math.random()*520,w:.6+Math.random()*2.4})}
  if(slam){var sk=(t-650)/420;if(sk<1){c.save();c.globalAlpha=(1-sk)*.9;c.strokeStyle='#fff';SL.forEach(function(s){c.lineWidth=s.w;c.beginPath();c.moveTo(W/2+Math.cos(s.a)*s.r*(1+sk),H/2+Math.sin(s.a)*s.r*(1+sk));c.lineTo(W/2+Math.cos(s.a)*(s.r+s.len*(1+sk)),H/2+Math.sin(s.a)*(s.r+s.len*(1+sk)));c.stroke()});c.restore()}
   var rk=(t-650)/700;if(rk>0&&rk<1){c.save();c.globalAlpha=1-rk;c.strokeStyle=cc;c.lineWidth=14*(1-rk)+1;c.beginPath();c.arc(W/2,H/2,rk*Math.max(W,H)*.6,0,6.283);c.stroke();c.lineWidth=5*(1-rk)+1;c.strokeStyle='#fff';c.beginPath();c.arc(W/2,H/2,rk*Math.max(W,H)*.45,0,6.283);c.stroke();c.restore()}
   c.save();c.globalCompositeOperation='lighter';SP.forEach(function(s){s.x+=s.vx;s.y+=s.vy;s.vy+=.18;s.vx*=.985;s.l-=.016;if(s.l>0){c.globalAlpha=s.l;c.fillStyle=cc;c.beginPath();c.arc(s.x,s.y,2.4,0,6.283);c.fill()}});c.restore()}
  if(flash>0||(t>650&&t<720)){c.save();c.globalAlpha=Math.max(flash*.3,t>650&&t<720?.5*(1-(t-650)/70):0);c.fillStyle='#fff';c.fillRect(0,0,W,H);c.restore()}
  requestAnimationFrame(frame)}
 requestAnimationFrame(frame)}
addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href').slice(1);if(!LB[id])return;e.preventDefault();nav(id,e.clientX||innerWidth/2,e.clientY||innerHeight/2)});
addEventListener('hashchange',function(){if(skip){skip=false;return}go()});go();

var nm=document.getElementById('name'),k=0;
['Rene A.','Mabaso'].forEach(function(w){var d=document.createElement('span');d.className='w';d.setAttribute('aria-hidden','true');d.setAttribute('data-t',w);w.split('').forEach(function(c){var s=document.createElement('span');s.className='l';s.style.animationDelay=(k*60)+'ms,'+(1700+k*120)+'ms';k++;s.innerHTML=c===' '?'&nbsp;':c;d.appendChild(s)});nm.appendChild(d)});
var fl=document.getElementById('flip'),tw=document.getElementById('tw');
fl.onclick=function(){fl.classList.toggle('b');tw.classList.remove('bst');void tw.offsetWidth;tw.classList.add('bst');setTimeout(function(){tw.classList.remove('bst')},850)};
tw.addEventListener('pointermove',function(e){if(reduce)return;var r=tw.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tw.style.transform='rotateY('+x*10+'deg) rotateX('+(-y*10)+'deg)'});
tw.addEventListener('pointerleave',function(){tw.style.transform=''});
var st=document.getElementById('stack');
addEventListener('pointermove',function(e){if(reduce)return;st.style.setProperty('--rx',(58+(e.clientY/innerHeight-.5)*16)+'deg');st.style.setProperty('--rz',(-38+(e.clientX/innerWidth-.5)*28)+'deg')});
document.querySelectorAll('.t:not(.slot):not(.app)').forEach(function(c){c.addEventListener('pointermove',function(e){if(reduce)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='rotateY('+x*6+'deg) rotateX('+(-y*6)+'deg)'});c.addEventListener('pointerleave',function(){c.style.transform=''})});

document.getElementById('f').onsubmit=function(ev){ev.preventDefault();var n=document.getElementById('n').value,e=document.getElementById('e').value,m=document.getElementById('m').value;location.href='mailto:mabasorene666@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(m+'\n\n'+n+' ('+e+')')};

// typing role
var rl=['BSIT Student','Aspiring Developer','IT Student'],ri=0,ci=0,dl=false,re=document.getElementById('role');
(function t(){var w=rl[ri];re.textContent=w.slice(0,ci);if(!dl&&ci===w.length){dl=true;return setTimeout(t,1500)}if(dl&&ci===0){dl=false;ri=(ri+1)%rl.length}ci+=dl?-1:1;setTimeout(t,dl?35:80)})();
// scroll progress + cursor glow + card glare + magnetic buttons
var pg=document.getElementById('prog'),gw=document.getElementById('glow');
addEventListener('scroll',function(){pg.style.transform='scaleX('+(scrollY/(document.documentElement.scrollHeight-innerHeight||1))+')'},{passive:true});
addEventListener('pointermove',function(e){gw.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'});
document.querySelectorAll('.t').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--gx',(e.clientX-r.left)+'px');c.style.setProperty('--gy',(e.clientY-r.top)+'px')})});
document.querySelectorAll('.hero .btn').forEach(function(b){b.addEventListener('pointermove',function(e){if(reduce)return;var r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.22+'px,'+(e.clientY-r.top-r.height/2)*.35+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
// WebGL hero object: flowing hero cape
(function(){var box=document.getElementById('gl');if(!window.THREE||!box)return;
var rd;try{rd=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
rd.setPixelRatio(Math.min(devicePixelRatio,2));box.appendChild(rd.domElement);box.parentNode.classList.add('gl');
var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100),g=new THREE.Group();sc.add(g);
var cv=document.createElement('canvas');cv.width=512;cv.height=768;var cx=cv.getContext('2d'),tex=new THREE.CanvasTexture(cv);tex.anisotropy=4;
var C={a:'#ff3b3b',b:'#3d8bff',c:'#ffd23f'};
function paint(){var x=cx,gr=x.createLinearGradient(0,0,0,768);gr.addColorStop(0,C.a);gr.addColorStop(1,C.d||'#400');x.fillStyle=gr;x.fillRect(0,0,512,768);
 for(var i=0;i<14;i++){x.fillStyle='rgba(0,0,0,'+(i%2?.10:0)+')';x.fillRect(i*37,0,37,768)}
 x.strokeStyle=C.c;x.lineWidth=10;x.strokeRect(14,14,484,740);x.lineWidth=3;x.strokeRect(30,30,452,708);
 x.save();x.translate(256,380);x.shadowColor=C.c;x.shadowBlur=50;x.fillStyle=C.c;x.beginPath();x.moveTo(40,-250);x.lineTo(-110,40);x.lineTo(-10,40);x.lineTo(-50,250);x.lineTo(130,-60);x.lineTo(20,-60);x.closePath();x.globalAlpha=.22;x.fill();x.restore();
 x.textAlign='center';x.textBaseline='middle';x.font='italic 800 400px "Barlow Condensed",Impact,sans-serif';x.lineJoin='round';x.lineWidth=22;x.strokeStyle='rgba(0,0,0,.55)';x.strokeText('R',256,400);x.shadowColor=C.c;x.shadowBlur=40;x.fillStyle=C.c;x.fillText('R',256,400);x.shadowBlur=0;tex.needsUpdate=true}
var SX=44,SY=56,geo=new THREE.PlaneGeometry(1,1,SX,SY),pos=geo.attributes.position,base=pos.array.slice();
var mat=new THREE.MeshStandardMaterial({map:tex,side:THREE.DoubleSide,roughness:.55,metalness:.08}),cape=new THREE.Mesh(geo,mat);cape.position.y=-.2;g.add(cape);
var gold=new THREE.MeshStandardMaterial({metalness:.7,roughness:.25}),rod=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,2.9,20),gold);rod.rotation.z=Math.PI/2;rod.position.y=2.65;g.add(rod);
[-1.45,1.45].forEach(function(s){var b=new THREE.Mesh(new THREE.SphereGeometry(.2,20,20),gold);b.position.set(s,2.65,0);g.add(b)});
function sp(){var c=document.createElement('canvas');c.width=c.height=64;var q=c.getContext('2d'),r=q.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.3,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=r;q.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
var N=170,pa=new Float32Array(N*3),pv=[];for(var i=0;i<N;i++){pa[i*3]=(Math.random()-.5)*6;pa[i*3+1]=(Math.random()-.5)*7;pa[i*3+2]=(Math.random()-.5)*3;pv.push(.006+Math.random()*.014)}
var pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pa,3));var pm=new THREE.PointsMaterial({size:.22,map:sp(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),pts=new THREE.Points(pg,pm);g.add(pts);
sc.add(new THREE.AmbientLight(0xffffff,.7));var dl=new THREE.DirectionalLight(0xffffff,1.1);dl.position.set(3,4,6);sc.add(dl);var pl=new THREE.PointLight(0xffffff,1.2,25);pl.position.set(-4,0,4);sc.add(pl);
function col(){var s=getComputedStyle(document.documentElement),v=function(n){return s.getPropertyValue(n).trim()};C.a=v('--ac');C.b=v('--ac2');C.c=v('--ac3');var t=new THREE.Color(C.a);t.multiplyScalar(.22);C.d='#'+t.getHexString();gold.color.set(C.c);pm.color.set(C.c);pl.color.set(C.b);paint()}
(window.__gls=window.__gls||[]).push(col);col();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(paint);
function rs(){var w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;rd.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();cam.position.set(0,0,Math.max(10,7.4/(.828*cam.aspect)));cam.lookAt(0,0,0)}
new ResizeObserver(rs).observe(box);rs();
var tx=0,ty=0,on=true,ck=new THREE.Clock();
addEventListener('pointermove',function(e){tx=(e.clientX/innerWidth-.5);ty=(e.clientY/innerHeight-.5)});
new IntersectionObserver(function(es){on=es[0].isIntersecting}).observe(box);
function wave(t,amp){for(var i=0;i<pos.count;i++){var u=base[i*3],v=base[i*3+1],k=.5-v,w=2.3+2.1*k;
  var z=(k*.55+Math.sin(u*5.4+t*2.3-k*4.2)*.3*k*k+Math.sin(u*9.5-t*3.4+k*6)*.07*k)*amp;
  var x=u*w+Math.sin(t*1.6+k*3)*.14*k*amp,y=v*5.4-Math.sin(u*12+t*2)*.05*k*k*amp;pos.setXYZ(i,x,y,z)}
  pos.needsUpdate=true;geo.computeVertexNormals()}
function frame(t){var e=Math.min(1,t/2),ease=1-Math.pow(1-e,3);g.scale.setScalar(.6+.4*ease);wave(t,.25+.75*ease);
 g.rotation.y=Math.sin(t*.5)*.25+tx*.7;g.rotation.x=ty*.25;g.position.y=Math.sin(t*1.1)*.12-scrollY*.001;
 var p=pg.attributes.position.array;for(var i=0;i<N;i++){p[i*3+1]+=pv[i];p[i*3]+=Math.sin(t+i)*.002;if(p[i*3+1]>3.8)p[i*3+1]=-3.8}pg.attributes.position.needsUpdate=true;rd.render(sc,cam)}
function fr(){requestAnimationFrame(fr);if(on)frame(ck.getElapsedTime())}
if(reduce){wave(1,1);rd.render(sc,cam)}else fr();
})();
// page effects: embers and lightning (2D canvas)
(function(){var cv=document.getElementById('bg');if(!cv)return;var x=cv.getContext&&cv.getContext('2d');if(!x)return;
var W,H,dpr=Math.min(devicePixelRatio||1,1.5);function rs(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}addEventListener('resize',rs);rs();
var C=['#ff3b3b','#3d8bff','#ffd23f'];function col(){var s=getComputedStyle(document.documentElement);C=['--ac','--ac2','--ac3'].map(function(n){return s.getPropertyValue(n).trim()})}(window.__gls=window.__gls||[]).push(col);col();
var P=[];for(var i=0;i<70;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:.8+Math.random()*2.4,v:.25+Math.random()*.8,s:Math.random()*6,c:i%3});
var mx=0;addEventListener('pointermove',function(e){mx=e.clientX/W-.5});
var L=null,next=performance.now()+3000;
function bolt(){var x0=W*(.12+Math.random()*.76),y=0,cx=x0,pts=[[x0,0]],lim=H*(.4+Math.random()*.35);while(y<lim){y+=16+Math.random()*28;cx+=(Math.random()-.5)*74;pts.push([cx,y])}
 var br=[];for(var i=0;i<3;i++){var k=2+Math.floor(Math.random()*(pts.length-4)),b=[pts[k]],bx=pts[k][0],by=pts[k][1];for(var j=0;j<6;j++){by+=14+Math.random()*20;bx+=(Math.random()-.4)*(i%2?-62:62);b.push([bx,by])}br.push(b)}L={pts:pts,br:br,t:0}}
function path(p){x.beginPath();x.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length;i++)x.lineTo(p[i][0],p[i][1]);x.stroke()}
function draw(now,anim){x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
 P.forEach(function(p){if(anim){p.y-=p.v;p.x+=Math.sin(now/900+p.s)*.35;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}}var a=.35+.35*Math.sin(now/500+p.s),px=p.x+mx*p.r*14;x.fillStyle=C[p.c];x.globalAlpha=a*.25;x.beginPath();x.arc(px,p.y,p.r*4,0,6.283);x.fill();x.globalAlpha=a;x.beginPath();x.arc(px,p.y,p.r,0,6.283);x.fill()});
 if(anim){if(!L&&now>next){bolt();next=now+6500+Math.random()*6500}
  if(L){L.t++;var a=L.t<4?1:L.t<8?.15:L.t<12?.85:Math.max(0,1-(L.t-12)/20);x.globalAlpha=a*.07;x.fillStyle=C[1];x.fillRect(0,0,W,H);x.globalAlpha=a;x.lineJoin='round';x.strokeStyle=C[1];x.shadowColor=C[1];x.shadowBlur=26;x.lineWidth=2.4;path(L.pts);x.lineWidth=1.2;L.br.forEach(path);x.strokeStyle='#fff';x.shadowBlur=0;x.lineWidth=.9;path(L.pts);if(L.t>34)L=null}}
 x.globalAlpha=1;x.shadowBlur=0;x.globalCompositeOperation='source-over'}
function fr(now){requestAnimationFrame(fr);draw(now,true)}
if(reduce)draw(0,false);else requestAnimationFrame(fr);
})();
// 3D tilt of the name with the pointer
(function(){var n=document.getElementById('name');if(!n||reduce)return;n.style.transition='transform .3s ease-out';n.style.transformStyle='preserve-3d';
addEventListener('pointermove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;n.style.transform='perspective(900px) rotateY('+x*14+'deg) rotateX('+(-y*10)+'deg)'})})();
// calculator
(function(){var cur='0',prev=null,op=null,fresh=false,note='',hist=[],cv=document.getElementById('cv'),ce=document.getElementById('ce'),hs=document.getElementById('hist'),keys=[].slice.call(document.querySelectorAll('#ck .ck'));
function show(){cv.textContent=cur.length>14&&cur!=='Error'?parseFloat(cur).toExponential(6):cur;ce.innerHTML=note||(prev!==null&&op?prev+' '+op:'&nbsp;')}
function pop(){cv.classList.remove('pop');void cv.offsetWidth;cv.classList.add('pop')}
function rh(){hs.innerHTML='';hist.forEach(function(x){var b=document.createElement('button');b.type='button';b.className='hc';b.textContent=x;b.setAttribute('data-r',x.split(' = ')[1]);hs.appendChild(b)})}
function calc(){var b=parseFloat(cur),r;if(op==='+')r=prev+b;else if(op==='−')r=prev-b;else if(op==='×')r=prev*b;else r=b===0?NaN:prev/b;note=prev+' '+op+' '+b+' =';cur=isFinite(r)?String(parseFloat(r.toPrecision(12))):'Error';fresh=true;if(cur!=='Error'){hist.unshift(prev+' '+op+' '+b+' = '+cur);hist=hist.slice(0,3);rh()}pop()}
function act(){keys.forEach(function(k){k.classList.remove('act')});if(op!==null&&fresh){var b=document.querySelector('#ck [data-k="'+op+'"]');if(b)b.classList.add('act')}}
function press(k){if(cur==='Error'&&k!=='C'){cur='0';prev=null;op=null;note=''}
 if(/^[0-9]$/.test(k)){note='';if(fresh||cur==='0'){cur=k;fresh=false}else if(cur.length<15)cur+=k}
 else if(k==='.'){note='';if(fresh){cur='0.';fresh=false}else if(cur.indexOf('.')<0)cur+='.'}
 else if(k==='C'){cur='0';prev=null;op=null;fresh=false;note=''}
 else if(k==='⌫'){if(!fresh)cur=cur.length>1?cur.slice(0,-1):'0'}
 else if(k==='%'){cur=String(parseFloat((parseFloat(cur)/100).toPrecision(12)));fresh=true;pop()}
 else if(k==='='){if(op!==null){calc();prev=null;op=null}}
 else{note='';if(op!==null&&!fresh){calc();note='';if(cur==='Error'){show();act();return}}prev=parseFloat(cur);op=k;fresh=true}
 show();act()}
var ck=document.getElementById('ck');
ck.addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(b)press(b.getAttribute('data-k'))});
ck.addEventListener('pointerdown',function(e){var b=e.target.closest('.ck');if(!b)return;var r=b.getBoundingClientRect(),s=document.createElement('span');s.className='rp';s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';b.appendChild(s);setTimeout(function(){s.remove()},600)});
hs.addEventListener('click',function(e){var b=e.target.closest('[data-r]');if(!b)return;cur=b.getAttribute('data-r');prev=null;op=null;fresh=true;note='';show();act();pop()});
var map={'*':'×','/':'÷','-':'−','Enter':'=','Backspace':'⌫','Escape':'C'};
document.getElementById('capp').addEventListener('keydown',function(e){var k=map[e.key]||e.key;if(!/^([0-9.+%=]|[×÷−⌫C])$/.test(k))return;if(e.target.tagName==='BUTTON'&&(e.key==='Enter'||e.key===' '))return;e.preventDefault();press(k);
 var b=document.querySelector('#ck [data-k="'+k+'"]');if(b){b.classList.add('d');setTimeout(function(){b.classList.remove('d')},110)}});
show()})();
// rock paper scissors
(function(){var E=['✊','✋','✌️'],N=['Rock','Paper','Scissors'],s=[0,0,0],st=0,busy=false,dots=[],py=document.getElementById('py'),pc=document.getElementById('pc'),rr=document.getElementById('rr'),dt=document.getElementById('dt'),btns=document.querySelectorAll('#mv .btn'),cf=document.getElementById('cf'),cx=cf.getContext&&cf.getContext('2d'),pb=cf.parentNode;
function pop(el){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}
function up(){['sy','sd','sc'].forEach(function(id,i){var e=document.getElementById(id);if(e.textContent!=String(s[i])){e.textContent=s[i];pop(e)}});var ss=document.getElementById('ss'),v=st+(st>=3?' 🔥':'');if(ss.textContent!==v){ss.textContent=v;pop(ss)}dt.innerHTML=dots.slice(-10).map(function(d){return '<i class="'+d+'"></i>'}).join('')}
function clr(){[py,pc].forEach(function(p){p.className='pick'})}
function confetti(){if(!cx)return;var w=pb.clientWidth,h=pb.clientHeight;cf.width=w;cf.height=h;var S=getComputedStyle(document.documentElement),cl=['--ac','--ac2','--ac3'].map(function(n){return S.getPropertyValue(n).trim()}).concat(['#2fbf71','#ffffff']),a=py.getBoundingClientRect(),p0=pb.getBoundingClientRect(),ox=a.left-p0.left+a.width/2,oy=a.top-p0.top+a.height/2,P=[];
 for(var i=0;i<120;i++)P.push({x:ox,y:oy,vx:(Math.random()-.5)*11,vy:-4-Math.random()*9,r:Math.random()*6,s:4+Math.random()*6,c:cl[i%cl.length],vr:(Math.random()-.5)*.4});var t0=performance.now();
 (function f(){var t=performance.now()-t0;cx.clearRect(0,0,w,h);if(t>2400)return;P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.28;p.vx*=.99;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=Math.max(0,1-t/2400);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore()});requestAnimationFrame(f)})()}
document.getElementById('mv').addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(!b||busy)return;busy=true;btns.forEach(function(x){x.disabled=true});
 var m=+b.getAttribute('data-m'),c=Math.floor(Math.random()*3);clr();py.textContent='✊';pc.textContent='✊';rr.className='res';rr.textContent='Rock… paper… scissors…';
 [py,pc].forEach(function(p){void p.offsetWidth;p.classList.add('sh')});
 var iv=setInterval(function(){pc.textContent=E[Math.floor(Math.random()*3)]},85);
 setTimeout(function(){clearInterval(iv);clr();py.textContent=E[m];pc.textContent=E[c];[py,pc].forEach(function(p){void p.offsetWidth;p.classList.add('f')});
  var d=(m-c+3)%3;
  if(d===0){s[1]++;dots.push('d');rr.textContent='Draw: both chose '+N[m];py.classList.add('draw');pc.classList.add('draw')}
  else if(d===1){s[0]++;st++;dots.push('w');rr.textContent='You win! '+N[m]+' beats '+N[c];rr.className='res w';py.classList.add('win');pc.classList.add('lose');confetti()}
  else{s[2]++;st=0;dots.push('l');rr.textContent='Computer wins. '+N[c]+' beats '+N[m];rr.className='res l';pc.classList.add('win');py.classList.add('lose');pb.classList.remove('shk2');void pb.offsetWidth;pb.classList.add('shk2')}
  up();busy=false;btns.forEach(function(x){x.disabled=false})},reduce?0:950)});
document.getElementById('rst').onclick=function(){if(busy)return;s=[0,0,0];st=0;dots=[];up();clr();py.textContent=pc.textContent='?';py.classList.add('idle');pc.classList.add('idle');rr.className='res';rr.textContent='Choose your move'}})();
document.querySelectorAll('.fc').forEach(function(c){c.addEventListener('click',function(){c.classList.toggle('fl')})});
