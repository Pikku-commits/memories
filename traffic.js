// Traffic follows the same 600-unit street as the visitor. Keep a clear central
// corridor for the playable rickshaw. Distances are measured along the loop.
import * as T from './vendor/three.module.min.js';

const procession=[
  ['rickshaw','#489584'],['car','#c15f48'],['bicycle','#c79f52'],
  ['bus','#368f83'],['motorbike','#b94445'],['car','#ded6bb'],
  ['rickshaw','#a24c67'],['motorbike','#528aab'],['car','#6488a6']
];
const fleet=[];
for(const direction of [1,-1]){
  procession.forEach((_,i)=>{
    const [kind,paint]=procession[(i+(direction<0?3:0))%procession.length];
    fleet.push({kind,paint,direction,start:(direction===1?19:51)+i*600/procession.length,
      lane:direction*(kind==='bicycle'||kind==='rickshaw'?-4.2:-3.55)});
  });
}
const wrap=n=>((n%600)+600)%600;
function position(v,time){
  // Bounded changes in speed keep successive vehicles at least 50 units apart.
  return wrap(v.start+v.direction*(time*(v.direction>0?6.4:7.8)+4*Math.sin(time*.17+v.start)));
}
const box=new T.BoxGeometry(), round=new T.SphereGeometry(1,12,8),
  tire=new T.TorusGeometry(1,.14,6,20), rim=new T.TorusGeometry(1,.04,5,18);
function build(kind,paint){
  const positions=[],colors=[],normals=[];
  const matrix=new T.Matrix4(), normalMatrix=new T.Matrix3(),rot=new T.Quaternion(),point=new T.Vector3(),normal=new T.Vector3();
  function piece(geometry,x,y,z,w,h,d,color,rx=0,ry=0,rz=0){
    rot.setFromEuler(new T.Euler(rx,ry,rz));matrix.compose(new T.Vector3(x,y,z),rot,new T.Vector3(w,h,d));normalMatrix.getNormalMatrix(matrix);
    const p=geometry.attributes.position,n=geometry.attributes.normal,idx=geometry.index,col=new T.Color(color);
    for(let j=0;j<idx.count;j++){
      const i=idx.getX(j);point.fromBufferAttribute(p,i).applyMatrix4(matrix);normal.fromBufferAttribute(n,i).applyNormalMatrix(normalMatrix);
      positions.push(point.x,point.y,point.z);normals.push(normal.x,normal.y,normal.z);colors.push(col.r,col.g,col.b);
    }
  }
  const block=(...args)=>piece(box,...args),oval=(...args)=>piece(round,...args);
  function rod(a,b,width,color){
    const axis=new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a));
    const r=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.clone().normalize()));
    block((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,width,axis.length(),width,color,r.x,r.y,r.z);
  }
  function wheel(x,z,r,spokes){
    piece(tire,x,r+.04,z,r,r,r,'#20252b',0,Math.PI/2);
    piece(rim,x,r+.04,z,r*.84,r*.84,r*.84,'#aeb9ae',0,Math.PI/2);
    if(spokes)for(let i=0;i<4;i++)block(x,r+.04,z,.018,r*1.6,.019,'#aeb9ae',Math.PI*i/4);
    else oval(x,r+.04,z,.09,r*.77,r*.77,'#485158');
  }
  const bus=kind==='bus',rick=kind==='rickshaw',motor=kind==='motorbike';
  if(bus||kind==='car'){
    const w=bus?2.15:1.54,l=bus?7:3.55,r=bus?.47:.32,top=bus?2.85:1.45;
    for(const side of [-1,1])for(const end of [-1,1])wheel(side*w*.48,end*l*.32,r,false);
    block(0,bus?1:.70,0,w,bus?.95:.56,l,paint);
    block(0,bus?2:1.15,bus?0:.05,w*.92,bus?1.3:.42,bus?l*.98:l*.58,'#344c58');
    block(0,top-.11,bus?0:.05,w*.96,.17,bus?l:l*.55,paint);
    for(const side of [-1,1]){
      for(let i=0;i<(bus?8:3);i++)block(side*w*.463,bus?2.09:1.18,bus?-3.34+i*.94:-.94+i*.98,.055,bus?1.05:.40,.09,paint);
      block(side*w*.506,bus?1.13:.72,0,.023,bus?.16:.055,l*.98,bus?'#edc66a':'#dad2b6');
      block(side*w*.33,bus?1.10:.73,-l*.506,.26,.14,.05,'#fff0b4');
      block(side*w*.35,bus?.91:.67,l*.506,.22,.13,.05,'#ff4b3c');
    }
    if(bus){block(0,2.49,-3.455,1.65,.26,.09,'#e2b662');block(0,.64,-3.51,1.9,.13,.1,'#797c78');}
  }else{
    wheel(0,-.92,.39,true);
    if(rick){wheel(-.64,.65,.45,true);wheel(.64,.65,.45,true);}
    else wheel(0,.82,.39,true);
    rod([0,.42,-.92],[0,1.12,-.57],.065,'#bac2b3');
    rod([0,1.1,-.56],[0,.45,.2],.075,paint);
    rod([0,.45,.2],[0,.98,.47],.07,paint);
    rod([0,.98,.47],[0,1.07,-.55],.065,paint);
    rod([0,.98,.47],[0,.42,.80],.055,paint);
    block(0,1.14,-.61,.50,.05,.08,'#aeb9b3');block(0,1,.27,.29,.095,.43,'#473b39');
    if(motor){oval(0,.95,-.18,.24,.19,.36,paint);oval(0,.66,.04,.23,.19,.26,'#535457');}
    // The cyclist is silhouette-only, with a rain cape and featureless head.
    oval(0,1.27,rick?-.22:.15,.21,.33,.17,motor?'#324455':'#4a655b');
    oval(0,1.72,rick?-.25:.12,.135,.16,.14,motor?'#b58a5f':'#554746');
    rod([0,1.41,-.02],[.18,1.16,-.59],.055,'#58685d');
    if(rick){
      block(0,.85,.62,1.3,.26,1.05,'#396757');
      oval(0,1.55,.72,.74,.74,.68,paint);
      block(0,1.35,.10,1.05,.57,.095,'#3c3641');
      block(0,1.16,1.31,1.18,.45,.08,paint);
      for(const x of [-.46,-.22,0,.22,.46])oval(x,1.2,1.36,.07,.07,.015,'#ffd993');
      for(const x of [-.59,.59])rod([x,.94,.10],[x,1.7,.27],.035,'#dbb575');
    }
    oval(0,1.03,-.69,.085,.065,.055,'#ffde91');
  }
  const g=new T.BufferGeometry();for(const [name,data] of [['position',positions],['color',colors],['normal',normals]])g.setAttribute(name,new T.Float32BufferAttribute(data,3));
  return g;
}
export function createTraffic(scene,pose){
  const material=new T.MeshLambertMaterial({vertexColors:true});
  const cache=new Map();
  const actors=fleet.map(v=>{
    const key=v.kind+v.paint;if(!cache.has(key))cache.set(key,build(v.kind,v.paint));
    const mesh=new T.Mesh(cache.get(key),material);mesh.name='traffic-'+v.kind;scene.add(mesh);return mesh;
  });
  return (time,distance,finale)=>{
    fleet.forEach((v,i)=>{
      const mesh=actors[i],s=position(v,time),delta=wrap(s-distance+300)-300;
      mesh.visible=!finale&&delta>-18&&delta<105;
      if(!mesh.visible)return;
      const {p,right,yaw}=pose(s);
      mesh.position.copy(p).addScaledVector(right,v.lane);mesh.rotation.y=yaw+(v.direction<0?Math.PI:0);
    });
  };
}
export function drawTraffic(ctx,time,distance,w,h,hx,hy){
  const visible=fleet.map(v=>({v,z:wrap(position(v,time)-distance+5)})).filter(o=>o.z<100).sort((a,b)=>b.z-a.z);
  for(const {v,z} of visible){
    const s=Math.min(w,h)*1.2/(z+9),bus=v.kind==='bus',car=v.kind==='car',rick=v.kind==='rickshaw';
    ctx.save();ctx.translate(hx+v.lane*s,hy+s*2.3);ctx.scale(s,s);
    ctx.fillStyle='#20272e';
    const wide=bus?1.08:car?.8:rick?.61:.13,height=bus?2.8:car?1.35:rick?2.05:1.64;
    for(const side of [-1,1])ctx.fillRect(side*wide-.09,-.54,.19,.54);
    ctx.fillStyle=v.paint;
    if(bus||car){ctx.fillRect(-wide,-height,wide*2,height-.32);ctx.fillStyle='#3a525f';ctx.fillRect(-wide*.87,-height+.14,wide*1.74,bus?.92:.37);}
    else if(rick){ctx.beginPath();ctx.ellipse(0,-1.36,.71,.70,0,0,Math.PI*2);ctx.fill();ctx.fillRect(-.60,-1.28,1.2,.7);ctx.fillStyle='#eac781';ctx.fillRect(-.55,-1.13,1.10,.08);}
    else{ctx.fillRect(-.14,-1.22,.28,.78);ctx.fillStyle='#465960';ctx.fillRect(-.22,-1.50,.44,.64);ctx.beginPath();ctx.arc(0,-1.62,.14,0,Math.PI*2);ctx.fill();}
    ctx.fillStyle=v.direction<0?'#fff0b4':'#f25c4e';for(const side of [-1,1])ctx.fillRect(side*wide*.8-.06,-.67,.12,.095);
    ctx.restore();
  }
}
