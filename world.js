import * as T from './vendor/three.module.min.js';

import {createTraffic,drawTraffic} from './traffic.js';

const TAU = Math.PI * 2;
const stops = [30, 125, 220, 320, 420];
const names = ['জসিম মামার চায়ের দোকান', 'তোমার জন্য ফুল', 'একটু মিষ্টি, একটু ভালোবাসা', 'বৃষ্টিতে আইসক্রিম', 'ছোট্টবেলার মিষ্টি স্মৃতি'];
const colors = ['#904a31','#426253','#8d4352','#488986','#b15c77'];
const V = (x=0,y=0,z=0) => new T.Vector3(x,y,z);
const mix = (a,b,k) => a+(b-a)*k;
function seeded(seed=108) {return () => (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;}
const angle = d => d*TAU/600;
function route(d) {
  const a=angle(d), r=95+3.8*Math.sin(a*4)+2.1*Math.sin(a*7+.3);
  return V(r*Math.cos(a),0,-r*Math.sin(a));
}
function pose(d) {
  const p=route(d), t=route(d+.06).sub(p).normalize();
  return {p, t, right:V(-t.z,0,t.x), yaw:Math.atan2(-t.x,-t.z)};
}
function canvasTex(w,h,paint) {
  const c=document.createElement('canvas');c.width=w;c.height=h;
  paint(c.getContext('2d'),w,h);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex;
}
function reliefPaint(c,w,h) {
  const rng=seeded(31);
  const base=c.createLinearGradient(0,0,0,h);base.addColorStop(0,'#b74642');base.addColorStop(.55,'#783139');base.addColorStop(1,'#3c3133');c.fillStyle=base;c.fillRect(0,0,w,h);
  function stroke(col,width,fn){c.save();c.strokeStyle=col;c.lineWidth=width;c.beginPath();fn();c.stroke();c.restore();}
  function flower(x,y,r,col){c.save();c.translate(x,y);for(let j=0;j<8;j++){c.rotate(TAU/8);c.fillStyle=col;c.beginPath();c.ellipse(0,-r*.52,r*.24,r*.52,0,0,TAU);c.fill();}c.fillStyle='#ffca59';c.beginPath();c.arc(0,0,r*.25,0,TAU);c.fill();c.restore();}
  // The enamel shield is hand-drawn in the bright, symmetrical vocabulary of rickshaw art.
  c.fillStyle='#163e40';c.fillRect(0,h*.19,w,h*.63);
  for(let i=0;i<2;i++){c.save();c.translate(i?w:0,0);c.scale(i?-1:1,1);
    stroke('#eac467',5,()=>{c.moveTo(10,h*.74);c.bezierCurveTo(w*.22,h*.7,w*.03,h*.30,w*.37,h*.28);});
    for(let j=0;j<5;j++){const x=w*(.045+j*.043),y=h*(.7-j*.084);c.save();c.translate(x,y);c.rotate(-.5);c.fillStyle=j%2?'#8cb777':'#5ea088';c.beginPath();c.ellipse(0,0,24,8,0,0,TAU);c.fill();c.restore();flower(x+16,y-20,12+j%2*4,'#ef837b');}
    c.restore();}
  c.save();c.translate(w/2,h/2);c.scale(1,.77);for(const [r,col] of [[96,'#f6d279'],[90,'#d4824e'],[84,'#91c6c0']]){c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();}
  c.beginPath();c.arc(0,0,82,0,TAU);c.clip();c.fillStyle='#edbd77';c.fillRect(-84,-2,168,90);c.fillStyle='#688a74';c.beginPath();c.moveTo(-90,32);c.lineTo(-50,-3);c.lineTo(-22,15);c.lineTo(22,-12);c.lineTo(89,28);c.fill();c.fillStyle='#4d9b9a';c.beginPath();c.moveTo(-90,40);c.quadraticCurveTo(20,14,89,37);c.lineTo(90,90);c.lineTo(-90,90);c.fill();
  c.fillStyle='#fff1c0';c.beginPath();c.arc(22,-38,12,0,TAU);c.fill();stroke('#533e40',3,()=>{c.moveTo(-28,44);c.quadraticCurveTo(-10,55,11,42);});c.fillStyle='#f3e3b8';c.beginPath();c.moveTo(-12,41);c.lineTo(-12,10);c.lineTo(3,40);c.fill();c.restore();
  for(const y of [h*.15,h*.83]){c.fillStyle='#d7924f';c.fillRect(0,y,w,5);c.fillStyle='#b8c58a';c.fillRect(0,y+7,w,3);}
  for(let i=0;i<15;i++){flower(10+i*w/14,h*.07,7,'#ffc9a0');flower(10+i*w/14,h*.93,7,'#e8857d');}
  for(let i=0;i<650;i++){c.fillStyle='rgba(255,229,170,.075)';c.fillRect(rng()*w,rng()*h,1+rng()*4,1);}
}
function getFallback(canvas) {
  const c=canvas.getContext('2d'), rnd=seeded(), rain=Array.from({length:65},()=>[rnd(),rnd()]);
  const panel=document.createElement('canvas');panel.width=512;panel.height=256;reliefPaint(panel.getContext('2d'),512,256);
  const skyline=Array.from({length:55},()=>[rnd(),rnd(),rnd()]);
  function render({distance=0,lane=0,time=0,reduced=false,opening=false,focus=0,finale=false,quiet=false,departing=false}) {
    const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight,dpr=Math.min(devicePixelRatio||1,1.4);
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
    c.setTransform(dpr,0,0,dpr,0,0);
    const night=Math.max(0,Math.min(1,(distance-100)/530)), shade=(day,late)=>'rgb('+day.map((v,i)=>Math.round(mix(v,late[i],night))).join(',')+')';
    const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,shade([23,39,60],[9,19,33]));sky.addColorStop(.43,shade([180,154,145],[57,72,91]));sky.addColorStop(.52,shade([103,122,128],[47,61,75]));sky.addColorStop(1,shade([25,47,64],[16,31,47]));c.fillStyle=sky;c.fillRect(0,0,w,h);
    const hx=w*.5+Math.sin(angle(distance)*3)*w*.08,hy=h*.47;
    for(const [x,y,k] of skyline){c.fillStyle='#435662';c.fillRect(x*w,hy-h*y*.16,w*(.013+k*.04),h*y*.16);}
    const path=(pts,fill)=>{c.fillStyle=fill;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();};
    path([[hx-5,hy],[hx+5,hy],[w*1.35,h],[-w*.35,h]],'#344751');
    const objects=[];for(let i=0;i<40;i++) if(!finale||i%5===0)objects.push({d:i*15,i:i%5,shop:false});
    if(!finale)stops.forEach((d,i)=>objects.push({d,i,shop:true}));
    const ordered=objects.map(o=>({...o,z:(o.d-distance+1205)%600})).filter(o=>o.z<115).sort((a,b)=>b.z-a.z);
    for(const o of ordered){const s=Math.min(w,h)*1.2/(o.z+9),side=o.shop?1:(o.i%2?-1:1),x=hx+side*s*5.5,y=hy+s*2.3;
      if(o.shop){c.fillStyle=colors[o.i];c.fillRect(x-2.2*s,y-2.8*s,4.4*s,2.8*s);c.fillStyle='#eab077';c.fillRect(x-2*s,y-2.25*s,4*s,1.5*s);c.fillStyle='#325351';c.fillRect(x-2.4*s,y-3*s,4.8*s,.78*s);c.fillStyle='#fff1cb';c.textAlign='center';c.font='bold '+Math.max(6,.42*s)+'px serif';c.fillText(names[o.i],x,y-2.47*s,4.45*s);}
      else {c.fillStyle=['#524951','#4b5a61','#535d5c'][o.i%3];c.fillRect(x-1.7*s,y-5.2*s,3.4*s,5.2*s);c.fillStyle='#deb582';for(let j=0;j<4;j++)c.fillRect(x+(j%2-.68)*1.5*s,y-(2+Math.floor(j/2)*1.5)*s,.5*s,.7*s);
      c.fillStyle='#434449';c.fillRect(x-side*2.2*s,y-4.1*s,.075*s,4.1*s);c.fillStyle='#ffd187';c.beginPath();c.arc(x-side*2.2*s,y-4*s,.18*s,0,TAU);c.fill();}
    }
    if(quiet){c.strokeStyle='#494849';c.lineWidth=4;c.beginPath();c.moveTo(w*.76,h*.61);c.lineTo(w*.76,h*.28);c.lineTo(w*.72,h*.26);c.stroke();const glow=c.createRadialGradient(w*.72,h*.27,0,w*.72,h*.27,w*.06);glow.addColorStop(0,'#ffdc94');glow.addColorStop(1,'rgba(252,193,110,0)');c.fillStyle=glow;c.fillRect(w*.65,h*.18,w*.14,h*.18);}
    if(!finale)drawTraffic(c,time,distance,w,h,hx,hy);
    const sx=opening?w*.68:w*.5+lane*w*.03,sy=h*.8,u=Math.min(w,h)*.0011*(departing?.69:1);
    c.save();c.translate(sx,sy);c.scale(u,u);c.fillStyle='#18242a';c.beginPath();c.ellipse(0,37,99,17,0,0,TAU);c.fill();
    for(const x of [-62,62]){c.fillStyle='#131e25';c.beginPath();c.ellipse(x,4,12,42,0,0,TAU);c.fill();c.strokeStyle='#bcac81';c.stroke();}
    c.fillStyle='#236456';c.fillRect(-63,-55,126,70);
    c.fillStyle='#9a4146';c.beginPath();c.moveTo(-75,-34);c.lineTo(-74,-105);c.quadraticCurveTo(-65,-164,0,-164);c.quadraticCurveTo(65,-164,75,-104);c.lineTo(75,-34);c.fill();c.save();c.translate(-60,-104);c.drawImage(panel,0,0,120,83);c.restore();c.strokeStyle='#e7bc74';c.lineWidth=4;c.strokeRect(-63,-105,126,86);c.restore();
    if(!reduced){c.strokeStyle='rgba(204,224,230,.26)';c.lineWidth=1;c.beginPath();for(const [a,b] of rain){const x=((a+time*.026)%1)*w,y=((b+time*.38)%1)*h;c.moveTo(x,y);c.lineTo(x-3,y+12);}c.stroke();}
  }
  return {render,mode:'2d'};
}
export function createWorld(canvas) {
  let renderer;
  try {renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});}
  catch {return getFallback(canvas);}
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(49,1,.12,230), rng=seeded(253);
  const color=x=>new T.Color(x);
  renderer.outputColorSpace=T.SRGBColorSpace;
  const geo={ box:new T.BoxGeometry(1,1,1), cyl:new T.CylinderGeometry(1,1,1,12),thin:new T.CylinderGeometry(1,1,1,6),cone:new T.ConeGeometry(1,1,10),round:new T.SphereGeometry(1,12,8),leaf:new T.IcosahedronGeometry(1,0),ring:new T.TorusGeometry(1,.068,6,32),rim:new T.TorusGeometry(1,.025,5,30) };
  const solid=new T.MeshLambertMaterial({color:0xffffff,flatShading:true}),basic=new T.MeshBasicMaterial({color:0xffffff});
  const townOnly=[], townLayer=(g,d)=>{const sector=((d%600+600)%600)<40?0:5;g.userData.town=sector+1;townOnly.push([g,sector]);return g;};
  const buckets=new Map(), m4=new T.Matrix4(), q=new T.Quaternion(), eu=new T.Euler();
  function place(g,shape,pos,size,col,rot=[0,0,0],lit=true){
    let local=m4.compose(V(...pos),q.setFromEuler(eu.set(...rot)),V(...size)).clone();
    if(g.userData.batch){g.updateWorldMatrix(true,false);local.premultiply(g.matrixWorld);
      const key=[g.userData.batch,g.userData.town||0,shape,lit].join('/');if(!buckets.has(key))buckets.set(key,{shape,lit,town:g.userData.town,items:[]});buckets.get(key).items.push([local,col]);return;}
    const mat=(lit?solid:basic).clone();mat.color.set(col);const mesh=new T.Mesh(geo[shape],mat);mesh.applyMatrix4(local);g.add(mesh);return mesh;
  }
  const box=(g,p,s,c,r,l)=>place(g,'box',p,s,c,r,l);
  const ball=(g,p,s,c,l)=>place(g,'round',p,s,c,[0,0,0],l);
  function rod(g,a,b,r,col,lit=true){
    const av=V(...a),bv=V(...b),delta=bv.clone().sub(av);
    const ang=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),delta.clone().normalize()));
    return place(g,'thin',av.add(bv).multiplyScalar(.5).toArray(),[r,delta.length(),r],col,[ang.x,ang.y,ang.z],lit);
  }
  function at(d,x=0,turn=0){
    const {p,right,yaw}=pose(d),g=new T.Group();g.position.copy(p).addScaledVector(right,x);g.rotation.y=yaw+turn;scene.add(g);g.userData.batch=1+Math.floor(((d%600+600)%600)/45);return g;
  }
  function child(parent,p,rot=0){
    const g=new T.Group();g.position.set(...p);g.rotation.y=rot;g.userData.batch=parent.userData.batch;g.userData.town=parent.userData.town;parent.add(g);return g;
  }
  const radial=canvasTex(128,128,(c,w,h)=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,225,165,1)');g.addColorStop(.07,'rgba(255,209,140,.8)');g.addColorStop(.21,'rgba(255,189,108,.23)');g.addColorStop(.52,'rgba(255,180,99,.075)');g.addColorStop(1,'rgba(255,172,97,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
  const glowMat=new T.SpriteMaterial({map:radial,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.78});
  function glow(g,x,y,z,scale=2){const s=new T.Sprite(glowMat);s.position.set(x,y,z);s.scale.setScalar(scale);g.add(s);}
  const reflection=canvasTex(128,256,(c,w,h)=>{const r=seeded(97);for(let y=0;y<h;y+=2){const amp=Math.sin(y/h*Math.PI)**.8, wid=(.22+amp*.68)*w*(.15+r()*.8);c.fillStyle='rgba(255,190,113,'+(.20+r()*.60)*amp+')';c.fillRect(w*.5-wid/2+(r()-.5)*w*.2,y,wid,1+r()*2);}});
  const reflectMat=new T.MeshBasicMaterial({map:reflection,transparent:true,opacity:.91,depthWrite:false,blending:T.AdditiveBlending});
  const plane=new T.PlaneGeometry(1,1);
  function flat(g,p,w,h,mat){const o=new T.Mesh(plane,mat);o.rotation.x=-Math.PI/2;o.scale.set(w,h,1);o.position.set(...p);g.add(o);return o;}
  const labelTextures=[];
  function sign(g,word,p,w,h,bg='#263f40'){
    const paint=(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.strokeStyle='#c5a66b';c.lineWidth=3;c.strokeRect(10,8,cw-20,ch-16);c.fillStyle='#ffe3a5';c.textAlign='center';c.textBaseline='middle';c.font='bold '+Math.min(90,Math.round(cw/(word.length*.54)))+'px "Noto Serif Bengali",serif';c.fillText(word,cw/2,ch*.54,cw-40);};
    const tx=canvasTex(768,144,paint);labelTextures.push([tx,paint]);
    const o=new T.Mesh(plane,new T.MeshBasicMaterial({map:tx}));o.position.set(...p);o.scale.set(w,h,1);g.add(o);
  }
  document.fonts?.ready.then(()=>{for(const [tx,paint] of labelTextures){const c=tx.image;paint(c.getContext('2d'),c.width,c.height);tx.needsUpdate=true;}});
  const hemi=new T.HemisphereLight('#d5d7e4','#75695f',1.64);scene.add(hemi);
  const sun=new T.DirectionalLight('#ffe1be',1.78);sun.position.set(120,120,42);scene.add(sun);
  const sky=new T.Mesh(new T.SphereGeometry(210,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{night:{value:0}},vertexShader:'varying vec3 dir;void main(){dir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 dir;uniform float night;void main(){vec3 n=normalize(dir);float a=clamp(n.y*1.85,0.,1.);vec3 h=mix(vec3(.52,.51,.52),vec3(.19,.25,.32),night);vec3 zen=mix(vec3(.11,.19,.29),vec3(.035,.075,.14),night);float v=sin(n.x*9.+n.z*3.)*.025;vec3 c=mix(h,zen,smoothstep(-.03,1.,a+v));c+=vec3(.085,.035,.003)*pow(max(0.,dot(n,normalize(vec3(-1.,.13,-.5)))),8.)*(1.-night);gl_FragColor=vec4(c,1.);}`}));
  scene.add(sky);scene.fog=new T.FogExp2('#8b8d98',.014);
  const roadTex=canvasTex(384,512,(c,w,h)=>{const r=seeded(166);c.fillStyle='#455463';c.fillRect(0,0,w,h);
    for(let i=0;i<15500;i++){const a=r();c.fillStyle=a>.5?'rgba(168,182,188,.15)':'rgba(21,35,45,.15)';c.fillRect(r()*w,r()*h,1+r()*5,1+r()*1.5);}
    for(let i=0;i<100;i++){const x=r()*w,y=r()*h,wide=6+r()*35;c.fillStyle='rgba(126,148,160,.21)';c.beginPath();c.ellipse(x,y,wide,1+r()*3,.05,0,TAU);c.fill();}
    for(const x of [11,w-11]){c.fillStyle='rgba(231,208,153,.39)';c.fillRect(x,0,2,h);}
  });roadTex.wrapT=T.RepeatWrapping;roadTex.wrapS=T.ClampToEdgeWrapping;roadTex.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),4);
  function ribbon(lo,hi,y,mat){
    const pos=[],uv=[],idx=[];for(let i=0;i<=420;i++){const d=i/420*600,{p,right}=pose(d);for(const [k,l] of [[0,lo],[1,hi]]){const v=p.clone().addScaledVector(right,l);pos.push(v.x,y,v.z);uv.push(k,i/420*60);}if(i<420){let n=i*2;idx.push(n,n+1,n+2,n+1,n+3,n+2);}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();scene.add(new T.Mesh(g,mat));
  }
  ribbon(-5.5,5.5,.018,new T.MeshLambertMaterial({map:roadTex}));ribbon(-8,-5.5,.055,new T.MeshLambertMaterial({color:'#796e66'}));ribbon(5.5,8,.055,new T.MeshLambertMaterial({color:'#796e66'}));
  const ground=new T.Mesh(new T.CircleGeometry(320,64),new T.MeshLambertMaterial({color:'#505b54'}));ground.rotation.x=-Math.PI/2;scene.add(ground);
  function facade(g,w,d,h,col,far=false){
    box(g,[0,h/2,0],[w,h,d],col);box(g,[0,h+.07,0],[w+.28,.14,d+.28],'#535862');
    if(!far){const rows=Math.max(1,Math.floor(h/2.4)),cols=Math.max(2,Math.floor(w/2.15));for(let j=0;j<rows;j++)for(let k=0;k<cols;k++){
      const xx=(k-(cols-1)/2)*w/cols,yy=1.35+j*2.23,lum=rng();box(g,[xx,yy,d/2+.022],[.82,1.09,.065],lum>.60?'#e8ae75':lum>.4?'#9f8975':'#4a5867',undefined,false);
      box(g,[xx,yy,d/2+.07],[.052,1.1,.06],'#524c4a');box(g,[xx,yy-.62,d/2+.08],[1.12,.13,.27],'#767674');}
      if(rng()>.35){const sz=.55+rng()*.48;place(g,'cyl',[-1,h+.56,0],[sz,1.1,sz],'#424956');place(g,'cyl',[-1,h+1.14,0],[sz*.92,.1,sz*.92],'#666a6b');}
    }
  }
  function tree(g,k=1){
    const trunk='#604e43';rod(g,[0,0,0],[.16,k*3.4,0],.19*k,trunk);
    for(let i=0;i<7;i++){const a=i*2.4,x=Math.cos(a)*(i?1:0)*k*1.1,z=Math.sin(a)*(i?1:0)*k*1.1,y=(3.2+rng()*1.42)*k;
      rod(g,[.1,2.1*k,0],[x,y,z],.09*k,trunk);place(g,'leaf',[x,y,z],[(1.17+rng()*.4)*k,(.88+rng()*.5)*k,1.36*k],['#36594d','#52745d','#456351','#697d61'][i%4],[a,.7,a*.2]);}
  }
  function lamp(d,side=1){
    const g=townLayer(at(d,side*5.55),d),x=-side*1.05;
    place(g,'cyl',[0,.12,0],[.26,.24,.26],'#615952');place(g,'thin',[0,2.5,0],[.09,5,.09],'#584f48');
    rod(g,[0,4.95,0],[x,5.28,0],.054,'#514a44');rod(g,[x,5.28,0],[x,5.05,0],.048,'#514a44');
    place(g,'cone',[x,4.99,0],[.30,.17,.30],'#453d38');ball(g,[x,4.86,0],[.18,.13,.18],'#ffe9ae',false);glow(g,x,4.84,0,3.45);flat(g,[x*.98,.032,.65],1.56,5.1,reflectMat);
  }
  lamp(0,1);
  for(let d=8;d<600;d+=16){const side=Math.floor(d/16)%2?-1:1;lamp(d+2,side);if(side===1||!stops.some(s=>Math.abs(s-(d+3.9))<9))tree(at(d+3.9,-side*(6.7+rng())),.75+rng()*.5);}
  for(let d=0;d<600;d+=9.4){
    const side=(Math.round(d/9.4)%2)?-1:1;
    for(const s of [side,-side]){const w=5.7+rng()*3.1,h=3.5+rng()*7,dz=4+rng()*2,local=at(d+rng()*1.3,s*(12+dz*.5+rng()*2),-s*(Math.PI/2-.08));townLayer(local,d);facade(local,w,dz,h,['#8b7d77','#888783','#797681','#8d8782','#737a7d'][Math.floor(rng()*5)]);}
    if(d%2<1){const f=at(d,-side*(21+rng()*9),-side*1.55);facade(f,5+rng()*10,6,8+rng()*10,'#727986',true);}
  }
  const linePoints=[];
  function wire(a,b,sag=1.2){let prev=a;for(let j=1;j<=8;j++){const t=j/8,n=a.clone().lerp(b,t);n.y-=Math.sin(t*Math.PI)*sag;linePoints.push(...prev.toArray(),...n.toArray());prev=n;}}
  for(let d=0;d<600;d+=24){
    const g=at(d,-7);place(g,'thin',[0,3.45,0],[.10,6.9,.10],'#68605a');box(g,[0,6.65,0],[1.7,.14,.15],'#494647');
    const n=at((d+24)%600,-7);for(const i of [-.65,0,.65]){place(g,'cyl',[i,6.88,0],[.082,.35,.082],'#a0a09a');wire(g.localToWorld(V(i,7,0)),n.localToWorld(V(i,7,0)),.65+Math.abs(i)*.7);}
  }
  const wireGeo=new T.BufferGeometry();wireGeo.setAttribute('position',new T.Float32BufferAttribute(linePoints,3));scene.add(new T.LineSegments(wireGeo,new T.LineBasicMaterial({color:'#494750'})));
  function bench(g){
    for(let i=0;i<3;i++)box(g,[0,.52,i*.21-.2],[2.35,.10,.17],'#975f45');
    box(g,[0,.97,-.27],[2.35,.22,.12],'#a47552');
    for(const x of [-.83,.83]){box(g,[x,.26,0],[.12,.52,.53],'#4d5048');box(g,[x,.65,-.27],[.09,.77,.09],'#4d5048');}
  }
  function bouquet(g,x,y,z,col,amount=8){
    place(g,'cyl',[x,y+.22,z],[.24,.44,.24],'#986a48');
    for(let i=0;i<amount;i++){
      const a=i*2.4,s=i?.29:0,xx=x+Math.cos(a)*s,zz=z+Math.sin(a)*s,yy=y+.76+rng()*.22;
      rod(g,[x,y+.3,z],[xx,yy,zz],.014,'#548052');ball(g,[xx,yy,zz],[.115,.115,.12],col);
      ball(g,[xx,yy+.05,zz+.02],[.072,.09,.068],col==='#fff4df'?'#fff9eb':col);
    }
  }
  const stallGlow=[];
  function shop(d,id,decor=false,side=1){
    const g=at(d,side*(id>=3&&!decor?6.8:7.75),-side*1.02), cart=id>=3&&!decor;
    townLayer(g,d);const w=cart?3.74:5.25, h=cart?2.1:2.88, depth=cart?1.55:2.85, z=depth*.5;
    const paint=decor?['#657b73','#976446','#78715b'][Math.floor(rng()*3)]:colors[id];
    if(!cart){box(g,[0,1.31,-z],[w,2.62,.16],paint);box(g,[-w*.48,1.30,0],[.15,2.61,depth],paint);box(g,[w*.48,1.3,-.32],[.15,2.62,depth-.5],paint);
      box(g,[0,.09,0],[w+.15,.18,depth+.34],'#897363');
      for(const x of [-w*.46,w*.46]){box(g,[x,1.43,z],[.115,2.86,.115],'#a47b53');box(g,[x,2.47,z+.14],[.11,.82,.11],'#b98854',[.33,0,0]);}
      for(const y of [.82,1.46,2.07])box(g,[0,y,-z+.21],[w*.86,.12,.43],'#ad7954');
    }else{
      for(const x of [-1.34,1.34])for(const zz of [-.52,.52]){place(g,'ring',[x,.45,zz],[.39,.39,.39],'#49494e');place(g,'rim',[x,.45,zz],[.33,.33,.33],'#cfb987');for(let i=0;i<4;i++)box(g,[x,.45,zz],[.018,.60,.018],'#aa997e',[0,0,i*Math.PI/4]);}
      for(const x of [-1.6,1.6])box(g,[x,1.76,0],[.076,1.65,.076],'#b99877');
    }
    box(g,[0,cart?.98:.64,z*.6],[w*.87,cart?.76:1.06,.85],paint);
    box(g,[0,cart?1.38:1.20,z*.6],[w*.93,.13,1.05],'#ca9a71');
    for(let i=0;i<(cart?7:11);i++)box(g,[(i/(cart?6:10)-.5)*w*.77,cart?.99:.65,z*.6+.43],[.052,cart?.62:.87,.04],'#d5ae7f');
    box(g,[0,h+.15,0],[w+.4,.17,depth+.55],decor?'#796963':paint,[.085,0,0]);
    if(!cart){for(let i=0;i<22;i++)box(g,[(i/21-.5)*(w+.35),h+.23,0],[.043,.06,depth+.55],'#99918a',[.085,0,0]);}
    const awning=[paint,cart?'#eed2a4':'#d4a57c'];
    for(let i=0;i<13;i++){
      const sw=(w+.45)/13,x=(i-6)*sw,ac=awning[i%2];
      box(g,[x,h-.05,z+.27],[sw+.004,.085,.76],ac,[.27,0,0]);
      box(g,[x,h-.225,z+.625],[sw+.005,.23,.045],ac);
    }
    if(!decor)sign(g,names[id],[0,h+.48,z+.02],w*.95,.81,cart?'#4c5952':'#344d48');
    else if(d===6||d===575)sign(g,d===6?'সন্ধ্যা বাজার':'পুরোনো বইঘর',[0,h+.45,z+.02],w*.94,.7,'#55544c');
    const n=cart?4:6;for(let j=0;j<n;j++){const x=(j/(n-1)-.5)*w*.90,y=h-.34-.18*Math.sin(j/(n-1)*Math.PI);rod(g,[x,h-.2,z+.25],[x,y,z+.25],.012,'#544843');ball(g,[x,y-.06,z+.25],[.064,.096,.064],'#ffe4a2',false);if(j%2===0)glow(g,x,y-.055,z+.25,1.33);}
    flat(g,[0,.035,z+2.25],2.5,4.5,reflectMat);
    if(id===0&&!decor){
      const cg=child(g,[-1.07,1.27,z*.62]);ball(cg,[0,.25,0],[.31,.26,.27],'#a9a8a2');place(cg,'cyl',[0,.49,0],[.2,.05,.2],'#d4c7ab');rod(cg,[.20,.3,0],[.49,.56,.01],.075,'#a69c8e');place(cg,'rim',[-.12,.52,0],[.26,.23,.26],'#514d4b');ball(cg,[0,.56,0],[.06,.06,.06],'#514d4b');
      for(let j=0;j<2;j++){const xx=.02+j*.47;place(g,'cyl',[xx,1.42,z*.74],[.13,.23,.13],'#b56f47');place(g,'cyl',[xx,1.541,z*.74],[.115,.006,.115],'#754634');}
      place(g,'cyl',[1.2,1.31,z*.68],[.26,.055,.26],'#d8c6a1');for(let j=0;j<4;j++)place(g,'cyl',[1.21+(j%2-.5)*.13,1.36+Math.floor(j/2)*.035,z*.68],[.10,.03,.10],'#c48547');
      for(let j=0;j<8;j++){const xx=(j%4-1.5)*.68,yy=1.12+Math.floor(j/4)*.64;place(g,'cyl',[xx,yy,-z+.28],[.18,.40,.18],['#d0a16b','#b98657','#c7aa80'][j%3]);place(g,'cyl',[xx,yy+.22,-z+.28],[.20,.05,.20],'#bab3a0');}
      bench(child(g,[-1.0,0,z+1.0]));
      for(let j=0;j<2;j++){const steam=new T.Sprite(new T.SpriteMaterial({map:radial,color:'#d9e2e7',opacity:.35,transparent:true,depthWrite:false}));steam.position.set(.02+j*.47,1.67,z*.74);g.add(steam);stallGlow.push([steam,steam.position.clone(),j]);}
    }else if(id===1&&!decor){
      for(let j=0;j<12;j++){const front=j<6;bouquet(g,(j%6-2.5)*.69,front?.02:1.26,front?z+.44:z*.62,['#fff4df','#fff4df','#db808d','#d7b2b2','#e2c87e','#fff2dd'][j%6],7);}
    }else if(id===2&&!decor){for(let j=0;j<30;j++){const xx=(j%10-4.5)*.42,yy=.99+Math.floor(j/10)*.62,co=['#904953','#c6955d','#77998d','#9a7187'][j%4];box(g,[xx,yy,-z+.25],[.34,.26,.22],co);box(g,[xx,yy,-z+.37],[.055,.27,.01],'#efd295');}
      for(let j=0;j<7;j++){let xx=(j-3)*.46;box(g,[xx,1.36,z*.65],[.36,.15,.48],'#985364');box(g,[xx,1.44,z*.65],[.06,.01,.48],'#f2c58c');}
    }else if(id===3&&!decor){
      for(let j=0;j<7;j++){const xx=(j-3)*.40;place(g,'cone',[xx,1.62,.4],[.119,.38,.119],'#d19765',[Math.PI,0,0]);ball(g,[xx,1.83,.4],[.166,.16,.166],['#e4b2c2','#eacba3','#98775d','#a8c3ac'][j%4]);}
    }else if(id===4&&!decor){
      for(let j=0;j<9;j++){const xx=(j%5-2)*.52,zz=.25-Math.floor(j/5)*.40,yy=1.95+(j%3)*.13;rod(g,[xx,1.43,zz],[xx,yy,zz],.024,'#c4a67b');for(let k=0;k<3;k++)ball(g,[xx+Math.sin(k*2)*.09,yy+k*.10,zz],[.15+k*.02,.19,.16],j%3?'#edafba':'#e9bdce');}
    }else{for(let j=0;j<15;j++){const xx=(j%5-2)*.62,yy=.99+Math.floor(j/5)*.62;box(g,[xx,yy,-z+.28],[.39,.27,.3],['#ad885f','#a76249','#7c8a63'][j%3]);}for(let j=0;j<10;j++)ball(g,[(j-4.5)*.36,1.45,z*.7],[.17,.19,.17],j%2?'#be884b':'#98a16d');}
  }
  // Festoon globes hang at different heights between the bazaar awning and its utility pole.
  const bazaar=townLayer(at(11,5.9,-.94),11);
  for(let j=0;j<14;j++){
    const xx=(j-6.5)*.54,yy=3.95+.018*(j-6.5)**2;
    rod(bazaar,[xx-.27,yy+.009-.01*(j-6.5),0],[xx+.27,yy+.009+.01*(j-6.5),0],.013,'#554d49');
    rod(bazaar,[xx,yy,0],[xx,yy-.14,0],.012,'#62503e');
    ball(bazaar,[xx,yy-.16,0],[.07,.095,.07],j%4?'#ffdea2':'#efa87f',false);glow(bazaar,xx,yy-.16,0,1.86);
  }
  for(const x of [-3.55,3.55])rod(bazaar,[x,0,0],[x,4.82,0],.052,'#7c634f');
  const amber=canvasTex(256,512,(c,w,h)=>{
    const rand=seeded(107),grad=c.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,h*.5);
    for(let j=0;j<h;j++){const f=j/(h-1),taper=Math.sin(f*Math.PI)**.48;
      const width=(.10+.84*f)*w*taper*(.38+rand()*.59),center=w*.5+(rand()-.5)*w*.20;
      c.fillStyle='rgba(255,184,94,'+((.13+rand()*.52)*taper)+')';c.fillRect(center-width/2,j,width,.5+rand()*2.0);
      if(j%6===0){c.fillStyle='rgba(255,214,144,'+(.60*taper)+')';c.fillRect(center-width*.18,j,width*.36,1.1);}
    }
  });
  const amberMat=new T.MeshBasicMaterial({map:amber,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.86});
  for(const [d,x,spin,width,length] of [[7,2.65,-.72,2.5,8.8],[2,2.15,-.80,2.3,9.3],[13,3.85,-.52,1.5,6.8],[29,3.75,-.43,1.5,6.8],[124,3.55,-.43,1.8,7.8],[220,3.7,-.58,1.5,6.8],[320,3.7,-.59,1.5,6.8],[420,3.7,-.55,1.5,6.8]]){
    const g=townLayer(at(d,x,spin),d);flat(g,[0,.045,0],width,length,amberMat);
  }
  for(const d of [8,14,21,54,86,107,155,209,251,288,349,375,438,470,522,580]){
    const g=townLayer(at(d,11.7,-1.32),d);
    for(let j=0;j<3;j++){
      box(g,[(j-1)*1.13,2.95,0],[.97,1.55,.1],['#997962','#677a7c','#90717c'][j]);
      for(let k=0;k<7;k++)box(g,[(j-1)*1.13,2.38+k*.17,.085],[.90,.05,.10],'#9a8e80');
    }
    box(g,[0,2.03,.26],[4.33,.20,1.03],'#8c8881');
    for(let j=0;j<14;j++)box(g,[(j-6.5)*.30,2.40,.74],[.03,.65,.03],'#6c6767');
    box(g,[0,2.75,.74],[4.16,.061,.065],'#6c6767');
  }
  for(let d=1;d<600;d+=4){for(const side of [-1,1]){const g=at(d,side*5.64);box(g,[0,.06,0],[.20,.12,1.7],Math.round(d/4)%2?'#898679':'#6c706e');}}
  stops.forEach((d,i)=>shop(d,i));
  for(const [d,s] of [[6,1],[15,1],[18,-1],[54,-1],[74,1],[105,-1],[151,-1],[171,1],[251,-1],[283,1],[356,-1],[382,1],[456,-1],[492,1],[521,-1],[553,1],[575,-1]])shop(d,0,true,s);
  const secret=at(186,5.92,-1.1);bench(secret);bouquet(secret,.57,.58,.03,'#fff4df',1);
  // A fabric hood, lacquer panel, brass guards, three spoked wheels and a bicycle frame.
  const updateTraffic=createTraffic(scene,pose);
  const vehicle=new T.Group();scene.add(vehicle);
  const wheels=[];
  function wheel(parent,x,y,z,r){
    const mount=child(parent,[x,y,z]);mount.rotation.y=Math.PI/2;
    place(mount,'ring',[0,0,0],[r,r,r],'#282e34');place(mount,'rim',[0,0,0],[r*.9,r*.9,r*.9],'#dbba81');
    place(mount,'cyl',[0,0,0],[r*.13,.15,r*.13],'#ae8c60',[Math.PI/2,0,0]);
    const points=[];for(let i=0;i<22;i++){const a=i*TAU/22;points.push(0,0,.02,r*.9*Math.cos(a),r*.9*Math.sin(a),0);}
    const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(points,3));mount.add(new T.LineSegments(bg,new T.LineBasicMaterial({color:'#bbab91'})));wheels.push(mount);
  }
  wheel(vehicle,-.93,.66,.58,.64);wheel(vehicle,.93,.66,.58,.64);wheel(vehicle,0,.64,-1.50,.62);
  const frame='#456956',brass='#d8ac65',scarlet='#ab4a50';
  rod(vehicle,[-.94,.67,.58],[.94,.67,.58],.07,frame);
  for(const x of [-.8,.8]){
    rod(vehicle,[x,.68,.56],[x,.98,-.44],.055,brass);rod(vehicle,[x,.67,.63],[0,.64,-.90],.048,frame);rod(vehicle,[x,.74,.79],[x,1.59,1.01],.042,brass);
    rod(vehicle,[x,1.01,-.3],[x,1.76,-.34],.042,brass);rod(vehicle,[x,1.72,-.31],[x,1.75,.93],.046,brass);
    box(vehicle,[x,1.04,.30],[.13,.26,1.36],scarlet);
  }
  box(vehicle,[0,.89,.33],[1.65,.19,1.38],frame);
  box(vehicle,[0,1.15,.49],[1.55,.16,.87],'#8d4246');box(vehicle,[0,1.44,.88],[1.52,.52,.15],'#9a5150',[-.15,0,0]);
  box(vehicle,[0,.86,1.035],[1.72,.39,.15],frame);box(vehicle,[0,.72,1.125],[1.79,.07,.07],brass);
  for(let k=0;k<13;k++){let x=(k-6)*.12;ball(vehicle,[x,.83,1.122],[.029,.034,.025],k%2?'#f6d187':'#c69078',false);}
  rod(vehicle,[0,.62,-1.5],[0,1.5,-1.40],.069,frame);rod(vehicle,[0,1.37,-1.38],[0,.68,-.54],.063,frame);rod(vehicle,[0,.69,-.54],[0,1.35,-.62],.047,brass);rod(vehicle,[0,1.31,-.63],[0,1.35,-1.39],.059,frame);
  box(vehicle,[0,1.36,-.64],[.41,.11,.34],'#593e38');rod(vehicle,[0,1.47,-1.4],[0,1.63,-1.34],.04,brass);rod(vehicle,[-.32,1.65,-1.34],[.32,1.65,-1.34],.039,'#b6aea3');ball(vehicle,[.22,1.69,-1.32],[.067,.048,.067],brass);
  const hoodGroup=child(vehicle,[0,0,0]);
  const profile=(a,z)=>V(Math.cos(a)*.98,1.64+Math.sin(a)*.94+(z<0?.02:0),z);
  const hoodCols=['#a94846','#b5574e','#c96a50','#b65348','#ae514b','#c16c52','#9d4548','#a64d47','#b55b4a','#c06b50','#b55748','#aa4a48'];
  for(let i=0;i<12;i++){const verts=[],inds=[];for(let j=0;j<=4;j++){const a=(i+j/4)*Math.PI/12;for(const zz of [-.57,.99])verts.push(...profile(a,zz).toArray());if(j<4){const n=j*2;inds.push(n,n+1,n+2,n+1,n+3,n+2);}}
    const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(verts,3));gg.setIndex(inds);gg.computeVertexNormals();hoodGroup.add(new T.Mesh(gg,new T.MeshLambertMaterial({color:hoodCols[i],side:T.DoubleSide})));
    const a=i*Math.PI/12,p1=profile(a,-.58),p2=profile(a,1.006);rod(hoodGroup,p1.toArray(),p2.toArray(),.016,'#d99a62');}
  const hoodArt=canvasTex(512,256,reliefPaint);
  const artMat=new T.MeshBasicMaterial({map:hoodArt,color:'#f7e0ca',side:T.DoubleSide});
  const meshPanel=new T.Mesh(plane,artMat);meshPanel.position.set(0,1.53,1.035);meshPanel.scale.set(1.63,.88,1);hoodGroup.add(meshPanel);
  const capGeo=new T.Shape();capGeo.moveTo(-.976,1.60);for(let j=0;j<=40;j++){let v=profile(Math.PI-j*Math.PI/40,1);capGeo.lineTo(v.x,v.y);}capGeo.closePath();
  const cap=new T.Mesh(new T.ShapeGeometry(capGeo),new T.MeshLambertMaterial({color:'#a94e47',side:T.DoubleSide}));cap.position.z=1.002;hoodGroup.add(cap);
  for(let j=0;j<24;j++){const a=j*Math.PI/24,b=(j+1)*Math.PI/24,p=profile(a,1.025),v=profile(b,1.025);rod(hoodGroup,p.toArray(),v.toArray(),.028,brass);
    if(j%2===0){const a2=(a+b)/2,pt=profile(a2,1.039);ball(hoodGroup,[pt.x*.94,pt.y-.066,pt.z],[.034,.046,.021],'#ffd497',false);}}
  for(const x of [-.84,.84]){box(hoodGroup,[x,1.57,1.056],[.052,.98,.06],brass);ball(vehicle,[x,.89,1.145],[.075,.077,.032],'#ee795f',false);}
  for(const y of [1.08,1.96])box(hoodGroup,[0,y,1.059],[1.69,.047,.048],brass);
  // Rear arch carries a painted sun with gold rays and a scalloped enamel border.
  const archDeco=canvasTex(384,106,(c,w,h)=>{c.clearRect(0,0,w,h);c.save();c.translate(w/2,h*.88);for(let i=0;i<15;i++){const a=Math.PI+i*Math.PI/14;c.strokeStyle='#e5ac69';c.lineWidth=3;c.beginPath();c.moveTo(Math.cos(a)*30,Math.sin(a)*30);c.lineTo(Math.cos(a)*85,Math.sin(a)*70);c.stroke();}c.fillStyle='#edba73';c.beginPath();c.arc(0,0,24,Math.PI,2*Math.PI);c.fill();c.restore();for(let j=0;j<17;j++){c.fillStyle='#e5ac70';c.beginPath();c.arc(j*24,97,8,Math.PI,2*Math.PI);c.fill();}});
  const deco=new T.Mesh(plane,new T.MeshBasicMaterial({map:archDeco,transparent:true,depthWrite:false}));deco.position.set(0,2.18,1.043);deco.scale.set(1.23,.37,1);hoodGroup.add(deco);
  const shadowTx=canvasTex(128,128,(c)=>{const gr=c.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(13,21,28,.76)');gr.addColorStop(.50,'rgba(14,21,30,.48)');gr.addColorStop(1,'rgba(13,21,28,0)');c.fillStyle=gr;c.fillRect(0,0,128,128);});
  flat(vehicle,[0,.042,0],2.8,4.55,new T.MeshBasicMaterial({map:shadowTx,transparent:true,depthWrite:false}));
  for(const {shape,lit,town,items} of buckets.values()){
    const batch=new T.InstancedMesh(geo[shape],lit?solid:basic,items.length);
    items.forEach(([mx,col],i)=>{batch.setMatrixAt(i,mx);batch.setColorAt(i,color(col));});batch.computeBoundingSphere();scene.add(batch);if(town)townOnly.push([batch,town-1]);
  }
  const loneLamp=new T.Group();scene.add(loneLamp);
  place(loneLamp,'cyl',[0,2.5,0],[.10,5,.10],'#464745');rod(loneLamp,[0,4.98,0],[-.94,5.34,0],.06,'#595047');rod(loneLamp,[-.94,5.34,0],[-.94,5.10,0],.045,'#595047');
  place(loneLamp,'cone',[-.94,5.01,0],[.31,.18,.31],'#544636');ball(loneLamp,[-.94,4.91,0],[.18,.15,.18],'#ffdfa0',false);glow(loneLamp,-.94,4.9,0,5.1);
  flat(loneLamp,[-1.73,.048,.68],1.55,6.47,amberMat);
  let lampAnchor=null,lastTownState='';
  const rainCount=520,rainData=new Float32Array(rainCount*6),rainSeeds=new Float32Array(rainCount*4);for(let i=0;i<rainSeeds.length;i++)rainSeeds[i]=rng();
  const rainGeo=new T.BufferGeometry();rainGeo.setAttribute('position',new T.BufferAttribute(rainData,3).setUsage(T.DynamicDrawUsage));
  const rainLines=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:'#d3dbe0',opacity:.26,transparent:true,depthWrite:false}));rainLines.frustumCulled=false;scene.add(rainLines);
  const drops=[];
  for(let i=0;i<12;i++){const mat=new T.MeshBasicMaterial({color:'#c3ced4',opacity:.25,transparent:true,depthWrite:false});const o=new T.Mesh(new T.RingGeometry(.84,1,16),mat);o.rotation.x=-Math.PI/2;scene.add(o);drops.push(o);}
  const leafGroup=new T.Group();scene.add(leafGroup);const leaves=[];for(let i=0;i<5;i++)leaves.push(place(leafGroup,'leaf',[0,0,0],[.095,.018,.045],'#aa8059'));
  const night0=new T.Color('#92919b'),night1=new T.Color('#3e5163');
  let lastTime=null,camSet=false,lastW=0,lastH=0,lastQuality='',focusAmt=0,openAmt=0,wheelTurn=0,bellAt=-100,departStart=null;
  function render({distance=0,lane=0,speed=0,time=0,focus=0,reduced=false,quality='high',opening=false,departing=false,finale=false,quiet=false}={}){
    const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight, dt=lastTime===null?1/60:Math.min(.1,Math.max(0,time-lastTime));lastTime=time;
    if(w!==lastW||h!==lastH||quality!==lastQuality){lastW=w;lastH=h;lastQuality=quality;renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,quality==='low'?1:quality==='medium'?1.35:1.65));renderer.setSize(w,h,false);}
    camera.aspect=w/h;camera.fov=w/h<.82?62:48;camera.updateProjectionMatrix();
    const ease=reduced?1:1-Math.exp(-dt*3.4);openAmt=mix(openAmt,opening?1:0,camSet?ease:1);focusAmt=mix(focusAmt,Number(focus)||0,camSet?ease:1);
    if(departing){if(departStart===null)departStart=time;}else departStart=null;
    const away=departing?Math.min(16,(time-departStart)*.8):0;
    const dist=distance+away,{p,right,yaw,t}=pose(dist);
    // The last visit rolls out of the market. Keep the illuminated original tea stall behind
    // the passengers until it is out of sight; distant houses and trees remain silhouettes.
    const townState=finale?(dist<658?'leaving':'avenue'):'market';
    if(lastTownState!==townState){for(const [o,sector] of townOnly)o.visible=townState==='market'||(townState==='leaving'&&sector<=4);lastTownState=townState;}
    if(!finale)lampAnchor=null;
    else if(lampAnchor===null||(!quiet&&dist>lampAnchor+24))lampAnchor=dist+(quiet?5:20);
    if(quiet&&!loneLamp.userData.wasQuiet)lampAnchor=dist+4;
    loneLamp.userData.wasQuiet=quiet;loneLamp.visible=finale;
    if(finale){const lp=pose(lampAnchor);loneLamp.position.copy(lp.p).addScaledVector(lp.right,3.85);loneLamp.rotation.y=lp.yaw;}
    vehicle.position.copy(p).addScaledVector(right,lane);vehicle.rotation.y=yaw;
    const bob=reduced?0:.016*Math.sin(time*1.85)+Math.min(1,Math.abs(speed)/4)*.015*Math.sin(dist*3);
    hoodGroup.position.y=bob;hoodGroup.rotation.z=reduced?0:.006*Math.sin(time*1.3)+Math.max(0,1-(time-bellAt)*3)*Math.sin((time-bellAt)*40)*.022;
    wheelTurn=-dist/.63;for(const wh of wheels)wh.rotation.z=wheelTurn;
    const narrow=w/h<.9;
    const behind=mix(mix(6.3,7.0,focusAmt),narrow?6.8:5.75,openAmt)+away*.91;
    const off=mix(mix(.30,-2.25,focusAmt),narrow?-2.45:-4.5,openAmt);
    const height=mix(mix(3.35,3.16,focusAmt),narrow?1.57:2.3,openAmt);
    const cp=vehicle.position.clone().addScaledVector(t,-behind).addScaledVector(right,off);cp.y=height;
    const lead=mix(mix(6.7,1.8,focusAmt),narrow?.20:1.6,openAmt);
    const tx=mix(mix(.15,4.8,focusAmt),narrow?.04:-2.25,openAmt);
    const aim=vehicle.position.clone().addScaledVector(t,lead).addScaledVector(right,tx);aim.y=mix(mix(1.32,1.48,focusAmt),narrow?.68:1.48,openAmt);
    if(!camSet||reduced){camera.position.copy(cp);camera.userData.aim=aim.clone();camSet=true;}else {camera.position.lerp(cp,Math.min(1,1-Math.exp(-dt*8)));camera.userData.aim.lerp(aim,Math.min(1,1-Math.exp(-dt*8)));}
    camera.lookAt(camera.userData.aim);sky.position.copy(camera.position);
    const night=T.MathUtils.smoothstep(distance,100,630);sky.material.uniforms.night.value=night;
    scene.fog.color.copy(night0).lerp(night1,night);scene.fog.density=mix(.014,.020,night);hemi.intensity=mix(1.67,.86,night);sun.intensity=mix(1.66,.55,night);
    const n=(quality==='low'?160:quality==='medium'?330:rainCount)*(1-night*.43),rainClock=reduced?0:time;
    rainGeo.setDrawRange(0,2*Math.floor(n));const ox=camera.position.x,oz=camera.position.z;
    for(let i=0;i<n;i++){
      const a=i*4,j=i*6,s=rainSeeds[a+3],ph=((rainSeeds[a+1]-rainClock*(.46+s*.25))%1+1)%1;
      const xx=ox+(rainSeeds[a]-.5)*22+ph*.8,zz=oz+(rainSeeds[a+2]-.5)*25,y=.05+ph*11.8;
      rainData[j]=xx;rainData[j+1]=y;rainData[j+2]=zz;rainData[j+3]=xx-.017;rainData[j+4]=y-.14-s*.19;rainData[j+5]=zz+.01;
    }
    rainGeo.attributes.position.needsUpdate=true;
    for(let i=0;i<drops.length;i++){
      const phase=(rainClock*.82+i*.389)%1, d=Math.floor(dist/12)*12+i*.94-2;
      const {p:rpos,right:rr}=pose(d);drops[i].position.copy(rpos).addScaledVector(rr,Math.sin(i*126.1)*4.65);drops[i].position.y=.039;drops[i].scale.setScalar(.035+phase*.23);drops[i].material.opacity=(1-phase)*.24;
    }
    for(const [s,base,i] of stallGlow){const ph=(rainClock*.67+i*.41)%1;s.position.copy(base);s.position.y+=ph*.50;s.position.x+=Math.sin(ph*4+i)*.042;s.scale.set(.13+ph*.11,.27+ph*.16,1);s.material.opacity=.46*(1-ph);}
    leaves.forEach((o,i)=>{const ph=(rainClock*.12+i*.217)%1;o.position.copy(p).addScaledVector(t,7+i*3).addScaledVector(right,Math.sin(ph*5+i)*1.3-2.4);o.position.y=4.5*(1-ph);o.rotation.set(ph*7,i+ph*5,ph*3);});
    updateTraffic(time,dist,finale);
    renderer.render(scene,camera);
  }
  return {render,mode:'3d',bell(){bellAt=lastTime??0;}};
}
