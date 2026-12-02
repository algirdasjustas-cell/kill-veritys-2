// Kill Verity's – block arena shooter (three.js r128)
{
if(!window.THREE){document.getElementById('menu').innerHTML='<div class="panel center"><h2>Oops!</h2><p>The 3D engine did not load. Please reload the page.</p></div>';throw new Error('no three')}
const $=id=>document.getElementById(id);
const R=(a,b)=>a+Math.random()*(b-a);
const V=THREE.Vector3;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ================= renderer / scene ================= */
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
$('game').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.fog=new THREE.Fog('#bfe6ff',45,120);
const camera=new THREE.PerspectiveCamera(75,1,.05,400);camera.rotation.order='YXZ';scene.add(camera);
const hemi=new THREE.HemisphereLight('#ffffff','#6b8f4e',.7);scene.add(hemi);
const amb=new THREE.AmbientLight('#ffffff',.15);scene.add(amb);
const sun=new THREE.DirectionalLight('#fff3d6',.9);sun.position.set(30,55,18);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;Object.assign(sun.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:160});scene.add(sun);
scene.add(sun.target);let shadowMode='';
function shadowFrame(){const q=LO.gfx??2,ms2=q===2?4096:2048;if(sun.shadow.mapSize.x!==ms2){sun.shadow.mapSize.set(ms2,ms2);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
  const M=MAPS[mapIdx]||{},night=M.night;const follow=q===2&&state==='play'&&S>26,sc=sun.shadow.camera;
  if(follow){const R0=30,tx=ms2/(2*R0),cx=Math.round(camera.position.x*tx)/tx,cz=Math.round(camera.position.z*tx)/tx;
    if(shadowMode!=='f'){shadowMode='f';sc.left=sc.bottom=-R0;sc.right=sc.top=R0;sc.far=240;sc.updateProjectionMatrix()}
    sun.target.position.set(cx,0,cz);sun.position.set(cx+S*.9*.6+12,70,cz+S*.5*.6+8)}
  else if(shadowMode!=='a'){shadowMode='a';sc.left=sc.bottom=-(S+8);sc.right=sc.top=S+8;sc.far=240;sc.updateProjectionMatrix();sun.target.position.set(0,0,0);sun.position.set(S*.9,60,S*.5)}
  if(sunDisc){const d=sun.position.clone().sub(sun.target.position).normalize();sunDisc.position.copy(camera.position).addScaledVector(d,260);sunDisc.visible=!night&&!M.indoor}}
let sunDisc=null;{const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.SphereGeometry(7,16,12),new THREE.MeshBasicMaterial({color:'#fff8e0',fog:false})));
  g.add(new THREE.Mesh(new THREE.SphereGeometry(16,16,12),new THREE.MeshBasicMaterial({color:'#fff1c0',transparent:true,opacity:.25,fog:false,depthWrite:false})));
  g.add(new THREE.Mesh(new THREE.SphereGeometry(30,16,12),new THREE.MeshBasicMaterial({color:'#ffe9a8',transparent:true,opacity:.1,fog:false,depthWrite:false})));g.renderOrder=-1;scene.add(g);sunDisc=g}
const muzLight=new THREE.PointLight('#ffcc66',0,9,2);muzLight.position.set(.3,-.15,-1.1);camera.add(muzLight);
const expLight=new THREE.PointLight('#ff9a3c',0,16,2);scene.add(expLight);
const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{top:{value:new THREE.Color('#4aa8ff')},bot:{value:new THREE.Color('#d8f1ff')}},
  vertexShader:'varying vec3 vp;void main(){vp=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top;uniform vec3 bot;varying vec3 vp;void main(){float h=clamp(vp.y*1.6+.12,0.,1.);gl_FragColor=vec4(mix(bot,top,pow(h,.8)),1.);}'});
const sky=new THREE.Mesh(new THREE.SphereGeometry(300,24,16),skyMat);sky.renderOrder=-1;scene.add(sky);

/* ================= textures ================= */
function tex(c,style,sz){sz=sz||64;const cv=document.createElement('canvas');cv.width=cv.height=sz;const g=cv.getContext('2d');
  const sp=(n,a,b,s)=>{for(let i=0;i<n;i++){g.fillStyle=Math.random()<.5?a:b;const k=s||2;g.fillRect(Math.random()*sz|0,Math.random()*sz|0,k,k)}};
  g.fillStyle=c;g.fillRect(0,0,sz,sz);
  if(style==='grass'){sp(500,'#0000001a','#ffffff1a',2);sp(60,'#2f7a2a55','#b6f08a44',3);g.fillStyle='#00000012';g.fillRect(0,0,sz,1);g.fillRect(0,0,1,sz)}
  else if(style==='sand'){sp(600,'#00000012','#ffffff22',2);g.strokeStyle='#ffffff22';for(let y=8;y<sz;y+=16){g.beginPath();g.moveTo(0,y);g.bezierCurveTo(20,y-5,40,y+5,64,y);g.stroke()}}
  else if(style==='snow'){sp(500,'#9fc4e622','#ffffff',2)}
  else if(style==='asphalt'){sp(700,'#00000033','#ffffff12',2);g.fillStyle='#ffffff10';g.fillRect(0,0,sz,2);g.fillRect(0,0,2,sz)}
  else if(style==='concrete'){sp(700,'#00000018','#ffffff18',2);sp(30,'#0000001a','#ffffff10',5);g.fillStyle='#00000022';g.fillRect(0,0,sz,2);g.fillRect(0,0,2,sz)}
  else if(style==='brick'){g.fillStyle='#00000026';for(let y=0;y<sz;y+=16){g.fillRect(0,y,sz,2);for(let x=(y/16%2)*16;x<sz;x+=32)g.fillRect(x,y,2,16)}sp(120,'#00000014','#ffffff1c',3)}
  else if(style==='plank'){for(let y=0;y<sz;y+=8){g.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${(Math.random()*.08).toFixed(3)})`;g.fillRect(0,y,sz,8);g.fillStyle='#0000002e';g.fillRect(0,y,sz,1);g.fillRect((y*7)%sz,y,1,8)}sp(80,'#00000012','#ffffff10',2)}
  else if(style==='marble'){g.fillStyle='#00000018';g.fillRect(0,31,sz,2);g.fillRect(31,0,2,sz);g.fillRect(0,0,sz,1);g.fillRect(0,0,1,sz);g.strokeStyle='#8a806e33';g.lineWidth=1;
    for(let i=0;i<4;i++){g.beginPath();let x=Math.random()*sz,y=Math.random()*sz;g.moveTo(x,y);for(let k=0;k<4;k++){x+=R(-14,14);y+=R(-14,14);g.lineTo(x,y)}g.stroke()}}
  else if(style==='roof'){for(let y=0;y<sz;y+=8){g.fillStyle='#00000030';g.fillRect(0,y+6,sz,2);for(let x=(y/8%2)*6;x<sz;x+=12)g.fillRect(x,y,1,8)}sp(60,'#00000012','#ffffff14',2)}
  else if(style==='water'){g.strokeStyle='#ffffff40';g.lineWidth=2;for(let i=0;i<7;i++){const y=Math.random()*sz,x=Math.random()*sz;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+6,y-3,x+12,y);g.stroke()}}
  else if(style==='metal'){g.fillStyle='#ffffff18';g.fillRect(0,0,sz,3);g.fillRect(0,0,3,sz);g.fillStyle='#00000030';g.fillRect(0,sz-3,sz,3);g.fillRect(sz-3,0,3,sz);
    g.fillStyle='#00000040';for(const [x,y] of [[8,8],[sz-10,8],[8,sz-10],[sz-10,sz-10]])g.fillRect(x,y,3,3);sp(80,'#00000010','#ffffff10',2)}
  else if(style==='container'){for(let x=0;x<sz;x+=8){g.fillStyle='#ffffff22';g.fillRect(x,0,3,sz);g.fillStyle='#00000024';g.fillRect(x+4,0,3,sz)}g.fillStyle='#00000040';g.fillRect(0,sz-4,sz,4);g.fillRect(0,0,sz,3)}
  else if(style==='window'){g.fillStyle='#0004';g.fillRect(0,0,sz,sz);for(let y=4;y<sz;y+=12)for(let x=4;x<sz;x+=12){const r=Math.random();g.fillStyle=r<.35?'#ffd77a':r<.5?'#7cf2ff':r<.58?'#ff7ac8':'#151833';g.fillRect(x,y,7,8)}}
  else if(style==='books'){for(let y=0;y<sz;y+=16){g.fillStyle='#3a2414';g.fillRect(0,y+14,sz,2);for(let x=0;x<sz;){const w=3+Math.random()*4|0;g.fillStyle=['#a83a3a','#3c5a8a','#3a7d44','#e0b13a','#6b4a8a','#d9c7a8'][Math.random()*6|0];g.fillRect(x,y+2+(Math.random()*3|0),w-1,12);x+=w}}}
  else{g.fillStyle='#ffffff30';g.fillRect(0,0,sz,4);g.fillRect(0,0,4,sz);g.fillStyle='#00000030';g.fillRect(0,sz-4,sz,4);g.fillRect(sz-4,0,4,sz);sp(90,'#00000012','#ffffff16',4)}
  const t=new THREE.CanvasTexture(cv);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=renderer.capabilities.getMaxAnisotropy();t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}

/* ================= map building helpers ================= */
const box=(w,h,d,mat,x,y,z,grp)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);(grp||mapGroup).add(m);return m};
let buildCache=null;
const lam=c=>{if(buildCache){const k='l'+c;return buildCache[k]||(buildCache[k]=new THREE.MeshLambertMaterial({color:c}))}return new THREE.MeshLambertMaterial({color:c})};
const basic=c=>{if(buildCache){const k='b'+c;return buildCache[k]||(buildCache[k]=new THREE.MeshBasicMaterial({color:c}))}return new THREE.MeshBasicMaterial({color:c})};
function texMat(c,st){const k='t'+c+'|'+st;if(buildCache&&buildCache[k])return buildCache[k];const m=new THREE.MeshLambertMaterial({map:tex(c,st)});if(buildCache)buildCache[k]=m;return m}
function uvScale(geo,rx,ry){const a=geo.attributes.uv.array;for(let i=0;i<a.length;i+=2){a[i]*=rx;a[i+1]*=ry}return geo}
let S=30,B=null;
function ringPos(n,r0,r1,f){for(let i=0;i<n;i++){let x,z,k=0;do{const a=R(0,Math.PI*2),r=R(r0,r1);x=Math.cos(a)*r;z=Math.sin(a)*r}while(Math.max(Math.abs(x),Math.abs(z))<S+4&&++k<60);f(x,z,i)}}
function clouds(n,col){const m=lam(col||'#ffffff');for(let i=0;i<n;i++){const g=new THREE.Group();for(let j=0;j<4;j++)box(R(5,10),R(1.5,3),R(4,7),m,j*3.5-5,R(-.6,.6),R(-1.5,1.5),g);g.position.set(R(-130,130),R(38,58),R(-130,130));mapGroup.add(g)}}
let lightN=0;
function light(x,y,z,c,i,d){const cap=[2,5,8][LO.gfx??2];const pl=new THREE.PointLight(c,lightN<cap?i:0,d,1.5);pl.position.set(x,y,z);if(lightN++<cap)mapGroup.add(pl);return pl}
/* merge static map meshes that share a material into one mesh each: far fewer draw calls */
const MERGE_OK=new Set(['BoxGeometry','BoxBufferGeometry','CylinderGeometry','CylinderBufferGeometry','ConeGeometry','ConeBufferGeometry','DodecahedronGeometry','TorusGeometry','TorusBufferGeometry','SphereGeometry','SphereBufferGeometry','PlaneGeometry','PlaneBufferGeometry','CircleGeometry','CircleBufferGeometry']);
function mergeStatic(){const groups=new Map(),rm=[];
  for(const m of mapGroup.children){if(!m.isMesh)continue;if(!m.visible){rm.push(m);continue}
    if(m.children.length||m.userData.dyn||Array.isArray(m.material)||!MERGE_OK.has(m.geometry.type)||!m.geometry.attributes.uv||!m.geometry.attributes.normal)continue;
    const k=m.material.uuid+(m.castShadow?'1':'0')+(m.receiveShadow?'1':'0');let a=groups.get(k);if(!a)groups.set(k,a=[]);a.push(m)}
  for(const m of rm){mapGroup.remove(m);m.geometry.dispose()}
  const v=new V(),nm=new THREE.Matrix3();
  for(const list of groups.values()){if(list.length<2)continue;let nv=0,ni=0;
    for(const m of list){const g=m.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
    const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),uv=new Float32Array(nv*2),idx=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let vo=0,io=0;
    for(const m of list){m.updateMatrix();const g=m.geometry,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;nm.getNormalMatrix(m.matrix);
      for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m.matrix);pos[(vo+i)*3]=v.x;pos[(vo+i)*3+1]=v.y;pos[(vo+i)*3+2]=v.z;
        v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();nor[(vo+i)*3]=v.x;nor[(vo+i)*3+1]=v.y;nor[(vo+i)*3+2]=v.z;uv[(vo+i)*2]=U.getX(i);uv[(vo+i)*2+1]=U.getY(i)}
      if(g.index){const ia=g.index.array;for(let j=0;j<ia.length;j++)idx[io++]=ia[j]+vo}else for(let j=0;j<P.count;j++)idx[io++]=vo+j;
      vo+=P.count;mapGroup.remove(m);g.dispose()}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));geo.setIndex(new THREE.BufferAttribute(idx,1));
    geo.computeBoundingSphere();const mm=new THREE.Mesh(geo,list[0].material);mm.castShadow=list[0].castShadow;mm.receiveShadow=list[0].receiveShadow;mm.matrixAutoUpdate=false;mm.updateMatrix();mapGroup.add(mm)}}
/* an axis-aligned wall from (x0,z0) to (x1,z1) with openings [from,to,yBottom,yTop] measured along the wall */
function wallLine(x0,z0,x1,z1,h,ops,k,t,yb){t=t||.4;yb=yb||0;const hz=Math.abs(z1-z0)<1e-6,L=hz?x1-x0:z1-z0;
  const u=[...new Set([0,L,...ops.flatMap(o=>[Math.max(0,o[0]),Math.min(L,o[1])])])].sort((a,b)=>a-b);
  for(let i=0;i<u.length-1;i++){const a=u[i],b=u[i+1];if(b-a<.01)continue;const m=(a+b)/2;
    const cov=ops.filter(o=>o[0]<=m&&o[1]>=m).map(o=>[o[2],o[3]]).sort((p,q)=>p[0]-q[0]);
    let y=0;const seg=[];for(const [y0,y1] of cov){if(y0>y)seg.push([y,y0]);y=Math.max(y,y1)}if(y<h)seg.push([y,h]);
    for(const [y0,y1] of seg){if(y1-y0<.05)continue;if(hz)B(x0+m,z0,b-a,t,y1-y0,k,y0+yb);else B(x0,z0+m,t,b-a,y1-y0,k,y0+yb)}}}
/* an enterable building: doors/windows are [side n|s|w|e, offset from centre, width] */
function building(x,z,w,d,h,o){const t=.4,k=o.wall,yb=o.y||0;
  const op=(side,L)=>[...(o.doors||[]).filter(a=>a[0]===side).map(a=>[L/2+a[1]-a[2]/2,L/2+a[1]+a[2]/2,0,o.doorH||2.5]),
    ...(o.wins||[]).filter(a=>a[0]===side).map(a=>[L/2+a[1]-a[2]/2,L/2+a[1]+a[2]/2,1.1,2.1])];
  wallLine(x-w/2,z-d/2+t/2,x+w/2,z-d/2+t/2,h,op('n',w),k,t,yb);wallLine(x-w/2,z+d/2-t/2,x+w/2,z+d/2-t/2,h,op('s',w),k,t,yb);
  const Lz=d-2*t;wallLine(x-w/2+t/2,z-d/2+t,x-w/2+t/2,z+d/2-t,h,op('w',Lz),k,t,yb);wallLine(x+w/2-t/2,z-d/2+t,x+w/2-t/2,z+d/2-t,h,op('e',Lz),k,t,yb);
  B(x,z,w+.5,d+.5,.35,o.roof,h+yb);
  const ft=tex(o.floor||'#b98a5a',o.floorS||'plank');ft.repeat.set(Math.round(w/2),Math.round(d/2));
  const f=new THREE.Mesh(new THREE.PlaneGeometry(w-.8,d-.8),new THREE.MeshLambertMaterial({map:ft}));f.rotation.x=-Math.PI/2;f.position.set(x,.015+yb,z);f.receiveShadow=true;mapGroup.add(f);
  if(o.light!==null){const c=o.light||'#ffd9a0';light(x,yb+h-.7,z,c,o.li||1,Math.max(w,d)*1.4);box(.9,.12,.9,basic(c),x,yb+h-.08,z)}
  if(!noClimb&&!yb&&o.climb!==false)climbSteps(x,z,w,d,h,o);
  if(o.gable){const rm=new THREE.MeshLambertMaterial({map:(()=>{const t=tex(o.gable,'roof');t.repeat.set(4,2);return t})()}),a=.55,run=d/2+.3,rise=Math.tan(a)*run;
    for(const s of [-1,1]){const r=box(w+.8,.22,run/Math.cos(a)+.1,rm,x,h+.35+rise/2,z+s*run/2);r.rotation.x=s*a;r.castShadow=true;
      const nS=6;for(let k=0;k<nS;k++)hide(B(x,z+s*(run-(k+.5)*run/nS),w+.6,run/nS+.02,rise*(k+1)/nS,'__x',h+.35,'#888888'))}
    const gm=lam(o.gableEnd||'#e9e0cf');for(let i=0;i<5;i++){const hh=rise/5,ww=(d+.5)*(1-(i+.5)/5);box(w+.3,hh,ww,gm,x,h+.35+hh*(i+.5),z).castShadow=true}}
}
let noClimb=false,pads=[];

const padM=new THREE.MeshBasicMaterial({color:'#7cff8a'}),padR=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.7});
function placePads(M){pads=[];if(M.hidden||M.name==='Office Floor')return;
  const H=M.indoor?Math.min(7.5,(M.wallH||6)-2.2):7.5,want=S>=40?5:S>=34?4:3,tg=[[.5,.12],[-.5,-.12],[.12,-.5],[-.12,.5],[.35,.35]];
  const surf=M.void?solids.filter(q=>q.x1-q.x0>=4&&q.z1-q.z0>=4&&(q.x1-q.x0)*(q.z1-q.z0)>30&&q.y1>=-.5&&q.y1<=20):null;
  for(let i=0;i<want;i++){let ok=null;
    for(let k=0;k<60&&!ok;k++){let x,z,y=0;
      if(surf){const q=surf[Math.random()*surf.length|0];if(!q)break;x=R(q.x0+1.5,q.x1-1.5);z=R(q.z0+1.5,q.z1-1.5);y=q.y1}
      else{const rr=k*.25;x=tg[i][0]*S+R(-rr,rr);z=tg[i][1]*S+R(-rr,rr)}
      if(Math.abs(x)<S-2&&Math.abs(z)<S-2&&!hitS(x,y+.02,z,1.3,Math.min(H,7))&&!pads.some(q=>Math.hypot(q.x-x,q.z-z)<6))ok=[x,z,y]}
    if(!ok)continue;const [x,z,y]=ok;const base=new THREE.Mesh(new THREE.CylinderGeometry(1,1.1,.16,20),lam('#2b2d3a'));base.position.set(x,y+.08,z);mapGroup.add(base);
    const top=new THREE.Mesh(new THREE.CylinderGeometry(.82,.82,.04,20),padM);top.position.set(x,y+.18,z);mapGroup.add(top);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.9,.05,6,24),padR);ring.userData.dyn=1;ring.rotation.x=Math.PI/2;ring.position.set(x,y+.25,z);mapGroup.add(ring);
    for(let j=0;j<2;j++){const ch=new THREE.Mesh(new THREE.ConeGeometry(.3,.3,4),padM);ch.position.set(x,y+.5+j*.4,z);mapGroup.add(ch)}
    pads.push({x,z,y,h:H,ring,cd:new Map()})}}
function padUpdate(dt){if(!pads.length)return;const ph=(now*1.6)%1;
  for(const q of pads){q.ring.position.y=q.y+.25+ph*1.6;q.ring.scale.setScalar(1-ph*.4);q.ring.material.opacity=.7*(1-ph);
    for(const e of ents){if(!e.alive||e.remote)continue;if(Math.abs(e.p.x-q.x)<1&&Math.abs(e.p.z-q.z)<1&&e.p.y>q.y-.2&&e.p.y<q.y+.5&&e.v.y<=.5&&now-(q.cd.get(e)||-9)>.5){
      q.cd.set(e,now);e.v.y=Math.sqrt(2*grav*q.h);e.onG=false;e.v.x*=1.4;e.v.z*=1.4;if(e===player){dblUsed=false;sfx(300,.35,'triangle',.07);sfx(600,.3,'sine',.05)}
      else{const pd=player.alive?player.p.distanceTo(e.p):99;if(pd<20)sfx(300,.25,'triangle',.03*(1-pd/20))}burst(new V(q.x,q.y+.3,q.z),'#7cff8a',10,3)}}}}
/* a stack of crates along one outside wall so players can climb onto the roof */
function climbSteps(x,z,w,d,h,o){const n=Math.ceil((h+.35-.5)/1),L=n*1.2;
  const sides=[['n',w],['s',w],['w',d],['e',d]];
  for(const [side,len] of sides){if(L>len-.4)continue;
    const doors=(o.doors||[]).filter(a=>a[0]===side).map(a=>[a[1]-a[2]/2-.2,a[1]+a[2]/2+.2]);
    for(const dir of [1,-1]){const st=-dir*(len/2-.2);const pts=[];let ok=true;
      for(let k=0;k<n&&ok;k++){const off=st+dir*(k*1.2+.6);if(doors.some(([a,b])=>off+.6>a&&off-.6<b)){ok=false;break}
        let px,pz;if(side==='n'){px=x+off;pz=z-d/2-.9}else if(side==='s'){px=x+off;pz=z+d/2+.9}else if(side==='w'){px=x-w/2-.9;pz=z+off}else{px=x+w/2+.9;pz=z+off}
        if(Math.abs(px)>S-1.3||Math.abs(pz)>S-1.3||hitS(px,.05,pz,.58,h+1)){ok=false;break}
        pts.push([px,pz,side==='n'||side==='s'])}
      if(!ok)continue;
      pts.forEach(([px,pz,hz],k)=>{const t=Math.min((k+1)*1,h+.05);B(px,pz,hz?1.2:1.1,hz?1.1:1.2,t,'__x',0,'#9a6a3a|plank')});
      if(dir===1)pts.reverse();return true}}
  return false}
function painting(x,y,z,w,h,ry){const cv=document.createElement('canvas');cv.width=128;cv.height=96;const g=cv.getContext('2d');
  const pals=[['#f4d35e','#ee964b','#f95738','#0d3b66'],['#2ec4b6','#cbf3f0','#ffbf69','#ff9f1c'],['#9b8cff','#ffd23f','#1d1b2e','#f15bb5'],['#3d5a80','#98c1d9','#e0fbfc','#ee6c4d']];
  const p=pals[Math.random()*pals.length|0];g.fillStyle=p[0];g.fillRect(0,0,128,96);
  for(let i=0;i<7;i++){g.fillStyle=p[1+(i%3)];const t=Math.random();if(t<.4){g.beginPath();g.arc(R(10,118),R(10,86),R(6,24),0,7);g.fill()}else if(t<.8)g.fillRect(R(0,100),R(0,70),R(10,50),R(8,40));else{g.beginPath();g.moveTo(R(0,128),R(0,96));g.lineTo(R(0,128),R(0,96));g.lineTo(R(0,128),R(0,96));g.fill()}}
  const grp=new THREE.Group();grp.position.set(x,y,z);grp.rotation.y=ry;
  const fr=new THREE.Mesh(new THREE.BoxGeometry(w+.25,h+.25,.06),lam('#b8892e'));fr.position.z=-.03;grp.add(fr);
  const pic=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv)}));pic.position.z=.005;grp.add(pic);mapGroup.add(grp)}
function car(x,z,along,col){const w=along?4.2:1.9,d=along?1.9:4.2;B(x,z,w,d,1.1,'__car',0,col);
  const cm=lam(col),gm=lam('#9fd8ff'),tm=lam('#1d1b2e');box(along?2.2:1.7,.7,along?1.7:2.2,gm,x,1.45,z).castShadow=true;box(along?2:1.75,.12,along?1.75:2,cm,x,1.85,z);
  for(const a of [-1,1])for(const b of [-1,1])box(along?.7:.3,.7,along?.3:.7,tm,x+(along?a*1.3:b*.95),.35,z+(along?b*.95:a*1.3))}
function tree(x,z,s,leaf){B(x,z,.7*s,.7*s,2.6*s,'__trunk',0,'#7a5232');const l1=lam(leaf||'#3fa34d'),l2=lam('#5cc35a');box(3.2*s,2.4*s,3.2*s,l1,x,3.6*s,z).castShadow=true;box(2*s,1.6*s,2*s,l2,x,5.4*s,z).castShadow=true}
const cyl=(r,h,col,x,y,z)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),lam(col));m.position.set(x,y,z);m.castShadow=true;mapGroup.add(m);return m};
const hide=m=>{m.visible=false;return m};
const sph=(r,col,x,y,z)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),typeof col==='string'?lam(col):col);m.position.set(x,y,z);m.castShadow=true;mapGroup.add(m);return m};
const PROPS={
 barrel:(x,z)=>{const c=['#d64545','#3c7dd9','#4b5320','#e0a526'][Math.random()*4|0];hide(B(x,z,.8,.8,1.1,'__x',0,c));cyl(.42,1.1,c,x,.55,z);cyl(.44,.06,'#2b2d3a',x,.3,z);cyl(.44,.06,'#2b2d3a',x,.8,z)},
 crate:(x,z)=>{B(x,z,1.2,1.2,1.2,'__x',0,'#b07a48|plank');if(Math.random()<.4)B(x+R(-.15,.15),z+R(-.15,.15),1,1,1,'__x',1.2,'#c98b4f|plank')},
 rock:(x,z)=>{const s=R(.9,1.8);hide(B(x,z,s*.9,s*.9,s*.6,'__x',0,'#8d8a85'));const m=new THREE.Mesh(new THREE.DodecahedronGeometry(s*.6),lam('#8d8a85'));m.position.set(x,s*.25,z);m.rotation.set(R(0,3),R(0,3),0);m.scale.y=.7;m.castShadow=true;mapGroup.add(m)},
 bush:(x,z)=>{const c=lam('#3f9a45');for(let i=0;i<3;i++)sph(R(.5,.8),c,x+R(-.5,.5),.45,z+R(-.5,.5))},
 bench:(x,z)=>{const a=Math.random()<.5;B(x,z,a?2.4:.7,a?.7:2.4,.5,'__x',0,'#9a6a3a|plank');box(a?2.4:.12,.5,a?.12:2.4,lam('#9a6a3a'),x+(a?0:.3),.85,z+(a?.3:0))},
 lamp:(x,z)=>{B(x,z,.25,.25,4.5,'__x',0,'#3a3f4b');box(.9,.12,.4,lam('#3a3f4b'),x+.4,4.5,z);box(.6,.08,.3,basic('#fff3c4'),x+.5,4.42,z)},
 bin:(x,z)=>{B(x,z,.7,.7,1,'__x',0,'#3a7d44');box(.78,.08,.78,lam('#2b2d3a'),x,1.04,z)},
 hydrant:(x,z)=>{hide(B(x,z,.45,.45,.8,'__x',0,'#d64545'));cyl(.18,.7,'#d64545',x,.35,z);cyl(.22,.1,'#d64545',x,.75,z);box(.5,.12,.12,lam('#d64545'),x,.45,z)},
 sandbag:(x,z)=>{const a=Math.random()<.5;B(x,z,a?3:1,a?1:3,1,'__x',0,'#9b8b6a')},
 pallet:(x,z)=>{B(x,z,1.4,1.2,.25,'__x',0,'#b07a48|plank');B(x,z,1.1,1,1,'__x',.25,'#c9b38a')},
 cone:(x,z)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.25,.7,10),lam('#ff7a2f'));m.position.set(x,.35,z);m.castShadow=true;mapGroup.add(m);box(.5,.05,.5,lam('#ff7a2f'),x,.03,z)},
 tires:(x,z)=>{hide(B(x,z,1,1,1.2,'__x',0,'#24232f'));for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(.38,.14,8,14),lam('#24232f'));m.rotation.x=Math.PI/2;m.position.set(x,.15+i*.28,z);m.castShadow=true;mapGroup.add(m)}},
 pot:(x,z)=>{B(x,z,.9,.9,.8,'__x',0,'#c98b4f');sph(.7,'#3f9a45',x,1.3,z)},
 snowman:(x,z)=>{hide(B(x,z,1,1,2,'__x',0,'#ffffff'));for(const [r,y] of [[.55,.5],[.4,1.3],[.28,1.85]])sph(r,'#ffffff',x,y,z);box(.06,.06,.3,lam('#ff7a2f'),x,1.85,z+.35)},
 cactusS:(x,z)=>{B(x,z,.5,.5,1.8,'__x',0,'#4f9a54');box(.35,.7,.35,lam('#4f9a54'),x+.4,1.2,z)},
 vend:(x,z)=>{B(x,z,1,.8,2,'__x',0,['#e2453c','#3c7dd9'][Math.random()*2|0]);box(.7,1.1,.05,basic('#cfefff'),x,1.2,z+.42)},
 fence:(x,z)=>{const a=Math.random()<.5;B(x,z,a?3:.15,a?.15:3,.9,'__x',0,'#e9e0cf|plank')},
 rope:(x,z)=>{for(const d of [-1,1])cyl(.06,1,'#b8892e',x+d,.5,z);box(2,.05,.05,lam('#a83a3a'),x,.85,z)},
 case:(x,z)=>{B(x,z,1.4,1.4,1,'__x',0,'#2b2d3a');box(1.2,1,1.2,new THREE.MeshLambertMaterial({color:'#cfefff',transparent:true,opacity:.25,depthWrite:false}),x,1.5,z);const g=new THREE.Mesh(new THREE.OctahedronGeometry(.25),basic(['#ff3fa4','#2ef2ff','#c6ff3d','#ffd23f'][Math.random()*4|0]));g.position.set(x,1.4,z);mapGroup.add(g)},
 well:(x,z)=>{hide(B(x,z,1.6,1.6,.9,'__x',0,'#9aa4b1'));cyl(.8,.9,'#9aa4b1',x,.45,z);for(const d of [-1,1])box(.12,1.6,.12,lam('#8a5a32'),x+d*.7,1.5,z);box(1.7,.12,.12,lam('#8a5a32'),x,2.3,z)}
};
function areaBlocked(x,z,hw,hd,av,ym){ym=ym||4;for(const s of solids)if(x+hw>s.x0&&x-hw<s.x1&&z+hd>s.z0&&z-hd<s.z1&&s.y0<ym)return true;
  for(const a of av||[])if(x+hw>a[0]&&x-hw<a[1]&&z+hd>a[2]&&z-hd<a[3])return true;return false}
function autoBuild(n,o){let k=0,t=0;
  while(k<n&&t++<600){const w=Math.round(R(o.w[0],o.w[1])),d=Math.round(R(o.d[0],o.d[1])),x=R(-S+w/2+2.5,S-w/2-2.5),z=R(-S+d/2+2.5,S-d/2-2.5);
    const m=o.m||2.6;if(areaBlocked(x,z,w/2+m,d/2+m,o.avoid,o.ym))continue;
    const toC=Math.abs(x)>Math.abs(z)?(x>0?'w':'e'):(z>0?'n':'s'),others=['n','s','w','e'].filter(q=>q!==toC),s2=others[Math.random()*3|0];
    const len=q=>q==='n'||q==='s'?w:d;
    building(x,z,w,d,o.h||3.2,{wall:o.walls[k%o.walls.length],roof:o.roof,floor:o.floor,floorS:o.floorS,doors:[[toC,0,1.8],[s2,0,1.8]],
      wins:others.filter(q=>q!==s2).map(q=>[q,0,Math.min(1.6,len(q)-2.4)]),gable:o.gable,gableEnd:o.gableEnd,light:null});
    B(x-w/2+1.2,z-d/2+1.2,1.2,1.2,1,'__x',0,'#b07a48|plank');B(x+w/2-1.3,z+d/2-1.1,1.8,.9,.85,'__x',0,o.furn||'#9a6a3a|plank');
    if(w>=8)B(x-w/2+1.1,z+d/2-1.2,.8,1.6,1.8,'__x',0,'#6b4a2a|plank');
    k++}return k}
function sprinkle(n,kinds){let k=0,t=0;while(k<n&&t++<n*40){const x=R(-S+2,S-2),z=R(-S+2,S-2);if(hitS(x,0,z,1.8,2.2))continue;PROPS[kinds[Math.random()*kinds.length|0]](x,z);k++}}
function bus(x,z,along,col){const w=along?10:2.6,d=along?2.6:10;B(x,z,w,d,3,'__x',0,col);const g=lam('#9fd8ff');box(along?9:2.65,.9,along?2.65:9,g,x,2.1,z);
  for(const a of [-1,1])for(const b of [-1,1])box(along?.8:.3,.8,along?.3:.8,lam('#1d1b2e'),x+(along?a*3.4:b*1.2),.4,z+(along?b*1.2:a*3.4))}
function ceiling(y,col){const c=new THREE.Mesh(new THREE.PlaneGeometry(2*S+2,2*S+2),lam(col));c.rotation.x=Math.PI/2;c.position.y=y;mapGroup.add(c)}
function skyline(n,r0,r1,y0){const ws=[0,1,2].map(()=>{const t=tex('#2a3550','window');t.repeat.set(3,8);return new THREE.MeshBasicMaterial({map:t})});
  ringPos(n,r0,r1,(x,z,i)=>{const h=R(20,70),w=R(10,20);box(w,h,w,ws[i%3],x,(y0||0)+h/2,z)})}
/* ---------- helpers for the extra maps ---------- */
let hazards=[],grav=25;
function scatter(n,m,fn,area){area=area||S-3;let k=0,t=0;while(k<n&&t++<n*40){const x=R(-area,area),z=R(-area,area);if(hitS(x,0,z,m,2.2))continue;fn(x,z,k);k++}}
function coverGen(n,keys,o){o=o||{};let k=0,t=0;while(k<n&&t++<n*40){const w=Math.round(R(1,o.max||4)),d=Math.round(R(1,o.max||4)),h=R(o.hmin||1,o.hmax||2.4),x=R(-S+3,S-3),z=R(-S+3,S-3);
  if(areaBlocked(x,z,w/2+1.9,d/2+1.9,o.avoid))continue;B(x,z,w,d,h,keys[k%keys.length]);if(h>1.4)B(x+w/2+.6,z,1.2,1.2,Math.min(1.3,h-.1),keys[(k+1)%keys.length]);k++}}
function stairs(x,z,ax,dir,n,w,key,y0){for(let k=1;k<=n;k++){const o=(k-.5)*.8*dir;if(ax==='x')B(x+o,z,.8,w,.5*k,key,y0||0);else B(x,z+o,w,.8,.5*k,key,y0||0)}}
function pine(x,z,s,snow){B(x,z,.6*s,.6*s,2*s,'__x',0,'#6b4a2a');const pn=lam('#2f5d4a');for(let k=0;k<3;k++){const w=(3.2-k)*s;box(w,1.2*s,w,pn,x,(2+k*1.3)*s,z).castShadow=true;if(snow)box(w*.8,.25*s,w*.8,lam('#ffffff'),x,(2.65+k*1.3)*s,z)}}
function palm(x,z,h){B(x,z,.5,.5,h,'__x',0,'#9b6b3a');const lf=lam('#4caf50');for(let k=0;k<5;k++){const l=box(3,.12,.6,lf,x,h,z);l.rotation.y=k*1.26;l.rotation.z=-.3;l.geometry.translate(1.4,0,0)}}
function deadTree(x,z){B(x,z,.5,.5,4,'__x',0,'#4a3a2a');const m=lam('#4a3a2a');for(let k=0;k<3;k++){const b=box(.18,2,.18,m,x,3+k*.4,z);b.rotation.z=R(-1,1);b.rotation.x=R(-.6,.6)}}
function pool(x,z,r,col,haz){const m=new THREE.Mesh(new THREE.CircleGeometry(r,20),haz?basic(col):new THREE.MeshLambertMaterial({color:col,transparent:true,opacity:.85}));m.rotation.x=-Math.PI/2;m.position.set(x,.03,z);mapGroup.add(m);
  if(haz){hazards.push({x,z,r:r*.9,dps:haz,how:'Lava'});light(x,1,z,col,.9,r*3)}}
function cone(r,h,col,x,y,z,seg){const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg||8),lam(col));m.position.set(x,y,z);m.castShadow=true;mapGroup.add(m);return m}
function dome(x,z,r,col){const m=new THREE.Mesh(new THREE.SphereGeometry(r,20,12,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:col,transparent:true,opacity:.55,depthWrite:false}));m.position.set(x,0,z);mapGroup.add(m)}
Object.assign(PROPS,{
 hay:(x,z)=>{B(x,z,1.6,1.2,1.1,'__x',0,'#e0c060|plank')},
 tomb:(x,z)=>{B(x,z,.9,.35,1.2,'__x',0,'#9aa4b1');if(Math.random()<.5){box(.15,.9,.15,lam('#9aa4b1'),x,1.6,z);box(.6,.15,.15,lam('#9aa4b1'),x,1.75,z)}},
 lantern:(x,z)=>{B(x,z,.6,.6,1.6,'__x',0,'#9aa4b1');box(.9,.2,.9,lam('#6b7480'),x,1.7,z);box(.3,.3,.3,basic('#ffd9a0'),x,1.45,z)},
 lolli:(x,z)=>{B(x,z,.25,.25,3.2,'__x',0,'#ffffff');const d=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.2,20),lam(['#ff5ab4','#5ad2ff','#ffd23f','#7cff8a'][Math.random()*4|0]));d.rotation.x=Math.PI/2;d.position.set(x,3.4,z);d.castShadow=true;mapGroup.add(d)},
 gum:(x,z)=>{hide(B(x,z,1.4,1.4,1,'__x',0,'#ff5ab4'));cone(.9,1.3,['#ff5ab4','#5ad2ff','#ffd23f','#9b8cff'][Math.random()*4|0],x,.65,z,10)},
 umbrella:(x,z)=>{B(x,z,.8,2,.4,'__x',0,'#f4f1ea');box(.06,2.2,.06,lam('#3a3f4b'),x+1,1.1,z);cone(1.4,.6,['#e2453c','#2ec4b6','#ffd23f'][Math.random()*3|0],x+1,2.4,z,8)},
 crater:(x,z)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(1.6,.35,6,16),lam('#8a8a8a'));m.rotation.x=Math.PI/2;m.position.set(x,.1,z);mapGroup.add(m)},
 pipe:(x,z)=>{hide(B(x,z,3,.8,.8,'__x',0,'#9aa4b1'));const m=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,3,12),lam('#9aa4b1'));m.rotation.z=Math.PI/2;m.position.set(x,.4,z);m.castShadow=true;mapGroup.add(m)},
 ac:(x,z)=>{B(x,z,1.4,1,1,'__x',0,'#c9ccd2');box(.8,.05,.8,lam('#3a3f4b'),x,1.03,z)},
 log:(x,z)=>{const a=Math.random()<.5;hide(B(x,z,a?3:.8,a?.8:3,.7,'__x',0,'#6b4a2a'));const m=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,3,10),lam('#6b4a2a'));if(a)m.rotation.z=Math.PI/2;else m.rotation.x=Math.PI/2;m.position.set(x,.38,z);m.castShadow=true;mapGroup.add(m)},
 block:(x,z)=>{const s=R(1.2,2.2);B(x,z,s,s,s,'__x',0,['#e2453c','#3c7dd9','#ffd23f','#2e9e6a','#ff9f43'][Math.random()*5|0])}
});

/* ================= maps ================= */
const MAPS=[
 {name:'Sunny Meadow',desc:'Small · towers and two cabins',size:30,sky:['#3f9cf5','#d8f1ff'],fog:['#cde9fb',50,150],sun:['#fff3d6',.95],hemi:['#ffffff','#5f8d47',.65],floor:['#67c04c','grass'],mini:'#2f6d2acc',
  pal:{wall:['#a3acb9','block'],orange:['#ff9f43','block'],teal:['#2ec4b6','block'],yellow:['#ffd23f','block'],red:['#ff6b6b','block'],blue:['#4d96ff','block'],wood:['#c98b4f','brick'],log:['#b07a48','plank'],roofr:['#c0504d','roof']},
  build(B){
   [[0,0,6,6,3,'blue'],[4,0,2,2,1,'yellow'],[4,-2,2,2,2,'orange'],[-4,0,2,2,1,'yellow'],[-4,2,2,2,2,'orange'],
    [-14,-6,1.5,8,2.5,'wall'],[-14,7,1.5,6,2.5,'wall'],[14,6,1.5,8,2.5,'wall'],[14,-7,1.5,6,2.5,'wall'],
    [-6,-14,8,1.5,2.5,'teal'],[7,-14,6,1.5,2.5,'teal'],[6,14,8,1.5,2.5,'teal'],[-7,14,6,1.5,2.5,'teal'],
    [-23,-23,5,5,2.4,'red'],[-19.5,-23,2,2,1.2,'wood'],[23,23,5,5,2.4,'red'],[19.5,23,2,2,1.2,'wood'],
    [-9,-3,2,2,1.4,'wood'],[9,3,2,2,1.4,'wood'],[0,-9,3,1.5,1.2,'yellow'],[0,9,3,1.5,1.2,'yellow'],
    [-20,0,2,6,1.6,'orange'],[20,0,2,6,1.6,'orange'],[-9,21,2,2,2,'wood'],[9,-21,2,2,2,'wood'],
    [-11,20,2,2,1,'wood'],[11,-20,2,2,1,'wood'],[0,-24,6,1.2,1.8,'blue'],[0,24,6,1.2,1.8,'blue'],
    [-24,8,1.2,4,1.8,'teal'],[24,-8,1.2,4,1.8,'teal'],[-17,-14,2,2,1.4,'yellow'],[17,14,2,2,1.4,'yellow']].forEach(a=>B(...a));
   building(-22,22,8,6,3,{wall:'log',roof:'roofr',doors:[['e',0,1.8],['n',1.5,1.8]],wins:[['s',-1.5,1.6],['s',2,1.6],['w',0,1.6]],gable:'#c0504d',gableEnd:'#b07a48'});
   building(22,-22,8,6,3,{wall:'log',roof:'roofr',doors:[['w',0,1.8],['s',-1.5,1.8]],wins:[['n',1.5,1.6],['n',-2,1.6],['e',0,1.6]],gable:'#c0504d',gableEnd:'#b07a48'});
   B(-24.8,23.8,1,1,1,'orange');B(-21,21.5,1.6,1,.8,'wood');B(24.8,-23.8,1,1,1,'orange');B(21,-21.5,1.6,1,.8,'wood');
   const tr=lam('#8a5a32'),l1=lam('#3fa34d'),l2=lam('#5cc35a');
   autoBuild(3,{walls:['log'],roof:'roofr',gable:'#c0504d',gableEnd:'#b07a48',w:[6,8],d:[5,7]});
   sprinkle(28,['bush','rock','crate','barrel','bench','fence','well']);
   ringPos(46,35,70,(x,z)=>{const s=R(.8,1.5);box(.8*s,3*s,.8*s,tr,x,1.5*s,z);box(3.4*s,2.6*s,3.4*s,l1,x,3.8*s,z).castShadow=true;box(2.2*s,1.8*s,2.2*s,l2,x,5.6*s,z)});
   ringPos(10,80,110,(x,z)=>{const h=R(14,26);box(R(16,28),h,R(16,28),lam('#7fae6a'),x,h/2-2,z)});
   clouds(12);
  }},
 {name:'Desert Ruins',desc:'Small · pyramid and two adobe houses',size:30,sky:['#f08a3c','#ffe2b0'],fog:['#f6d2a0',45,140],sun:['#ffd08a',1],hemi:['#fff0d8','#b98a52',.6],floor:['#e6c07a','sand'],mini:'#8a6a3acc',
  pal:{wall:['#d9a35f','brick'],dark:['#b5703a','brick'],light:['#efcf95','block'],wood:['#8a5a32','block'],cloth:['#2ec4b6','block'],red:['#e2574c','block'],adobe:['#e0b07a','block']},
  build(B){
   B(0,0,12,12,1,'light');B(0,0,8,8,2,'wall');B(0,0,4,4,3,'dark');
   [[-14,-8,1.5,6,3,'wall'],[-14,8,1.5,6,2,'dark'],[14,-8,1.5,6,2,'dark'],[14,8,1.5,6,3,'wall'],
    [-8,-14,6,1.5,2.5,'dark'],[8,-14,6,1.5,3,'wall'],[-8,14,6,1.5,3,'wall'],[8,14,6,1.5,2.5,'dark'],
    [-24,-10,4,1,1.2,'dark'],[24,10,4,1,1.2,'dark'],[10,-24,1,4,1.2,'dark'],[-10,24,1,4,1.2,'dark'],
    [-6,-20,2,2,1.3,'wood'],[6,20,2,2,1.3,'wood'],[-20,6,2,2,1.3,'wood'],[20,-6,2,2,1.3,'wood']].forEach(a=>B(...a));
   for(const [x,z] of [[20,-20],[-20,20],[-8,-22],[8,22],[22,-8],[-22,8]]){B(x,z,1.4,1.4,R(2.6,4.4),'wall')}
   for(const [x,z] of [[-23,-2],[23,2]]){for(const [a,b] of [[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]])B(x+a,z+b,.25,.25,2.2,'wood');B(x,z,3.6,3.6,.2,x<0?'cloth':'red',2.2)}
   building(-21,-21,8,7,3.2,{wall:'adobe',roof:'dark',floor:'#c9a06a',floorS:'sand',doors:[['e',0,1.8],['s',1,1.8]],wins:[['n',-1.5,1.4],['w',1,1.4]],light:'#ffc27a'});
   building(21,21,8,7,3.2,{wall:'adobe',roof:'dark',floor:'#c9a06a',floorS:'sand',doors:[['w',0,1.8],['n',-1,1.8]],wins:[['s',1.5,1.4],['e',-1,1.4]],light:'#ffc27a'});
   B(-23.8,-23.2,.8,.8,.9,'light');B(-19,-23.4,1.6,.8,.8,'wood');B(23.8,23.2,.8,.8,.9,'light');B(19,23.4,1.6,.8,.8,'wood');
   autoBuild(3,{walls:['adobe','wall'],roof:'dark',floor:'#c9a06a',floorS:'sand',w:[6,8],d:[5,7]});
   sprinkle(28,['rock','barrel','crate','pot','cactusS','well']);
   const sd=lam('#e0b56c'),tr=lam('#9b6b3a'),lf=lam('#4caf50'),cac=lam('#4f9a54');
   ringPos(12,40,80,(x,z)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),sd);m.scale.set(R(10,18),R(2,5),R(10,18));m.position.set(x,-1,z);mapGroup.add(m)});
   ringPos(18,34,60,(x,z)=>{const h=R(5,8);for(let i=0;i<6;i++)box(.5,h/6,.5,tr,x+i*.12,h/12+i*h/6,z);for(let k=0;k<5;k++){const l=box(3,.12,.6,lf,x+.7,h,z);l.rotation.y=k*1.26;l.rotation.z=-.3;l.geometry.translate(1.4,0,0)}});
   ringPos(14,33,55,(x,z)=>{box(.6,2.4,.6,cac,x,1.2,z);box(.4,1,.4,cac,x+.5,1.6,z);box(.4,.8,.4,cac,x-.5,1.4,z)});
   clouds(5,'#fff4e4');
  }},
 {name:'Ice Base',desc:'Small · bunker and two barracks',size:30,sky:['#7fa6d6','#e8f1fb'],fog:['#dfe9f4',28,95],sun:['#eaf3ff',.75],hemi:['#ffffff','#a9c2dc',.75],floor:['#eef5fc','snow'],mini:'#4a6a8acc',
  pal:{wall:['#6b7a8f','metal'],ice:['#a7dcff','block'],c1:['#d64545','container'],c2:['#3c7dd9','container'],c3:['#e0a526','container'],bag:['#9b8b6a','block'],white:['#dfe8f1','metal']},
  build(B){
   [[-3.5,-5,3,.6,3,'wall'],[3.5,-5,3,.6,3,'wall'],[-3.5,5,3,.6,3,'wall'],[3.5,5,3,.6,3,'wall'],
    [5,-3.5,.6,3,3,'wall'],[5,3.5,.6,3,3,'wall'],[-5,-3.5,.6,3,3,'wall'],[-5,3.5,.6,3,3,'wall']].forEach(a=>B(...a));
   B(0,0,11,11,.4,'white',3);light(0,2.4,0,'#cfe6ff',.9,12);
   B(6.5,-7,2,2,1.2,'bag');B(6.5,-5,2,2,2.4,'c3');B(-6.5,7,2,2,1.2,'bag');B(-6.5,5,2,2,2.4,'c3');
   [[-18,-12,2.4,6,2.6,'c1'],[-18,-4,2.4,6,2.6,'c2'],[18,4,2.4,6,2.6,'c1'],[18,12,2.4,6,2.6,'c2'],[-4,-20,6,2.4,2.6,'c3'],[4,20,6,2.4,2.6,'c3'],
    [-15.8,-12,2,2,1.3,'bag'],[15.8,12,2,2,1.3,'bag'],[-4,-17.8,2,2,1.3,'bag'],[4,17.8,2,2,1.3,'bag'],
    [-24,-24,4,4,2.6,'wall'],[-21,-24,2,2,1.3,'bag'],[24,24,4,4,2.6,'wall'],[21,24,2,2,1.3,'bag'],
    [24,-24,4,4,2.6,'wall'],[24,-21,2,2,1.3,'bag'],[-24,24,4,4,2.6,'wall'],[-24,21,2,2,1.3,'bag'],
    [-10,-10,3,1,1.1,'bag'],[10,10,3,1,1.1,'bag'],[10,-12,1,3,1.1,'bag'],[-10,12,1,3,1.1,'bag'],[0,-12,3,1,1.1,'bag'],[0,12,3,1,1.1,'bag'],
    [-12,0,2,2,1.6,'ice'],[12,0,2,2,1.6,'ice'],[-24,0,2,4,1.4,'ice'],[24,0,2,4,1.4,'ice'],[-27,-12,2.4,6,2.6,'c2'],[27,12,2.4,6,2.6,'c1']].forEach(a=>B(...a));
   B(-18,-12,2.4,6,2.6,'c3',2.6);B(18,12,2.4,6,2.6,'c3',2.6);
   building(10,-24,10,6,3,{wall:'white',roof:'wall',floor:'#7a8696',floorS:'concrete',doors:[['s',0,1.8],['w',0,1.8]],wins:[['n',-3,1.6],['n',3,1.6],['e',0,1.4]],light:'#cfe6ff'});
   building(-10,24,10,6,3,{wall:'white',roof:'wall',floor:'#7a8696',floorS:'concrete',doors:[['n',0,1.8],['e',0,1.8]],wins:[['s',-3,1.6],['s',3,1.6],['w',0,1.4]],light:'#cfe6ff'});
   B(6.6,-24,1,2.4,1.2,'c2');B(13.4,-24,1,2.4,1.2,'c2');B(-6.6,24,1,2.4,1.2,'c2');B(-13.4,24,1,2.4,1.2,'c2');
   autoBuild(3,{walls:['white'],roof:'wall',floor:'#7a8696',floorS:'concrete',w:[6,9],d:[5,6]});
   sprinkle(26,['barrel','crate','sandbag','snowman','rock','tires']);
   const pn=lam('#2f5d4a'),sn=lam('#ffffff'),tr=lam('#6b4a2a');
   ringPos(50,34,75,(x,z)=>{const s=R(.8,1.6);box(.6*s,2*s,.6*s,tr,x,s,z);for(let k=0;k<3;k++){const w=(3.4-k)*s;box(w,1.2*s,w,pn,x,(2+k*1.3)*s,z);box(w*.8,.25*s,w*.8,sn,x,(2.65+k*1.3)*s,z)}});
   ringPos(10,40,70,(x,z)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),sn);m.scale.set(R(6,12),R(1.5,3),R(6,12));m.position.set(x,-.5,z);mapGroup.add(m)});
   const N=900,pos=new Float32Array(N*3);for(let i=0;i<N;i++){pos[i*3]=R(-35,35);pos[i*3+1]=R(0,25);pos[i*3+2]=R(-35,35)}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
   const pts=new THREE.Points(g,new THREE.PointsMaterial({color:'#ffffff',size:.12,transparent:true,opacity:.9}));mapGroup.add(pts);
   mapUpdate=dt=>{const a=g.attributes.position.array;for(let i=0;i<N;i++){a[i*3+1]-=dt*2.2;a[i*3]+=Math.sin(now+i)*dt*.3;if(a[i*3+1]<0)a[i*3+1]=25}g.attributes.position.needsUpdate=true;pts.position.set(camera.position.x,0,camera.position.z)};
  }},
 {name:'Neon District',desc:'Small · night streets and two shops',size:30,sky:['#05061a','#2c2163'],fog:['#1b1840',26,90],sun:['#9fb2ff',.5],hemi:['#7f8cff','#30284f',.55],floor:['#2a2d3e','asphalt'],mini:'#15173acc',night:1,
  pal:{wall:['#2b2f45','metal'],bld:['#33385a','window'],dark:['#454c72','block'],plant:['#4a5578','block']},
  build(B){
   [[-19,-19,8,8,7,'bld'],[19,19,8,8,7,'bld'],
    [0,0,8,4,1.3,'dark'],[-6,-6,2,2,1,'plant'],[6,6,2,2,1,'plant'],[-6,6,2,2,1,'plant'],[6,-6,2,2,1,'plant'],
    [0,-17,6,4,3.6,'dark'],[2,-14,2,2,2.4,'plant'],[4,-14,2,2,1.2,'plant'],[0,17,6,4,3.6,'dark'],[-2,14,2,2,2.4,'plant'],[-4,14,2,2,1.2,'plant'],
    [-17,0,4,6,2.4,'dark'],[-14,0,2,2,1.2,'plant'],[17,0,4,6,2.4,'dark'],[14,0,2,2,1.2,'plant'],
    [-10,-2,1,4,1.2,'wall'],[10,2,1,4,1.2,'wall'],[-2,-24,4,1,1.2,'wall'],[2,24,4,1,1.2,'wall'],[-25,8,1,4,1.2,'wall'],[25,-8,1,4,1.2,'wall']].forEach(a=>B(...a));
   building(19,-19,8,8,5,{wall:'bld',roof:'wall',floor:'#3a2f4a',floorS:'marble',doors:[['w',1,2.2],['s',-1,2.2]],wins:[['w',-2.2,1.6],['s',2.2,1.6]],light:'#ff7ac8',li:1.3});
   building(-19,19,8,8,5,{wall:'bld',roof:'wall',floor:'#2f3a4a',floorS:'marble',doors:[['e',-1,2.2],['n',1,2.2]],wins:[['e',2.2,1.6],['n',-2.2,1.6]],light:'#2ef2ff',li:1.3});
   B(20.5,-21.5,3,1,1,'dark');B(22,-17,.6,3,2,'plant');B(-20.5,21.5,3,1,1,'dark');B(-22,17,.6,3,2,'plant');
   const strip=(x,z,w,d,y,c)=>box(w,.15,d,basic(c),x,y,z);
   for(const [x,z,h,c] of [[-19,-19,7,'#ff3fa4'],[19,19,7,'#2ef2ff'],[19,-19,5.35,'#c6ff3d'],[-19,19,5.35,'#ff3fa4']]){strip(x,z-4.3,8.6,.1,h-.3,c);strip(x,z+4.3,8.6,.1,h-.3,c);strip(x-4.3,z,.1,8.6,h-.3,c);strip(x+4.3,z,.1,8.6,h-.3,c)}
   strip(0,-2.05,8.1,.1,1.25,'#2ef2ff');strip(0,2.05,8.1,.1,1.25,'#2ef2ff');
   for(const [x,z] of [[0,-17],[0,17]]){strip(x,z-2.05,6.1,.1,3.5,'#ff3fa4');strip(x,z+2.05,6.1,.1,3.5,'#ff3fa4')}
   for(const s of [-1,1]){strip(0,s*29.9,60,.1,4.6,'#2ef2ff');strip(s*29.9,0,.1,60,4.6,'#ff3fa4')}
   for(const [x,z,c] of [[-10,10,'#2ef2ff'],[10,-10,'#ff3fa4'],[-10,-11,'#c6ff3d'],[10,11,'#2ef2ff']]){B(x,z,.3,.3,4,'wall');box(.9,.25,.9,basic(c),x,4.1,z);light(x,3.8,z,c,1.1,20)}
   autoBuild(2,{walls:['bld'],roof:'wall',floor:'#3a2f4a',floorS:'marble',w:[6,8],d:[6,7],h:4});
   sprinkle(24,['bin','barrel','crate','cone','vend']);
   const wm=()=>{const t=tex('#20243f','window');t.repeat.set(3,6);return new THREE.MeshBasicMaterial({map:t})};
   const ws=[wm(),wm(),wm()];
   ringPos(40,38,90,(x,z,i)=>{const h=R(18,55),w=R(6,12);box(w,h,w,ws[i%3],x,h/2,z);if(Math.random()<.4)box(w*.9,.4,.3,basic(['#ff3fa4','#2ef2ff','#c6ff3d'][i%3]),x,h*.7,z+w/2+.1)});
   const N=500,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const a=R(0,Math.PI*2),e=R(.15,1.4);pos[i*3]=Math.cos(a)*Math.cos(e)*280;pos[i*3+1]=Math.sin(e)*280;pos[i*3+2]=Math.sin(a)*Math.cos(e)*280}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
   const st=new THREE.Points(g,new THREE.PointsMaterial({color:'#ffffff',size:2,sizeAttenuation:false,fog:false}));mapGroup.add(st);
   mapUpdate=()=>st.position.copy(camera.position);
  }},
 {name:'Docks',desc:'Large · warehouses, office, cranes',size:45,bots:9,openSouth:1,sky:['#6f93b8','#dbe5ee'],fog:['#cad6e0',45,170],sun:['#fff1dc',.85],hemi:['#ffffff','#7d8790',.7],floor:['#8d939b','concrete'],mini:'#3d4a58cc',
  pal:{wall:['#7b848f','concrete'],wh:['#5d7a96','container'],whr:['#3e5266','metal'],c1:['#d64545','container'],c2:['#3c7dd9','container'],c3:['#e0a526','container'],c4:['#2e9e6a','container'],
    crate:['#b07a48','plank'],crane:['#f2b134','metal'],off:['#e3ddd0','block'],offr:['#6b4a3a','metal'],rail:['#f2b134','metal'],bol:['#2b2d3a','metal']},
  build(B){
   building(-24,-22,22,16,6.5,{wall:'wh',roof:'whr',floor:'#7d8288',floorS:'concrete',doorH:3.4,doors:[['s',-4,5],['e',3,2],['n',6,2]],wins:[['n',-6,2.4],['n',0,2.4],['w',-3,2.4],['w',3,2.4]],light:'#fff1c9',li:1.2});
   B(-28,-25,8,1,2.4,'crate');B(-28,-19,8,1,2.4,'crate');B(-19,-26.5,2,2,1.3,'crate');B(-17,-26.5,2,2,2.6,'crate');B(-32.5,-16,2,2,1.3,'c3');
   building(24,-24,16,14,5.5,{wall:'wh',roof:'whr',floor:'#7d8288',floorS:'concrete',doorH:3.2,doors:[['s',0,4],['w',-3,2]],wins:[['e',-3,2.4],['e',3,2.4],['n',-4,2.4],['n',4,2.4]],light:'#fff1c9'});
   B(20,-28,2,2,1.3,'crate');B(22,-28,2,2,2.6,'crate');B(28.5,-22,2,4,1.3,'c1');B(28.5,-27,2,2,1.3,'crate');
   building(-30,22,12,9,3.4,{wall:'off',roof:'offr',floor:'#6b5a4a',floorS:'plank',doors:[['e',0,1.8],['n',3,1.8]],wins:[['s',-3,1.8],['s',2,1.8],['w',0,1.8],['n',-3,1.8]],light:'#ffd9a0'});
   B(-33,24,2,1,.9,'crate');B(-28,24,2,1,.9,'crate');B(-33,19.5,1,2,1.6,'off');
   B(-37.5,20,2,2,1.2,'crate');B(-37.5,22,2,2,2.4,'crate');
   [[-6,-2,2.4,6,2.6,'c1'],[0,-6,2.4,6,2.6,'c2'],[6,-2,2.4,6,2.6,'c3'],[-2,8,6,2.4,2.6,'c4'],[8,10,6,2.4,2.6,'c1'],[-12,10,2.4,6,2.6,'c3'],
    [30,4,6,2.4,2.6,'c2'],[30,10,6,2.4,2.6,'c4'],[36,-6,2.4,6,2.6,'c1'],[-30,4,6,2.4,2.6,'c4'],[-38,0,2.4,6,2.6,'c2'],
    [-14,32,6,2.4,2.6,'c3'],[-6,36,2.4,6,2.6,'c1'],[26,30,6,2.4,2.6,'c2'],[2.2,-4,2,2,1.3,'crate'],[30,6.8,2,1.2,1.3,'crate'],[-14,-4,1.4,2.4,1.4,'c3'],[-10,26,2,2,1.3,'crate'],[-8,26,2,2,2.6,'crate']].forEach(a=>B(...a));
   B(0,-6,2.4,6,2.6,'c4',2.6);B(30,4,6,2.4,2.6,'c3',2.6);B(-38,0,2.4,6,2.6,'c4',2.6);
   for(const [x,z] of [[10,36],[10,42],[18,36],[18,42]])B(x,z,.8,.8,12,'crane');
   const cm=lam('#f2b134');box(9,.8,.8,cm,14,12.4,36);box(9,.8,.8,cm,14,12.4,42);box(.8,.8,7,cm,10,12.4,39);box(.8,.8,7,cm,18,12.4,39);
   box(1.2,1,34,cm,14,13.3,52).castShadow=true;box(3,2.4,3,lam('#e9e3d6'),14,11,39);box(.06,6,.06,lam('#24232f'),14,9.5,60);box(.6,.6,.6,lam('#24232f'),14,6.4,60);
   for(let x=-40;x<=40;x+=8)B(x,44.2,.5,.5,.7,'bol');
   B(0,45.6,92,.3,1,'rail');solids.push({x0:-46,x1:46,z0:45.4,z1:46.4,y0:0,y1:9});
   box(92,1.6,.8,lam('#7b848f'),0,-.8,46.2);
   const wt=tex('#2f74a8','water');wt.repeat.set(60,30);const water=new THREE.Mesh(new THREE.PlaneGeometry(420,180),new THREE.MeshLambertMaterial({map:wt,color:'#bfe0ff'}));water.rotation.x=-Math.PI/2;water.position.set(0,-1.2,136);mapGroup.add(water);
   const hull=lam('#8b2f2f');box(80,7,16,hull,0,1,74).castShadow=true;box(80,.4,16,lam('#3a3f4b'),0,4.7,74);box(10,6,12,lam('#f4f1ea'),-30,7.7,74);
   for(let i=0;i<10;i++)box(6,2.6,2.4,lam(['#d64545','#3c7dd9','#e0a526','#2e9e6a'][i%4]),-18+i*5.2,6.2,72+(i%2)*3);
   const wm=lam('#6d7f92'),wr=lam('#4c5a6b');ringPos(22,55,110,(x,z)=>{if(z>40)return;const h=R(8,16),w=R(14,26);box(w,h,R(12,20),wm,x,h/2,z);box(w+1,.6,R(12,20),wr,x,h,z)});
   autoBuild(4,{walls:['wh','off'],roof:'whr',floor:'#7d8288',floorS:'concrete',w:[8,12],d:[6,9],h:4,avoid:[[-50,50,30,50]]});
   sprinkle(38,['barrel','crate','pallet','cone','tires']);
   for(const [x,z] of [[-20,40],[20,-38],[40,20],[-42,-38]]){box(.25,6,.25,lam('#2b2d3a'),x,3,z);box(1.2,.2,.4,basic('#fff3c4'),x+.4,6,z)}
   clouds(8,'#f4f6f8');
   mapUpdate=dt=>{wt.offset.x+=dt*.02;wt.offset.y+=dt*.01};
  }},
 {name:'Museum',desc:'Large · all indoors, five exhibit halls',size:38,bots:9,wallH:9,indoor:1,sky:['#3f9cf5','#d8f1ff'],fog:['#e9e3d6',70,190],sun:['#fff8ec',.35],hemi:['#ffffff','#cfc5b3',.95],floor:['#ebe5d8','marble'],mini:'#6b6252cc',
  pal:{wall:['#e8e0d0','block'],stone:['#cfc5b3','block'],sand:['#d9b36c','brick'],gold:['#e0b13a','block'],white:['#f4f1ea','block'],dark:['#3a3f52','metal'],rail:['#8a6a3a','block'],wood:['#9a6a3a','plank'],case:['#2b2d3a','metal'],red:['#a83a3a','block']},
  build(B){
   const T=.5;
   wallLine(-13,-38,-13,-13,5,[[11,15,0,3.2]],'wall',T);wallLine(13,-38,13,-13,5,[[11,15,0,3.2]],'wall',T);
   wallLine(-13,13,-13,38,5,[[10,14,0,3.2]],'wall',T);wallLine(13,13,13,38,5,[[10,14,0,3.2]],'wall',T);
   wallLine(-38,-13,-13,-13,5,[[11,15,0,3.2]],'wall',T);wallLine(13,-13,38,-13,5,[[10,14,0,3.2]],'wall',T);
   wallLine(-38,13,-13,13,5,[[11,15,0,3.2]],'wall',T);wallLine(13,13,38,13,5,[[10,14,0,3.2]],'wall',T);
   const ceil=new THREE.Mesh(new THREE.PlaneGeometry(78,78),lam('#d9d1c1'));ceil.rotation.x=Math.PI/2;ceil.position.y=9;mapGroup.add(ceil);
   for(let x=-24;x<=24;x+=24)for(let z=-24;z<=24;z+=24)box(8,.1,8,basic('#eef7ff'),x,8.95,z);
   /* centre hall: dinosaur */
   for(const [x,z] of [[-10,-10],[10,-10],[-10,10],[10,10]])B(x,z,1.2,1.2,9,'stone');
   B(0,0,10,4,.8,'stone');const bone=lam('#efe6cf');
   for(let i=0;i<9;i++)box(.6,.5,.5,bone,-3.6+i*.9,3.4+Math.sin(i*.5)*.3,0).castShadow=true;
   for(let i=0;i<6;i++){box(.15,1.2,.15,bone,-2+i*.8,2.7,.45);box(.15,1.2,.15,bone,-2+i*.8,2.7,-.45)}
   for(let i=0;i<6;i++)box(.4,.35,.35,bone,4.3+i*.6,3.1-i*.35,0);box(1.2,.8,.8,bone,-4.6,4.1,0);box(.9,.3,.7,bone,-5.3,3.7,0);
   for(const [x,z] of [[-2,.5],[-2,-.5],[2,.5],[2,-.5]])box(.3,2.4,.3,bone,x,2,z).castShadow=true;
   for(const [x,z] of [[-6,6],[6,-6],[-6,-6],[6,6]])B(x,z,3,.8,.5,'wood');
   B(0,9,4,1.2,1.1,'wood');
   /* north corridor: balcony with globe */
   B(0,-32,20,8,3,'stone');for(let k=1;k<=5;k++)B(0,-28+(k-.5),6,1,3-.5*k,'stone');
   B(-6.5,-28.1,7,.2,.9,'rail',3);B(6.5,-28.1,7,.2,.9,'rail',3);B(0,-33,1.2,1.2,1.2,'gold',3);
   const globe=new THREE.Mesh(new THREE.SphereGeometry(1.8,24,16),lam('#3c7dd9'));globe.position.set(0,6.1,-33);globe.castShadow=true;mapGroup.add(globe);
   for(let i=0;i<7;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(R(.6,1.2),R(.4,.9),.3),lam('#5fb85a'));const a=R(0,6.28),b=R(-1,1);c.position.set(Math.cos(a)*1.65*Math.cos(b),Math.sin(b)*1.65,Math.sin(a)*1.65*Math.cos(b));c.lookAt(0,0,0);globe.add(c)}
   /* south corridor: statues */
   const st=lam('#f4f1ea');for(const [x,z] of [[-6,28],[6,28],[0,33]]){B(x,z,2,2,1,'white');box(.7,1,.4,st,x,1.9,z);box(.5,.5,.5,st,x,2.7,z);box(.25,.9,.25,st,x-.2,.95+.5,z);box(.25,.9,.25,st,x+.2,.95+.5,z);box(.22,.8,.22,st,x+.5,2.2,z)}
   /* west corridor: armour */
   for(const z of [-7,0,7]){B(-30,z,2,2,1,'case');const ar=lam('#9aa4b1');box(.7,1,.45,ar,-30,1.9,z);box(.5,.5,.5,ar,-30,2.7,z);box(.12,1.8,.12,lam('#6b4423'),-29.4,2.2,z)}
   B(-22,0,1,6,1.4,'red');
   /* east corridor: classic car */
   car(27,0,0,'#a83a3a');B(20,-7,2,2,1,'case');B(20,7,2,2,1,'case');
   /* NW: Egypt */
   B(-26,-26,6,6,1,'sand');B(-26,-26,4,4,2,'sand');B(-26,-26,2,2,3,'gold');B(-34,-18,1.2,2.6,1,'gold');B(-18,-34,2.6,1.2,1,'gold');B(-34,-34,1,1,4.5,'sand');B(-17,-17,1,1,3.5,'sand');
   /* NE: art */
   B(25,-26,9,.4,3.2,'white');B(31,-19,.4,6,3.2,'white');B(20,-31,3,.8,.5,'wood');B(22,-18,3,.8,.5,'wood');
   painting(22.5,1.9,-25.78,2.4,1.6,0);painting(27.5,1.9,-25.78,2.2,1.5,0);painting(24,1.9,-26.22,2.6,1.7,Math.PI);painting(31.22,1.9,-19,2.4,1.6,Math.PI/2);painting(30.78,1.9,-19,2.4,1.6,-Math.PI/2);
   painting(20,2.4,-37.97,3,2,0);painting(29,2.4,-37.97,3.6,2.2,0);painting(37.97,2.4,-24,3,2,-Math.PI/2);painting(37.97,2.4,-31,2.4,1.8,-Math.PI/2);
   /* SW: space */
   B(-26,26,3,3,.8,'dark');const rk=lam('#f4f1ea');const body=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,5.5,16),rk);body.position.set(-26,3.6,26);body.castShadow=true;mapGroup.add(body);
   const nose=new THREE.Mesh(new THREE.ConeGeometry(.9,1.8,16),lam('#d64545'));nose.position.set(-26,7.2,26);mapGroup.add(nose);
   for(let i=0;i<4;i++){const f=box(.12,1.4,1.2,lam('#d64545'),-26,1.6,26);f.rotation.y=i*Math.PI/2;f.geometry.translate(0,0,1.1)}
   const planets=[];for(const [x,z,r,c,y] of [[-33,19,1.3,'#ffb347',6.5],[-19,33,.9,'#9b8cff',6.8],[-34,32,1.6,'#e2574c',6],[-19,19,.7,'#2ec4b6',7.2]]){const p=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),lam(c));p.position.set(x,y,z);p.userData.dyn=1;mapGroup.add(p);planets.push(p);box(.03,9-y-r,.03,lam('#24232f'),x,(9+y+r)/2,z)}
   B(-18,32,2,2,1,'case');B(-34,18,2,2,1,'case');
   /* SE: gems */
   const gems=[];const gl=new THREE.MeshLambertMaterial({color:'#cfefff',transparent:true,opacity:.25,depthWrite:false});
   [[20,20],[26,20],[32,20],[20,28],[26,28],[32,28]].forEach(([x,z],i)=>{B(x,z,1.6,1.6,1.1,'case');box(1.4,1.1,1.4,gl,x,1.65,z);
     const g=new THREE.Mesh(new THREE.OctahedronGeometry(.32),basic(['#ff3fa4','#2ef2ff','#c6ff3d','#ffd23f','#9b8cff','#ff7a2f'][i]));g.position.set(x,1.6,z);mapGroup.add(g);gems.push(g)});
   B(26,34,6,1,1,'case');
   light(0,7.5,0,'#fff4e0',1.3,34);light(-26,6.5,-26,'#ffcf8a',1.1,26);light(26,6.5,-26,'#fff4e0',1.1,26);light(-26,6.5,26,'#a9c4ff',1.2,26);light(26,6.5,26,'#e2b0ff',1.2,26);light(0,7.5,-30,'#fff4e0',1,24);
   sprinkle(26,['pot','rope','bench','case']);
   ringPos(30,48,90,(x,z)=>tree(x,z,R(1,1.6)));
   mapUpdate=dt=>{for(const g of gems)g.rotation.y+=dt*1.5;globe.rotation.y+=dt*.15;for(const p of planets)p.rotation.y+=dt*.3};
  }},
 {name:'Suburbs',desc:'Medium · four houses, streets and yards',size:36,bots:8,wallH:2.6,sky:['#4aa8ff','#e0f4ff'],fog:['#d6ecfa',50,160],sun:['#fff3d6',.95],hemi:['#ffffff','#5f8d47',.65],floor:['#6fc455','grass'],mini:'#2f6d2acc',
  pal:{wall:['#f4efe6','plank'],h1:['#f2e4c9','plank'],h2:['#c9e4f2','plank'],h3:['#f2c9d4','plank'],h4:['#d9f2c9','plank'],r1:['#8a4b3a','roof'],r2:['#4a5a8a','roof'],fence:['#ffffff','plank'],wood:['#9a6a3a','plank'],sofa:['#4d96ff','block'],bed:['#ff6b6b','block'],green:['#3fa34d','block']},
  build(B){
   const at=tex('#3a3d48','asphalt');at.repeat.set(36,4);const am=new THREE.MeshLambertMaterial({map:at});
   const r1=new THREE.Mesh(new THREE.PlaneGeometry(72,8),am);r1.rotation.x=-Math.PI/2;r1.position.y=.012;r1.receiveShadow=true;mapGroup.add(r1);
   const r2=new THREE.Mesh(new THREE.PlaneGeometry(8,72),am.clone());r2.rotation.x=-Math.PI/2;r2.position.y=.013;r2.receiveShadow=true;mapGroup.add(r2);
   for(let i=-34;i<=34;i+=4){if(Math.abs(i)<5)continue;box(2,.02,.25,basic('#fff3c4'),i,.03,0);box(.25,.02,2,basic('#fff3c4'),0,.03,i)}
   const H=[[-18,-17,'h1','r1',['s',0,1.8],['e',2,1.8],'#8a4b3a'],[18,-17,'h2','r2',['s',0,1.8],['w',2,1.8],'#4a5a8a'],[-18,17,'h3','r2',['n',0,1.8],['e',-2,1.8],'#4a5a8a'],[18,17,'h4','r1',['n',0,1.8],['w',-2,1.8],'#8a4b3a']];
   for(const [x,z,w,r,d1,d2,gc] of H){const s=Math.sign(z);
     building(x,z,12,9,3.2,{wall:w,roof:r,floor:'#b98a5a',doors:[d1,d2],wins:[[s<0?'n':'s',-3,1.6],[s<0?'n':'s',3,1.6],[x<0?'w':'e',0,1.8],[s<0?'s':'n',3.5,1.4]],gable:gc,gableEnd:'#f4efe6',li:.8});
     B(x-3,z-s*2.6,3,1,.8,'sofa');B(x+3,z-s*2.4,2,2.6,.6,'bed');B(x-3.5,z+s*1.5,1.6,1.6,.8,'wood');B(x+4.6,z+s*2.6,1.2,.8,1.8,'wood');
     const fz=z+s*(-8),fx=x+(x<0?-10:10);
     B(x-5.5,fz,7,.15,.9,'fence');B(x+5.5,fz,7,.15,.9,'fence');
     B(fx,z+s*-3,.15,10,.9,'fence')}
   car(-10,2,1,'#e2453c');car(12,-2,1,'#4d96ff');car(2,-14,0,'#ffd23f');car(-2,22,0,'#2ec4b6');car(-28,-2,1,'#f4f1ea');
   for(const [x,z] of [[-30,-30],[30,30],[-8,-30],[8,31],[-31,8],[31,-8],[-6,-8],[7,7],[30,-31],[-30,31]])tree(x,z,R(.9,1.2));
   B(26,4.5,4,.5,1,'wood');B(-26,-4.5,4,.5,1,'wood');
   for(const [x,z] of [[-12,-11],[12,-11],[-12,11],[12,11]]){B(x,z,.25,.25,1.1,'wood');box(.5,.35,.7,lam('#d64545'),x,1.25,z)}
   const hm=[lam('#f2e4c9'),lam('#c9e4f2'),lam('#f2c9d4')],rm=lam('#8a4b3a');
   ringPos(24,44,90,(x,z,i)=>{box(10,4,8,hm[i%3],x,2,z).castShadow=true;const r=box(10.6,.3,5,rm,x,4.9,z-2);r.rotation.x=-.5;const r2=box(10.6,.3,5,rm,x,4.9,z+2);r2.rotation.x=.5});
   ringPos(30,40,95,(x,z)=>tree(x,z,R(1,1.5)));
   autoBuild(3,{walls:['h1','h2','h3','h4'],roof:'r1',gable:'#8a4b3a',gableEnd:'#f4efe6',w:[7,9],d:[6,7],avoid:[[-6,6,-40,40],[-40,40,-6,6]]});
   sprinkle(28,['bush','bin','hydrant','rock','bench']);
   clouds(10);
  }},
 {name:'Big Crossroads',desc:'Huge · 13 buildings to enter, park, gas station',size:60,bots:11,wallH:6,sky:['#4f9be6','#e3f1fb'],fog:['#d3e4f1',80,240],sun:['#fff3d6',.95],hemi:['#ffffff','#7d8790',.7],floor:['#aeb2b8','concrete'],mini:'#3d4450cc',
  pal:{wall:['#8d939b','concrete'],shop1:['#e9d8b4','brick'],shop2:['#b4d4e9','block'],shop3:['#e9b4c4','block'],mart:['#d9e0e6','metal'],martr:['#3e5266','metal'],off:['#c9ccd2','concrete'],
    glass:['#4f6f96','window'],glass2:['#3e5a7e','window'],roofd:['#5a5f6b','metal'],brick:['#b5653f','brick'],gas:['#e2453c','metal'],white:['#f4f1ea','block'],stone:['#cfc5b3','block'],wood:['#9a6a3a','plank']},
  build(B){
   const at=tex('#3a3d48','asphalt');at.repeat.set(60,7);const am=new THREE.MeshLambertMaterial({map:at});
   const pl=(w,d,m,x,z,y)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);p.rotation.x=-Math.PI/2;p.position.set(x,y,z);p.receiveShadow=true;mapGroup.add(p)};
   pl(122,14,am,0,0,.012);pl(14,122,am.clone(),0,0,.013);
   const gt=tex('#67c04c','grass');gt.repeat.set(26,26);pl(52,52,new THREE.MeshLambertMaterial({map:gt}),-34,34,.011);
   const ln=basic('#fff3c4'),wh=basic('#f4f4f4'),cu=lam('#c9c9c9');
   for(let i=-58;i<=58;i+=5){if(Math.abs(i)<10)continue;box(2.5,.02,.3,ln,i,.03,0);box(.3,.02,2.5,ln,0,.03,i)}
   for(let j=-6;j<=6;j+=1.5){box(3,.02,.8,wh,-9.5,.031,j);box(3,.02,.8,wh,9.5,.031,j);box(.8,.02,3,wh,j,.031,-9.5);box(.8,.02,3,wh,j,.031,9.5)}
   for(const s of [-1,1]){box(51,.15,.4,cu,-33.5,.075,s*7.2);box(51,.15,.4,cu,33.5,.075,s*7.2);box(.4,.15,51,cu,s*7.2,.075,-33.5);box(.4,.15,51,cu,s*7.2,.075,33.5)}
   for(const [sx,sz] of [[-8.6,-8.6],[8.6,-8.6],[-8.6,8.6],[8.6,8.6]]){B(sx,sz,.3,.3,5,'__x',0,'#2b2d3a');box(.5,1.4,.5,lam('#1d1b2e'),sx,5.4,sz);
     ['#ff3b3b','#ffd23f','#3fe36a'].forEach((c,i)=>{box(.3,.3,.56,basic(c),sx,5.85-i*.45,sz)})}
   [[-30,-3.5,1,'#e2453c'],[-46,3.5,1,'#ffd23f'],[26,3.5,1,'#4d96ff'],[46,-3.5,1,'#f4f1ea'],[3.5,-30,0,'#2ec4b6'],[-3.5,40,0,'#9b8cff'],[3.5,26,0,'#ff9f43'],[-3.5,-48,0,'#3a3f4b'],[17,-3.5,1,'#9be15d'],[-3.5,16,0,'#e2453c']].forEach(a=>car(...a));
   bus(-17,2.2,1,'#ffd23f');bus(2.4,-17,0,'#3c7dd9');
   /* NW: supermarket, shop, towers, parking */
   building(-34,-32,26,18,5,{wall:'mart',roof:'martr',floor:'#e6e6e6',floorS:'marble',doorH:3,doors:[['s',-4,4],['e',0,3]],wins:[['s',4,4],['s',9,3],['w',0,3]],light:'#ffffff',li:1.2});
   for(const x of [-42,-37,-32,-27])B(x,-34,1,8,2.2,'__x',0,'#d9dee6');B(-27,-25.5,3,1,1,'__x',0,'#3a3f4b');B(-43,-25.5,3,1,1,'__x',0,'#3a3f4b');
   box(12,1.4,.3,basic('#e2453c'),-34,5.7,-22.7);
   car(-42,-16,0,'#d64545');car(-36,-16,0,'#f4f1ea');car(-30,-16,0,'#3a3f4b');
   building(-14,-20,9,8,3.5,{wall:'shop1',roof:'roofd',doors:[['s',0,1.8],['e',0,1.8]],wins:[['s',2.8,1.8],['w',0,1.6]],light:'#ffd9a0'});
   B(-16.5,-22.5,3,.8,1,'__x',0,'#9a6a3a');B(-11,-22.8,.8,1.6,2,'__x',0,'#3c7dd9');
   B(-52,-12,10,8,26,'glass');B(-14,-48,12,12,18,'glass2');B(-52,-50,12,12,30,'glass');
   /* NE: office, cafe, towers */
   building(36,-36,24,16,6,{wall:'off',roof:'roofd',floor:'#7a7f88',floorS:'marble',doorH:3,doors:[['s',0,3],['w',-3,2]],wins:[['s',-7,3],['s',7,3],['e',-3,3],['e',3,3],['n',-6,3],['n',6,3]],light:'#e8f0ff'});
   for(const x of [28,32,40,44])for(const z of [-40,-34])B(x,z,2,1,.9,'__x',0,'#9a6a3a|plank');B(36,-42.5,6,.8,1.1,'__x',0,'#3a3f4b');
   building(18,-18,9,7,3.4,{wall:'shop2',roof:'roofd',doors:[['s',0,1.8],['w',0,1.8]],wins:[['s',3,1.6],['e',0,1.6]],light:'#ffd9a0'});
   B(20,-20,3,.8,1,'__x',0,'#9a6a3a');
   for(const [x,z] of [[14,-10.5],[19,-10.5],[24,-10.5]]){B(x,z,1,1,.8,'__x',0,'#f4f1ea');box(.08,1.6,.08,lam('#3a3f4b'),x,1.6,z);const u=new THREE.Mesh(new THREE.ConeGeometry(1.4,.6,8),lam(['#e2453c','#2ec4b6','#ffd23f'][Math.round(x)%3]));u.position.set(x,2.5,z);u.castShadow=true;mapGroup.add(u)}
   B(52,-14,10,10,30,'glass');B(14,-50,10,14,16,'brick');B(52,-52,12,10,22,'glass2');
   /* SW: park */
   B(-34,34,7,7,.6,'stone');box(6,.05,6,lam('#6fc3ff'),-34,.64,34);B(-34,34,1.2,1.2,2.2,'stone');sph(.5,'#cfc5b3',-34,2.5,34);
   for(const [x,z] of [[-50,18],[-44,24],[-22,20],[-18,30],[-48,44],[-40,50],[-26,46],[-14,40],[-52,32],[-30,22],[-46,36],[-24,54]])tree(x,z,R(1,1.4));
   for(const [x,z] of [[-34,28],[-34,40],[-28,34],[-40,34]])PROPS.bench(x,z);
   for(const [a,b] of [[-2.2,-2.2],[2.2,-2.2],[-2.2,2.2],[2.2,2.2]])B(-20+a,48+b,.3,.3,3,'wood');B(-20,48,5.4,5.4,.3,'wood',3);
   {const c=new THREE.Mesh(new THREE.ConeGeometry(4,1.6,4),lam('#a83a3a'));c.position.set(-20,4.1,48);c.rotation.y=Math.PI/4;c.castShadow=true;mapGroup.add(c)}
   B(-50,22,1.2,3,2,'__x',0,'#ff9f43');{const s=box(1,.12,3.6,lam('#3c7dd9'),-50,1.1,25);s.rotation.x=-.55}
   for(const d of [-1.5,1.5])box(.15,2.6,.15,lam('#e2453c'),-44+d,1.3,46);box(3.2,.15,.15,lam('#e2453c'),-44,2.6,46);B(-44,46,.6,.4,.6,'__x',0,'#3a3f4b');
   building(-14,18,7,6,3,{wall:'shop3',roof:'roofd',doors:[['n',0,1.8],['e',0,1.8]],wins:[['w',0,1.6]],light:'#ffd9a0'});B(-15.5,19.6,2.4,.8,1,'__x',0,'#9a6a3a');
   B(-52,52,10,10,20,'glass2');
   /* SE: gas station, apartments */
   for(const [x,z] of [[24,16],[36,16],[24,26],[36,26]])B(x,z,.6,.6,4.5,'white');B(30,21,14,12,.4,'gas',4.5);box(14.2,.5,12.2,basic('#ffffff'),30,4.3,21);
   for(const [x,z] of [[27,19],[33,19],[27,23],[33,23]])B(x,z,1,.6,1.6,'__x',0,'#e2453c');
   building(46,20,10,8,3.4,{wall:'white',roof:'gas',doors:[['w',0,1.8],['n',2,1.8]],wins:[['w',3,1.6],['s',0,1.8]],light:'#ffffff'});
   B(48,22.6,3,.8,1,'__x',0,'#3a3f4b');B(49.5,18,.8,2,2,'__x',0,'#3c7dd9');
   building(34,44,24,12,5.5,{wall:'brick',roof:'roofd',doorH:3,doors:[['n',-5,2.2],['n',5,2.2],['w',0,2]],wins:[['n',-10,1.6],['n',0,1.6],['n',10,1.6],['s',-6,1.6],['s',6,1.6],['e',0,1.6]],light:'#ffd9a0'});
   wallLine(34,38.4,34,49.6,5.5,[[4,6.5,0,2.5]],'brick',.3);
   B(26,46,2.2,2.6,.6,'__x',0,'#4d96ff');B(42,46,2.2,2.6,.6,'__x',0,'#ff6b6b');B(30,48.4,3,1,.8,'__x',0,'#3c7dd9');B(39,48.4,3,1,.8,'__x',0,'#3fa34d');
   car(30,32,1,'#f4f1ea');car(44,32,1,'#3a3f4b');car(18,30,0,'#ffd23f');
   B(54,52,10,10,24,'glass');B(14,52,10,8,14,'brick');
   building(-54,-30,9,14,4,{wall:'shop2',roof:'roofd',floor:'#7d8288',floorS:'concrete',doorH:3,doors:[['e',0,4],['n',0,1.8]],wins:[['w',-3,1.6],['w',3,1.6]],light:null});
   car(-54,-32,0,'#ff9f43');B(-57.6,-25,.8,4,1,'__x',0,'#3a3f4b');PROPS.tires(-51.2,-35.6);
   building(-33,-51,16,10,4.5,{wall:'mart',roof:'martr',floor:'#7d8288',floorS:'concrete',doorH:3,doors:[['n',0,3],['e',2,1.8]],wins:[['s',-4,2],['s',4,2]],light:null});
   for(const x of [-38,-35,-31,-28]){B(x,-53.5,1.2,1.2,1.2,'__x',0,'#b07a48|plank');B(x,-53.5,1.2,1.2,1.2,'__x',1.2,'#c98b4f|plank')}B(-38,-48.5,1.4,1.2,.25,'__x',0,'#b07a48|plank');
   building(33,-52,18,8,4,{wall:'stone',roof:'roofd',floor:'#e6e6e6',floorS:'marble',doors:[['s',0,2.4],['w',0,1.8]],wins:[['s',-6,1.8],['s',6,1.8]],light:null});
   B(31,-53.6,10,.8,1.1,'wood');B(39.6,-53.8,2.4,2,2.4,'__x',0,'#9aa4b1');box(.1,1,1,lam('#e0b13a'),38.35,1.2,-53.8);
   building(35,-17,14,10,3.8,{wall:'shop3',roof:'roofd',floor:'#d9c7a8',floorS:'marble',doors:[['s',-3,2],['w',0,1.8]],wins:[['s',3,2],['s',-6,1.4],['e',0,1.8],['n',0,2]],light:null});
   B(39,-20.4,5,.8,1.1,'__x',0,'#e2453c');for(const [x,z] of [[30,-19],[30,-15],[35,-15]])B(x,z,1.2,1.2,.8,'__x',0,'#f4f1ea');
   building(14.5,14.5,9,9,3.6,{wall:'white',roof:'roofd',floor:'#e6e6e6',floorS:'marble',doors:[['n',0,2],['w',1,1.8]],wins:[['n',3,1.6],['e',0,1.6]],light:null});
   B(17,17.5,.8,4,2,'__x',0,'#d9dee6');B(13,17.5,.8,4,2,'__x',0,'#d9dee6');B(12.5,11.5,2.4,.8,1,'__x',0,'#3fa34d');box(1.2,1.2,.08,basic('#3fe36a'),14.5,3,9.92);
   building(54,32,10,10,4,{wall:'brick',roof:'roofd',floor:'#7d8288',floorS:'concrete',doors:[['w',0,2.4],['n',2,1.8]],wins:[['s',-2,1.6],['s',2,1.6]],light:null});
   B(57.2,32,.8,6,2.2,'__x',0,'#e0a526');B(52,34.5,3,.8,1,'__x',0,'#9a6a3a');PROPS.barrel(51,29);
   autoBuild(5,{walls:['shop1','shop2','shop3','brick'],roof:'roofd',floor:'#d9c7a8',floorS:'marble',w:[6,9],d:[6,7],h:3.6,m:2,avoid:[[-9.5,9.5,-70,70],[-70,70,-9.5,9.5]]});
   sprinkle(60,['bin','lamp','bench','hydrant','barrel','cone','bush','vend']);
   skyline(46,68,160);clouds(14);
  }},
 {name:'Construction',desc:'High-rise frame · fall off and you die',size:30,void:1,killY:-14,bots:7,sky:['#4f9be6','#e3f1fb'],fog:['#cfe3f2',70,320],sun:['#fff3d6',1],hemi:['#ffffff','#8a8f99',.7],floor:['#8d939b','concrete'],mini:'#2b3340cc',
  pal:{slab:['#a9adb3','concrete'],core:['#8d939b','concrete'],steel:['#d0662f','metal'],rail:['#ffd23f','metal'],scaf:['#9aa4b1','metal'],wood:['#b07a48','plank'],bag:['#c9b38a','block'],toilet:['#3c7dd9','block'],tarp:['#2f6fd6','block'],gen:['#e0a526','metal']},
  build(B){
   const slab=(x,z,w,d,top)=>B(x,z,w,d,.5,'slab',top-.5);
   slab(0,-13,44,10,0);slab(-15,0,14,16,0);slab(12,0,20,16,0);slab(-8,13,28,10,0);
   B(14,13,16,1,.4,'steel',-.4);B(18,13,1,10,.4,'steel',-.4);
   B(-3,0,6,6,78,'core',-60);
   slab(-11,-10,22,16,6);slab(12,4,20,20,6);B(1,-4,2,1.4,.4,'steel',5.6);
   slab(-6,8,24,16,12);slab(12,-12,16,12,12);B(5,-3,1,6,.4,'steel',11.6);
   for(let k=1;k<=12;k++)B((12-k)*.8+.4,-12.5,.8,3,.5*k,'scaf',0);
   for(let k=1;k<=12;k++)B(6+(12-k)*.8+.4,10.5,.8,3,.5*k,'scaf',6);
   for(let k=1;k<=12;k++)B(-3,3+(12-k)*.6+.3,3,.6,.5*k,'scaf',12);
   B(0,-18.2,30,.2,1,'rail',0);B(-22.2,-10,.2,14,1,'rail',6);B(-6,16.2,16,.2,1,'rail',12);B(22.2,4,.2,12,1,'rail',6);B(12,-18.2,12,.2,1,'rail',12);
   for(const [x,z] of [[-20,-16],[20,-16],[-20,16],[-8,-16],[10,16],[20,-4],[-14,-4],[-20,0]])B(x,z,.6,.6,40,'steel',-26);
   B(-18,-15,1.2,1.2,1.2,'wood');B(-16.6,-15,1.2,1.2,1.2,'wood');B(-17.3,-15,1.2,1.2,1.2,'wood',1.2);B(18,-15.5,1.3,1.3,2.3,'toilet');B(10,-16,5,.6,.4,'steel');
   B(-14,4,1.6,1,.6,'bag');B(-14,4,1.6,1,.6,'bag',.6);B(14,4,3,2,.8,'tarp');B(-18,14,1.6,1,1.1,'gen');B(4,15,1.2,1.2,1.2,'wood');
   B(-18,-14,1.2,1.2,1.2,'wood',6);B(-10,-6,2,1,.8,'bag',6);B(-4,-14,4,.6,.4,'steel',6);B(-20,-4,1.3,1.3,2.3,'toilet',6);
   B(18,-2,1.2,1.2,1.2,'wood',6);B(18,0,1.2,1.2,1.2,'wood',6);B(20,12,1.3,1.3,2.3,'toilet',6);B(4,8,2,1,.8,'bag',6);
   B(-14,4,1.2,1.2,1.2,'wood',12);B(-14,12,2,1,.8,'bag',12);B(2,14,1.2,1.2,1.2,'wood',12);B(16,-15,1.2,1.2,1.2,'wood',12);B(8,-9,2,1,.8,'bag',12);B(-12,10,1.6,1,1.1,'gen',12);
   building(11,0,6,4,2.8,{y:6,wall:'toilet',roof:'scaf',floor:'#7d8288',floorS:'concrete',doors:[['w',0,1.6],['s',1,1.6]],wins:[['n',0,1.6],['e',0,1.4]],light:null});
   B(13,-1,1.6,.8,.8,'wood',6);B(-12,-11,6,3,2.6,'tarp');
   for(const [x,z,y] of [[-20,-10,0],[8,-15,0],[-12,6,0],[16,-4,0],[-6,-8,6],[-18,-10,6],[14,6,6],[-16,8,12],[0,4,12],[14,-10,12]])B(x,z,1,1,1,'wood',y);
   for(const [x,z,y] of [[-10,-16,0],[20,2,0],[-2,-16,6],[18,8,6],[-8,14,12]])B(x,z,.9,.9,1.1,'gen',y);
   const cr=lam('#f2b134'),dk=lam('#3a3f4b');
   box(2,130,2,cr,34,-25,-26);box(64,1.4,1.4,cr,10,40,-26).castShadow=true;box(14,1.4,1.4,cr,46,40,-26);box(4,3,4,dk,52,38,-26);box(3,2.6,3,lam('#e9e3d6'),34,38,-26);
   box(.08,14,.08,dk,0,33,-26);box(.8,.8,.8,dk,0,25.6,-26);box(7,.5,.5,lam('#d0662f'),0,24.8,-26);
   const gt=tex('#6f7d6a','grass');gt.repeat.set(80,80);const g=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshLambertMaterial({map:gt}));g.rotation.x=-Math.PI/2;g.position.y=-90;mapGroup.add(g);
   const rd=lam('#3a3d48');box(900,.2,12,rd,0,-89.8,0);box(12,.2,900,rd,0,-89.8,0);
   const ws=[0,1,2].map(()=>{const t=tex('#2a3550','window');t.repeat.set(3,8);return new THREE.MeshBasicMaterial({map:t})});
   for(let i=0;i<90;i++){let x,z;do{x=R(-170,170);z=R(-170,170)}while(Math.max(Math.abs(x),Math.abs(z))<34);const h=R(15,i<12?120:70),w=R(10,22);box(w,h,w,ws[i%3],x,-90+h/2,z)}
   for(const [x,z] of [[-22,-18],[22,-18],[-22,18],[22,18]])box(.6,90,.6,lam('#d0662f'),x,-45,z);
   clouds(14);
  }},
 {name:'Grand Hotel',desc:'Fully enclosed · two floors, lobby, pool, rooms',size:36,wallH:8.3,indoor:1,levels:1,bots:9,sky:['#3f9cf5','#d8f1ff'],fog:['#efe6d8',60,170],sun:['#fff8ec',.2],hemi:['#fff6e8','#8a6a4a',.9],floor:['#e9e1d2','marble'],mini:'#5a4a3acc',
  pal:{wall:['#e8dcc6','block'],wall2:['#d9c7a8','brick'],slab:['#cbbba0','marble'],wood:['#8a5a32','plank'],gold:['#e0b13a','block'],red:['#a83a3a','block'],blue:['#3c5a8a','block'],white:['#f4f1ea','block'],tile:['#9fd8ff','marble'],dark:['#3a3f52','metal'],rail:['#b8892e','metal']},
  build(B){
   ceiling(8.3,'#e9dfcc');
   B(0,-24,72,24,.3,'slab',3.7);B(0,24,72,24,.3,'slab',3.7);B(-24,0,24,24,.3,'slab',3.7);B(24,0,24,24,.3,'slab',3.7);
   wallLine(-12,-12,12,-12,3.7,[[10,14,0,3.2]],'wall2',.4);wallLine(-12,12,12,12,3.7,[[10,14,0,3.2]],'wall2',.4);
   wallLine(-12,-12,-12,12,3.7,[[10,14,0,3.2]],'wall2',.4);wallLine(12,-12,12,12,3.7,[[10,14,0,3.2]],'wall2',.4);
   for(let k=1;k<=8;k++){B(-10+k-.5,-10.5,1,3,.5*k,'wood');B(10-k+.5,10.5,1,3,.5*k,'wood')}
   B(-8,-12.1,8,.2,1,'rail',4);B(5,-12.1,14,.2,1,'rail',4);B(8,12.1,8,.2,1,'rail',4);B(-5,12.1,14,.2,1,'rail',4);B(-12.1,0,.2,24,1,'rail',4);B(12.1,0,.2,24,1,'rail',4);
   /* lobby */
   B(0,0,4,4,.6,'white');box(3.4,.05,3.4,lam('#6fc3ff'),0,.63,0);B(0,0,.8,.8,2.4,'gold');sph(.45,'#e0b13a',0,2.8,0);
   B(6,-8.6,6,1.2,1.1,'wood');box(6.2,.1,1.4,lam('#e0b13a'),6,1.15,-8.6);B(6,-11,1,.6,2.2,'__x',0,'#3a3f52');
   B(-7,5,3,1,.8,'red');B(-7,7.2,3,.6,1.4,'red');B(8,2,1,3,.8,'red');B(-3,6,1.4,1.4,.5,'wood');
   for(const [x,z] of [[-10.5,-6],[10.5,-4],[-10.5,7.5],[4,-6]])PROPS.pot(x,z);
   for(let i=0;i<6;i++){const a=i/6*Math.PI*2;box(.25,.6,.25,basic('#fff1c9'),Math.cos(a)*1.4,7.3,Math.sin(a)*1.4)}box(3.2,.12,3.2,lam('#e0b13a'),0,7.7,0);box(.06,.6,.06,lam('#3a3f52'),0,8,0);
   for(const z of [-6,6]){box(.06,2.6,1.6,lam('#c9ccd2'),-11.77,1.3,z);box(.06,.25,.25,basic('#ffd23f'),-11.77,2.9,z)}
   painting(11.77,2.2,-6,2,1.4,-Math.PI/2);painting(11.77,2.2,6,2,1.4,-Math.PI/2);
   /* north: restaurant */
   for(const x of [-24,0,24])B(x,-24,.8,.8,3.7,'wall2');
   for(const x of [-30,-21,-13,-6,6,13,21])for(const z of [-31,-18]){B(x,z,1.4,1.4,.8,'wood');for(const [dx,dz] of [[1,0],[-1,0]])box(.5,.5,.5,lam('#a83a3a'),x+dx,.25,z+dz)}
   B(31,-24,1,10,1.1,'wood');B(34.5,-24,.6,10,2.4,'dark');
   /* south: pool */
   const tt=tex('#cfe9f5','marble');tt.repeat.set(36,12);const tp=new THREE.Mesh(new THREE.PlaneGeometry(72,24),new THREE.MeshLambertMaterial({map:tt}));tp.rotation.x=-Math.PI/2;tp.position.set(0,.012,24);tp.receiveShadow=true;mapGroup.add(tp);
   B(0,17.7,28.6,.6,.5,'tile');B(0,30.3,28.6,.6,.5,'tile');B(-14.3,24,.6,12,.5,'tile');B(14.3,24,.6,12,.5,'tile');
   const wt=tex('#2f9bd8','water');wt.repeat.set(10,4);const pw=new THREE.Mesh(new THREE.PlaneGeometry(28,12),new THREE.MeshLambertMaterial({map:wt,transparent:true,opacity:.85}));pw.rotation.x=-Math.PI/2;pw.position.set(0,.38,24);mapGroup.add(pw);
   for(let x=-12;x<=12;x+=4)B(x,33.5,1,2.2,.45,'white');for(const x of [-30,-22,22,30])PROPS.pot(x,24);
   /* west: ground-floor rooms */
   wallLine(-24,-12,-24,12,3.7,[[3.1,4.9,0,2.5],[11.1,12.9,0,2.5],[19.1,20.9,0,2.5]],'wall',.3);
   wallLine(-36,-4,-24,-4,3.7,[],'wall',.3);wallLine(-36,4,-24,4,3.7,[],'wall',.3);wallLine(-36,-12,-24,-12,3.7,[],'wall',.3);wallLine(-36,12,-24,12,3.7,[],'wall',.3);
   for(const z of [-8,0,8]){B(-33,z,2.2,2.6,.6,'blue');B(-34.8,z+2,.8,.8,.7,'wood');B(-26,z-2.6,1.4,.6,1.8,'wood')}
   /* east: gym */
   for(const z of [-8,-4,0,4])B(32,z,2,1,1.2,'dark');B(20,-8,3,1,1,'dark');B(20,8,1,3,1.4,'dark');for(const [x,z] of [[24,0],[26,6]])box(2,.05,1,lam('#3c7dd9'),x,.03,z);
   /* floor 2: rooms north and south */
   const doorsAt=[6,18,30,42,54,66].map(o=>[o-.9,o+.9,0,2.5]);
   wallLine(-36,-20,36,-20,4.3,doorsAt,'wall',.3,4);wallLine(-36,20,36,20,4.3,doorsAt,'wall',.3,4);
   for(const x of [-24,-12,0,12,24]){wallLine(x,-36,x,-20,4.3,[],'wall',.3,4);wallLine(x,20,x,36,4.3,[],'wall',.3,4)}
   for(const cx of [-30,-18,-6,6,18,30])for(const s of [-1,1]){B(cx-2,s*31,2.2,2.6,.6,s<0?'blue':'red',4);B(cx+4,s*34.6,1.6,.8,2,'wood',4);B(cx-4.2,s*29.2,.8,.8,.7,'wood',4)}
   for(const x of [-12,0,12]){painting(x,6.2,-19.83,1.8,1.2,0);painting(x,6.2,19.83,1.8,1.2,Math.PI)}
   /* floor 2: lounge west, bar east */
   B(-28,-4,3,1,.8,'red',4);B(-28,4,3,1,.8,'red',4);B(-28,0,1.6,1.6,.6,'wood',4);B(-35.4,0,.6,6,2.4,'wood',4);B(-18,-6,2,1.4,1.1,'dark',4);
   B(30,0,1,10,1.1,'wood',4);B(34.6,0,.6,10,2.4,'dark',4);B(20,-6,1.2,1.2,.8,'wood',4);B(20,6,1.2,1.2,.8,'wood',4);
   for(const [x,z] of [[-30,-14],[30,-14],[-30,14],[30,14],[-18,-34],[18,-34],[-34,-26],[34,26],[-20,24],[20,24]])PROPS.pot(x,z);
   for(const [x,z] of [[-18,14.6],[18,14.6],[-6,34],[6,34]])PROPS.vend(x,z);
   for(const x of [-30,-18,-6,6,18,30])for(const s of [-1,1])B(x+4.2,s*29.2,.8,.8,.7,'__x',4,'#c98b4f');
   light(0,7.4,0,'#ffe9c4',1.3,30);light(0,3.2,-24,'#ffd9a0',1.1,34);light(0,3.2,24,'#bfe6ff',1.1,30);light(-24,3.2,0,'#ffd9a0',.9,20);light(0,7.4,-28,'#ffe9c4',1,40);light(0,7.4,28,'#ffe9c4',1,40);
   mapUpdate=dt=>{wt.offset.x+=dt*.03};
  }},
 {name:'Autumn Forest',desc:'Small · red and orange woods, cabins',size:32,sky:['#5b9be0','#ffe0c0'],fog:['#f0d8b8',40,140],sun:['#ffd9a0',.95],hemi:['#fff0d8','#8a6a3a',.65],floor:['#8a8a3a','grass'],mini:'#5a4a1acc',
  pal:{wall:['#7a6a5a','brick'],log:['#8a5a32','plank'],roofr:['#a0522d','roof'],rock:['#8d8a85','block']},
  build(B){autoBuild(3,{walls:['log'],roof:'roofr',gable:'#a0522d',gableEnd:'#8a5a32',w:[6,8],d:[5,7]});coverGen(8,['rock','log'],{hmax:1.8});
   scatter(34,2.4,(x,z)=>tree(x,z,R(.9,1.4),['#e07a2f','#d64545','#e0b13a','#c2431c'][Math.random()*4|0]));sprinkle(14,['bush','rock','log','well']);
   ringPos(50,36,80,(x,z)=>{const s=R(1,1.6);box(.8*s,3*s,.8*s,lam('#6b4a2a'),x,1.5*s,z);box(3.4*s,2.6*s,3.4*s,lam(['#e07a2f','#d64545','#e0b13a'][Math.random()*3|0]),x,3.8*s,z)});clouds(8)}},
 {name:'Volcano',desc:'Small · lava pools burn you',size:30,sky:['#2a0805','#ff7a2f'],fog:['#5a2010',30,120],sun:['#ff9a5a',.8],hemi:['#ff9a5a','#2a1a1a',.6],floor:['#3a2a2a','asphalt'],mini:'#4a1a10cc',
  pal:{wall:['#4a3a3a','block'],rock:['#4a3a3a','block'],obs:['#1d1b22','metal'],ash:['#6b5a5a','concrete']},
  build(B){scatter(6,4,(x,z)=>pool(x,z,R(2.2,3.2),'#ff5a1f',30));autoBuild(2,{walls:['obs'],roof:'rock',floor:'#3a2a2a',floorS:'asphalt',w:[6,8],d:[5,7]});
   coverGen(14,['rock','ash','obs'],{hmax:2.6});sprinkle(10,['rock','barrel']);
   cone(60,70,'#3a2a2a',0,20,-140,12);cone(14,4,'#ff5a1f',0,55,-140,12);ringPos(16,40,90,(x,z)=>cone(R(6,14),R(8,20),'#2a1f1f',x,4,z,6));
   mapUpdate=()=>{for(const h of hazards)if(Math.random()<.05)burst(new V(h.x+R(-1,1),.3,h.z+R(-1,1)),'#ff9a3c',1,1)}}},
 {name:'Beach Resort',desc:'Medium · palms, huts and sun umbrellas',size:34,sky:['#2f9cf5','#e0f7ff'],fog:['#d6f0fb',60,180],sun:['#fff6e0',1],hemi:['#ffffff','#e0c080',.7],floor:['#f0d8a0','sand'],mini:'#8a7a4acc',
  pal:{wall:['#d9c7a8','plank'],bamboo:['#d9b36c','plank'],thatch:['#b8892e','roof'],rock:['#b5a585','block']},
  build(B){autoBuild(4,{walls:['bamboo'],roof:'thatch',gable:'#b8892e',gableEnd:'#d9b36c',floorS:'plank',w:[6,8],d:[5,6]});
   scatter(18,2.2,(x,z)=>palm(x,z,R(5,7)));sprinkle(20,['umbrella','rock','barrel','crate','bench']);coverGen(6,['rock'],{hmax:1.6});
   const wt=tex('#2f9bd8','water');wt.repeat.set(60,20);const w=new THREE.Mesh(new THREE.PlaneGeometry(600,200),new THREE.MeshLambertMaterial({map:wt}));w.rotation.x=-Math.PI/2;w.position.set(0,-.4,140);mapGroup.add(w);
   ringPos(20,40,70,(x,z)=>{if(z<35)palm(x,z,R(5,8))});clouds(10);mapUpdate=dt=>{wt.offset.x+=dt*.02}}},
 {name:'Farm',desc:'Medium · big barn, silo and hay bales',size:34,sky:['#4aa8ff','#e8f6ff'],fog:['#d8ecf8',55,160],sun:['#fff3d6',1],hemi:['#ffffff','#6f9a4a',.65],floor:['#7cc455','grass'],mini:'#3f6d2acc',
  pal:{wall:['#e9e0cf','plank'],barn:['#b5312f','plank'],roofd:['#4a3a3a','roof'],house:['#f2e4c9','plank'],silo:['#c9ccd2','metal'],hay:['#e0c060','plank']},
  build(B){building(-14,-12,14,10,5,{wall:'barn',roof:'roofd',floor:'#b98a5a',floorS:'plank',doorH:3.2,doors:[['s',0,4],['e',2,1.8]],wins:[['n',-4,1.6],['n',4,1.6]],gable:'#4a3a3a',gableEnd:'#b5312f'});
   B(-18,-14,2,2,1.2,'hay');B(-16,-14,2,2,1.2,'hay');B(-17,-14,2,2,1.2,'hay',1.2);B(-10,-15,3,1.2,1,'hay');
   B(12,-14,4,4,9,'silo');{const c=new THREE.Mesh(new THREE.ConeGeometry(2.9,2,16),lam('#9aa4b1'));c.position.set(12,10,-14);mapGroup.add(c)}
   autoBuild(2,{walls:['house'],roof:'roofd',gable:'#7a3a2a',gableEnd:'#f2e4c9',w:[7,9],d:[6,7]});
   car(6,6,1,'#2e9e6a');sprinkle(20,['hay','fence','barrel','crate','well']);scatter(10,2.4,(x,z)=>tree(x,z,R(.9,1.3)));
   ringPos(40,38,90,(x,z)=>box(R(2,4),.3,R(2,4),lam('#c9b060'),x,.15,z));clouds(10)}},
 {name:'Graveyard',desc:'Small · night, chapel and tombstones',size:30,night:1,sky:['#05061a','#2a1f4a'],fog:['#1a1830',18,70],sun:['#8fa0ff',.35],hemi:['#7f8cff','#202030',.5],floor:['#3a4a3a','grass'],mini:'#1a2a1acc',
  pal:{wall:['#5a5f6b','brick'],stone:['#7a7f8b','brick'],roofd:['#2b2d3a','roof'],dark:['#3a3f4b','block']},
  build(B){building(0,-14,10,14,5,{wall:'stone',roof:'roofd',floorS:'marble',floor:'#5a5f6b',doorH:3,doors:[['s',0,2.4]],wins:[['e',-3,1.2],['e',3,1.2],['w',-3,1.2],['w',3,1.2]],gable:'#2b2d3a',gableEnd:'#7a7f8b',light:'#ffb35a'});
   B(0,-19,3,1.2,1,'dark');autoBuild(3,{walls:['stone'],roof:'dark',floorS:'marble',floor:'#4a4f5b',w:[4,6],d:[4,5]});
   sprinkle(46,['tomb','tomb','tomb','rock']);scatter(10,2.4,(x,z)=>deadTree(x,z));coverGen(4,['dark'],{hmax:1.4});
   for(const [x,z] of [[-12,8],[12,8]]){B(x,z,.3,.3,3.6,'dark');box(.6,.4,.6,basic('#ffb35a'),x,3.8,z);light(x,3.5,z,'#ffb35a',1,16)}
   const N=400,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const a=R(0,6.28),e=R(.15,1.4);pos[i*3]=Math.cos(a)*Math.cos(e)*280;pos[i*3+1]=Math.sin(e)*280;pos[i*3+2]=Math.sin(a)*Math.cos(e)*280}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));const st=new THREE.Points(g,new THREE.PointsMaterial({color:'#ffffff',size:2,sizeAttenuation:false,fog:false}));mapGroup.add(st);
   sph(10,new THREE.MeshBasicMaterial({color:'#fff6d8',fog:false}),-80,120,-160);ringPos(30,36,80,(x,z)=>deadTree(x,z));mapUpdate=()=>st.position.copy(camera.position)}},
 {name:'Castle',desc:'Medium · keep, towers and battlements',size:36,sky:['#5b9be0','#e0ecf8'],fog:['#d8e2ec',50,160],sun:['#fff3d6',.95],hemi:['#ffffff','#6f8a5a',.65],floor:['#7cad55','grass'],mini:'#3d4a3acc',
  pal:{wall:['#9aa0a8','brick'],stone:['#a8aeb6','brick'],dark:['#6b7480','brick'],wood:['#8a5a32','plank'],roofb:['#3c5a8a','roof']},
  build(B){building(0,-16,16,12,6,{wall:'stone',roof:'dark',floorS:'marble',floor:'#9aa0a8',doorH:3.4,doors:[['s',0,3],['e',2,1.8],['w',2,1.8]],wins:[['n',-4,1.2],['n',4,1.2]],light:'#ffd9a0'});
   B(-4,-18,2.4,1,1,'wood');B(4,-18,2.4,1,1,'wood');B(0,-20.5,4,1.2,1.4,'wood');
   for(const [x,z] of [[-28,-28],[28,-28],[-28,28],[28,28]])B(x,z,6,6,4,'stone');
   for(const [x,z] of [[-28,-28],[28,-28],[-28,28],[28,28]]){const sx=x<0?1:-1;for(let k=1;k<=8;k++)B(x+sx*(3+(8-k)*.8+.4),z,.8,2.4,.5*k,'dark');
     for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2)B(x+i*2.6,z+j*2.6,.8,.8,.9,'stone',4)}
   for(const s of [-1,1]){B(s*18,0,1.4,20,2.4,'wall');B(0,s*28,20,1.4,2.4,'wall')}
   autoBuild(2,{walls:['wall'],roof:'roofb',gable:'#3c5a8a',gableEnd:'#a8aeb6',w:[6,8],d:[5,6]});sprinkle(18,['barrel','crate','hay','well']);
   ringPos(40,40,90,(x,z)=>pine(x,z,R(1,1.6)));clouds(10)}},
 {name:'Zen Garden',desc:'Medium · pagoda, bridge and cherry trees',size:32,sky:['#7fb8f0','#ffe8f0'],fog:['#f6e4ec',45,150],sun:['#fff0f4',.9],hemi:['#ffffff','#6f9a5a',.7],floor:['#7cbf62','grass'],mini:'#3f6d3acc',
  pal:{wall:['#e9e0cf','plank'],red:['#c2223b','block'],dark:['#2b2d3a','roof'],stone:['#a8aeb6','block'],wood:['#8a5a32','plank']},
  build(B){building(0,0,8,8,3,{wall:'red',roof:'dark',floorS:'plank',doors:[['s',0,2],['n',0,2],['e',0,1.8],['w',0,1.8]],light:'#ffd9a0'});
   for(let k=0;k<3;k++){box(10-k*2.2,.4,10-k*2.2,lam('#2b2d3a'),0,3.5+k*1.6,0).castShadow=true;box(6-k*1.6,1.2,6-k*1.6,lam('#c2223b'),0,4.3+k*1.6,0)}cone(.4,1.6,'#e0b13a',0,9.2,0,6);
   pool(-16,14,6,'#3a8ad8');for(let k=-4;k<=4;k++)B(-16+k*.8,14,.8,2.4,Math.max(.25,1.6-Math.abs(k)*.35),'wood');
   scatter(14,2.4,(x,z)=>tree(x,z,R(.9,1.3),'#ffb3de'));sprinkle(14,['lantern','rock','bush','bench']);
   autoBuild(2,{walls:['wall'],roof:'dark',gable:'#2b2d3a',gableEnd:'#e9e0cf',w:[6,7],d:[5,6]});
   ringPos(36,36,80,(x,z)=>tree(x,z,R(1,1.6),Math.random()<.5?'#ffb3de':'#3fa34d'));clouds(8)}},
 {name:'Swamp',desc:'Medium · foggy shacks and dead trees',size:32,sky:['#5a7a5a','#b8c8a8'],fog:['#8a9a7a',16,70],sun:['#e0f0c0',.6],hemi:['#c8d8b0','#3a4a2a',.75],floor:['#4a5a3a','grass'],mini:'#2a3a1acc',
  pal:{wall:['#5a4a3a','plank'],shack:['#6b5a4a','plank'],tin:['#7a8088','metal'],moss:['#4a6a3a','block']},
  build(B){scatter(8,3,(x,z)=>pool(x,z,R(2.5,4),'#2f4a2a'));autoBuild(4,{walls:['shack'],roof:'tin',floorS:'plank',floor:'#5a4a3a',w:[5,7],d:[4,6]});
   scatter(16,2.4,(x,z)=>deadTree(x,z));sprinkle(20,['log','rock','barrel','bush']);coverGen(5,['moss'],{hmax:1.5});
   ringPos(40,36,80,(x,z)=>deadTree(x,z))}},
 {name:'Mars Base',desc:'Medium · red planet, domes and modules',size:34,sky:['#c2603a','#f2c49a'],fog:['#d89a70',45,150],sun:['#ffd8b0',.9],hemi:['#ffd0b0','#7a3a1a',.6],floor:['#b5512e','sand'],mini:'#6a2a1acc',
  pal:{wall:['#e9e6e0','metal'],mod:['#e9e6e0','metal'],roofm:['#9aa4b1','metal'],rock:['#8a3a20','block'],panel:['#2f4a8a','metal']},
  build(B){autoBuild(4,{walls:['mod'],roof:'roofm',floorS:'concrete',floor:'#9aa4b1',w:[6,9],d:[5,7],h:3});
   scatter(3,8,(x,z)=>dome(x,z,R(5,7),'#cfefff'));coverGen(12,['rock'],{hmax:2.4});sprinkle(10,['barrel','crate','rock']);
   for(const [x,z] of [[-20,20],[20,-20]]){B(x,z,.3,.3,6,'roofm');box(1.6,.1,1.6,lam('#d9dee6'),x,6,z)}car(8,14,1,'#e9e6e0');
   ringPos(18,40,110,(x,z)=>cone(R(8,20),R(6,18),'#9a4a2a',x,3,z,7));sph(4,new THREE.MeshBasicMaterial({color:'#fff3e0',fog:false}),90,110,-200)}},
 {name:'Moon Outpost',desc:'Medium · low gravity, huge jumps',size:34,grav:9,night:1,sky:['#000000','#0b0b1a'],fog:['#0b0b14',60,200],sun:['#ffffff',1],hemi:['#c8c8d8','#303038',.45],floor:['#9a9aa0','snow'],mini:'#2a2a30cc',
  pal:{wall:['#d9dee6','metal'],mod:['#d9dee6','metal'],roofm:['#9aa4b1','metal'],rock:['#7a7a80','block'],gold:['#e0b13a','metal']},
  build(B){autoBuild(4,{walls:['mod'],roof:'roofm',floorS:'concrete',floor:'#c9ccd2',w:[6,9],d:[5,7]});sprinkle(16,['crater','crater','rock','barrel']);coverGen(10,['rock'],{hmax:3});
   B(0,0,3,3,1.2,'gold');for(const [a,b] of [[-1.8,-1.8],[1.8,-1.8],[-1.8,1.8],[1.8,1.8]])box(.15,1.6,.15,lam('#9aa4b1'),a,.8,b);box(.06,3,.06,lam('#ffffff'),2.6,1.5,0);box(1.2,.7,.02,lam('#e2453c'),3.2,2.6,0);
   const N=700,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const a=R(0,6.28),e=R(.05,1.5);pos[i*3]=Math.cos(a)*Math.cos(e)*280;pos[i*3+1]=Math.sin(e)*280;pos[i*3+2]=Math.sin(a)*Math.cos(e)*280}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));const st=new THREE.Points(g,new THREE.PointsMaterial({color:'#ffffff',size:2,sizeAttenuation:false,fog:false}));mapGroup.add(st);
   sph(16,new THREE.MeshBasicMaterial({color:'#3c7dd9',fog:false}),-120,140,-200);ringPos(14,40,100,(x,z)=>cone(R(8,18),R(4,10),'#6a6a70',x,1,z,8));mapUpdate=()=>st.position.copy(camera.position)}},
 {name:'Candy Land',desc:'Small · lollipops and gumdrops',size:30,sky:['#ff9ad5','#fff0fb'],fog:['#ffe0f0',45,140],sun:['#fff0f8',1],hemi:['#ffffff','#ff9ad5',.75],floor:['#ffc0e0','grass'],mini:'#a85a8acc',
  pal:{wall:['#ffd0e8','block'],c1:['#ff5ab4','block'],c2:['#5ad2ff','block'],c3:['#ffd23f','block'],c4:['#7cff8a','block'],choc:['#7a4a2a','plank']},
  build(B){autoBuild(3,{walls:['c2','c3','c4'],roof:'choc',gable:'#ff5ab4',gableEnd:'#ffffff',w:[6,8],d:[5,6]});coverGen(14,['c1','c2','c3','c4'],{hmax:2.6,max:3});
   sprinkle(26,['lolli','gum','gum']);ringPos(30,36,80,(x,z)=>{B&&box(.4,R(5,9),.4,lam('#ffffff'),x,3,z);const d=new THREE.Mesh(new THREE.CylinderGeometry(2,2,.4,20),lam(['#ff5ab4','#5ad2ff','#ffd23f'][Math.random()*3|0]));d.rotation.x=Math.PI/2;d.position.set(x,7,z);mapGroup.add(d)});clouds(12,'#ffe8f6')}},
 {name:'Toy Room',desc:'Closed · you are tiny in a giant bedroom',size:30,wallH:14,indoor:1,levels:1,sky:['#3f9cf5','#d8f1ff'],fog:['#f0e8dc',60,170],sun:['#fff6e8',.4],hemi:['#fff6e8','#b07a48',.9],floor:['#c9945a','plank'],mini:'#6b4a2acc',
  pal:{wall:['#bfe0f5','block'],wood:['#9a6a3a','plank'],red:['#e2453c','block'],blue:['#3c7dd9','block'],yel:['#ffd23f','block'],grn:['#2e9e6a','block'],white:['#f4f1ea','block']},
  build(B){ceiling(14,'#f4f1ea');B(-12,-16,18,12,.5,'wood',5);for(const [a,b] of [[-20,-21],[-4,-21],[-20,-11],[-4,-11]])B(a,b,1,1,5,'wood');
   const cs=['red','blue','yel','grn'];
   [[9.2,-12,1.2],[6.8,-12,2.4],[4.4,-12,3.6],[2,-12,4.8]].forEach(([x,z,h],i)=>B(x,z,2.4,2.4,h,cs[i%4]));B(-2.2,-12,2.4,2.4,5.2,'yel');
   B(18,10,10,16,2.2,'blue');B(18,10,10,2,1.2,'white',2.2);B(12.4,10,1.4,1.4,1.1,'red');
   for(let k=0;k<5;k++)B(-18,14,4,6,1,cs[k%4],k);B(-14.6,14,1.2,1.2,1.2,'grn');B(-14.6,16.4,1.2,1.2,2.4,'yel');B(-14.6,18.8,1.2,1.2,3.6,'red');
   coverGen(12,['red','blue','yel','grn'],{hmax:2.6,max:3});sprinkle(10,['block','block']);
   const tr=lam('#3a3f4b');for(let k=0;k<24;k++){const a=k/24*Math.PI*2;box(.6,.1,1.6,tr,Math.cos(a)*9,.06,8+Math.sin(a)*6).rotation.y=-a}
   light(0,12,0,'#fff6e8',1.3,50);light(-12,4.6,-16,'#fff0d0',.8,20);
   const wt=tex('#ffd23f','block');for(const [x,z,ry] of [[-29.9,0,Math.PI/2],[29.9,-8,-Math.PI/2]])painting(x,7,z,8,5,ry)}},
 {name:'Subway Station',desc:'Closed · platforms and train cars',size:30,wallH:7,indoor:1,sky:['#3f9cf5','#d8f1ff'],fog:['#c9d0d8',40,120],sun:['#ffffff',.2],hemi:['#f0f4ff','#5a5f6b',.85],floor:['#5a5f6b','concrete'],mini:'#2b3340cc',
  pal:{wall:['#d9dee6','marble'],plat:['#9aa4b1','concrete'],tile:['#e9eef3','marble'],train:['#c9ccd2','metal'],roofm:['#6b7480','metal'],yel:['#ffd23f','metal'],dark:['#2b2d3a','metal']},
  build(B){ceiling(7,'#d9dee6');B(0,-21,60,18,.9,'plat');B(0,21,60,18,.9,'plat');B(0,-11.8,60,.4,.92,'yel');B(0,11.8,60,.4,.92,'yel');
   for(const s of [-1,1])for(const x of [-26,26])B(x,s*11.2,3,.8,.45,'plat');
   building(-8,-4.5,22,3.4,3,{wall:'train',roof:'roofm',floor:'#9aa4b1',floorS:'concrete',doors:[['n',-6,1.8],['n',6,1.8],['s',0,1.8]],wins:[['n',0,2],['s',-7,2],['s',7,2]],light:'#ffffff',li:.8});
   building(10,4.5,22,3.4,3,{wall:'train',roof:'roofm',floor:'#9aa4b1',floorS:'concrete',doors:[['s',-6,1.8],['s',6,1.8],['n',0,1.8]],wins:[['s',0,2],['n',-7,2],['n',7,2]],light:'#ffffff',li:.8});
   for(const x of [-20,-10,0,10,20])for(const s of [-1,1])B(x,s*16,1,1,6.1,'tile',.9);
   for(const x of [-15,-5,5,15])for(const s of [-1,1])B(x,s*20,2.4,.7,.5,'dark',.9);
   for(const s of [-1,1]){B(-24,s*22,1,4,1.1,'dark',.9);B(24,s*22,1,4,1.1,'dark',.9)}
   for(const x of [-25,25])box(4,1.2,.1,basic('#3c7dd9'),x,5,-23.9);light(0,6,-18,'#ffffff',1,30);light(0,6,18,'#ffffff',1,30);light(0,6,0,'#ffe9c4',.7,22);
   for(const x of [-28,-14,0,14,28])box(.3,.3,.3,basic('#ffffff'),x,6.8,0)}},
 {name:'Office Floor',desc:'Closed · cubicles and meeting rooms',size:30,wallH:4,indoor:1,sky:['#3f9cf5','#d8f1ff'],fog:['#e9eef3',40,120],sun:['#ffffff',.2],hemi:['#ffffff','#9aa4b1',.95],floor:['#7a8696','concrete'],mini:'#3d4450cc',
  pal:{wall:['#e9eef3','block'],part:['#9aa4b1','block'],glass:['#bfe6ff','block'],desk:['#c9a06a','plank'],dark:['#3a3f4b','metal']},
  build(B){ceiling(4,'#f4f6f8');
   for(const x of [-20,-10,0,10])for(const z of [-6,6]){wallLine(x-4,z,x+4,z,1.5,[],'part',.15);wallLine(x,z-4,x,z+4,1.5,[[3.2,4.8,0,1.5]],'part',.15);B(x-2,z-1.6,2,.8,.8,'desk');B(x+2,z+1.6,2,.8,.8,'desk')}
   building(-18,-22,12,10,4,{wall:'glass',roof:'part',floorS:'plank',floor:'#9a6a3a',doors:[['s',0,1.8]],wins:[['e',0,4]],light:null});B(-18,-22,6,2.4,.8,'desk');
   building(18,-22,12,10,4,{wall:'glass',roof:'part',floorS:'plank',floor:'#9a6a3a',doors:[['s',2,1.8],['w',0,1.8]],light:null});B(18,-22,6,2.4,.8,'desk');
   building(0,22,14,10,4,{wall:'wall',roof:'part',floorS:'plank',floor:'#9a6a3a',doors:[['n',-3,1.8],['n',3,1.8]],wins:[['n',0,3]],light:null});B(-3,24,4,1,1.1,'dark');B(3,24,1,3,1.1,'dark');
   B(22,14,6,1.2,1.1,'desk');sprinkle(16,['pot','vend','bin']);
   light(-14,3.5,0,'#ffffff',1,26);light(14,3.5,0,'#ffffff',1,26);light(0,3.5,-20,'#ffffff',.8,24);
   for(let x=-26;x<=26;x+=6.5)for(let z=-26;z<=26;z+=6.5)box(1.6,.05,.6,basic('#ffffff'),x,3.97,z)}},
 {name:'Pirate Cove',desc:'Medium · pirate ship, tavern and treasure',size:34,sky:['#3f9cf5','#e0f4ff'],fog:['#d0ecf8',50,170],sun:['#fff3d6',1],hemi:['#ffffff','#c9a06a',.7],floor:['#e6c07a','sand'],mini:'#7a5a2acc',
  pal:{wall:['#8a5a32','plank'],hull:['#5a3a22','plank'],deck:['#b07a48','plank'],tav:['#9a6a3a','plank'],roofd:['#4a3a3a','roof'],gold:['#e0b13a','block'],rock:['#a89a7a','block']},
  build(B){B(0,-14,24,8,2.2,'hull');B(0,-14,24.4,8.4,.3,'deck',2.2);stairs(-16,-11,'x',1,5,2.4,'deck');stairs(16,-17,'x',-1,5,2.4,'deck');
   B(-10,-14,4,6,2.6,'hull',2.5);B(9,-14,5,6,2.8,'hull',2.5);B(9,-14,5.4,6.4,.3,'deck',5.3);for(const x of [-4,3])B(x,-14,.5,.5,11,'wall',2.5);
   for(const [x,h] of [[-4,9],[3,10]]){const sl=box(5,4,.1,lam('#f4f1ea'),x,2.5+h-2.5,-14);sl.castShadow=true}box(1.6,1,.06,lam('#1d1b1b'),3,12.6,-14);
   building(-18,14,12,9,3.6,{wall:'tav',roof:'roofd',gable:'#4a3a3a',gableEnd:'#9a6a3a',floorS:'plank',doors:[['e',0,1.8],['n',3,1.8]],wins:[['s',-3,1.6],['s',3,1.6]],light:'#ffb35a'});
   B(-21,16,3,1,1.1,'wall');B(-15,12,1.4,1.4,.8,'wall');B(16,18,1.6,1.1,1,'gold');
   autoBuild(2,{walls:['wall'],roof:'roofd',w:[5,7],d:[4,6]});sprinkle(20,['barrel','crate','rock','palm' in PROPS?'crate':'barrel']);scatter(10,2.4,(x,z)=>palm(x,z,R(5,7)));
   const wt=tex('#2f9bd8','water');wt.repeat.set(60,20);const w=new THREE.Mesh(new THREE.PlaneGeometry(600,200),new THREE.MeshLambertMaterial({map:wt}));w.rotation.x=-Math.PI/2;w.position.set(0,-.4,-140);mapGroup.add(w);mapUpdate=dt=>{wt.offset.x+=dt*.02};clouds(10)}},
 {name:'Canyon',desc:'Medium · mesas with rope bridges',size:36,sky:['#e08a4a','#ffe0b0'],fog:['#f0c090',50,170],sun:['#ffd08a',1],hemi:['#fff0d8','#a8603a',.6],floor:['#d98a4a','sand'],mini:'#7a3a1acc',
  pal:{wall:['#c2703a','brick'],mesa:['#b5602e','brick'],rock:['#a85a2a','block'],wood:['#8a5a32','plank'],rope:['#c9a06a','plank']},
  build(B){B(-14,-10,10,10,4,'mesa');B(14,-10,10,10,4,'mesa');B(0,14,10,10,4,'mesa');
   for(const [x,z] of [[-14,-10],[14,-10],[0,14]]){for(let k=1;k<=8;k++)B(x,z+5+(8-k)*.8+.4,2.4,.8,.5*k,'rock')}
   B(0,-10,18,1.4,.3,'rope',3.7);B(-10,2,1.4,14,.3,'rope',3.7);B(-7.5,10,5,1.4,.3,'rope',3.7);B(10,2,1.4,14,.3,'rope',3.7);B(7.5,10,5,1.4,.3,'rope',3.7);
   for(const s of [-1,1])B(0,-10+s*.8,18,.1,.9,'wood',4);
   coverGen(14,['rock','wall'],{hmax:2.4,avoid:[[-20,20,-16,20]]});sprinkle(16,['cactusS','rock','barrel']);autoBuild(2,{walls:['wood'],roof:'rock',w:[5,7],d:[4,6],avoid:[[-20,20,-16,20]]});
   ringPos(24,40,100,(x,z)=>{const h=R(10,30),w=R(10,20);box(w,h,w,lam('#b5602e'),x,h/2,z)});clouds(6)}},
 {name:'Jungle Temple',desc:'Medium · stepped temple in the jungle',size:34,sky:['#4f9be6','#d8f0e0'],fog:['#b8d8b8',35,120],sun:['#f0ffe0',.85],hemi:['#e0ffe0','#3a5a2a',.75],floor:['#4a8a3a','grass'],mini:'#1a4a1acc',
  pal:{wall:['#8a9a7a','brick'],temple:['#9aa088','brick'],moss:['#5a7a4a','brick'],dark:['#4a5a3a','block']},
  build(B){B(0,0,16,16,1,'temple');B(0,0,12,12,2,'moss');B(0,0,8,8,3,'temple');building(0,0,5,5,2.6,{y:3,wall:'dark',roof:'moss',floorS:'marble',floor:'#7a8a6a',doors:[['s',0,1.6],['n',0,1.6]],light:'#ffb35a'});
   for(const [x,z] of [[-18,-18],[18,-18],[-18,18],[18,18]]){wallLine(x-4,z,x+4,z,2.6,[[3,5,0,2.6]],'moss',.6);B(x,z+3,1.2,1.2,3.6,'wall')}
   scatter(26,2.6,(x,z)=>tree(x,z,R(1.1,1.7),'#2e7d32'));sprinkle(16,['bush','rock','log','pot']);coverGen(6,['moss','wall'],{hmax:2});
   ringPos(50,36,80,(x,z)=>tree(x,z,R(1.3,2),'#1b5e20'))}},
 {name:'Ski Resort',desc:'Medium · lodge, chairlift and pines',size:34,sky:['#5aa0e0','#f0f8ff'],fog:['#e6f0f8',40,140],sun:['#ffffff',.9],hemi:['#ffffff','#b9cde0',.8],floor:['#f4f8fc','snow'],mini:'#5a7a9acc',
  pal:{wall:['#e9f1f8','metal'],lodge:['#8a5a32','plank'],roofd:['#3a3f4b','roof'],ice:['#a7dcff','block'],wood:['#9a6a3a','plank']},
  build(B){building(0,-16,18,12,5,{wall:'lodge',roof:'roofd',gable:'#3a3f4b',gableEnd:'#8a5a32',floorS:'plank',doorH:3,doors:[['s',0,3],['e',2,1.8]],wins:[['s',-6,1.8],['s',6,1.8],['n',-4,1.6],['n',4,1.6]],light:'#ffd9a0'});
   B(-5,-19,4,1,1.1,'wood');B(5,-19,2,2,1.4,'wood');B(0,-13,4,1,.6,'wood');
   for(const z of [-28,-6,16]){B(22,z,.6,.6,8,'wall');box(3,.3,.3,lam('#3a3f4b'),22,8,z)}box(.06,.06,46,lam('#2b2d3a'),23.4,7.8,-6);box(.06,.06,46,lam('#2b2d3a'),20.6,7.8,-6);
   const rink=new THREE.Mesh(new THREE.PlaneGeometry(12,8),new THREE.MeshLambertMaterial({color:'#bfe6ff'}));rink.rotation.x=-Math.PI/2;rink.position.set(-14,.02,14);mapGroup.add(rink);
   autoBuild(3,{walls:['lodge'],roof:'roofd',gable:'#3a3f4b',gableEnd:'#8a5a32',w:[5,7],d:[4,6]});scatter(16,2.4,(x,z)=>pine(x,z,R(.9,1.4),1));sprinkle(14,['snowman','crate','barrel','bench']);
   ringPos(50,38,90,(x,z)=>pine(x,z,R(1.2,2),1));ringPos(8,90,140,(x,z)=>cone(R(25,40),R(30,50),'#f4f8fc',x,10,z,7))}},
 {name:'Factory',desc:'Medium · machines, pipes and tanks',size:34,sky:['#7d9bb8','#d6e0e8'],fog:['#b8c4cc',40,140],sun:['#fff1dc',.8],hemi:['#ffffff','#6b7480',.7],floor:['#8d939b','concrete'],mini:'#3d4450cc',
  pal:{wall:['#7b848f','concrete'],fac:['#9aa4b1','container'],roofm:['#5a5f6b','metal'],mach:['#e0a526','metal'],tank:['#c9ccd2','metal'],dark:['#3a3f4b','metal']},
  build(B){building(-8,-12,26,16,6,{wall:'fac',roof:'roofm',floorS:'concrete',floor:'#7d8288',doorH:3.4,doors:[['s',-6,4],['e',0,2],['w',2,2]],wins:[['n',-8,2.4],['n',0,2.4],['n',8,2.4]],light:'#fff1c9',li:1.2});
   B(-14,-15,4,3,2.2,'mach');B(-6,-15,4,3,1.6,'mach');B(2,-15,3,3,2.6,'mach');B(-8,-9,14,1.2,1,'dark');B(-17,-8,1.2,1.2,1.1,'dark');
   for(const [x,z] of [[16,-14],[22,-14],[16,-6]]){hide(B(x,z,4,4,6,'tank'));const c=new THREE.Mesh(new THREE.CylinderGeometry(2,2,6,16),lam('#c9ccd2'));c.position.set(x,3,z);c.castShadow=true;mapGroup.add(c)}
   for(const [x,z] of [[24,20],[-24,22]]){B(x,z,3,3,2.6,'dark');const ch=new THREE.Mesh(new THREE.CylinderGeometry(1,1.3,18,12),lam('#7b848f'));ch.position.set(x,11,z);mapGroup.add(ch)}
   autoBuild(2,{walls:['wall'],roof:'roofm',w:[6,8],d:[5,6]});sprinkle(22,['pipe','barrel','pallet','crate','tires']);coverGen(6,['dark','mach'],{hmax:2});skyline(20,40,120)}},
 {name:'Rooftops',desc:'Void · jump between roofs, falling kills',size:30,void:1,killY:-14,sky:['#4f9be6','#e3f1fb'],fog:['#cfe3f2',60,280],sun:['#fff3d6',1],hemi:['#ffffff','#8a8f99',.7],floor:['#8d939b','concrete'],mini:'#2b3340cc',
  pal:{wall:['#8d939b','concrete'],roof:['#9aa4b1','concrete'],roof2:['#b5a585','concrete'],brick:['#b5653f','brick'],plank:['#b07a48','plank'],rail:['#3a3f4b','metal']},
  build(B){const roofs=[[-16,-16,14,12,0,'roof'],[4,-18,10,10,1.2,'roof2'],[20,-14,10,14,0,'roof'],[-18,6,12,14,-.5,'roof2'],[0,4,10,10,.3,'roof'],[18,8,12,12,1,'roof2'],[-6,22,14,8,0,'roof'],[16,24,10,8,0,'roof']];
   for(const [x,z,w,d,top,k] of roofs){B(x,z,w,d,60,k==='roof'?'wall':'brick',top-60);B(x,z,w+.2,d+.2,.25,k,top-.25)}
   const plank=(x,z,w,d,y)=>B(x,z,w,d,.25,'plank',y-.25);
   plank(-5,-17,8,1.4,.6);plank(12,-16,6,1.4,.6);plank(-16,-5.5,1.4,9,-.25);plank(-8.5,5,7,1.4,-.1);plank(4,-7,1.4,12,.75);plank(8.5,6,7,1.4,.65);plank(18,17,1.4,6,.5);plank(-3,13.5,1.4,9,.15);plank(6,24,10,1.4,0);plank(20,-2.5,1.4,9,.5);
   for(const [x,z,w,d,top] of roofs){PROPS.ac&&B(x+w/2-1.5,z-d/2+1.5,1.4,1,1,'__x',top,'#c9ccd2');B(x-w/2+1.2,z+d/2-1.2,1,1,1,'__x',top,'#b07a48|plank')}
   for(const [x,z] of [[-16,-16],[18,8]]){B(x,z,2,2,2,'__x',[[-16,-16,0],[18,8,1]].find(a=>a[0]===x)[2],'#8a5a32|plank');cone(1.4,1,'#5a3a22',x,(x<0?0:1)+2.5,z,8)}
   const gt=tex('#6f7d6a','grass');gt.repeat.set(80,80);const g=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshLambertMaterial({map:gt}));g.rotation.x=-Math.PI/2;g.position.y=-60;mapGroup.add(g);
   skyline(70,36,170,-60);clouds(12)}},
 {name:'Desert Oasis',desc:'Medium · palm pond and nomad tents',size:32,sky:['#f0a04a','#fff0d0'],fog:['#f6dcb0',50,150],sun:['#ffe0a0',1],hemi:['#fff4e0','#c9a06a',.65],floor:['#e8c27a','sand'],mini:'#8a6a3acc',
  pal:{wall:['#d9a35f','brick'],tent:['#e9d3a8','block'],tentr:['#c2431c','roof'],rock:['#c9a06a','block']},
  build(B){pool(0,0,7,'#3a9ad8');scatter(10,2,(x,z)=>{const r=Math.hypot(x,z);if(r>7.6&&r<12)palm(x,z,R(5,7))},12);for(let a=0;a<6.28;a+=.9)palm(Math.cos(a)*8.5,Math.sin(a)*8.5,R(5,7));
   autoBuild(4,{walls:['tent'],roof:'tentr',gable:'#c2431c',gableEnd:'#e9d3a8',floorS:'sand',floor:'#d9b98a',w:[5,7],d:[4,6]});coverGen(10,['rock','wall'],{hmax:2});
   ringPos(16,40,80,(x,z)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),lam('#e0b56c'));m.scale.set(R(10,18),R(2,5),R(10,18));m.position.set(x,-1,z);mapGroup.add(m)});clouds(5,'#fff4e4')}},
 {name:'Winter Village',desc:'Medium · cabins, market stalls and a big tree',size:34,sky:['#7fa6d6','#eef4fb'],fog:['#e6eef6',40,140],sun:['#eaf3ff',.85],hemi:['#ffffff','#b9cde0',.8],floor:['#f4f8fc','snow'],mini:'#4a6a8acc',
  pal:{wall:['#8a5a32','plank'],cabin:['#8a5a32','plank'],cabin2:['#a83a3a','plank'],roofd:['#3a3f4b','roof'],stall:['#c9a06a','plank'],red:['#c2223b','block']},
  build(B){pine(0,0,2.6,1);for(let i=0;i<14;i++){const a=i/14*Math.PI*6,r=3.2-i*.18;box(.25,.25,.25,basic(['#ff3b3b','#ffd23f','#3bff8a','#2ef2ff'][i%4]),Math.cos(a)*r,2.4+i*.45,Math.sin(a)*r)}sph(.5,new THREE.MeshBasicMaterial({color:'#ffd23f'}),0,11,0);
   autoBuild(5,{walls:['cabin','cabin2'],roof:'roofd',gable:'#f4f8fc',gableEnd:'#8a5a32',w:[6,8],d:[5,7]});
   scatter(6,3,(x,z)=>{for(const [a,b] of [[-1.2,-1],[1.2,-1],[-1.2,1],[1.2,1]])B(x+a,z+b,.2,.2,2.2,'stall');B(x,z,3,2.6,.2,'red',2.2);B(x,z-.6,2.4,.8,1,'stall')});
   scatter(14,2.4,(x,z)=>pine(x,z,R(.9,1.3),1));ringPos(50,38,90,(x,z)=>pine(x,z,R(1.2,2),1));
   const N=900,pos=new Float32Array(N*3);for(let i=0;i<N;i++){pos[i*3]=R(-35,35);pos[i*3+1]=R(0,25);pos[i*3+2]=R(-35,35)}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({color:'#ffffff',size:.12,transparent:true,opacity:.9}));mapGroup.add(pts);
   mapUpdate=dt=>{const a=g.attributes.position.array;for(let i=0;i<N;i++){a[i*3+1]-=dt*2;if(a[i*3+1]<0)a[i*3+1]=25}g.attributes.position.needsUpdate=true;pts.position.set(camera.position.x,0,camera.position.z)}}},
 {name:'Arcade',desc:'Closed · neon games hall with prize shop, snack bar, VR zone',size:28,wallH:5,indoor:1,night:1,sky:['#05061a','#2c2163'],fog:['#1b1840',30,90],sun:['#9fb2ff',.15],hemi:['#9f8cff','#20182f',.6],floor:['#20243f','asphalt'],mini:'#15173acc',
  pal:{wall:['#2b2f45','metal'],cab:['#3a3f6a','metal'],dark:['#1d1b2e','metal'],pink:['#ff3fa4','neon'],cyan:['#2ef2ff','neon']},
  build(B){ceiling(5,'#14142a');
   for(const z of [-8,8])for(let x=-16;x<=16;x+=3.2){if(Math.abs(x)<4)continue;B(x,z,1,.9,2.1,'cab');box(.7,.5,.05,basic(['#ff3fa4','#2ef2ff','#c6ff3d','#ffd23f'][Math.abs(Math.round(x+z))%4]),x,1.5,z+(z<0?.47:-.47))}
   const neonC=['#ff3fa4','#2ef2ff','#c6ff3d','#ffd23f','#9b8cff'];
   /* four enterable rooms in the corners */
   const rooms=[[-17,-21,'s','e','#ff3fa4','PRIZES'],[17,-21,'s','w','#2ef2ff','SNACKS'],[-17,21,'n','e','#c6ff3d','VR ZONE'],[17,21,'n','w','#ffd23f','PARTY']];
   for(const [x,z,d1,d2,c,nm] of rooms){
     building(x,z,12,8,3.4,{wall:'wall',roof:'dark',floor:'#2a2440',floorS:'marble',doors:[[d1,0,2.4],[d2,0,1.8]],wins:[[d1,-4,1.6],[d1,4,1.6]],light:c,li:.8});
     const fz=d1==='s'?z+4.05:z-4.05;box(12,.15,.08,basic(c),x,3.25,fz);box(12,.15,.08,basic(c),x,.12,fz);
     const lb=label(nm);lb.position.set(x,4.15,fz+(d1==='s'?.1:-.1));lb.scale.multiplyScalar(1.4);mapGroup.add(lb)}
   /* prize shop: counter and shelves full of prizes */
   B(-17,-20,7,1,1.1,'cab');box(7.1,.08,1.1,basic('#ff3fa4'),-17,1.12,-20);
   for(let i=0;i<9;i++){B(-21.5+i*1.1,-24.4,.9,.7,1.6+(i%2)*.4,'dark');box(.5,.5,.5,lam(neonC[i%5]),-21.5+i*1.1,2.3+(i%2)*.4,-24.4)}
   /* snack bar: counter, stools and tables */
   B(17,-23.5,8,1.2,1.1,'cab');for(let i=0;i<4;i++){cyl(.3,.75,'#ff5a5f',13.5+i*2.4,.38,-22.2)}
   for(const [x,z] of [[13.5,-19],[20.5,-19]]){B(x,z,1.6,1.6,.85,'dark');for(const a of [-1,1])cyl(.28,.5,'#2ef2ff',x+a*1.3,.25,z)}
   /* VR zone: pods */
   for(const [x,z] of [[-20.5,22],[-17,23.5],[-13.5,22]]){B(x,z,1.8,1.8,.3,'dark');cyl(.15,2,'#3a3f6a',x,1.3,z);const r=new THREE.Mesh(new THREE.TorusGeometry(.9,.06,6,20),basic('#c6ff3d'));r.rotation.x=Math.PI/2;r.position.set(x,1.4,z);mapGroup.add(r)}
   /* party room: table with presents */
   B(17,21.5,6,2,.9,'cab');for(let i=0;i<4;i++)box(.6,.5,.6,lam(neonC[i]),14.8+i*1.5,1.15,21.5);for(const a of [-1,1])B(17+a*4.3,24.5,1.2,1.2,1.2,'dark');
   /* photo booths and ticket booths on the sides */
   for(const [x,z,dd,c] of [[-24.5,-11,'e','#9b8cff'],[24.5,11,'w','#ff3fa4']]){building(x,z,4,4,3,{wall:'cab',roof:'dark',floorS:'marble',floor:'#2a2440',doors:[[dd,0,1.6]],light:null});box(.08,2.4,3.6,basic(c),x+(dd==='e'?2.05:-2.05),1.6,z)}
   for(const [x,z] of [[-24.5,11],[24.5,-11]]){B(x,z,3,3,1.1,'cab');for(const a of [-1,1])B(x+a*1.3,z,.3,3,2.6,'dark',1.1);B(x,z,3.2,3.2,.2,'dark',3.7);box(3.1,.12,.12,basic('#2ef2ff'),x,3.6,z+1.55)}
   /* bumper-car rink in the middle aisle */
   for(const s of [-1,1]){B(s*8.6,0,.3,6,.6,'dark');box(.32,.08,6,basic('#ff3fa4'),s*8.6,.62,0)}
   for(const [x,z,c] of [[-5.6,-2.2,'#ff3fa4'],[5.6,2.2,'#2ef2ff']])car(x,z,true,c);
   for(const [x,z] of [[-24,0],[24,0],[0,-24],[0,24],[-5,-24],[5,24]]){B(x,z,2,2,2.4,'dark');box(1.8,1.2,1.8,new THREE.MeshLambertMaterial({color:'#cfefff',transparent:true,opacity:.3}),x,1.9,z)}
   B(0,0,8,2,1.1,'cab');B(0,0,8.2,.15,.15,'pink',1.1);
   for(const s of [-1,1]){box(56,.12,.12,basic('#ff3fa4'),0,4.9,s*27.9);box(.12,.12,56,basic('#2ef2ff'),s*27.9,4.9,0)}
   for(const [x,z,c] of [[-14,-13,'#ff3fa4'],[14,-13,'#2ef2ff'],[-14,13,'#c6ff3d'],[14,13,'#ffd23f'],[0,0,'#9b8cff']])light(x,4.3,z,c,1.2,18)}},
 {name:'Lighthouse Isle',desc:'Medium · climb the lighthouse, fisher huts',size:32,sky:['#3f9cf5','#e0f4ff'],fog:['#d0ecf8',50,170],sun:['#fff3d6',1],hemi:['#ffffff','#6f8a5a',.65],floor:['#8ac45a','grass'],mini:'#3f6d3acc',
  pal:{wall:['#a8aeb6','brick'],tower:['#f4f1ea','block'],stripe:['#c2223b','block'],hut:['#8a6a4a','plank'],roofd:['#3c5a8a','roof'],rock:['#8d8a85','block'],wood:['#9a6a3a','plank']},
  build(B){B(0,0,6,6,8,'tower');for(const y of [1.5,4.5,7])box(6.05,.8,6.05,lam('#c2223b'),0,y,0);
   for(let k=1;k<=8;k++)B(-3.6+.8*k-.4,4.2,.8,2.4,.5*k,'wood');B(4.1,4.2,2.6,2.4,4,'wood');for(let k=1;k<=8;k++)B(4.2,3-.8*k+.4,2.4,.8,.5*k,'wood',4);
   B(0,0,3,3,2,'__x',8,'#cfefff');box(1.2,1.2,1.2,basic('#fff3a0'),0,9,0);cone(2.4,1.6,'#c2223b',0,10.8,0,8);light(0,9,0,'#fff3a0',1.5,30);
   for(const [a,b,w,d] of [[0,-3.05,6.2,.1],[-3.05,0,.1,6.2]])B(a,b,w,d,.9,'wood',8);
   autoBuild(3,{walls:['hut'],roof:'roofd',gable:'#3c5a8a',gableEnd:'#8a6a4a',w:[5,7],d:[4,6]});coverGen(10,['rock'],{hmax:2.2});
   const wt=tex('#2f9bd8','water');wt.repeat.set(80,80);const w=new THREE.Mesh(new THREE.PlaneGeometry(700,700),new THREE.MeshLambertMaterial({map:wt}));w.rotation.x=-Math.PI/2;w.position.y=-.5;mapGroup.add(w);
   for(const [x,z] of [[44,10],[-40,-30]]){box(4,1.2,1.6,lam('#8a5a32'),x,0,z)}ringPos(30,33,42,(x,z)=>{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(R(1.5,3)),lam('#8d8a85'));m.position.set(x,0,z);mapGroup.add(m)});mapUpdate=dt=>{wt.offset.x+=dt*.02};clouds(10)}},
 {name:'Military Base',desc:'Medium · barracks, watchtowers and tanks',size:36,sky:['#7d9bb8','#dbe5ee'],fog:['#c9d3c0',50,160],sun:['#fff1dc',.9],hemi:['#ffffff','#6b7a4a',.7],floor:['#a89a6a','sand'],mini:'#4a4a2acc',
  pal:{wall:['#6b7a4a','metal'],olive:['#5a6b3a','metal'],roofm:['#4a5530','metal'],bag:['#9b8b6a','block'],wood:['#8a6a4a','plank'],tank:['#4b5320','metal']},
  build(B){autoBuild(4,{walls:['olive'],roof:'roofm',floorS:'concrete',floor:'#7d8288',w:[8,11],d:[5,7]});
   for(const [x,z] of [[-28,-28],[28,-28],[-28,28],[28,28]]){const sx=x<0?1:-1;for(const [a,b] of [[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]])B(x+a,z+b,.3,.3,4,'wood');B(x,z,3.2,3.2,.3,'wood',4);
     for(let k=1;k<=8;k++)B(x+sx*(1.6+(8-k)*.8+.4),z,.8,1.4,.5*k,'wood');for(const s of [-1,1]){B(x,z+s*1.55,3.2,.1,.9,'wood',4.3)}}
   for(const [x,z,r] of [[-8,10,0],[12,-6,1]]){B(x,z,r?2.6:5,r?5:2.6,1.6,'tank');box(2.4,1,2.4,lam('#4b5320'),x,2.1,z);box(r?.25:3,.25,r?3:.25,lam('#3a3f2a'),x+(r?0:1.8),2.2,z+(r?1.8:0))}
   const hp=new THREE.Mesh(new THREE.CircleGeometry(5,24),lam('#5a5f6b'));hp.rotation.x=-Math.PI/2;hp.position.set(0,.02,-22);mapGroup.add(hp);box(.6,.03,4,basic('#f4f4f4'),-1.2,.04,-22);box(.6,.03,4,basic('#f4f4f4'),1.2,.04,-22);box(2.4,.03,.6,basic('#f4f4f4'),0,.04,-22);
   coverGen(8,['bag','olive'],{hmax:1.5,max:3});ringPos(40,40,90,(x,z)=>pine(x,z,R(1,1.6)));clouds(8)}},
 {name:'Crystal Cave',desc:'Closed · glowing crystals underground',size:30,wallH:9,indoor:1,night:1,sky:['#05061a','#1a1830'],fog:['#14122a',20,80],sun:['#9f8cff',.12],hemi:['#7f8cff','#1a1420',.55],floor:['#3a3440','concrete'],mini:'#1a1430cc',
  pal:{wall:['#3a3440','block'],rock:['#4a4050','block'],dark:['#2a2430','block'],rail:['#6b5a4a','plank']},
  build(B){ceiling(9,'#2a2430');const cc=['#7cf2ff','#ff7ac8','#9b8cff','#c6ff3d'];
   scatter(26,2.4,(x,z,i)=>{const c=cc[i%4],h=R(1.6,4);hide(B(x,z,1.2,1.2,h*.8,'__x',0,c));for(let k=0;k<3;k++){const m=new THREE.Mesh(new THREE.ConeGeometry(R(.3,.6),h*R(.6,1),5),basic(c));m.position.set(x+R(-.4,.4),h*.4,z+R(-.4,.4));m.rotation.z=R(-.4,.4);mapGroup.add(m)}});
   scatter(8,3,(x,z)=>{B(x,z,R(2,3),R(2,3),9,'rock')});coverGen(10,['rock','dark'],{hmax:2.4});
   for(let x=-26;x<=26;x+=1.4)box(.2,.06,1.4,lam('#6b5a4a'),x,.03,-12);box(54,.06,.1,lam('#9aa4b1'),0,.07,-12.5);box(54,.06,.1,lam('#9aa4b1'),0,.07,-11.5);
   for(const x of [-14,6])B(x,-12,2.4,1.4,1.2,'rail');
   scatter(7,4,(x,z,i)=>light(x,3,z,cc[i%4],1.2,16));for(let i=0;i<20;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(R(.4,.9),R(1.5,3),5),lam('#3a3440'));m.rotation.x=Math.PI;m.position.set(R(-28,28),8,R(-28,28));mapGroup.add(m)}}},
 {name:'Amusement Park',desc:'Large · ferris wheel, carousel and stalls',size:38,bots:9,sky:['#4aa8ff','#ffe8f6'],fog:['#f0e8f6',60,180],sun:['#fff3d6',1],hemi:['#ffffff','#7cad55',.7],floor:['#a9adb3','concrete'],mini:'#5a4a6acc',
  pal:{wall:['#e9e0cf','block'],stall:['#ff9ad5','plank'],stall2:['#7cf2ff','plank'],roofs:['#e2453c','roof'],white:['#f4f1ea','block'],red:['#e2453c','block'],blue:['#3c7dd9','block']},
  build(B){B(-16,-16,3,3,2,'white');const fw=new THREE.Group();fw.position.set(-16,13,-16);mapGroup.add(fw);
   const wm=lam('#e2453c');{const t=new THREE.Mesh(new THREE.TorusGeometry(10,.35,8,40),wm);fw.add(t)}for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const sp=new THREE.Mesh(new THREE.BoxGeometry(.2,10,.2),lam('#f4f1ea'));sp.rotation.z=a;sp.position.set(Math.cos(a+Math.PI/2)*5,Math.sin(a+Math.PI/2)*5,0);fw.add(sp);
     const cab=new THREE.Mesh(new THREE.BoxGeometry(1.6,1.4,1.6),lam(['#ffd23f','#2ec4b6','#9b8cff','#ff9f43'][i%4]));cab.position.set(Math.cos(a)*10,Math.sin(a)*10-1,0);fw.add(cab)}
   for(const s of [-1,1]){const l=box(.4,14,.4,lam('#f4f1ea'),-16+s*3,6.5,-16);l.rotation.z=s*.2}
   B(14,14,10,10,.6,'white');for(let i=0;i<8;i++){const a=i/8*Math.PI*2;B(14+Math.cos(a)*3.6,14+Math.sin(a)*3.6,.2,.2,3.4,'__x',.6,'#e0b13a');box(.5,.7,1.2,lam(['#f4f1ea','#ff9ad5','#7cf2ff'][i%3]),14+Math.cos(a)*3.6,1.8,14+Math.sin(a)*3.6)}
   B(14,14,1.2,1.2,3.4,'red',.6);cone(6,2.4,'#e2453c',14,5.2,14,16);
   autoBuild(6,{walls:['stall','stall2'],roof:'roofs',gable:'#e2453c',gableEnd:'#ffffff',w:[4,6],d:[4,5],avoid:[[-28,-4,-28,-4],[6,22,6,22]]});
   scatter(12,2.4,(x,z)=>tree(x,z,R(.9,1.3)));
   for(let i=0;i<10;i++){const x=R(-30,30),z=R(-30,30);box(.02,3,.02,lam('#ffffff'),x,4.5,z);sph(.45,['#ff3b3b','#ffd23f','#3c7dd9','#ff9ad5'][i%4],x,6.3,z)}
   mapUpdate=dt=>{fw.rotation.z+=dt*.12};clouds(10)}},
 {name:'Library',desc:'Closed · bookshelf maze and balconies',size:30,wallH:9,indoor:1,levels:1,sky:['#3f9cf5','#d8f1ff'],fog:['#e8dcc6',50,140],sun:['#fff6e8',.25],hemi:['#fff0d8','#6b4a2a',.9],floor:['#8a5a32','plank'],mini:'#4a3a2acc',
  pal:{wall:['#c9b08a','plank'],shelf:['#5a3a22','books'],wood:['#6b4a2a','plank'],bal:['#8a6a4a','plank'],rail:['#b8892e','metal']},
  build(B){ceiling(9,'#d9c7a8');
   for(let x=-18;x<=18;x+=6)for(const z of [-12,-2,8]){if(Math.random()<.2)continue;B(x,z,1,6,3.2,'shelf')}
   B(-25,0,10,60,.3,'bal',3.7);B(5,25,50,10,.3,'bal',3.7);B(-20.1,-4,.2,38,1,'rail',4);B(0,20.1,40,.2,1,'rail',4);
   for(let k=1;k<=8;k++)B(-20+(8-k)*.8+.4,-26,.8,2.4,.5*k,'wood');
   for(let k=1;k<=8;k++)B(24,20-(8-k)*.8-.4,2.4,.8,.5*k,'wood');
   for(const z of [-24,-12,0,12])B(-28.5,z,1,5,3.2,'shelf',4);for(const x of [-10,0,10])B(x,28.5,5,1,3.2,'shelf',4);
   for(const [x,z] of [[-8,18],[8,18],[14,-20],[-2,-20]])B(x,z,3,1.6,.8,'wood');B(18,0,1.4,1.4,1,'wood');sph(.9,'#3c7dd9',18,2,0);
   light(0,8,0,'#ffe9c4',1.3,40);light(-24,7.5,-10,'#ffd9a0',.9,22);light(10,7.5,24,'#ffd9a0',.9,22)}},
 {name:'Train Yard',desc:'Large · boxcars to enter, locomotive, signals',size:38,bots:9,sky:['#7d9bb8','#dbe5ee'],fog:['#c9d3dc',50,170],sun:['#fff1dc',.9],hemi:['#ffffff','#7d8790',.7],floor:['#8a8580','concrete'],mini:'#3d4450cc',
  pal:{wall:['#7b848f','concrete'],car1:['#8b2f2f','container'],car2:['#2f5d8b','container'],car3:['#5a6b3a','container'],roofm:['#4a4f5b','metal'],loco:['#2b2d3a','metal'],yel:['#ffd23f','metal']},
  build(B){for(const z of [-21,-7,7,21]){for(let x=-36;x<=36;x+=1.2)box(.25,.08,2.6,lam('#5a4a3a'),x,.04,z);box(76,.1,.12,lam('#9aa4b1'),0,.1,z-.75);box(76,.1,.12,lam('#9aa4b1'),0,.1,z+.75)}
   const cars=[[-20,-21,'car1'],[6,-21,'car2'],[-10,-7,'car3'],[16,-7,'car1'],[-22,7,'car2'],[2,7,'car3'],[-6,21,'car1'],[20,21,'car2']];
   cars.forEach(([x,z,k],i)=>building(x,z,14,3.2,3.2,{wall:k,roof:'roofm',floorS:'plank',floor:'#8a6a4a',doors:[['n',i%2?-3:3,2.4],['s',i%2?3:-3,2.4]],light:null}));
   B(28,-21,10,3,3.4,'loco');B(31,-21,3,3.2,4.4,'loco');box(.8,2,.8,lam('#1d1b2e'),25,4.4,-21);box(10.2,.3,3.2,lam('#ffd23f'),28,.5,-21);
   for(const [x,z] of [[-30,-14],[30,0],[-30,14]]){B(x,z,.3,.3,4,'loco');box(.6,1.2,.4,lam('#1d1b2e'),x,4.4,z);box(.2,.2,.42,basic('#ff3b3b'),x,4.7,z);box(.2,.2,.42,basic('#3fe36a'),x,4.2,z)}
   coverGen(8,['car1','car2','car3'],{hmax:2.6,max:3,avoid:[[-40,40,-23,-19],[-40,40,-9,-5],[-40,40,5,9],[-40,40,19,23]]});skyline(20,44,120);clouds(8)}},
 {name:'Sky Islands',desc:'Void · floating islands and bridges',size:30,void:1,killY:-14,sky:['#4f9be6','#f0f8ff'],fog:['#e3f1fb',70,300],sun:['#fff3d6',1],hemi:['#ffffff','#6f9a5a',.75],floor:['#67c04c','grass'],mini:'#2f6d2acc',
  pal:{wall:['#8a6a4a','block'],grass:['#67c04c','grass'],dirt:['#8a6a4a','block'],plank:['#b07a48','plank']},
  build(B){const isl=[[0,0,14,14,0],[-18,-2,10,10,.5],[18,2,10,12,0],[-2,-20,12,8,-.5],[2,20,10,8,.5],[-20,18,8,8,1],[20,-18,8,8,-.5]];
   for(const [x,z,w,d,t] of isl){B(x,z,w,d,1.2,'grass',t-1.2);const c=new THREE.Mesh(new THREE.ConeGeometry(Math.min(w,d)*.6,Math.min(w,d)*.9,7),lam('#8a6a4a'));c.rotation.x=Math.PI;c.position.set(x,t-1.2-Math.min(w,d)*.45,z);mapGroup.add(c);
     box(.6,14,.6,new THREE.MeshLambertMaterial({color:'#9fd8ff',transparent:true,opacity:.6}),x+w/2-.4,t-7,z)}
   for(const [x,z,y] of [[-19,-2,.5],[19,5,0],[3,22,.5]]){building(x,z,5,4,2.6,{y,wall:'wall',roof:'plank',floorS:'plank',doors:[['n',0,1.6],['s',0,1.6]],wins:[['e',0,1.2],['w',0,1.2]],light:null});B(x+1.6,z-1,1,1,.9,'__x',y,'#b07a48|plank')}
   const pk=(x,z,w,d,y)=>B(x,z,w,d,.25,'plank',y-.25);pk(-10,-2,6,1.6,.25);pk(10,2,6,1.6,0);pk(-2,-11.5,1.6,9,-.25);pk(2,11.5,1.6,9,.25);pk(-9.5,18,13,1.6,.75);pk(20,-9,1.6,10,-.25);
   for(const [x,z,w,d,t] of isl){const n=Math.max(1,Math.round(w*d/40));for(let i=0;i<n;i++){const px=x+R(-w/2+1.5,w/2-1.5),pz=z+R(-d/2+1.5,d/2-1.5);if(hitS(px,t+.02,pz,1.5,2))continue;
     B(px,pz,.6,.6,2.6,'__x',t,'#7a5232');box(3,2.2,3,lam('#3fa34d'),px,t+3.4,pz).castShadow=true}
     B(x-w/2+1.2,z-d/2+1.2,1.1,1.1,1.1,'__x',t,'#b07a48|plank')}
   const cm=lam('#ffffff');for(let i=0;i<24;i++){const g=new THREE.Group();for(let j=0;j<4;j++)box(R(5,10),R(1.5,3),R(4,7),cm,j*3.5-5,R(-.6,.6),R(-1.5,1.5),g);g.position.set(R(-120,120),R(-40,-15),R(-120,120));mapGroup.add(g)}clouds(10)}},
 {name:'Aim Range',hidden:1,size:20,bots:0,indoor:1,wallH:8,sky:['#3f9cf5','#d8f1ff'],fog:['#dfe6ee',70,160],sun:['#ffffff',.55],hemi:['#ffffff','#9aa4b1',.95],floor:['#c9d0d8','concrete'],mini:'#3d4450cc',
  pal:{wall:['#9aa4b1','concrete'],stripe:['#ffd23f','metal'],dark:['#3a3f4b','metal'],wood:['#b07a48','plank']},
  build(B){ceiling(8,'#eef2f6');B(-4.5,11.5,9,.6,1.1,'wood');B(6.5,11.5,5,.6,1.1,'wood');
   B(-8,-8,3,1,1.5,'dark');B(7,-12,3,1,2,'dark');B(0,-16,4,1,1,'dark');B(-13,-14,1,4,2.4,'dark');B(13,-5,1,3,1.2,'dark');
   for(const x of [-15,-9,-3,3,9,15])box(.12,.02,30,basic('#ffd23f'),x,.03,-5);box(32,.02,.2,basic('#ffd23f'),0,.03,10.5);
   for(let i=0;i<5;i++)box(3,.4,.1,basic('#ffd23f'),-12+i*6,7,-19.9);
   light(0,7,-8,'#ffffff',1.2,40);light(0,7,12,'#ffffff',.8,20);
  }}
];
const BX={"Sunny Meadow": {"w": ["log", "wood"], "r": "roofr", "g": "#c0504d", "ge": "#b07a48"}, "Desert Ruins": {"w": ["adobe", "light"], "r": "dark"}, "Ice Base": {"w": ["white"], "r": "wall"}, "Neon District": {"w": ["bld", "dark"], "r": "wall", "h": 4}, "Docks": {"w": ["wh", "off"], "r": "whr", "av": [[-50, 50, 30, 50]]}, "Museum": {"w": ["white", "wood"], "r": "stone", "n": 3}, "Suburbs": {"w": ["h1", "h2", "h3", "h4"], "r": "r2", "g": "#4a5a8a", "ge": "#f4efe6", "av": [[-6, 6, -40, 40], [-40, 40, -6, 6]]}, "Big Crossroads": {"w": ["shop1", "shop2", "shop3", "brick"], "r": "roofd", "m": 2, "av": [[-9.5, 9.5, -70, 70], [-70, 70, -9.5, 9.5]]}, "Construction": {"w": ["toilet"], "r": "scaf", "void": 1}, "Grand Hotel": {"w": ["wall"], "r": "wood", "n": 3, "h": 2.8, "ym": 3.5}, "Autumn Forest": {"w": ["log"], "r": "roofr", "g": "#a0522d", "ge": "#8a5a32"}, "Volcano": {"w": ["obs"], "r": "rock"}, "Beach Resort": {"w": ["bamboo"], "r": "thatch", "g": "#b8892e", "ge": "#d9b36c"}, "Farm": {"w": ["house", "barn"], "r": "roofd", "g": "#7a3a2a", "ge": "#f2e4c9"}, "Graveyard": {"w": ["stone"], "r": "dark"}, "Castle": {"w": ["wall", "stone"], "r": "roofb", "g": "#3c5a8a", "ge": "#a8aeb6"}, "Zen Garden": {"w": ["wall", "red"], "r": "dark", "g": "#2b2d3a", "ge": "#e9e0cf"}, "Swamp": {"w": ["shack"], "r": "tin"}, "Mars Base": {"w": ["mod"], "r": "roofm"}, "Moon Outpost": {"w": ["mod"], "r": "roofm"}, "Candy Land": {"w": ["c2", "c3", "c4"], "r": "choc", "g": "#ff5ab4", "ge": "#ffffff"}, "Toy Room": {"w": ["red", "blue", "yel", "grn"], "r": "white", "n": 3}, "Office Floor": {"w": ["glass", "wall"], "r": "part", "n": 2, "h": 3}, "Pirate Cove": {"w": ["tav", "wall"], "r": "roofd", "g": "#4a3a3a", "ge": "#9a6a3a"}, "Canyon": {"w": ["wood"], "r": "rock", "av": [[-20, 20, -16, 20]]}, "Jungle Temple": {"w": ["moss", "temple"], "r": "dark"}, "Ski Resort": {"w": ["lodge"], "r": "roofd", "g": "#3a3f4b", "ge": "#8a5a32"}, "Factory": {"w": ["fac", "wall"], "r": "roofm"}, "Rooftops": {"w": ["brick"], "r": "roof", "void": 1}, "Desert Oasis": {"w": ["tent"], "r": "tentr", "g": "#c2431c", "ge": "#e9d3a8"}, "Winter Village": {"w": ["cabin", "cabin2"], "r": "roofd", "g": "#f4f8fc", "ge": "#8a5a32"}, "Arcade": {"w": ["cab", "dark"], "r": "wall", "n": 2, "h": 3}, "Lighthouse Isle": {"w": ["hut"], "r": "roofd", "g": "#3c5a8a", "ge": "#8a6a4a"}, "Military Base": {"w": ["olive"], "r": "roofm"}, "Crystal Cave": {"w": ["dark"], "r": "rock", "n": 2, "h": 3}, "Amusement Park": {"w": ["stall", "stall2"], "r": "roofs", "g": "#e2453c", "ge": "#ffffff", "av": [[-28, -4, -28, -4], [6, 22, 6, 22]]}, "Library": {"w": ["wall"], "r": "bal", "n": 2, "h": 3}, "Train Yard": {"w": ["wall"], "r": "roofm", "av": [[-40, 40, -23, -19], [-40, 40, -9, -5], [-40, 40, 5, 9], [-40, 40, 19, 23]]}, "Sky Islands": {"w": ["wall"], "r": "plank", "void": 1}};
const XP={"Sunny Meadow": ["bush", "rock", "crate", "barrel", "bench", "fence", "well", "hay"], "Desert Ruins": ["rock", "barrel", "crate", "pot", "cactusS", "well"], "Ice Base": ["barrel", "crate", "sandbag", "snowman", "tires"], "Neon District": ["bin", "barrel", "crate", "cone", "vend", "ac"], "Docks": ["barrel", "crate", "pallet", "cone", "tires", "pipe"], "Museum": ["pot", "rope", "bench", "case"], "Suburbs": ["bush", "bin", "hydrant", "rock", "bench", "fence"], "Big Crossroads": ["bin", "lamp", "bench", "hydrant", "barrel", "cone", "bush", "vend"], "Grand Hotel": ["pot", "bench", "vend"], "Autumn Forest": ["bush", "rock", "log", "crate", "hay"], "Volcano": ["rock", "rock", "barrel"], "Beach Resort": ["umbrella", "rock", "barrel", "crate", "bench"], "Farm": ["hay", "fence", "barrel", "crate", "well"], "Graveyard": ["tomb", "tomb", "rock", "lantern"], "Castle": ["barrel", "crate", "hay", "well", "rock"], "Zen Garden": ["lantern", "rock", "bush", "bench"], "Swamp": ["log", "rock", "barrel", "bush"], "Mars Base": ["barrel", "crate", "rock", "crater"], "Moon Outpost": ["crater", "rock", "barrel", "crate"], "Candy Land": ["lolli", "gum", "block"], "Toy Room": ["block", "block", "gum"], "Subway Station": ["bin", "bench", "vend"], "Office Floor": ["pot", "vend", "bin", "crate"], "Pirate Cove": ["barrel", "crate", "rock"], "Canyon": ["cactusS", "rock", "barrel"], "Jungle Temple": ["bush", "rock", "log", "pot"], "Ski Resort": ["snowman", "crate", "barrel", "bench"], "Factory": ["pipe", "barrel", "pallet", "crate", "tires"], "Desert Oasis": ["rock", "barrel", "crate", "pot", "cactusS"], "Winter Village": ["snowman", "crate", "barrel", "bench", "lamp"], "Arcade": ["vend", "bin", "block"], "Lighthouse Isle": ["rock", "barrel", "crate", "log"], "Military Base": ["sandbag", "barrel", "crate", "tires"], "Crystal Cave": ["rock", "rock", "crate"], "Amusement Park": ["bench", "bin", "lamp", "vend", "bush"], "Library": ["pot", "crate"], "Train Yard": ["crate", "barrel", "pallet", "tires"]};
let mapGroup=null,solids=[],walls=[],mapIdx=0,mapUpdate=null,miniBg=null,voidMap=false;
let mapSeed=null;
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function loadMap(i){const mr=Math.random;if(mapSeed!=null)Math.random=mulberry(mapSeed*7919+i);try{loadMap0(i)}finally{Math.random=mr}}
function loadMap0(i){
  if(mapGroup){scene.remove(mapGroup);mapGroup.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(o.material.map)o.material.map.dispose();o.material.dispose()}})}
  for(const d of decals){d.visible=false}
  mapGroup=new THREE.Group();scene.add(mapGroup);solids=[];mapIdx=i;mapUpdate=null;hazards=[];buildCache={};lightN=0;
  const M=MAPS[i];S=M.size||30;noClimb=!!(M.indoor||M.void||M.levels);
  skyMat.uniforms.top.value.set(M.sky[0]);skyMat.uniforms.bot.value.set(M.sky[1]);
  scene.fog.color.set(M.fog[0]);scene.fog.near=M.fog[1];scene.fog.far=M.fog[2];
  sun.color.set(M.sun[0]);sun.intensity=M.sun[1];hemi.color.set(M.hemi[0]);hemi.groundColor.set(M.hemi[1]);hemi.intensity=M.hemi[2];
  amb.intensity=M.night?.1:M.indoor?.3:.15;
  voidMap=!!M.void;grav=M.grav||25;shadowMode='';shadowFrame();
  const ft=tex(M.floor[0],M.floor[1]);ft.repeat.set(S+1,S+1);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(2*S+2,2*S+2),new THREE.MeshLambertMaterial({map:ft}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;if(!voidMap)mapGroup.add(floor);
  const out=new THREE.Mesh(new THREE.PlaneGeometry(600,600),lam(M.floor[0]));out.rotation.x=-Math.PI/2;out.position.y=-.02;if(M.openSouth)out.position.z=-254;if(!voidMap)mapGroup.add(out);
  walls=voidMap?[]:[floor];
  B=(x,z,w,d,h,k,y0,col)=>{y0=y0||0;let mat;
    let rx=1,ry=1;
    if(k&&k.startsWith('__')){const [cc,st]=col.split('|');if(st){rx=Math.max(1,Math.round(Math.max(w,d)));ry=Math.max(1,Math.round(h));mat=texMat(cc,st)}else mat=lam(cc)}
    else{const [c,st]=M.pal[k];if(st==='neon')mat=basic(c);else{rx=Math.max(1,Math.round(Math.max(w,d)/2));ry=Math.max(1,Math.round(h/2));mat=texMat(c,st)}}
    const geo=new THREE.BoxGeometry(w,h,d);if(rx!==1||ry!==1)uvScale(geo,rx,ry);
    const m=new THREE.Mesh(geo,mat);m.position.set(x,y0+h/2,z);m.castShadow=true;m.receiveShadow=true;mapGroup.add(m);walls.push(m);
    solids.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,y0,y1:y0+h});return m};
  const wh=M.wallH||5,L=2*S+2;
  if(!voidMap){B(0,-S-.5,L,1,wh,'wall');B(-S-.5,0,1,L,wh,'wall');B(S+.5,0,1,L,wh,'wall');if(!M.openSouth)B(0,S+.5,L,1,wh,'wall')}
  M.build(B);
  {const bx=BX[M.name];if(bx){
    if(bx.void){const fl=solids.filter(q=>q.x1-q.x0>=9&&q.z1-q.z0>=9&&q.y1<=20&&q.y1>=-1);let k=0,t=0;
      while(k<3&&t++<200){const q=fl[Math.random()*fl.length|0];if(!q)break;const w=5,d=4,x=R(q.x0+w/2+1.8,q.x1-w/2-1.8),z=R(q.z0+d/2+1.8,q.z1-d/2-1.8),y=q.y1;
        if(solids.some(o=>o!==q&&x+w/2+1.3>o.x0&&x-w/2-1.3<o.x1&&z+d/2+1.3>o.z0&&z-d/2-1.3<o.z1&&o.y1>y+.05&&o.y0<y+3.5))continue;
        building(x,z,w,d,2.6,{y,wall:bx.w[0],roof:bx.r,floorS:'plank',doors:[['n',0,1.6],['s',0,1.6]],wins:[['e',0,1.2],['w',0,1.2]],light:null});B(x+1.6,z-1,1,1,.9,'__x',y,'#b07a48|plank');k++}}
    else{const want=bx.n||(S<=30?3:S<=36?4:S<=45?5:7),base={walls:bx.w,roof:bx.r,gable:bx.g,gableEnd:bx.ge,h:bx.h||3.2,avoid:bx.av,ym:bx.ym};
      const got=autoBuild(want,Object.assign({},base,{m:bx.m,w:S>=45?[6,9]:[5,8],d:[4,6]}));if(got<want)autoBuild(want-got,Object.assign({},base,{m:1.9,w:[4,6],d:[4,5]}))}}}
  if(!M.void&&!M.hidden&&XP[M.name])sprinkle(Math.round(S*S/45),XP[M.name]);
  if(M.void){const fl=solids.filter(q=>q.x1-q.x0>=5&&q.z1-q.z0>=5&&q.y1<=20&&q.y1>=-1);let k=0,t=0;
    while(k<16&&t++<300){const q=fl[Math.random()*fl.length|0];if(!q)break;const x=R(q.x0+1.6,q.x1-1.6),z=R(q.z0+1.6,q.z1-1.6),y=q.y1;if(hitS(x,y+.02,z,1.3,2))continue;
      const r=Math.random();if(r<.35)B(x,z,1.1,1.1,1.1,'__x',y,'#b07a48|plank');else if(r<.6)B(x,z,1.4,1,1,'__x',y,'#c9ccd2');else if(r<.8)B(x,z,.8,.8,1.1,'__x',y,['#d64545','#3c7dd9','#e0a526'][Math.random()*3|0]);else B(x,z,2.2,.9,.9,'__x',y,'#9b8b6a');k++}}
  placePads(M);buildCache=null;mergeStatic();
  const c=document.createElement('canvas');c.width=c.height=140;const g=c.getContext('2d'),s=140/L;
  g.fillStyle=M.mini;g.fillRect(0,0,140,140);g.fillStyle='#ffffff66';
  const multi=M.void||M.levels;for(const q of solids)if(multi?q.y1>-1&&(q.x1-q.x0)*(q.z1-q.z0)>1:q.y0<2.5){if(multi)g.fillStyle=`rgba(255,255,255,${Math.min(.8,.3+q.y1/20).toFixed(2)})`;g.fillRect((q.x0+S+1)*s,(q.z0+S+1)*s,Math.max(1,(q.x1-q.x0)*s),Math.max(1,(q.z1-q.z0)*s))}g.fillStyle='#7cff8a';for(const q of pads){g.beginPath();g.arc((q.x+S+1)*s,(q.z+S+1)*s,3,0,7);g.fill()}miniBg=c;
  setBots(M.bots??7);for(const b of bots)spawn(b);
}

/* ================= physics ================= */
function hitS(x,y,z,r,h){for(const s of solids)if(x+r>s.x0&&x-r<s.x1&&z+r>s.z0&&z-r<s.z1&&y+h>s.y0&&y<s.y1)return s;return null}
function hitAll(x,y,z,r,h){const o=[];for(const s of solids)if(x+r>s.x0&&x-r<s.x1&&z+r>s.z0&&z-r<s.z1&&y+h>s.y0&&y<s.y1)o.push(s);return o}
function unstick(e){const r=.4,h=1.8,P=e.p;
  for(let it=0;it<6;it++){const s=hitS(P.x,P.y,P.z,r,h);if(!s)return;
    if(s.y1-P.y<=.7&&!hitS(P.x,s.y1+.001,P.z,r,h)){P.y=s.y1+.001;e.v.y=Math.max(0,e.v.y);e.onG=true;continue}
    const c=[[s.x1-(P.x-r),'x',1],[(P.x+r)-s.x0,'x',-1],[s.z1-(P.z-r),'z',1],[(P.z+r)-s.z0,'z',-1]].sort((a,b)=>a[0]-b[0]);
    P[c[0][1]]+=c[0][2]*(c[0][0]+.002)}}
function move(e,dt){const r=.4,h=1.8,P=e.p;if(!isFinite(P.x+P.y+P.z)||!isFinite(e.v.x+e.v.y+e.v.z)){const q=randPt();P.x=q.x;P.y=q.y;P.z=q.z;e.v.x=e.v.y=e.v.z=0}unstick(e);
  for(const ax of ['x','z']){const d=e.v[ax]*dt;if(!d)continue;P[ax]+=d;
    const hs=hitAll(P.x,P.y,P.z,r,h);
    if(hs.length){const top=Math.max(...hs.map(q=>q.y1));if(e.onG&&top-P.y<=.6&&!hitS(P.x,top+.01,P.z,r,h))P.y=top+.001;else P[ax]-=d}}
  e.v.y-=grav*dt;P.y+=e.v.y*dt;e.onG=false;
  for(let it=0;it<3;it++){const hs=hitAll(P.x,P.y,P.z,r,h);if(!hs.length)break;
    if(e.v.y<=0){P.y=Math.max(...hs.map(q=>q.y1));e.onG=true}else P.y=Math.min(...hs.map(q=>q.y0))-h;e.v.y=0}
  if(!voidMap&&P.y<=0){P.y=0;e.v.y=0;e.onG=true}
}
const ray=new THREE.Raycaster();
const eye=e=>new V(e.p.x,e.p.y+1.6,e.p.z);
const WOBJ={userData:{},matrixWorld:new THREE.Matrix4()};
function rayWorld(o,d,far){let best=far,ax=-1;const dx=d.x||1e-9,dy=d.y||1e-9,dz=d.z||1e-9,ix=1/dx,iy=1/dy,iz=1/dz;
  if(!voidMap&&dy<0){const t=-o.y*iy;if(t>=0&&t<best){best=t;ax=1}}
  for(const s of solids){let tn=(s.x0-o.x)*ix,tf=(s.x1-o.x)*ix,a=0;if(tn>tf){const q=tn;tn=tf;tf=q}
    let u0=(s.y0-o.y)*iy,u1=(s.y1-o.y)*iy;if(u0>u1){const q=u0;u0=u1;u1=q}if(u0>tn){tn=u0;a=1}if(u1<tf)tf=u1;if(tn>tf)continue;
    let w0=(s.z0-o.z)*iz,w1=(s.z1-o.z)*iz;if(w0>w1){const q=w0;w0=w1;w1=q}if(w0>tn){tn=w0;a=2}if(w1<tf)tf=w1;
    if(tn>tf||tn<0||tn>=best)continue;best=tn;ax=a}
  if(ax<0)return null;const n=new V();if(ax===0)n.x=-Math.sign(dx);else if(ax===1)n.y=-Math.sign(dy);else n.z=-Math.sign(dz);
  return {distance:best,point:o.clone().addScaledVector(d,best),face:{normal:n},object:WOBJ}}
function castAll(o,d,far,filt){ray.set(o,d);ray.far=far;const objs=hitbox.filter(m=>m.userData.ent.alive&&(!filt||filt(m)));if(trainer)for(const t of trainer.tg)objs.push(t.m);
  const h1=ray.intersectObjects(objs,false)[0];return rayWorld(o,d,h1?h1.distance:far)||h1||null}
function clear(o,t){const d=t.clone().sub(o),L=d.length();if(L<.01)return true;return !rayWorld(o,d.normalize(),L)}
const los=(a,b)=>clear(eye(a),eye(b));

/* ================= audio ================= */
let ac=null,noiseBuf=null;
function sfx(f,d,type,v){if(!ac||v<.003)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type||'square';
  o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f*.25),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);
  o.connect(g).connect(master);o.start(t);o.stop(t+d)}
function noise(d,v,freq){if(!ac||v<.003)return;const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;
  f.type='lowpass';f.frequency.setValueAtTime(freq||2000,t);f.frequency.exponentialRampToValueAtTime(120,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);
  s.connect(f).connect(g).connect(master);s.start(t);s.stop(t+d)}
let master=null;
function initAudio(){if(ac)return;try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=LO.vol??.8;master.connect(ac.destination);noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){ac=null}}

/* ================= effects ================= */
const tracers=[],fx=[],pg=new THREE.BoxGeometry(.13,.13,.13),pm={},booms=[];
function tracer(a,b,col){const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),new THREE.LineBasicMaterial({color:col,transparent:true,fog:false}));scene.add(l);tracers.push({l,t:.07})}
function burst(pos,col,n,spd){spd=spd||3;const m=pm[col]||(pm[col]=new THREE.MeshLambertMaterial({color:col}));
  for(let i=0;i<n;i++){if(fx.length>260)break;const o=new THREE.Mesh(pg,m);o.position.copy(pos);scene.add(o);fx.push({o,v:new V(R(-spd,spd),R(1,spd*2),R(-spd,spd)),t:R(.4,.9)})}}
const decalM=new THREE.MeshBasicMaterial({color:'#15131f',transparent:true,opacity:.75,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4});
const decals=[];let decI=0;const decG=new THREE.PlaneGeometry(.16,.16);
for(let i=0;i<70;i++){const d=new THREE.Mesh(decG,decalM);d.visible=false;scene.add(d);decals.push(d)}
function decal(h){if(!h.face)return;const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);const d=decals[decI++%decals.length];
  d.position.copy(h.point).addScaledVector(n,.01);d.lookAt(h.point.clone().add(n));d.visible=true}
let shake=0;
function fxUpdate(dt){
  for(let i=tracers.length-1;i>=0;i--){const q=tracers[i];q.t-=dt;q.l.material.opacity=Math.max(0,q.t/.07);if(q.t<=0){scene.remove(q.l);q.l.geometry.dispose();q.l.material.dispose();tracers.splice(i,1)}}
  for(let i=fx.length-1;i>=0;i--){const q=fx[i];q.t-=dt;q.v.y-=16*dt;q.o.position.addScaledVector(q.v,dt);if(!voidMap&&q.o.position.y<.07){q.o.position.y=.07;q.v.set(q.v.x*.5,0,q.v.z*.5)}
    q.o.rotation.x+=dt*6;q.o.rotation.z+=dt*4;if(q.t<.2)q.o.scale.setScalar(Math.max(.01,q.t/.2));if(q.t<=0){scene.remove(q.o);fx.splice(i,1)}}
  for(let i=booms.length-1;i>=0;i--){const b=booms[i];b.t+=dt;const k=b.t/.4;b.m.scale.setScalar(.5+k*5);b.m.material.opacity=Math.max(0,.9-k);if(k>=1){scene.remove(b.m);b.m.material.dispose();booms.splice(i,1)}}
  expLight.intensity=Math.max(0,expLight.intensity-dt*20);muzLight.intensity=Math.max(0,muzLight.intensity-dt*40);
  shake=Math.max(0,shake-dt*2.5);
}

/* ================= weapons ================= */
const GUNS={
 aug:{name:'Augmented Rifle',slot:0,desc:'Bullpup rifle with a built-in scope. Accurate at any range.',dmg:22,rate:.095,mag:30,rel:1.9,spread:.01,zoom:45,auto:1,speed:1,len:.6,barrel:.16,mg:'rear',scope:1,col:'#5f6b5a',col2:'#2b2d3a',snd:460},
 sn:{name:'Sniper',slot:0,desc:'A headshot is one shot, one elimination. Right click to scope in.',dmg:100,rate:1.2,mag:5,rel:2.5,spread:.05,zoom:20,speed:.9,len:.7,barrel:.42,mg:'box',stock:1,scope:1,col:'#2f6d5a',col2:'#24232f',snd:300},
 smg:{name:'SMG',slot:0,desc:'Very fast and light. Best up close.',dmg:15,rate:.065,mag:35,rel:1.4,spread:.022,auto:1,speed:1.12,len:.42,barrel:.12,mg:'box',stock:1,col:'#2b2d3a',col2:'#4d96ff',snd:640},
 ak:{am:'metal',cm:'wood',name:'AK-47',slot:0,desc:'Hard hitting and reliable, with some kick.',dmg:26,rate:.11,mag:30,rel:1.8,spread:.016,auto:1,speed:1,len:.62,barrel:.22,mg:'curve',stock:1,col:'#3a3f4b',col2:'#9a6a3a',snd:420},
 uzi:{am:'metal',cm:'poly',name:'Uzi',slot:1,desc:'Tiny bullet hose. Sprays a lot.',dmg:12,rate:.06,mag:25,rel:1.3,spread:.032,auto:1,speed:1.05,len:.26,barrel:.05,mg:'box',col:'#2b2d3a',col2:'#6b6f7a',snd:680,pistol:1},
 pis:{am:'metal',cm:'poly',name:'Handgun',slot:1,desc:'Quick and accurate backup.',dmg:25,rate:.17,mag:12,rel:1.1,spread:.012,speed:1.05,len:.24,barrel:.04,mg:'grip',col:'#2b2d3a',col2:'#2b2d3a',snd:720,pistol:1},
 rev:{am:'metal',cm:'wood',name:'Revolver',slot:1,desc:'Huge damage, slow to fire.',dmg:55,rate:.5,mag:6,rel:2,spread:.008,speed:1.05,len:.22,barrel:.16,mg:'cyl',col:'#9aa4b1',col2:'#6b4423',snd:240,pistol:1},
 sling:{name:'Slingshot',slot:1,desc:'Silent stones that arc. No reload. Headshots hurt.',dmg:45,rate:.75,proj:1,pspeed:42,pgrav:9,speed:1.1,kind:'sling',col:'#8a5a32',col2:'#ff5a5f',vrot:1},
 fist:{name:'Fist',slot:2,melee:1,desc:'Fast punches, the best running speed, and a double jump.',dmg:34,rate:.32,range:2.2,speed:1.22,kind:'fist',front:1,col:'#ffd2a6',col2:'#ffd23f'},
 kunai:{am:'metal',cm:'poly',name:'Kunais',slot:2,melee:1,desc:'Throw up to 3 kunais (one returns every 4 s) and double jump.',dmg:60,rate:.35,range:2.4,speed:1.15,kind:'kunai',col:'#24232f',col2:'#ff5a5f'},
 knife:{am:'poly',cm:'poly',name:'Knife',slot:2,melee:1,desc:'Strong stab at close range.',dmg:55,rate:.45,range:2.6,speed:1.15,kind:'knife',col:'#24232f',col2:'#d9dee6'},
 shield:{name:'Riot Shield',slot:2,melee:1,desc:'Hold it to block most bullets from the front. Bash to hit.',dmg:30,rate:.7,range:2.4,speed:.88,kind:'shield',front:1,col:'#3a4a63',col2:'#9fd8ff'},
 molotov:{speed:1,name:'Molotov',slot:3,util:1,uses:2,desc:'Hold to aim: the longer you hold, the closer it lands. Bursts into a pool of fire that burns for 6 seconds.',kind:'molotov',col:'#6b8a3a',col2:'#ff7a2f'},
 nade:{am:'metal',cm:'poly',speed:1,name:'Grenade',slot:3,util:1,uses:2,desc:'Hold to aim: the longer you hold, the closer it lands. Explodes after 2 s. It never hurts you or your team, and its blast launches you – grenade jump!',kind:'nade',col:'#4b5320',col2:'#d9dee6'},
 horn:{am:'poly',cm:'poly',speed:1,name:'Warhorn',slot:3,util:1,uses:1,cd:30,desc:'Usable every 30 seconds: 8 s of +30% speed and +25% damage, and heals 40.',kind:'horn',col:'#efe3c2',col2:'#9a6a3a'},
 medkit:{speed:1,name:'Medkit',slot:3,util:1,uses:2,desc:'Heals 100 health instantly.',kind:'medkit',front:1,col:'#e2453c',col2:'#ffffff'},
 flame:{am:'metal',cm:'poly',name:'Flamethrower',slot:0,desc:'Hold to blast fire up close. Burns everyone in front of you and sets them on fire.',dmg:9,rate:.06,mag:100,rel:2.4,spread:0,auto:1,flame:1,range:9,speed:.95,len:.75,barrel:.1,col:'#c2431c',col2:'#3a3f4b',snd:120},
 rpg:{am:'poly',cm:'poly',name:'RPG',slot:0,desc:'Fires a rocket that explodes on impact. Shoot the ground under you to rocket-jump – it never hurts you.',dmg:110,rate:1.1,mag:1,rel:2.2,rocket:1,pspeed:38,speed:.9,len:.9,barrel:.05,col:'#4b5320',col2:'#3a3f4b',snd:160},
 mini:{am:'metal',cm:'poly',name:'Minigun',slot:0,desc:'Spins up for half a second, then shreds. Heavy – you move slower.',dmg:11,rate:.045,mag:150,rel:4,spread:.03,auto:1,spin:1,speed:.78,len:.7,barrel:.05,col:'#3a3f4b',col2:'#e0a526',snd:520},
 gl:{am:'poly',cm:'poly',name:'Grenade Launcher',slot:0,desc:'Lobs grenades that explode on a player, or after one bounce.',dmg:85,rate:.7,mag:4,rel:2.3,lob:1,pspeed:26,pgrav:16,speed:.95,len:.55,barrel:.05,col:'#2f6d5a',col2:'#24232f',snd:200},
 epis:{am:'metal',cm:'poly',name:'Energy Pistols',slot:1,desc:'Twin energy pistols with endless ammo – they never need a reload.',dmg:16,rate:.13,inf:1,spread:.014,auto:1,speed:1.08,len:.26,barrel:.04,dual:1,col:'#2b2d3a',col2:'#3a3f52',ncol:'#2ef2ff',snd:900,pistol:1,tr:'#2ef2ff'},
 spray:{am:'poly',cm:'poly',name:'Spray',slot:1,desc:'A short toxic mist. Hurts and slows everyone in front of you.',dmg:6,rate:.07,mag:60,rel:1.8,auto:1,mist:1,range:5.5,spread:0,speed:1.08,len:.2,barrel:.02,col:'#ff5ab4',col2:'#ffffff',snd:2000,pistol:1},
 exo:{am:'metal',cm:'poly',name:'Exogun',slot:1,desc:'Fires an energy orb that bounces off walls twice before fading.',dmg:38,rate:.42,mag:8,rel:1.6,orb:1,pspeed:48,speed:1.05,len:.32,barrel:.06,col:'#5b2a86',col2:'#24232f',ncol:'#c6ff3d',snd:700,pistol:1},
 scythe:{am:'poly',cm:'wood',name:'Scythe',slot:2,melee:1,desc:'A huge sweep that hits everyone in front of you. Right click: dash forward and slice (every 4 s).',dmg:52,rate:.75,range:3.3,sweep:1,speed:1.1,kind:'scythe',col:'#24232f',col2:'#6b4a2a'},
 katana:{am:'poly',cm:'poly',name:'Katana',slot:2,melee:1,desc:'Lightning-fast slashes. Right click: deflect stance that blocks all bullets from the front for 0.8 s (every 5 s).',dmg:40,rate:.36,range:2.9,speed:1.18,kind:'katana',col:'#1d1b2e',col2:'#d62839'},
 freeze:{am:'metal',cm:'poly',speed:1,name:'Freeze Ray',slot:3,util:1,uses:2,desc:'Fires a freezing beam for 2.5 s. Enemies in it slow down, then freeze solid.',kind:'freeze',col:'#dfe8f1',col2:'#4d96ff',ncol:'#9fe8ff'},
 warp:{speed:1,name:'Warpstone',slot:3,util:1,uses:2,desc:'Hold to aim, release to throw – you teleport to wherever it lands.',kind:'warp',col:'#5b2a86',col2:'#24232f',ncol:'#e0a3ff'}
};
for(const k in GUNS)GUNS[k].key=k;
const CATS=[0,1,2,3].map(s=>Object.keys(GUNS).filter(k=>GUNS[k].slot===s));
const PRIM=['aug','sn','smg','ak','mini','rpg','gl'];
const CATN=['Primary','Secondary','Melee','Utility'];
function partsOf(g,L0){const P=[],add=(t,h,l,y,z,r,c,x,cy)=>{const q={t,h,l,y,z,r:r||0,c,x:x||0,cy:cy||0};P.push(q);return q},C=(d,l,y,z,c,x)=>add(d,d,l,y,z,0,c,x,1);
  const V2=(d,h,y,z,c,x,r)=>add(d,h,d,y,z,r||0,c,x,2),tag=(n,mv)=>{for(let i=P.length-n;i<P.length;i++)P[i].mv=mv};
  const SPK=g&&L0&&L0.s===SPECIAL&&WSK[g.key]?WSK[g.key]:null;
  const D=GUNDETAIL[SPK&&SPK.model||g.name];if(D){D(add,C,V2,tag);if(SPK&&SPK.extra)SPK.extra(add,C,V2);
    if(g.key==='mini')P.filter(p=>p.mv==='spin'||(p.cy===1&&p.l===.55)).forEach(p=>{p.mv='spin';p.sy=.03;p.sr=Math.hypot(p.x,p.y-.03);p.sa=Math.atan2(p.y-.03,p.x)});return P}
  switch(g.kind){
   case 'fist':add(.13,.13,.3,-.02,.2,0,'c',0);add(.13,.13,.3,-.02,.2,0,'c',-.36);add(.11,.11,.13,0,0,0,'k',0);add(.04,.05,.13,.035,0,0,'k',.06);add(.11,.11,.13,0,0,0,'k',-.36);return P;
   case 'knife':add(.035,.05,.13,0,.02,0,'a');add(.07,.025,.03,0,-.06,0,'a');add(.014,.045,.28,.005,-.21,0,'s');return P;
   case 'kunai':add(.03,.03,.11,0,.03,0,'b');add(.012,.045,.045,0,.11,0,'c');add(.014,.06,.18,0,-.12,0,'s');return P;
   case 'shield':add(.76,.82,.06,.02,-.1,0,'a');add(.48,.15,.07,.24,-.1,0,'g');add(.8,.05,.07,-.39,-.1,0,'b');add(.8,.05,.07,.43,-.1,0,'b');add(.05,.05,.07,0,-.1,0,'c');return P;
   case 'sling':add(.035,.18,.035,-.1,0,0,'a');add(.03,.14,.03,.04,-.05,.45,'a');add(.03,.14,.03,.04,.05,-.45,'a');add(.012,.012,.12,.1,0,0,'c');return P;
   case 'molotov':add(.1,.17,.1,0,0,0,'a');add(.045,.08,.045,.12,0,0,'a');add(.06,.07,.06,.18,0,.3,'c');return P;
   case 'nade':add(.12,.14,.12,0,0,0,'a');add(.13,.03,.13,.04,0,0,'b');add(.025,.08,.035,.08,.05,.2,'s');add(.04,.04,.01,.12,-.02,0,'s');return P;
   case 'horn':add(.05,.05,.12,0,.08,0,'a');add(.08,.08,.12,.01,-.04,0,'a');add(.12,.12,.12,.02,-.16,0,'a');add(.13,.02,.13,.02,-.1,0,'c');add(.02,.1,.02,-.05,.04,0,'c');return P;
   case 'medkit':add(.22,.16,.1,0,0,0,'a');add(.225,.11,.03,0,0,0,'w');add(.225,.03,.08,0,0,0,'w');add(.08,.03,.03,.1,0,0,'b');return P;
  }
  const L=g.len,Bl=g.barrel,front=-L+.12;
  add(g.pistol?.065:.085,g.pistol?.085:.12,L,0,front+L/2,0,'a');
  if(Bl>0)add(.045,.045,Bl,.02,front-Bl/2,0,'b');
  add(.06,.15,.07,-.1,g.mg==='rear'?front+L*.35:(g.pistol?0:-.02),.28,g.mg==='grip'||g.mg==='cyl'?'c':'b');
  if(g.stock)add(.06,.1,.26,-.01,.24,0,'c');
  if(!g.pistol&&g.mg!=='rear')add(.09,.07,L*.35,-.07,front+L*.18,0,'c');
  if(g.mg==='rear'){add(.05,.15,.07,-.12,front+L*.8,0,'b');add(.09,.06,L*.3,-.065,front+L*.12,0,'c')}
  if(g.mg==='curve')add(.05,.18,.08,-.15,front+L*.55,-.35,'b');
  if(g.mg==='box')add(.05,.15,.07,-.13,front+L*(g.pistol?.75:.55),0,'b');
  if(g.mg==='cyl')add(.1,.09,.1,0,front+L*.45,0,'b');
  if(g.scope){add(.05,.065,.3,.1,front+L*.55,0,'b');add(.052,.052,.01,.1,front+L*.55-.155,0,'d')}
  else add(.02,.04,.03,g.pistol?.06:.08,front+.03,0,'b');
  return P}
/* detailed, more realistic firearm models (a = main body/wrap, b = black steel, c = furniture, m = gunmetal, s = silver, d = lens) */
const GUNDETAIL={
 'AK-47':(add,C,V2,tag)=>{add(.075,.1,.38,0,-.07,0,'a');add(.07,.03,.34,.064,-.08,0,'a');add(.05,.04,.05,.07,-.27,0,'b');
   add(.085,.07,.2,-.008,-.37,0,'c');add(.06,.04,.18,.055,-.36,0,'c');add(.05,.06,.03,.04,-.48,0,'b');
   C(.036,.26,.015,-.6,'b');add(.02,.06,.02,.055,-.66,0,'b');C(.046,.05,.015,-.705,'b');C(.016,.12,.05,-.42,'m');
   add(.05,.1,.075,-.095,-.2,-.2,'b');add(.05,.1,.075,-.18,-.165,-.5,'b');tag(2,'mag');add(.02,.015,.08,-.075,-.06,0,'b');add(.01,.035,.01,-.06,-.05,0,'b');
   add(.05,.12,.055,-.11,.02,.35,'c');add(.055,.09,.26,-.015,.24,-.08,'c');add(.06,.13,.03,-.035,.37,-.08,'b');add(.03,.02,.035,.02,-.05,0,'s',.045);tag(1,'bolt')},
 'Augmented Rifle':(add,C,V2,tag)=>{add(.085,.12,.5,-.005,-.2,0,'a');add(.08,.13,.14,-.01,.1,0,'a');add(.085,.13,.02,-.01,.18,0,'b');
   add(.045,.12,.05,-.11,-.36,.15,'a');add(.03,.03,.2,-.1,-.26,0,'a');add(.05,.11,.055,-.11,-.16,.3,'a');add(.045,.12,.07,-.11,-.02,-.1,'b');tag(1,'mag');
   C(.035,.2,.02,-.56,'b');C(.046,.05,.02,-.625,'b');add(.02,.02,.04,.04,-.38,0,'s',-.05);tag(1,'bolt');
   add(.04,.05,.1,.075,-.2,0,'b');C(.05,.26,.12,-.2,'b');C(.06,.04,.12,-.34,'b');C(.054,.01,.12,-.362,'d');C(.058,.05,.12,-.06,'b')},
 'Sniper':(add,C,V2,tag)=>{add(.07,.08,.3,.01,-.12,0,'a');add(.08,.08,.3,-.01,-.42,0,'a');add(.06,.1,.28,-.02,.2,0,'c');add(.05,.04,.14,.045,.22,0,'c');add(.065,.14,.025,-.03,.35,0,'b');
   C(.032,.5,.025,-.75,'b');C(.05,.07,.025,-.97,'m');add(.06,.02,.02,.03,-.02,0,'s',.05);add(.03,.03,.03,.03,-.02,0,'s',.085);tag(2,'bolt');
   add(.05,.07,.08,-.08,-.15,0,'b');tag(1,'mag');add(.02,.015,.08,-.07,-.04,0,'b');add(.05,.11,.05,-.09,.04,.3,'c');
   C(.055,.36,.1,-.17,'b');C(.075,.08,.1,-.37,'b');C(.07,.01,.1,-.415,'d');C(.065,.06,.1,.03,'b');add(.03,.04,.03,.14,-.17,0,'m');add(.03,.03,.04,.1,-.17,0,'m',.035);
   add(.04,.05,.03,.055,-.08,0,'b');add(.04,.05,.03,.055,-.26,0,'b');add(.015,.015,.16,-.06,-.5,0,'b',.03);add(.015,.015,.16,-.06,-.5,0,'b',-.03)},
 'SMG':(add,C,V2,tag)=>{add(.07,.1,.4,0,-.1,0,'a');add(.04,.015,.3,.058,-.12,0,'b');C(.05,.1,.01,-.33,'a');C(.03,.12,.01,-.36,'b');
   add(.045,.16,.06,-.12,-.12,-.12,'b');tag(1,'mag');add(.04,.09,.04,-.09,-.25,0,'c');add(.05,.11,.05,-.1,0,.3,'c');add(.02,.015,.07,-.065,-.05,0,'b');
   add(.015,.015,.2,0,.2,0,'b',.025);add(.015,.015,.2,0,.2,0,'b',-.025);add(.06,.1,.025,-.01,.3,0,'c');
   add(.02,.05,.02,.065,-.27,0,'b');add(.04,.03,.02,.065,.03,0,'b');add(.02,.02,.05,.03,-.2,0,'s',-.045);tag(1,'bolt')},
 'Uzi':(add,C,V2,tag)=>{add(.065,.085,.32,0,-.03,0,'a');add(.05,.13,.055,-.1,0,.08,'c');add(.045,.06,.045,-.19,.01,.08,'b');tag(1,'mag');
   C(.035,.06,.01,-.18,'b');C(.045,.02,.01,-.15,'m');add(.05,.012,.22,.048,-.03,0,'b');add(.02,.02,.02,.06,-.02,0,'s');tag(1,'bolt');
   add(.015,.012,.06,-.055,-.06,0,'b');add(.015,.03,.015,.055,-.16,0,'b');add(.05,.015,.12,-.035,.17,0,'b')},
 'Handgun':(add,C,V2,tag)=>{add(.06,.05,.24,.025,0,0,'a');add(.062,.03,.04,.03,.08,0,'m');tag(2,'slide');add(.055,.035,.2,-.015,-.01,0,'c');
   C(.025,.05,.025,-.14,'b');add(.055,.12,.06,-.085,.07,.25,'c');add(.058,.015,.065,-.145,.088,.25,'b');
   add(.03,.012,.06,-.055,-.02,0,'c');add(.01,.03,.01,-.045,0,0,'b');add(.012,.015,.01,.057,-.1,0,'b');add(.04,.015,.015,.057,.1,0,'b');tag(2,'slide');add(.04,.015,.08,-.04,-.07,0,'b');add(.05,.025,.05,-.155,.09,.25,'b');tag(1,'mag')},
 'Fist':(add)=>{for(const X of [0,-.36]){add(.13,.13,.3,-.02,.2,0,'c',X);add(.135,.04,.06,-.02,.06,0,'b',X);add(.11,.1,.12,0,0,0,'k',X);add(.114,.036,.05,0,.015,0,'w',X);
     for(let i=0;i<4;i++)add(.024,.032,.035,.03,-.07,0,'k',X-.039+i*.026);add(.03,.035,.06,-.02,-.02,0,'k',X===0?X+.066:X-.066)}},
 'Knife':(add,C)=>{C(.036,.12,0,.03,'a');for(let i=0;i<3;i++)C(.04,.012,0,.0+i*.03,'m');C(.042,.02,0,.1,'m');add(.08,.02,.025,0,-.04,0,'m');
   add(.012,.045,.17,.004,-.135,0,'s');add(.012,.03,.05,.012,-.24,0,'s');add(.01,.018,.03,.02,-.275,0,'s');add(.014,.008,.15,.03,-.125,0,'m')},
 'Kunais':(add,C)=>{C(.03,.1,0,.03,'c');C(.034,.012,0,.075,'b');C(.034,.012,0,-.015,'b');add(.012,.012,.05,.035,.115,0,'b');add(.012,.012,.05,-.035,.115,0,'b');add(.012,.07,.012,0,.14,0,'b');add(.012,.07,.012,0,.09,0,'b');
   add(.012,.06,.1,0,-.07,0,'s');add(.01,.04,.05,0,-.14,0,'s');add(.008,.018,.04,0,-.18,0,'s');add(.014,.006,.16,0,-.1,0,'m')},
 'Riot Shield':(add)=>{add(.76,.82,.05,.02,-.1,0,'a');add(.44,.14,.055,.24,-.1,0,'g');add(.8,.04,.07,-.39,-.1,0,'b');add(.8,.04,.07,.43,-.1,0,'b');add(.04,.86,.07,.02,-.1,0,'b',-.39);add(.04,.86,.07,.02,-.1,0,'b',.39);
   add(.46,.015,.06,.315,-.1,0,'m');add(.46,.015,.06,.165,-.1,0,'m');add(.72,.06,.055,-.12,-.1,0,'w');for(const xx of [-.34,.34])for(const yy of [.38,-.34])add(.025,.025,.06,yy,-.12,0,'s',xx);add(.04,.18,.04,0,-.03,0,'m')},
 'Slingshot':(add)=>{add(.035,.18,.035,-.1,0,0,'a');for(let i=0;i<3;i++)add(.04,.02,.04,-.16+i*.04,0,0,'m');add(.03,.14,.03,.04,-.05,.45,'a');add(.03,.14,.03,.04,.05,-.45,'a');
   add(.036,.02,.036,.11,-.08,0,'b');add(.036,.02,.036,.11,.08,0,'b');add(.12,.008,.008,.11,-.075,0,'c',-.06);add(.12,.008,.008,.11,.075,0,'c',-.06);add(.03,.03,.05,.11,0,0,'m',-.12);add(.025,.025,.025,.11,0,0,'s',-.12)},
 'Molotov':(add,C,V2)=>{V2(.1,.16,0,0,'a');V2(.102,.05,-.02,0,'w');V2(.07,.04,.1,0,'a');V2(.04,.07,.15,0,'a');add(.05,.07,.05,.2,0,.3,'c');add(.03,.05,.03,.25,.01,.6,'c')},
 'Grenade':(add,C,V2)=>{V2(.11,.13,0,0,'a');V2(.116,.012,-.03,0,'b');V2(.116,.012,.02,0,'b');V2(.105,.03,-.075,0,'a');V2(.045,.04,.085,0,'m');add(.025,.1,.03,.06,.05,.25,'s');add(.04,.04,.008,.11,-.025,0,'s')},
 'Warhorn':(add,C)=>{C(.03,.03,0,.15,'m');C(.04,.08,0,.1,'a');C(.055,.08,.01,.02,'a');C(.075,.08,.02,-.06,'a');C(.1,.06,.03,-.13,'a');C(.122,.02,.03,-.17,'c');C(.06,.015,.01,.06,'c');C(.085,.015,.02,-.02,'c');add(.015,.12,.015,-.05,.04,0,'c');add(.015,.015,.2,-.11,-.02,0,'c')},
 'Medkit':(add)=>{add(.22,.16,.1,0,0,0,'a');add(.04,.11,.104,-.01,0,0,'w');add(.11,.04,.104,-.01,0,0,'w');add(.12,.03,.03,.1,0,0,'b');add(.02,.04,.03,.09,0,0,'b',-.05);add(.02,.04,.03,.09,0,0,'b',.05);add(.02,.03,.02,.05,.05,0,'s',-.08);add(.02,.03,.02,.05,.05,0,'s',.08);add(.226,.015,.105,.06,0,0,'b')},
 'Flamethrower':(add,C,V2,tag)=>{C(.06,.55,.03,-.33,'m');C(.05,.1,.03,-.63,'b');C(.075,.035,.03,-.7,'b');add(.02,.02,.02,-.015,-.68,0,'n');add(.08,.02,.26,.075,-.45,0,'b');
   C(.11,.3,-.1,-.12,'a');C(.09,.28,-.11,.12,'a');C(.115,.02,-.1,-.25,'b');C(.115,.02,-.1,.01,'b');C(.025,.22,-.05,-.02,'b');V2(.04,.02,.06,-.15,'s');
   add(.045,.12,.05,-.09,.05,.3,'c');add(.04,.1,.04,-.06,-.42,0,'c');add(.02,.012,.06,-.055,0,0,'b')},
 'RPG':(add,C)=>{C(.1,.9,.03,-.33,'a');C(.13,.06,.03,-.75,'b');C(.13,.08,.03,.1,'b');C(.08,.1,.03,-.82,'c');C(.05,.06,.03,-.89,'c');
   add(.03,.07,.05,.12,-.25,0,'b');add(.03,.025,.03,.165,-.25,0,'d');add(.045,.12,.05,-.09,-.05,.25,'b');add(.04,.1,.04,-.08,-.38,0,'b');add(.1,.05,.12,-.05,.05,0,'b');add(.02,.012,.06,-.055,-.1,0,'b')},
 'Minigun':(add,C,V2,tag)=>{for(let i=0;i<6;i++){const a=i*Math.PI/3;C(.025,.55,.03+.04*Math.sin(a),-.3,'b',.04*Math.cos(a))}
   add(.12,.14,.25,0,.02,0,'a');C(.13,.03,.03,-.55,'m');C(.13,.03,.03,-.2,'m');add(.1,.12,.14,-.13,.02,0,'c');add(.03,.08,.14,.1,-.05,0,'b');add(.045,.12,.05,-.1,.14,.3,'b');add(.04,.02,.12,-.06,-.07,0,'s')},
 'Grenade Launcher':(add,C,V2,tag)=>{C(.17,.16,0,-.1,'a');tag(1,'cyl');C(.06,.3,.03,-.33,'b');C(.08,.03,.03,-.47,'b');add(.05,.08,.22,-.02,.22,0,'c');add(.045,.12,.05,-.1,.07,.3,'c');
   add(.04,.1,.04,-.09,-.28,0,'c');add(.04,.05,.03,.1,-.3,0,'b');add(.03,.03,.04,.1,.0,0,'b');add(.02,.012,.06,-.07,.02,0,'b')},
 'Energy Pistols':(add,C,V2,tag)=>{for(const X of [0,-.42]){add(.05,.06,.22,.02,0,0,'a',X);add(.052,.015,.16,.055,-.01,0,'n',X);C(.04,.05,.02,-.13,'b',X);C(.05,.012,.02,-.155,'n',X);
     add(.045,.11,.05,-.07,.07,.25,'c',X);add(.054,.02,.06,.0,.05,0,'n',X)}},
 'Spray':(add,C,V2)=>{V2(.08,.2,-.02,0,'a');V2(.082,.06,-.04,0,'c');V2(.06,.04,.1,0,'w');add(.03,.03,.03,.135,-.005,0,'b');add(.015,.015,.04,.135,-.035,0,'b');add(.03,.015,.05,.1,.04,0,'b')},
 'Exogun':(add,C,V2)=>{add(.07,.09,.3,.01,-.04,0,'a');V2(.06,.07,.0,-.03,'n');add(.015,.015,.16,.04,-.25,0,'b',.025);add(.015,.015,.16,.04,-.25,0,'b',-.025);add(.015,.015,.16,-.02,-.25,0,'b');
   C(.05,.02,.01,-.32,'n');add(.08,.04,.05,.065,.06,0,'c');add(.045,.11,.05,-.08,.06,.25,'c');add(.02,.012,.05,-.05,0,0,'b')},
 'Scythe':(add,C)=>{C(.04,.85,0,.07,'c');C(.048,.08,0,.32,'b');C(.048,.04,0,-.05,'b');add(.05,.06,.06,0,-.36,0,'m');
   add(.014,.09,.07,.05,-.37,0,'s');add(.014,.08,.09,.12,-.33,.45,'s');add(.014,.07,.1,.18,-.26,.85,'s');add(.014,.06,.1,.22,-.17,1.25,'s');add(.014,.04,.08,.23,-.09,1.6,'s');add(.016,.015,.3,.13,-.28,.7,'n')},
 'Katana':(add,C)=>{C(.035,.16,0,.07,'c');for(let i=0;i<4;i++)C(.038,.008,0,.01+i*.04,'b');C(.08,.012,0,-.02,'m');add(.02,.03,.03,.005,-.04,0,'s');
   add(.012,.035,.5,.01,-.3,0,'s');add(.013,.008,.48,.025,-.3,0,'w');add(.01,.02,.06,.016,-.58,0,'s');C(.04,.02,0,.16,'b')},
 'Freeze Ray':(add,C,V2)=>{add(.06,.07,.2,0,0,0,'a');V2(.05,.08,.07,.04,'n');C(.09,.02,.01,-.13,'s');C(.03,.08,.01,-.1,'c');add(.012,.012,.08,.03,-.14,0,'s',.03);add(.012,.012,.08,.03,-.14,0,'s',-.03);
   add(.045,.1,.05,-.08,.06,.25,'c');add(.03,.02,.12,-.04,-.04,0,'c')},
 'Warpstone':(add)=>{add(.09,.13,.09,0,0,.785,'a');add(.06,.09,.06,0,0,.785,'n');add(.03,.05,.03,.07,.02,.4,'a');add(.03,.05,.03,-.06,-.02,-.5,'a')},
 'Tommy Gun':(add,C,V2,tag)=>{add(.07,.09,.3,0,-.08,0,'a');C(.04,.26,.02,-.36,'b');for(let i=0;i<7;i++)C(.05,.012,.02,-.27-i*.025,'m');C(.03,.04,.02,-.5,'b');
   add(.035,.022,.035,.06,-.48,0,'b');add(.035,.11,.04,-.08,-.25,.1,'c');{const d=.17;V2(d,.06,-.1,-.15,'b');V2(d*.4,.064,-.1,-.15,'m')}tag(2,'mag');
   add(.05,.12,.055,-.1,.02,.3,'c');add(.06,.09,.26,-.02,.25,-.06,'c');add(.065,.12,.03,-.04,.37,-.06,'b');add(.02,.015,.08,-.07,-.04,0,'b');add(.02,.02,.03,.055,-.02,0,'s',.04);tag(1,'bolt')},

 'Gingerbread AUG':(add,C,V2,tag)=>{add(.09,.12,.42,0,-.18,0,'a');add(.095,.02,.42,.065,-.18,0,'w');add(.085,.14,.16,-.01,.12,0,'a');add(.09,.015,.16,.08,.12,0,'w');
   for(let i=0;i<8;i++)C(.04,.03,.02,-.41-i*.03,i%2?'w':'b');add(.035,.08,.035,.06,-.64,0,'b');add(.035,.035,.05,.1,-.61,0,'w');
   add(.05,.12,.06,-.11,-.12,.3,'a');V2(.06,.07,-.12,0,'g2');tag(1,'mag');add(.045,.1,.05,-.1,-.32,.15,'a');
   V2(.04,.04,.1,-.05,'b');V2(.04,.04,.1,-.15,'g2');V2(.04,.04,.1,-.25,'w2');for(let i=0;i<3;i++)add(.01,.02,.02,0,-.08-i*.08,0,'w',.047);add(.02,.02,.04,.03,-.38,0,'s',-.05);tag(1,'bolt')},
 'Light Fifty':(add,C,V2,tag)=>{add(.07,.1,.55,0,-.2,0,'a');add(.02,.05,.4,.07,-.2,0,'a');add(.072,.012,.5,.03,-.2,0,'n');add(.072,.012,.5,-.03,-.2,0,'n');
   add(.05,.05,.3,0,-.6,0,'a');C(.025,.42,0,-.76,'n');add(.07,.07,.06,0,-.96,0,'m');add(.04,.04,.3,.1,-.15,0,'m');add(.042,.042,.01,.1,-.305,0,'n');add(.03,.05,.04,.07,-.15,0,'m');
   add(.06,.12,.2,-.02,.22,0,'a');add(.062,.01,.2,0,.22,0,'n');add(.045,.12,.05,-.1,.03,.3,'c');add(.05,.08,.07,-.09,-.12,0,'m');tag(1,'mag');add(.05,.02,.02,.04,0,0,'s',.05);tag(1,'bolt')},
 'Money Uzi':(add,C,V2,tag)=>{for(let i=0;i<4;i++)add(.07,.022,.3,-.03+i*.024,-.04,0,i%2?'w2':'a');add(.075,.1,.035,.007,-.04,0,'b');add(.004,.04,.08,.01,-.04,0,'g2',.039);
   C(.03,.08,.01,-.22,'b');add(.05,.13,.06,-.1,0,.08,'b');add(.045,.06,.05,-.19,.01,.08,'w2');tag(1,'mag');add(.02,.02,.02,.07,-.02,0,'b');tag(1,'bolt')},
 'Blaster':(add,C,V2,tag)=>{add(.06,.07,.18,.02,-.01,0,'a');tag(1,'slide');C(.05,.06,.02,-.13,'m');C(.06,.015,.02,-.16,'n');add(.08,.01,.08,.065,0,0,'b');add(.08,.01,.06,-.025,-.02,0,'b');
   add(.05,.12,.06,-.08,.07,.25,'c');V2(.03,.05,.07,.06,'n');add(.03,.012,.06,-.05,-.02,0,'c');tag(1,'mag')},
 'Cowboy':(add,C,V2,tag)=>{add(.05,.08,.18,0,0,0,'a');C(.1,.07,0,-.02,'a');tag(1,'cyl');C(.035,.3,.02,-.25,'a');C(.02,.24,-.01,-.22,'a');add(.01,.03,.02,.045,-.38,0,'b');
   add(.02,.03,.02,.05,.1,-.4,'b');tag(1,'hammer');add(.045,.12,.05,-.08,.1,.45,'c');add(.05,.03,.06,-.15,.14,.6,'b');add(.02,.012,.06,-.055,.02,0,'a');for(let i=0;i<3;i++)add(.052,.01,.02,.0,-.08+i*.05,0,'m')},
 'Y-Bone':(add)=>{for(let i=0;i<4;i++){add(.045,.035,.045,-.06-i*.045,0,0,'a');add(.03,.012,.03,-.083-i*.045,0,0,'m')}add(.055,.03,.055,-.25,0,0,'m');
   add(.09,.08,.1,.02,0,0,'a');add(.07,.03,.08,-.035,0,0,'a');add(.012,.025,.025,.035,-.024,0,'n',.046);add(.012,.025,.025,.035,.024,0,'n',.046);add(.012,.015,.05,-.03,0,0,'b',.04);
   add(.025,.08,.025,.09,-.05,.5,'a');add(.022,.06,.022,.15,-.08,.2,'a');add(.025,.08,.025,.09,.05,-.5,'a');add(.022,.06,.022,.15,.08,-.2,'a');add(.026,.03,.026,.19,-.09,0,'m');add(.026,.03,.026,.19,.09,0,'m');
   add(.12,.008,.008,.185,-.085,0,'c',-.06);add(.12,.008,.008,.185,.085,0,'c',-.06);add(.03,.03,.05,.185,0,0,'b',-.12)},
 'Boxing Gloves':(add)=>{for(const X of [0,-.36]){add(.13,.13,.3,-.02,.27,0,'c',X);add(.15,.08,.09,-.01,.12,0,'w',X);add(.16,.15,.18,0,0,0,'k',X);add(.17,.05,.12,.06,-.02,0,'k',X);
     add(.05,.07,.1,-.01,.01,0,'k',X===0?X+.095:X-.095);add(.161,.02,.05,-.05,.07,0,'w',X)}},
 'Shadow Kunai':(add,C)=>{C(.03,.09,-.02,.07,'c');C(.034,.012,-.02,.11,'b');
   for(let k=0;k<4;k++){add(.045,.25,.012,0,-.1,0,'s').rz=k*Math.PI/2;add(.02,.2,.014,0,-.1,0,'n').rz=k*Math.PI/2;add(.03,.17,.011,0,-.1,0,'a').rz=k*Math.PI/2+Math.PI/4}
   C(.08,.02,0,-.1,'m');C(.035,.024,0,-.1,'b')},
 'Candy Cane':(add,C)=>{for(let i=0;i<7;i++)C(.035,.04,0,.12-i*.04,i%2?'w':'b');add(.035,.06,.035,.03,-.16,0,'b');add(.035,.035,.06,.07,-.13,0,'w');add(.035,.05,.035,.06,-.08,0,'b');
   add(.012,.04,.16,.0,-.27,0,'s');add(.01,.025,.05,.006,-.37,0,'s')},
 'Viking':(add,C)=>{C(.84,.04,0,-.08,'m');C(.8,.05,0,-.1,'a');add(.06,.8,.055,0,-.1,0,'w');add(.8,.06,.055,0,-.1,0,'w');C(.2,.08,0,-.14,'b');C(.1,.05,0,-.17,'g');add(.04,.18,.04,0,-.03,0,'m');
   for(const xx of [-.25,.25])for(const yy of [-.25,.25])add(.03,.03,.06,yy,-.12,0,'s',xx)},
 'Fizzy Soda':(add,C,V2)=>{V2(.09,.18,0,0,'a');V2(.085,.02,.1,0,'s');V2(.07,.02,-.1,0,'s');add(.03,.006,.02,.112,.01,0,'s');V2(.092,.07,-.01,0,'c');add(.012,.12,.012,.16,0,.2,'w');add(.03,.05,.03,.24,.03,.5,'w')},
 'Snow Globe':(add,C,V2)=>{V2(.09,.03,-.06,0,'a');V2(.12,.05,-.02,0,'a');V2(.12,.05,.03,0,'a');V2(.09,.03,.07,0,'a');add(.03,.06,.03,0,0,0,'g2');add(.04,.02,.04,-.035,0,0,'g2');V2(.1,.04,-.1,0,'m');add(.04,.04,.008,.1,-.025,0,'s');add(.025,.08,.03,.05,.06,.25,'s')},
 'Golden Horn':(add,C,V2)=>{C(.03,.26,0,.02,'a');C(.06,.04,0,-.12,'a');C(.09,.04,0,-.16,'a');C(.13,.03,0,-.19,'a');C(.035,.03,0,.16,'m');
   for(let i=0;i<3;i++)V2(.025,.07,.045,.03-i*.035,'m');add(.02,.06,.14,-.045,.0,0,'a');C(.135,.01,0,-.205,'c')},
 'Lunchbox':(add)=>{add(.24,.15,.12,0,0,0,'a');add(.245,.04,.115,.095,0,0,'a');add(.12,.025,.03,.155,0,0,'b');add(.02,.05,.03,.125,0,0,'b',-.05);add(.02,.05,.03,.125,0,0,'b',.05);
   add(.03,.03,.124,.07,0,0,'s');add(.11,.07,.124,-.01,0,0,'w');add(.05,.04,.126,-.01,0,0,'c',-.02);add(.03,.04,.126,-.01,0,0,'b',.03)},
 'Dragon Breath':(add,C,V2,tag)=>{C(.06,.5,.03,-.33,'m');add(.08,.04,.12,.05,-.64,0,'a');add(.07,.03,.1,0,-.64,0,'a');add(.02,.02,.02,.075,-.62,0,'n',.03);add(.02,.02,.02,.075,-.62,0,'n',-.03);
   add(.015,.06,.015,.1,-.58,-.6,'c',.03);add(.015,.06,.015,.1,-.58,-.6,'c',-.03);for(let i=0;i<4;i++)add(.06,.012,.03,.025-(i%2)*.05,-.7,0,'w',0);
   V2(.12,.22,-.1,-.12,'a');V2(.1,.03,.02,-.12,'c');C(.025,.22,-.05,-.02,'b');add(.045,.12,.05,-.09,.05,.3,'c');add(.04,.1,.04,-.06,-.42,0,'c');add(.1,.015,.2,.07,-.35,0,'c')},
 'Firework Launcher':(add,C)=>{for(let i=0;i<4;i++)C(.055,.85,.03+(i>1?.03:-.03),-.33,i%2?'a':'c',i%2?.03:-.03);C(.14,.04,.03,-.75,'b');C(.14,.04,.03,.08,'b');
   for(let i=0;i<4;i++)add(.03,.03,.01,.1,-.6+i*.18,.785,'m');add(.045,.12,.05,-.1,-.05,.25,'b');add(.04,.1,.04,-.09,-.38,0,'b');add(.03,.07,.05,.13,-.25,0,'b')},
 'Laser Spinner':(add,C,V2,tag)=>{add(.12,.14,.22,0,.09,0,'a');C(.2,.32,.03,-.2,'a');C(.206,.02,.03,-.07,'n');C(.206,.02,.03,-.33,'n');C(.05,.24,.03,-.42,'m');
   for(let i=0;i<6;i++){const a=i*Math.PI/3;C(.026,.16,.03+.065*Math.sin(a),-.44,'n',.065*Math.cos(a));tag(1,'spin')}C(.17,.015,.03,-.37,'m');
   V2(.05,.11,.15,.04,'n');V2(.056,.015,.21,.04,'m');V2(.056,.015,.095,.04,'m');add(.03,.03,.16,.12,-.08,0,'b');add(.06,.1,.12,-.03,.06,0,'c',.09);add(.045,.12,.05,-.1,.17,.3,'b');add(.02,.012,.06,-.07,.12,0,'b')},
 'Pumpkin Popper':(add,C,V2,tag)=>{C(.16,.04,0,0,'a');C(.22,.05,0,-.045,'a');C(.25,.08,0,-.11,'a');tag(1,'cyl');C(.22,.05,0,-.175,'a');C(.16,.04,0,-.22,'a');
   for(const yy of [-.125,.125])add(.02,.012,.2,yy,-.11,0,'w2');add(.03,.06,.03,.15,-.11,.3,'c');add(.07,.01,.045,.14,-.07,.3,'g2');
   add(.012,.03,.03,.03,-.07,0,'n',.126);add(.012,.03,.03,.03,-.15,0,'n',.126);add(.012,.02,.09,-.04,-.11,0,'n',.126);add(.012,.03,.03,.03,-.07,0,'n',-.126);add(.012,.03,.03,.03,-.15,0,'n',-.126);add(.012,.02,.09,-.04,-.11,0,'n',-.126);
   C(.09,.13,0,-.3,'b');C(.115,.03,0,-.37,'c');C(.06,.01,0,-.385,'n');add(.045,.12,.05,-.14,.05,.3,'c');for(let i=0;i<3;i++)C(.05,.012,-.14+i*.035,.06,'g2');
   add(.03,.03,.22,-.05,.2,0,'m');add(.08,.08,.1,-.05,.36,0,'w');for(let i=0;i<3;i++)add(.085,.01,.1,-.08+i*.03,.36,0,'b')},
 'Ruby Twins':(add,C)=>{for(const X of [0,-.42]){add(.05,.07,.18,.02,0,0,'a',X);add(.04,.04,.04,.02,-.12,.785,'n',X);add(.03,.03,.03,.02,-.16,.785,'n',X);add(.052,.015,.14,.06,0,0,'n',X);add(.045,.11,.05,-.07,.07,.25,'c',X)}},
 'Bug Spray':(add,C,V2)=>{V2(.1,.16,-.02,0,'a');V2(.102,.05,-.04,0,'c');add(.02,.12,.02,.12,.02,0,'b');add(.07,.02,.025,.18,.02,0,'c');add(.015,.015,.2,.05,-.12,0,'b');add(.03,.03,.04,.05,-.23,0,'c');add(.06,.02,.02,.08,.06,0,'b')},
 'Plasma':(add,C,V2)=>{V2(.08,.03,-.03,-.04,'a');V2(.1,.05,.0,-.04,'n');V2(.08,.03,.04,-.04,'a');add(.07,.09,.16,.01,.07,0,'a');C(.06,.12,.0,-.16,'m');C(.08,.02,.0,-.23,'n');C(.05,.02,.0,-.28,'n');
   add(.045,.11,.05,-.08,.08,.25,'c');add(.02,.012,.05,-.05,.02,0,'b')},
 'Reaper':(add,C)=>{C(.04,.9,0,.05,'c');C(.05,.06,0,.32,'b');add(.05,.06,.06,0,-.38,0,'m');
   add(.014,.09,.07,.05,-.39,0,'s');add(.014,.08,.09,.12,-.35,.45,'s');add(.014,.07,.1,.18,-.28,.85,'s');add(.014,.06,.1,.22,-.19,1.25,'s');add(.014,.04,.08,.23,-.11,1.6,'s');
   add(.014,.07,.07,-.05,-.39,0,'s');add(.014,.06,.08,-.1,-.35,-.45,'s');add(.014,.05,.08,-.13,-.29,-.85,'s');add(.016,.015,.3,.13,-.3,.7,'n');add(.05,.05,.05,0,.42,.785,'n')},
 'Sakura':(add,C)=>{C(.035,.16,0,.07,'c');for(let i=0;i<4;i++)C(.038,.008,0,.01+i*.04,'b');add(.09,.09,.012,0,-.02,.785,'m');add(.02,.03,.03,.005,-.04,0,'s');
   for(let i=0;i<5;i++)add(.012,.035,.13,.012+i*i*.005,-.1-i*.115,-.05*i,'s');add(.01,.02,.06,.13,-.63,-.3,'s');for(let i=0;i<3;i++)add(.02,.02,.004,.03,-.2-i*.15,.785,'n',.008)},
 'Arctic':(add,C)=>{add(.06,.07,.2,0,0,0,'a');add(.07,.07,.07,0,-.14,.785,'n');add(.02,.09,.02,.06,-.08,-.6,'n');add(.02,.09,.02,-.05,-.08,.6,'n');add(.02,.02,.1,.0,-.2,0,'s');
   add(.045,.1,.05,-.08,.06,.25,'c');add(.04,.06,.04,.06,.03,.4,'s')},
 'Void Shard':(add)=>{add(.05,.18,.05,0,0,.3,'a');add(.04,.14,.04,.02,.03,-.6,'a');add(.035,.12,.035,-.03,-.02,1.2,'a');add(.04,.1,.04,.0,-.03,-.2,'n');add(.02,.06,.02,.06,.03,.9,'n')},
 'Lightweight SMG':(add,C,V2,tag)=>{add(.05,.08,.32,0,-.1,0,'a');add(.02,.012,.3,.05,-.12,0,'b');C(.026,.14,.01,-.33,'b');C(.04,.05,.01,-.4,'m');
   add(.035,.15,.05,-.12,-.13,-.1,'b');tag(1,'mag');add(.04,.1,.045,-.09,.01,.3,'c');add(.012,.012,.2,.03,.2,0,'b',.022);add(.012,.012,.2,.03,.2,0,'b',-.022);add(.012,.012,.2,-.03,.2,0,'b');
   add(.05,.08,.02,0,.3,0,'a');add(.02,.012,.06,-.055,-.05,0,'b');add(.02,.04,.02,.06,-.25,0,'a')},
 'Revolver':(add,C,V2,tag)=>{add(.05,.08,.2,0,0,0,'a');C(.1,.08,0,-.03,'a');tag(1,'cyl');C(.035,.18,.02,-.18,'a');C(.02,.14,-.01,-.17,'a');
   add(.01,.025,.02,.045,-.25,0,'b');add(.02,.03,.02,.05,.1,-.4,'b');tag(1,'hammer');add(.045,.13,.055,-.09,.1,.35,'c');add(.02,.012,.06,-.055,.02,0,'a');add(.01,.03,.01,-.045,.03,0,'b')}};
/* ---------- skins & wraps ---------- */
const SKINS=[{n:'Default'},{n:'Gold',a:'#e0b13a',b:'#8a6a1a',c:'#fff3c4'},{n:'Chrome',a:'#d9dee6',b:'#6b7480',c:'#ffffff'},{n:'Midnight',a:'#1d1b2e',b:'#0b0a12',c:'#3a3f52'},
  {n:'Ivory',a:'#f4f1ea',b:'#b8892e',c:'#e0d6c2'},{n:'Ruby',a:'#c2223b',b:'#3a0a12',c:'#ff8fa0'},{n:'Emerald',a:'#1f9e5a',b:'#0d3b22',c:'#8affc0'},
  {n:'Sapphire',a:'#2f6fd6',b:'#0d1d4a',c:'#9fd8ff'},{n:'Sakura',a:'#ffb3de',b:'#8a3a6a',c:'#ffffff'},{n:'Toxic',a:'#7cff3d',b:'#1d1b1b',c:'#3a3f4b'}];
const SPECIAL=SKINS.length;
const WSK={
 aug:{model:'Gingerbread AUG',n:'Gingerbread',a:'#a0612b',b:'#d62839',c:'#ffffff',m:'#7a4520',tr:'#ffffff'},
 sn:{model:'Light Fifty',n:'Light Fifty',a:'#e9eef5',b:'#c9d2de',c:'#ffffff',m:'#9aa4b1',ne:'#2ef2ff',tr:'#2ef2ff',fl:'#2ef2ff'},
 smg:{n:'Lightweight SMG',model:'Lightweight SMG',a:'#c6ff3d',b:'#1d1b2e',c:'#2b2d3a',m:'#3a3f4b',tr:'#c6ff3d'},
 ak:{n:'Tommy Gun',model:'Tommy Gun',a:'#2b2d3a',b:'#1d1b2e',c:'#8a5a32',m:'#3a3f4b',tr:'#ffcf8a'},
 uzi:{model:'Money Uzi',n:'Money Uzi',a:'#2e7d32',b:'#e0b13a',c:'#9be564',m:'#e0b13a',money:1,tr:'#7ee06d'},
 pis:{model:'Blaster',n:'Blaster',a:'#ffffff',b:'#ff5a5f',c:'#2b2d3a',m:'#ff5a5f',ne:'#ff5a5f',tr:'#ff5a5f',fl:'#ff5a5f'},
 rev:{model:'Cowboy',n:'Cowboy',a:'#e0b13a',b:'#8a6a1a',c:'#f4f1ea',m:'#b8892e'},
 sling:{model:'Y-Bone',n:'Skull Sling',a:'#f4f1ea',b:'#3a2a1a',c:'#7a2e1a',m:'#d9d0c0',ne:'#ff3b3b'},
 fist:{model:'Boxing Gloves',n:'Boxing Gloves',k:'#d62839',w:'#ffffff',c:'#2b2d3a',b:'#ffffff'},
 kunai:{model:'Shadow Kunai',front:1,n:'Shuriken',ne:'#c58cff',a:'#3a0f5a',b:'#1d1b2e',c:'#5b2a86',s:'#c58cff',m:'#1d1b2e'},
 knife:{model:'Candy Cane',n:'Candy Cane',a:'#ffffff',b:'#d62839',c:'#d62839',s:'#ffe9ee',m:'#d62839'},
 shield:{model:'Viking',n:'Viking',a:'#8a5a32',b:'#5a5f6a',c:'#e0b13a',m:'#5a5f6a',w:'#d62839',g:'#e0b13a'},
 molotov:{model:'Fizzy Soda',n:'Fizzy Soda',a:'#2f6fd6',c:'#ffffff',w:'#ff5a5f'},
 nade:{model:'Snow Globe',n:'Snow Globe',a:'#e9f7ff',b:'#7cc8ff',m:'#d62839',s:'#e0b13a'},
 horn:{model:'Golden Horn',n:'Golden Horn',a:'#e0b13a',c:'#8a6a1a',m:'#fff3c4'},
 medkit:{model:'Lunchbox',n:'Lunchbox',a:'#ffd23f',w:'#2f6fd6',b:'#2b2d3a'},
 flame:{model:'Dragon Breath',n:'Dragon Breath',a:'#2e7d32',b:'#1b5e20',c:'#e0b13a',m:'#2e7d32',ne:'#c6ff3d',fx:'green'},
 rpg:{model:'Firework Launcher',n:'Firework Launcher',a:'#d62839',b:'#ffffff',c:'#2f6fd6',m:'#ffd23f',fx:'firework'},
 mini:{model:'Laser Spinner',n:'Laser Spinner',a:'#ffffff',b:'#ff3fa4',c:'#2ef2ff',m:'#9b8cff',tr:'#ff3fa4'},
 gl:{model:'Pumpkin Popper',n:'Pumpkin Popper',a:'#ff9f1c',b:'#2b2d3a',c:'#3a7d44',m:'#6b4a2a',w:'#e0b13a',w2:'#d9761a',ne:'#ffd23f'},
 epis:{model:'Ruby Twins',n:'Ruby Twins',a:'#c2223b',c:'#3a0a12',ne:'#ff8fa0',tr:'#ff8fa0'},
 spray:{model:'Bug Spray',n:'Bug Spray',a:'#ffd23f',c:'#2e7d32',w:'#1d1b2e',fx:'yellow'},
 exo:{model:'Plasma',n:'Plasma',a:'#2f6fd6',b:'#0d1d4a',c:'#9fd8ff',ne:'#ff3fa4'},
 scythe:{model:'Reaper',n:'Reaper',a:'#1d1b2e',c:'#1d1b2e',s:'#c2223b',m:'#3a0a12',ne:'#ff3b3b'},
 katana:{model:'Sakura',n:'Sakura',a:'#ffb3de',c:'#ffffff',s:'#ffe9f4',m:'#e0b13a',b:'#ff8fd0'},
 freeze:{model:'Arctic',n:'Arctic',a:'#ffffff',c:'#7cc8ff',s:'#bfe6ff',ne:'#ffffff'},
 warp:{model:'Void Shard',n:'Void Shard',a:'#0b0620',ne:'#ff3fa4'}};
const WRAPS=[['Hellish','flame',['#1a0505','#ff3b1f','#ffb32e']],['Inferno','flame',['#2b0b00','#ff6a00','#ffe066']],['Magma','lava',['#2a0d08','#ff5a1f','#ffd08a']],
 ['Ember Camo','camo',['#3a1d14','#7a2e1a','#c2431c','#1d1b1b']],['Blood Moon','space',['#1a0004','#a80f2b','#ff4d4d']],['Crimson Tide','stripes',['#7a0f1f','#c2223b']],
 ['Rust','lava',['#5a2e1a','#a85a2a','#2b1a10']],['Desert Camo','camo',['#d9b98a','#b38b5a','#8a6a3a','#e9d3a8']],['Sandstorm','stripes',['#d9b98a','#c9a56a']],
 ['Tiger','tiger',['#ff9f1c','#1d1b1b']],['Zebra','tiger',['#f4f4f4','#111111']],['Leopard','spots',['#e0b56c','#3a2a1a','#a8743a']],
 ['Woodland Camo','camo',['#4b5320','#2f3a1a','#6b7a3a','#1d1b14']],['Jungle','camo',['#2e7d32','#1b5e20','#81c784','#0d3b12']],['Toxic','drip',['#1d1b1b','#7cff3d']],
 ['Acid Drip','drip',['#3a0f5a','#c6ff3d']],['Slime','bubble',['#4caf50','#b6ff8a']],['Mint Chip','dots',['#b8f5d0','#3a2a1a']],
 ['Arctic Camo','camo',['#e9f1f8','#b9cde0','#8aa4bf','#ffffff']],['Frostbite','marble',['#dff3ff','#7cc8ff']],['Glacier','pixel',['#bfe6ff','#7cc8ff','#e9f7ff','#4d96ff']],
 ['Ocean Wave','tiger',['#1e88e5','#bbdefb']],['Deep Sea','bubble',['#0b1d3a','#4fc3f7']],['Electric','circuit',['#0b0f2a','#ffd23f']],
 ['Neon Grid','grid',['#0b0620','#ff3fa4']],['Synthwave','synth',['#2b0b4a','#ff3fa4','#2ef2ff']],['Vaporwave','synth',['#ff9ad5','#7cf2ff','#ffffff']],
 ['Bubblegum','dots',['#ff8fd0','#ffffff']],['Candy Stripe','stripes',['#ffffff','#ff3b5c']],['Cotton Candy','holo',['#ffb3de','#b3e5ff','#fff0b3']],
 ['Rainbow','rainbow',[]],['Prism','holo',['#ff3b3b','#3bff8a','#3b8aff']],['Holo','holo',['#c0fff4','#e0c0ff','#fff4c0']],
 ['Circuit','circuit',['#0f3d2e','#3bff9a']],['Carbon Fiber','carbon',['#1a1a1a','#3a3a3a']],['Digital Camo','pixel',['#4a5a4a','#6b7a6b','#2f3a2f','#8a9a8a']],
 ['Hex Grid','hex',['#14141f','#2ef2ff']],['Checkerboard','check',['#111111','#f4f4f4']],['Polka Dot','dots',['#e2453c','#ffffff']],
 ['Graffiti','graffiti',['#2b2d3a','#ff3fa4','#ffd23f','#2ef2ff','#7cff3d']],['Comic Pop','comic',['#ffd23f','#e2453c','#1d1b2e']],['Marble','marble',['#f4f1ea','#8a806e']],
 ['Gold Leaf','gold',['#b8892e','#ffd76a','#fff3c4']],['Royal Damask','damask',['#3a0f5a','#e0b13a']],['Diamond Plate','plate',['#9aa4b1','#d9dee6']],
 ['Aurora','aurora',['#061a2a','#3bff9a','#9b8cff']],['Nebula','space',['#0b0620','#9b3bff','#ff3fa4']],['Starfield','space',['#02030a','#1b2a5a','#2b1b5a']],
 ['Black Hole','hole',['#000000','#ff9f1c']],['Cosmic','cosmic',['#05010f','#3b1bff','#ff3bd4']]].map(([n,t,c])=>({n,t,c}));
function drawWrap(i){const W=WRAPS[i],S=64,cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d'),c=W.c;let seed=i*7919+17;
  const rr=()=>(seed=(seed*16807)%2147483647)/2147483647,fill=col=>{g.fillStyle=col;g.fillRect(0,0,S,S)},circ=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  const stars=n=>{for(let k=0;k<n;k++){g.fillStyle=rr()<.8?'#ffffff':'#ffe9a8';const s=rr()<.85?1:2;g.fillRect(rr()*S|0,rr()*S|0,s,s)}};
  switch(W.t){
   case 'flame':fill(c[0]);for(let k=0;k<7;k++){const x=rr()*S,w=8+rr()*10,h=24+rr()*34;for(const [col,f] of [[c[1],1],[c[2],.55]]){g.fillStyle=col;g.beginPath();g.moveTo(x-w*f,S);g.quadraticCurveTo(x-w*f*.3,S-h*f*.6,x+rr()*6-3,S-h*f);g.quadraticCurveTo(x+w*f*.3,S-h*f*.6,x+w*f,S);g.fill()}}break;
   case 'lava':fill(c[0]);for(let k=0;k<9;k++)circ(rr()*S,rr()*S,4+rr()*9,c[1]);g.strokeStyle=c[2];g.lineWidth=1.5;for(let k=0;k<6;k++){g.beginPath();let x=rr()*S,y=rr()*S;g.moveTo(x,y);for(let j=0;j<4;j++){x+=rr()*16-8;y+=rr()*16-8;g.lineTo(x,y)}g.stroke()}break;
   case 'camo':fill(c[0]);for(const col of c.slice(1))for(let k=0;k<6;k++){g.fillStyle=col;g.beginPath();g.ellipse(rr()*S,rr()*S,5+rr()*10,3+rr()*7,rr()*3,0,7);g.fill()}break;
   case 'stripes':fill(c[0]);g.fillStyle=c[1];for(let k=-S;k<S*2;k+=16){g.beginPath();g.moveTo(k,0);g.lineTo(k+8,0);g.lineTo(k+8-S,S);g.lineTo(k-S,S);g.fill()}break;
   case 'tiger':fill(c[0]);g.fillStyle=c[1];for(let y=4;y<S;y+=12){g.beginPath();g.moveTo(0,y);for(let x=0;x<=S;x+=8)g.lineTo(x,y+Math.sin(x/9+y)*3);for(let x=S;x>=0;x-=8)g.lineTo(x,y+4+Math.sin(x/7+y)*2+rr()*2);g.fill()}break;
   case 'spots':fill(c[0]);for(let k=0;k<12;k++){const x=rr()*S,y=rr()*S;circ(x,y,4+rr()*2,c[1]);circ(x,y,2.4,c[2])}break;
   case 'drip':fill(c[0]);g.fillStyle=c[1];g.fillRect(0,0,S,8);for(let x=2;x<S;x+=7){const h=8+rr()*40;g.fillRect(x,0,4,h);circ(x+2,h,3,c[1])}break;
   case 'bubble':fill(c[0]);g.strokeStyle=c[1];g.lineWidth=1.5;for(let k=0;k<12;k++){g.beginPath();g.arc(rr()*S,rr()*S,2+rr()*7,0,7);g.stroke()}break;
   case 'dots':fill(c[0]);for(let y=4;y<S;y+=12)for(let x=(y/12%2)*6+4;x<S;x+=12)circ(x,y,3,c[1]);break;
   case 'marble':fill(c[0]);g.strokeStyle=c[1];for(let k=0;k<5;k++){g.lineWidth=.5+rr()*1.5;g.beginPath();let x=rr()*S,y=0;g.moveTo(x,y);while(y<S){x+=rr()*14-7;y+=6+rr()*8;g.lineTo(x,y)}g.stroke()}break;
   case 'pixel':fill(c[0]);for(let y=0;y<S;y+=8)for(let x=0;x<S;x+=8){g.fillStyle=c[rr()*c.length|0];g.fillRect(x,y,8,8)}break;
   case 'circuit':fill(c[0]);g.strokeStyle=c[1];g.lineWidth=1.5;for(let k=0;k<9;k++){let x=(rr()*8|0)*8+4,y=(rr()*8|0)*8+4;g.beginPath();g.moveTo(x,y);for(let j=0;j<3;j++){rr()<.5?x+=(rr()<.5?-1:1)*16:y+=(rr()<.5?-1:1)*16;g.lineTo(x,y)}g.stroke();circ(x,y,2.5,c[1])}break;
   case 'grid':fill(c[0]);g.strokeStyle=c[1];g.lineWidth=2;g.shadowColor=c[1];g.shadowBlur=4;for(let k=0;k<=S;k+=16){g.beginPath();g.moveTo(k,0);g.lineTo(k,S);g.moveTo(0,k);g.lineTo(S,k);g.stroke()}g.shadowBlur=0;break;
   case 'synth':{const gr=g.createLinearGradient(0,0,0,S);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);g.fillStyle=gr;g.fillRect(0,0,S,S);g.fillStyle=c[2];for(let y=S*.55,h=2;y<S;y+=7,h+=1)g.fillRect(0,y,S,h);break}
   case 'holo':{const gr=g.createLinearGradient(0,0,S,S);c.forEach((col,j)=>gr.addColorStop(j/(c.length-1),col));g.fillStyle=gr;g.fillRect(0,0,S,S);g.fillStyle='#ffffff40';for(let k=0;k<5;k++)g.fillRect(0,rr()*S,S,2);break}
   case 'rainbow':['#ff3b3b','#ff9f1c','#ffd23f','#3bff8a','#2ef2ff','#3b6bff','#9b3bff','#ff3bd4'].forEach((col,j)=>{g.fillStyle=col;g.fillRect(0,j*8,S,8)});break;
   case 'carbon':fill(c[0]);for(let y=0;y<S;y+=8)for(let x=0;x<S;x+=8){g.fillStyle=(x+y)/8%2?c[1]:c[0];g.fillRect(x,y,8,4);g.fillStyle=(x+y)/8%2?c[0]:c[1];g.fillRect(x,y+4,8,4)}break;
   case 'hex':fill(c[0]);g.strokeStyle=c[1];g.lineWidth=1.2;for(let y=0;y<S+8;y+=14)for(let x=(y/14%2)*8;x<S+8;x+=16){g.beginPath();for(let a=0;a<6;a++){const t=a*Math.PI/3;g.lineTo(x+7*Math.cos(t),y+7*Math.sin(t))}g.closePath();g.stroke()}break;
   case 'check':for(let y=0;y<S;y+=16)for(let x=0;x<S;x+=16){g.fillStyle=(x+y)/16%2?c[1]:c[0];g.fillRect(x,y,16,16)}break;
   case 'graffiti':fill(c[0]);g.lineCap='round';for(let k=0;k<7;k++){g.strokeStyle=c[1+(k%(c.length-1))];g.lineWidth=3+rr()*4;g.beginPath();g.moveTo(rr()*S,rr()*S);g.bezierCurveTo(rr()*S,rr()*S,rr()*S,rr()*S,rr()*S,rr()*S);g.stroke()}break;
   case 'comic':fill(c[0]);for(let y=0;y<S;y+=6)for(let x=(y/6%2)*3;x<S;x+=6)circ(x,y,1.6,c[1]);g.strokeStyle=c[2];g.lineWidth=3;g.beginPath();g.moveTo(0,40);for(let x=0;x<=S;x+=8)g.lineTo(x,x/8%2?30:44);g.stroke();break;
   case 'gold':fill(c[0]);for(let k=0;k<30;k++){g.fillStyle=rr()<.5?c[1]:c[2];g.fillRect(rr()*S,rr()*S,2+rr()*6,1+rr()*4)}break;
   case 'damask':fill(c[0]);g.strokeStyle=c[1];g.lineWidth=1.5;for(const [x,y] of [[16,16],[48,48],[48,16],[16,48]]){g.beginPath();g.ellipse(x,y,7,11,0,0,7);g.stroke();g.beginPath();g.ellipse(x,y,2,5,0,0,7);g.stroke();circ(x,y-14,1.8,c[1]);circ(x,y+14,1.8,c[1])}break;
   case 'plate':fill(c[0]);g.fillStyle=c[1];for(let y=0;y<S;y+=8)for(let x=(y/8%2)*4;x<S;x+=8){g.save();g.translate(x+2,y+2);g.rotate((x+y)/8%2?.8:-.8);g.fillRect(-3,-1,6,2);g.restore()}break;
   case 'aurora':fill(c[0]);for(let k=0;k<3;k++){g.strokeStyle=c[1+k%2]+'aa';g.lineWidth=6;g.beginPath();for(let x=0;x<=S;x+=4)g.lineTo(x,18+k*12+Math.sin(x/10+k)*6);g.stroke()}stars(20);break;
   case 'space':case 'cosmic':fill(c[0]);for(let k=0;k<3;k++){const x=rr()*S,y=rr()*S,r=18+rr()*20,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c[1+k%2]+'cc');gr.addColorStop(1,c[1+k%2]+'00');g.fillStyle=gr;g.fillRect(0,0,S,S)}
     stars(W.t==='cosmic'?60:40);if(W.t==='cosmic'){g.strokeStyle='#ffffffaa';g.lineWidth=1;for(let k=0;k<4;k++){const x=rr()*S,y=rr()*S;g.beginPath();g.moveTo(x-4,y);g.lineTo(x+4,y);g.moveTo(x,y-4);g.lineTo(x,y+4);g.stroke()}}break;
   case 'hole':{fill(c[0]);stars(40);const gr=g.createRadialGradient(32,32,6,32,32,26);gr.addColorStop(0,'#000');gr.addColorStop(.45,'#000');gr.addColorStop(.6,c[1]);gr.addColorStop(1,c[1]+'00');g.fillStyle=gr;g.fillRect(0,0,S,S);break}
  }
  return cv}
const WCV=[],WTEX=[],WURL=[],WMAT=[];
const wrapCanvas=i=>WCV[i]||(WCV[i]=drawWrap(i));
const wrapURL=i=>WURL[i]||(WURL[i]=wrapCanvas(i).toDataURL());
const wrapMat=i=>WMAT[i]||(WMAT[i]=new THREE.MeshLambertMaterial({map:(()=>{const t=new THREE.CanvasTexture(wrapCanvas(i));t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})()}));
const getLook=k=>(LO.look&&LO.look[k])||{s:0,w:-1};
const skinName=(k,L)=>L.s===SPECIAL?WSK[k].n:SKINS[L.s].n;
const wrapPart=g=>'all';const wrapped=c=>!'dkn'.includes(c)&&c!=='g2'&&c!=='w2';
let svgUid=0;

const skinOf=(g,L)=>L&&L.s?(L.s===SPECIAL?WSK[g.key]:SKINS[L.s]):null;
const colOf=(c,g,L)=>{const sk=skinOf(g,L),kk=c==='n'?'ne':c;if(sk&&sk[kk])return sk[kk];return ({a:g.col,b:'#24232f',c:g.col2,d:'#7cf2ff',s:'#d9dee6',w:'#ffffff',k:'#ffd2a6',g:'#9fd8ff',m:'#4a4f5c',n:g.ncol||'#2ef2ff',w2:'#d9f5d0',g2:'#2e7d32'})[c]};
function muzZ(g){return g.kind==='sling'?0:g.kind?-.35:-g.len+.12-g.barrel}
function gunSVG(k,L){const g=GUNS[k],P=partsOf(g,L),F=g.front||(L&&L.s===SPECIAL&&WSK[k].front),wp=L&&L.w>=0?wrapPart(g):null,uid='wp'+(svgUid++);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  const X=p=>F?-p.x:-p.z,W=p=>F?p.t:p.l;
  for(const p of P){x0=Math.min(x0,X(p)-W(p)/2);x1=Math.max(x1,X(p)+W(p)/2);y0=Math.min(y0,-p.y-p.h/2-.03);y1=Math.max(y1,-p.y+p.h/2+.03)}
  const pad=.04,sw=Math.max(.006,(x1-x0)/150);const ps=(x1-x0)/3;return `<svg viewBox="${(x0-pad).toFixed(3)} ${(y0-pad).toFixed(3)} ${(x1-x0+pad*2).toFixed(3)} ${(y1-y0+pad*2).toFixed(3)}" aria-hidden="true">`+(wp?`<defs><pattern id="${uid}" patternUnits="userSpaceOnUse" width="${ps.toFixed(3)}" height="${ps.toFixed(3)}"><image href="${wrapURL(L.w)}" width="${ps.toFixed(3)}" height="${ps.toFixed(3)}" preserveAspectRatio="none"/></pattern></defs>`:'')+
  P.map(p=>`<rect x="${(X(p)-W(p)/2).toFixed(3)}" y="${(-p.y-p.h/2).toFixed(3)}" width="${W(p).toFixed(3)}" height="${p.h.toFixed(3)}" rx="0.008" fill="${wp&&wrapped(p.c)?`url(#${uid})`:colOf(p.c,g,L)}" stroke="#1d1b2e" stroke-width="${sw.toFixed(4)}" transform="rotate(${F?(-(p.rz||0)*57.3).toFixed(1):(-p.r*57.3).toFixed(1)} ${X(p).toFixed(3)} ${(-p.y).toFixed(3)})"/>`).join('')+'</svg>'}
const GLOWC={};const glowMat=c=>GLOWC[c]||(GLOWC[c]=new THREE.MeshBasicMaterial({color:c}));
const MCACHE={};const mat=c=>MCACHE[c]||(MCACHE[c]=new THREE.MeshLambertMaterial({color:c}));
const GTEX={};function gunTex(kind){if(GTEX[kind])return GTEX[kind];const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');
  if(kind==='wood'){g.fillStyle='#d8c2a4';g.fillRect(0,0,128,128);for(let i=0;i<46;i++){g.strokeStyle=`rgba(${70+Math.random()*40|0},${40+Math.random()*25|0},20,${(.12+Math.random()*.25).toFixed(2)})`;g.lineWidth=.6+Math.random()*1.8;
      const y=Math.random()*128;g.beginPath();g.moveTo(0,y);for(let x=0;x<=128;x+=16)g.lineTo(x,y+Math.sin(x*.05+i)*2.2+R(-.8,.8));g.stroke()}
    g.fillStyle='rgba(60,30,10,.35)';for(let k=0;k<2;k++){g.beginPath();g.ellipse(R(20,108),R(20,108),R(4,8),R(2,3),0,0,7);g.fill()}}
  else if(kind==='metal'){g.fillStyle='#c8c8c8';g.fillRect(0,0,128,128);for(let i=0;i<220;i++){const v=150+Math.random()*90|0;g.fillStyle=`rgba(${v},${v},${v},.35)`;g.fillRect(0,Math.random()*128,128,1)}
    for(let i=0;i<40;i++){g.fillStyle='rgba(60,60,60,.25)';g.fillRect(Math.random()*128,Math.random()*128,Math.random()*30,1)}}
  else{g.fillStyle='#bdbdbd';g.fillRect(0,0,128,128);for(let i=0;i<1400;i++){const v=150+Math.random()*80|0;g.fillStyle=`rgba(${v},${v},${v},.55)`;g.fillRect(Math.random()*128,Math.random()*128,1.5,1.5)}}
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return GTEX[kind]=t}
const PCACHE={};const metal=c=>PCACHE[c]||(PCACHE[c]=new THREE.MeshPhongMaterial({color:c,map:gunTex('metal'),shininess:80,specular:'#7a808c'}));
const SCACHE={};function surf(kind,c){const k=kind+c;if(SCACHE[k])return SCACHE[k];
  return SCACHE[k]=kind==='metal'?metal(c):kind==='wood'?new THREE.MeshPhongMaterial({color:c,map:gunTex('wood'),shininess:28,specular:'#3a2a1a'}):new THREE.MeshPhongMaterial({color:c,map:gunTex('poly'),shininess:12,specular:'#222222'})}
function buildGun(k,hands,L){const g=GUNS[k],wp=L&&L.w>=0?wrapPart(g):null,grp=new THREE.Group(),inner=new THREE.Group();grp.add(inner);if(g.vrot)inner.rotation.y=Math.PI/2;let top=-1,bot=1;
  for(const p of partsOf(g,L)){const ext=Math.max(p.h,p.cy===1?p.t:0)/2+(p.r?Math.abs(Math.sin(p.r))*p.l/2:0);top=Math.max(top,p.y+ext);bot=Math.min(bot,p.y-ext);const geo=p.cy===2?new THREE.CylinderGeometry(p.t/2,p.t/2,p.h,14):p.cy?new THREE.CylinderGeometry(p.t/2,p.t/2,p.l,14).rotateX(Math.PI/2):new THREE.BoxGeometry(p.t,p.h,p.l);
    const col=colOf(p.c,g,L),sk=p.c==='a'?(g.am||'poly'):p.c==='c'?(g.cm||'poly'):'bms'.includes(p.c)?'metal':p.c==='d'?'lens':'';
    const mt=p.c==='n'?glowMat(col):wp&&wrapped(p.c)?wrapMat(L.w):sk==='lens'?metal(col):sk?surf(sk,col):mat(col);
    const m=new THREE.Mesh(geo,mt);m.position.set(p.x,p.y,p.z);m.rotation.x=p.r;if(p.rz)m.rotation.z=p.rz;m.castShadow=!hands;m.userData.z0=p.z;m.userData.y0=p.y;m.userData.pu=p.x>-.2;m.userData.mv=p.mv||'';if(p.mv==='spin'){m.userData.sa=p.sa;m.userData.sr=p.sr;m.userData.sy=p.sy;m.userData.x0=p.x}inner.add(m)}
  if(hands&&g.kind!=='fist'&&g.kind!=='shield'){const sk=mat('#ffd2a6'),sl=mat('#ffd23f');
    const rh=new THREE.Mesh(new THREE.BoxGeometry(.085,.085,.12),sk);rh.position.set(.005,g.kind?-.07:-.12,.02);grp.add(rh);
    const rs=new THREE.Mesh(new THREE.BoxGeometry(.11,.11,.42),sl);rs.position.set(.04,g.kind?-.15:-.2,.24);rs.rotation.x=.35;grp.add(rs);
    if(!g.kind){const fz=g.pistol?.01:-g.len+.12+g.len*.3;const lh=new THREE.Mesh(new THREE.BoxGeometry(.09,.08,.12),sk);lh.position.set(g.pistol?-.03:-.01,g.pistol?-.15:-.09,fz);grp.add(lh);
      const ls=new THREE.Mesh(new THREE.BoxGeometry(.11,.11,.5),sl);ls.position.set(-.16,-.2,fz+.22);ls.rotation.set(.3,-.55,0);grp.add(ls)}}
  const muz=new THREE.Object3D();muz.position.set(0,g.kind==='sling'?.1:.02,muzZ(g));grp.add(muz);grp.userData.muz=muz;grp.userData.top=top;grp.userData.bot=bot;return grp}

/* ================= entities ================= */
const NAMES=['Verity','Lovity','Falsity','Cruelty','Curiosity','Blankity','Depressidy','Verity II','Cruelty II','Curiosity II','Lovity II'];
const HEADS=['#ffd23f','#ff8fd0','#4d96ff','#ff3b3b','#7ee06d','#ffffff','#ff9f43','#ffd23f','#ff3b3b','#7ee06d','#ff8fd0'];
const COLS=['#ffd23f','#ff8fd0','#4d96ff','#ff3b3b','#7ee06d','#ffffff','#ff9f43','#ffd23f','#ff3b3b','#7ee06d','#ff8fd0'];
const hitbox=[];
function label(text){const cv=document.createElement('canvas');cv.width=256;cv.height=64;const g=cv.getContext('2d');
  g.font='800 34px Nunito, sans-serif';g.textAlign='center';g.lineWidth=7;g.strokeStyle='#1d1b2e';g.strokeText(text,128,44);g.fillStyle='#fff';g.fillText(text,128,44);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),depthWrite:false,fog:false}));s.scale.set(1.8,.45,1);return s}
function face(head,kind){const K=basic('#111111');
  const add=(geo,mat,x,y,z,rz,sx,sy)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(rz)m.rotation.z=rz;if(sx)m.scale.set(sx,sy||sx,1);head.add(m);return m};
  const dot=(x,r)=>add(new THREE.SphereGeometry(r||.045,8,6),K,x,.06,.3);
  const smile=()=>add(new THREE.TorusGeometry(.12,.022,6,14,Math.PI),K,0,-.04,.29,Math.PI);
  const frown=()=>add(new THREE.TorusGeometry(.1,.022,6,14,Math.PI),K,0,-.15,.28);
  const brow=(x,y,rz,w)=>add(new THREE.BoxGeometry(w||.12,.03,.03),K,x,y,.29,rz);
  switch(kind){
   case 'Lovity':{const H=basic('#e2185b');for(const x of [-.11,.11]){const g=new THREE.Group();g.position.set(x,.06,.3);
       for(const d of [-.025,.025]){const c=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),H);c.position.set(d,0,0);g.add(c)}
       const t=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,.03),H);t.position.set(0,-.03,0);t.rotation.z=Math.PI/4;g.add(t);head.add(g)}smile();break}
   case 'Falsity':{dot(-.11);dot(.11);frown();const T=basic('#7cc8ff');for(const x of [-.11,.11]){add(new THREE.SphereGeometry(.03,8,6),T,x*1.05,-.04,.3,0,1,1.7);add(new THREE.SphereGeometry(.025,8,6),T,x*1.12,-.14,.27,0,1,1.7)}break}
   case 'Cruelty':{dot(-.11);dot(.11);brow(-.11,.15,-.45);brow(.11,.15,.45);frown();break}
   case 'Curiosity':{dot(-.11,.058);dot(.11,.042);brow(-.11,.2,.2,.11);brow(.11,.15,0,.1);add(new THREE.TorusGeometry(.045,.018,6,12),K,0,-.1,.3);break}
   case 'Blankity':{dot(-.11);dot(.11);add(new THREE.BoxGeometry(.18,.03,.03),K,0,-.09,.3);break}
   case 'Depressidy':{brow(-.11,.17,.35,.1);brow(.11,.17,-.35,.1);add(new THREE.BoxGeometry(.09,.025,.02),K,-.11,.05,.305,.3);add(new THREE.BoxGeometry(.09,.025,.02),K,.11,.05,.305,-.3);
       add(new THREE.SphereGeometry(.025,8,6),K,-.11,.02,.3);add(new THREE.SphereGeometry(.025,8,6),K,.11,.02,.3);frown();break}
   default:{dot(-.11);dot(.11);smile()}
  }}
const markA=new THREE.MeshBasicMaterial({color:'#4d96ff'}),markB=new THREE.MeshBasicMaterial({color:'#ff3b3b'});
const MAXHP=200;
function makeEnt(name,color,isBot){
  const e={name,color,isBot,p:new V(),v:new V(),onG:false,hp:200,alive:false,kills:0,deaths:0,respawnT:0,yaw:0,lastHit:-9,spawnAt:-9,lastShot:-9,streak:0,multi:0,lastKill:-9,buffT:0};
  {
    const g=new THREE.Group(),bm=lam(color),sk=lam('#ffd2a6'),dk=lam('#2b2a3a'),vs=new THREE.MeshLambertMaterial({color:'#1d1b2e',emissive:'#14324a'});
    const mk=(w,h,d,m,x,y,z,p)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;(p||g).add(o);return o};
    const body=mk(.8,.85,.5,bm,0,1.05,0);e.bodyMat=bm;
    let head;
    if(!isBot){head=mk(.56,.56,.56,sk,0,1.77,0);mk(.6,.2,.6,bm,0,2.08,0);mk(.5,.14,.04,vs,0,1.8,.29)}
    else{
    const hc=isBot?HEADS[NAMES.indexOf(name)]||'#ffffff':'#ffffff';head=new THREE.Mesh(new THREE.SphereGeometry(.33,20,16),lam(hc));head.position.set(0,1.83,0);head.castShadow=true;g.add(head);
    head.add(new THREE.Mesh(new THREE.SphereGeometry(.355,20,16),new THREE.MeshBasicMaterial({color:'#111111',side:THREE.BackSide})));
    face(head,isBot?name.replace(' II',''):'Verity');
    mk(.12,.12,.12,basic('#111111'),0,1.52,0);}mk(.5,.6,.25,dk,0,1.1,-.36);mk(.82,.1,.52,dk,0,.68,0);
    const lL=mk(.32,.7,.36,dk,-.2,.65,0),lR=mk(.32,.7,.36,dk,.2,.65,0);
    for(const o of [lL,lR])o.geometry.translate(0,-.3,0);
    const aL=mk(.22,.7,.26,bm,-.52,1.42,0);aL.geometry.translate(0,-.32,0);
    const aR=new THREE.Group();aR.position.set(.5,1.3,.05);g.add(aR);mk(.22,.26,.62,bm,0,0,.2,aR);mk(.16,.16,.16,sk,0,0,.55,aR);
    body.userData={ent:e,head:false};head.userData={ent:e,head:true};lL.userData=lR.userData={ent:e,head:false};
    if(isBot)hitbox.push(body,head,lL,lR);Object.assign(e,{legs:[lL,lR],armL:aL,armR:aR});
    if(isBot){const lb=label(name);lb.position.y=2.6;g.add(lb);e.mark=new THREE.Mesh(new THREE.OctahedronGeometry(.17),markB);e.mark.position.y=3.05;e.mark.visible=false;g.add(e.mark)}
    e.mesh=g;g.visible=false;scene.add(g);
    Object.assign(e,{wp:null,fireT:1,aimT:0,burst:0,mag:30,relT:0,strafe:1,strafeT:0,stuckT:0,target:null,thinkT:0,walk:0,gun:'ak',gunMesh:null,nades:1});
  }
  return e;
}
const player=makeEnt('You','#ffd23f',false);
const allBots=NAMES.map((n,i)=>makeEnt(n,COLS[i],true));
let bots=allBots.slice(0,7),ents=[player,...bots];
function setBots(n){if(teams&&n>0)n=2*teams-1;bots=allBots.slice(0,n);
  player.team=teams?0:undefined;bots.forEach((b,i)=>{b.team=teams?(i<teams?1:0):undefined;b.mark.visible=!!teams;b.mark.material=teams?(b.team===0?markA:markB):markB});ents=[player,...bots,...remotes];for(const b of allBots.slice(n)){b.alive=false;b.mesh.visible=false;b.kills=0;b.deaths=0}}
function groundAt(x,z,y){for(const s of solids)if(x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1&&s.y1<=y+.65&&s.y1>=y-1.5)return true;return !voidMap&&y<1.5}
function randPt(){const r=S-3,M=MAPS[mapIdx];
  if(M.void||M.levels){const fl=solids.filter(s=>s.x1-s.x0>=4&&s.z1-s.z0>=4&&s.y1<=20&&s.y1>=-.5&&(s.x1-s.x0)*(s.z1-s.z0)>30);
    for(let i=0;i<80;i++){let x,z,y;if(!M.void&&Math.random()<.5){x=R(-r,r);z=R(-r,r);y=0}else{const s=fl[Math.random()*fl.length|0];if(!s)break;x=R(s.x0+.8,s.x1-.8);z=R(s.z0+.8,s.z1-.8);y=s.y1}
      if(!hitS(x,y+.02,z,.6,1.8)&&Math.abs(x)<S+1&&Math.abs(z)<S+1)return new V(x,y,z)}
    if(M.void)return new V(12,0,-14)}for(let i=0;i<80;i++){const x=R(-r,r),z=R(-r,r);if(!hitS(x,0,z,i<60?1.1:.6,1.8))return new V(x,0,z)}return new V(0,0,S*.4)}
function spawn(e){
  let best=null,bd=-1;
  if(teams){const sd=e.team===0?1:-1;for(let i=0;i<30;i++){const s=randPt(),m=s.z*sd+R(0,S*.25);if(m>bd){bd=m;best=s}}}
  else for(let i=0;i<14;i++){const s=randPt();let m=1e9;for(const o of ents)if(o!==e&&o.alive&&!(teams&&o.team===e.team))m=Math.min(m,Math.hypot(o.p.x-s.x,o.p.z-s.z));m+=R(0,6);if(m>bd){bd=m;best=s}}
  const pt=best||randPt();
  e.p.copy(pt);e.v.set(0,0,0);e.hp=MAXHP;e.alive=true;e.lastHit=-9;e.spawnAt=now;e.streak=0;e.multi=0;e.buffT=0;
  e.yaw=Math.atan2(-pt.x,-pt.z);
  if(e.isBot){e.mesh.visible=true;e.mesh.rotation.x=0;e.dieT=0;e.wp=null;e.slT=0;e.wantDbl=false;e.fireT=R(.8,1.5);e.target=null;e.nades=1;
    const pick=a=>a[Math.random()*a.length|0];e.lo={p:pick(PRIM),s:pick(BSEC),m:pick(BMEL)};e.looks={};
    for(const sl of ['p','s','m']){const k=e.lo[sl],r=Math.random();e.looks[k]={s:r<.3?SPECIAL:r<.7?1+(Math.random()*(SKINS.length-1)|0):0,w:Math.random()<.35?Math.random()*WRAPS.length|0:-1}}
    e.mags={p:GUNS[e.lo.p].mag,s:GUNS[e.lo.s].inf?999:GUNS[e.lo.s].mag,m:0};e.slot=null;e.relT=0;e.pEmptyAt=0;botSwitch(e,'p',true)}
  else{yaw=Math.atan2(pt.x,pt.z);pitch=0;equip()}
}

/* ================= player loadout ================= */
const DEF={p:'ak',s:'pis',m:'fist',u:'nade',sens:1};
const KDEF={fwd:'KeyW',back:'KeyS',left:'KeyA',right:'KeyD',jump:'Space',sprint:'ShiftLeft',slide:'KeyC',inspect:'KeyF',reload:'KeyR',util:'KeyG',s1:'Digit1',s2:'Digit2',s3:'Digit3',s4:'Digit4',swap:'KeyQ',melee:'KeyE',cam:'KeyV',board:'Tab',pause:'KeyP'};
const KLAB={fwd:'Move forward',back:'Move back',left:'Move left',right:'Move right',jump:'Jump / double jump',sprint:'Sprint',slide:'Slide',inspect:'Inspect weapon',reload:'Reload',util:'Use utility',s1:'Primary',s2:'Secondary',s3:'Melee',s4:'Utility slot',swap:'Quick swap',melee:'Quick melee',cam:'Switch camera',board:'Scoreboard',pause:'Pause'};
let KB=Object.assign({},KDEF);
const kname=c=>!c?'—':c.startsWith('Key')?c.slice(3):c.startsWith('Digit')?c.slice(5):({Space:'Space',ShiftLeft:'Left Shift',ShiftRight:'Right Shift',ControlLeft:'Left Ctrl',ControlRight:'Right Ctrl',AltLeft:'Left Alt',Tab:'Tab',CapsLock:'Caps Lock',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Backquote:'`'})[c]||c;
let LO=Object.assign({},DEF);
try{const kb=JSON.parse(localStorage.getItem('block-arena-keys'));if(kb)for(const k in KDEF)if(typeof kb[k]==='string')KB[k]=kb[k]}catch(e){}
try{const d=JSON.parse(localStorage.getItem('block-arena-lo'));if(d)for(const [k,s] of [['p',0],['s',1],['m',2],['u',3]])if(GUNS[d[k]]&&GUNS[d[k]].slot===s)LO[k]=d[k];if(d&&d.sens)LO.sens=d.sens;if(d&&d.tp)LO.tp=d.tp;if(d&&[20,30,40,50].includes(d.goal))LO.goal=d.goal;if(d&&d.look&&typeof d.look==='object')LO.look=d.look;if(d&&[0,1,2].includes(d.gfx))LO.gfx=d.gfx;if(d&&typeof d.vol==='number')LO.vol=Math.max(0,Math.min(1,d.vol));if(d&&d.fps)LO.fps=1}catch(e){}
if(!LO.look)LO.look={};
/* ================= coins & tasks ================= */
const FREE=['ak','pis','fist','nade'];
const PRICE={flame:1500,rpg:2000,mini:1800,gl:1600,epis:1200,spray:900,exo:1400,scythe:1500,katana:1500,freeze:1300,warp:1300,smg:600,aug:1200,sn:1500,uzi:400,rev:800,sling:600,knife:400,kunai:1200,shield:900,medkit:500,molotov:700,horn:1000};
const TK=(id,n,r,goal,v)=>({id,n,r,goal,v});
const TASKS=[
 TK('m10','Get 10 eliminations in one match',100,10,s=>s.bestM),TK('m25','Get 25 eliminations in one match',300,25,s=>s.bestM),
 TK('h5','Get 5 headshots in one match',200,5,s=>s.bestH),TK('st10','Get 10 eliminations in a row without dying',400,10,s=>s.bestSt),
 TK('rmp','Get a RAMPAGE (4 quick eliminations)',500,1,s=>s.rampage),TK('mel','Get 30 melee eliminations',400,30,s=>s.mel),
 TK('e100','Get 100 eliminations',500,100,s=>s.elims),TK('e500','Get 500 eliminations',1500,500,s=>s.elims),
 TK('f1','Win a Free For All match',150,1,s=>s.w.ffa),TK('f5','Win 5 Free For All matches',500,5,s=>s.w.ffa),TK('f25','Win 25 Free For All matches',2000,25,s=>s.w.ffa),
 TK('a3','Win 3 1v1 matches',300,3,s=>s.w[1]),TK('a10','Win 10 1v1 matches',1000,10,s=>s.w[1]),
 TK('b3','Win 3 2v2 matches',300,3,s=>s.w[2]),TK('b10','Win 10 2v2 matches',1000,10,s=>s.w[2]),
 TK('c3','Win 3 3v3 matches',300,3,s=>s.w[3]),TK('c10','Win 10 3v3 matches',1000,10,s=>s.w[3]),
 TK('nd','Win a match without dying once',800,1,s=>s.flawless),TK('hard','Win 3 matches on Hard',800,3,s=>s.hard)];
const PG={coins:0,owned:[],done:{},s:{elims:0,mel:0,bestM:0,bestH:0,bestSt:0,rampage:0,flawless:0,hard:0,w:{ffa:0,1:0,2:0,3:0}}};
try{const d=JSON.parse(localStorage.getItem('kv-progress'));if(d){if(d.coins>=0)PG.coins=Math.floor(d.coins);if(Array.isArray(d.owned))PG.owned=d.owned.filter(k=>PRICE[k]);if(d.done&&typeof d.done==='object')PG.done=d.done;if(d.codes&&typeof d.codes==='object')PG.codes=d.codes;if(d.daily&&typeof d.daily==='object')PG.daily={day:String(d.daily.day||''),streak:+d.daily.streak||0};
  if(d.s)for(const k in PG.s)if(k==='w'){if(d.s.w)for(const m in PG.s.w)PG.s.w[m]=+d.s.w[m]||0}else PG.s[k]=+d.s[k]||0}}catch(e){}
const savePG=()=>{try{localStorage.setItem('kv-progress',JSON.stringify(PG))}catch(e){}};
const owns=k=>FREE.includes(k)||PG.owned.includes(k);
for(const s of ['p','s','m','u'])if(!owns(LO[s]))LO[s]=DEF[s];
const coinHTML=n=>`<i class="ci"></i>${n.toLocaleString('en-US')}`;
function renderCoins(){for(const id of ['coinBox','coinBox2','coinBox3','coinBox4']){const b=document.getElementById(id);if(b)b.innerHTML=coinHTML(PG.coins)}}
let ms=null,toastQ=[],toastT=0;
function toast(t1,t2){toastQ.push([t1,t2]);if(!toastT)nextToast()}
function nextToast(){const q=toastQ.shift(),el=document.getElementById('toast');if(!q){el.style.display='none';toastT=0;return}
  el.innerHTML='';el.append(q[0]);const sm=document.createElement('small');sm.textContent=q[1];el.append(sm);el.style.display='block';toastT=setTimeout(nextToast,2600)}
function checkTasks(){let got=false;for(const t of TASKS)if(!PG.done[t.id]&&t.v(PG.s)>=t.goal){PG.done[t.id]=1;PG.coins+=t.r;if(ms)ms.coins+=t.r;got=true;toast(`TASK DONE · +${t.r} coins`,t.n);sfx(784,.25,'triangle',.07)}
  savePG();renderCoins();return got}
function msKill(by,t,how,head){if(!ms||trainer||net||state!=='play')return;
  if(t===player){ms.dead++;return}
  if(by!==player)return;
  ms.k++;if(head)ms.h++;ms.best=Math.max(ms.best,player.streak);ms.coins+=2;PG.coins+=2;PG.s.elims++;
  if(Object.values(GUNS).some(g=>g.melee&&g.name===how)||how==='Kunai')PG.s.mel++;
  PG.s.bestM=Math.max(PG.s.bestM,ms.k);PG.s.bestH=Math.max(PG.s.bestH,ms.h);PG.s.bestSt=Math.max(PG.s.bestSt,player.streak);if(player.multi>=4)PG.s.rampage++;
  checkTasks()}
function msEnd(won){if(!ms||trainer||net)return '';const m=ms;let add=10;
  if(won){add+=teams?40:50;PG.s.w[teams||'ffa']++;if(diff===DIFF[2])PG.s.hard++;if(m.dead===0)PG.s.flawless++}
  PG.coins+=add;m.coins+=add;checkTasks();ms=null;savePG();renderCoins();
  return `+${m.coins} coins this match${won?' (win bonus included)':''}`}
function renderTasks(){const done=TASKS.filter(t=>PG.done[t.id]).length;
  document.getElementById('tkList').innerHTML=TASKS.map(t=>{const v=Math.min(t.goal,t.v(PG.s)),d=!!PG.done[t.id];
    return `<div class="tk${d?' done':''}"><b>${t.n}</b><small>${d?'Done':`${v} / ${t.goal}`} · reward ${t.r} coins</small><div class="bar"><i style="width:${(d?100:v/t.goal*100).toFixed(0)}%"></i></div></div>`}).join('')+
    `<p class="note" style="grid-column:1/-1;margin:4px 0 0">${done} of ${TASKS.length} tasks done</p>`}
const saveLO=()=>{try{localStorage.setItem('block-arena-lo',JSON.stringify(LO))}catch(e){}};
let slots=['ak','pis','knife','nade'],cur=0,mags=[30,12,0,0],relT=0,fireCD=0,kick=0,zoomed=false,mouseDown=false,fired=false,yaw=0,pitch=0,swingT=0,drawT=0,utilN=2,utilCD=0,kunaiN=3,kunaiT=0,hornCD=0,dblUsed=false,qmCD=0;
let slideK=0,boltT=0,adsK=0,swX=0,swY=0,swPY=0,swPP=0,landK=0,wasG=true;
let slideT=0,slideCD=0,slideX=0,slideZ=0,eyeH=1.6;
function trySlide(){if(!player.alive||!player.onG||slideCD>0||state!=='play')return;const hs=Math.hypot(player.v.x,player.v.z);if(hs<2.5)return;
  slideT=.8;slideCD=1.2;slideX=player.v.x/hs;slideZ=player.v.z/hs;noise(.5,.06,700)}
const canDouble=()=>slots[cur]==='kunai'||slots[cur]==='fist';
const utilTxt=()=>LO.u==='horn'?(hornCD>0?Math.ceil(hornCD)+' s':'ready'):'×'+utilN;
function doJump(){if(!player.alive||state!=='play')return;if(player.onG){player.v.y=8.5;player.onG=false;dblUsed=false}
  else if(canDouble()&&!dblUsed){dblUsed=true;player.v.y=8.2;burst(new V(player.p.x,player.p.y+.1,player.p.z),'#ffffff',8,2);sfx(520,.12,'triangle',.05)}}
const viewGuns={};let tp=false;
const muzOf=k=>(tp&&!zoomed&&player.gunMesh?player.gunMesh:viewGuns[k]).userData.muz.getWorldPosition(new V());
const BSEC=['uzi','pis','rev','epis'],BMEL=['fist','knife','kunai','katana','scythe'];
function botSwitch(e,sl,first){if(e.slot===sl)return;if(e.slot)e.mags[e.slot]=e.mag;
  if(sl==='p'&&e.pEmptyAt&&now-e.pEmptyAt>GUNS[e.lo.p].rel){e.mags.p=GUNS[e.lo.p].mag;e.pEmptyAt=0}
  e.slot=sl;const k=e.lo[sl];e.gun=k;e.mag=e.mags[sl];e.relT=0;e.burst=0;if(!first)e.fireT=Math.max(e.fireT||0,.3);
  if(e.gunMesh){e.armR.remove(e.gunMesh);e.gunMesh.traverse(o=>o.geometry&&o.geometry.dispose())}
  const L=e.looks[k];e.gunMesh=buildGun(k,false,L);e.gunMesh.scale.setScalar(1.25);e.gunMesh.rotation.y=Math.PI;e.gunMesh.position.set(0,.05,.5);e.armR.add(e.gunMesh)}
function setPGun(k){if(player.gunMesh)player.armR.remove(player.gunMesh);player.gunMesh=buildGun(k,false,getLook(k));player.gunMesh.scale.setScalar(1.25);player.gunMesh.rotation.y=Math.PI;player.gunMesh.position.set(0,.05,.5);player.armR.add(player.gunMesh)}
const flash=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,'rgba(255,255,230,1)');gr.addColorStop(.25,'rgba(255,220,120,.95)');gr.addColorStop(.6,'rgba(255,140,40,.45)');gr.addColorStop(1,'rgba(255,90,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
  g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,230,160,.8)';for(let i=0;i<6;i++){g.save();g.translate(32,32);g.rotate(i*Math.PI/3+R(-.2,.2));g.beginPath();g.moveTo(-2.5,0);g.lineTo(0,-31);g.lineTo(2.5,0);g.fill();g.restore()}
  const t=new THREE.CanvasTexture(cv),m=new THREE.MeshBasicMaterial({map:t,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}),grp=new THREE.Group();
  const a=new THREE.Mesh(new THREE.PlaneGeometry(.22,.22),m);grp.add(a);{const q=new THREE.Mesh(new THREE.PlaneGeometry(.14,.3),m);q.rotation.x=Math.PI/2;q.position.z=-.1;grp.add(q)}{const q=new THREE.Mesh(new THREE.PlaneGeometry(.3,.14),m);q.rotation.y=Math.PI/2;q.position.z=-.1;grp.add(q)}
  grp.visible=false;return grp})();
function showGun(){for(const k in viewGuns)viewGuns[k].visible=false;const k=slots[cur];
  if(!viewGuns[k]){viewGuns[k]=buildGun(k,true,getLook(k));camera.add(viewGuns[k])}
  viewGuns[k].visible=true;viewGuns[k].userData.muz.add(flash);flash.visible=false;drawT=.3;setPGun(k)}
function equip(){slideT=0;slideCD=0;dashT=0;deflT=0;beamT=0;spinK=0;beamLine.visible=false;eyeH=1.6;slots=[LO.p,LO.s,LO.m,LO.u];if(trainer)slots[0]=trainer.w;mags=slots.map(k=>GUNS[k].mag||0);cur=0;relT=0;zoomed=false;utilN=GUNS[LO.u].uses;kunaiN=3;showGun()}
let inspectT=0;
function startInspect(){if(!player.alive||relT>0||swingT>0)return;inspectT=2.4;const k=slots[cur],L=getLook(k);hint(`${GUNS[k].name} · ${skinName(k,L)} skin · ${L.w>=0?WRAPS[L.w].n+' wrap':'no wrap'}`)}
function sw(i){inspectT=0;if(i===cur||!player.alive||trainer)return;cur=i;relT=0;zoomed=false;fireCD=.2;showGun();sfx(300,.05,'triangle',.04)}
function reload(){inspectT=0;const g=GUNS[slots[cur]];if(!g.mag||g.inf||relT>0||mags[cur]===g.mag)return;relT=g.rel;zoomed=false;sfx(900,.06,'triangle',.05);setTimeout(()=>sfx(600,.06,'triangle',.05),g.rel*600)}
const curSpread=()=>{const g=GUNS[slots[cur]];if(!g.spread)return 0;const mv=Math.hypot(player.v.x,player.v.z)>1;let s=g.spread*(mv?1.7:1)*(player.onG?1:2.2);if(g.zoom&&zoomed)s=g.zoom<30?.0015:.003;else if(zoomed)s*=.45;return s};
function hitMark(head){const hm=$('hit');hm.className=head?'head':'';hm.style.opacity=1;clearTimeout(hm._t);hm._t=setTimeout(()=>hm.style.opacity=0,130);sfx(head?1500:1050,.05,'square',.05)}
const targetsAlive=()=>walls.concat(hitbox.filter(m=>m.userData.ent.alive),trainer?trainer.tg.map(t=>t.m):[]);
/* ---------- particles (fire, mist, smoke, sparks, money) ---------- */
const PTEX={};function ptex(kind){if(PTEX[kind])return PTEX[kind];const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d');
  if(kind==='bill'){c.fillStyle='#7ee06d';c.fillRect(4,18,56,28);c.strokeStyle='#2e7d32';c.lineWidth=3;c.strokeRect(6,20,52,24);c.fillStyle='#2e7d32';c.font='bold 20px sans-serif';c.textAlign='center';c.fillText('$',32,40)}
  else{const gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.45,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.fillRect(0,0,64,64)}
  return PTEX[kind]=new THREE.CanvasTexture(cv)}
const pfx=[];
function pfxSpawn(pos,vel,life,size,col,add,kind){let q=pfx.find(o=>o.t<=0);
  if(!q){if(pfx.length>=160)return;const m=new THREE.Sprite(new THREE.SpriteMaterial({map:ptex('soft'),transparent:true,depthWrite:false,fog:false}));scene.add(m);q={m,v:new V(),t:0};pfx.push(q)}
  const M=q.m.material;M.map=ptex(kind||'soft');M.color.set(col);M.blending=add?THREE.AdditiveBlending:THREE.NormalBlending;M.needsUpdate=true;
  q.m.position.copy(pos);q.v.copy(vel);q.t=q.life=life;q.s0=size;q.g=kind==='bill'?-4:add?0:-1;q.m.visible=true;q.m.scale.setScalar(size)}
function pfxUpdate(dt){for(const q of pfx){if(q.t<=0)continue;q.t-=dt;const k=1-q.t/q.life;q.v.y+=q.g*dt;q.v.multiplyScalar(Math.max(0,1-dt*1.5));q.m.position.addScaledVector(q.v,dt);
  q.m.scale.setScalar(q.s0*(1+k*1.6));q.m.material.opacity=Math.max(0,1-k);if(q.t<=0)q.m.visible=false}}
const FX={fire:['#ff7a2f','#ffd23f','#ff3b1f'],green:['#7cff3d','#c6ff3d','#2e7d32'],mist:['#ff9ad5','#ffd6ef','#ff5ab4'],yellow:['#ffe066','#fff6b0','#c9a400']};
function streamFire(g,o,dir,mz,by,fx){const cos=Math.cos(g.flame?.22:.32);let hitAny=false;
  for(const e of ents){if(e===by||!e.alive)continue;if(teams&&e.team===by.team)continue;const c=eye(e);c.y-=.5;const v=c.clone().sub(o);const d=v.length();if(d>g.range)continue;v.normalize();if(v.dot(dir)<cos)continue;if(!clear(o,c))continue;
    damage(e,g.dmg,by,g.name,false);hitAny=true;if(g.flame){e.burnT=2.4;e.burnBy=by}else e.slowT=1.5}
  if(hitAny&&by===player&&now-(by.hmT||0)>.15){by.hmT=now;hitMark(false)}
  const pal=FX[fx]||(g.flame?FX.fire:FX.mist);
  for(let i=0;i<(g.flame?3:2);i++){const v=dir.clone().multiplyScalar(g.flame?R(11,15):R(7,9)).add(new V(R(-1.2,1.2),R(-.6,1.2),R(-1.2,1.2)));
    pfxSpawn(mz.clone().addScaledVector(dir,.1),v,g.flame?R(.45,.6):R(.55,.75),g.flame?.25:.3,pal[i%3],g.flame)}
  if(Math.random()<.35)noise(.1,.04,g.flame?500:5000)}
function moneyFx(mz,d){for(let i=0;i<2;i++)pfxSpawn(mz.clone(),d.clone().multiplyScalar(R(5,9)).add(new V(R(-1.5,1.5),R(.5,2),R(-1.5,1.5))),1.1,.13,'#ffffff',false,'bill')}
/* burning, slowed and frozen players */
function statusUpdate(dt){for(const e of ents){if(!e.alive){e.burnT=e.slowT=e.frzT=0;continue}
  if(e.burnT>0){e.burnT-=dt;e.burnAcc=(e.burnAcc||0)+dt*10;if(Math.random()<dt*14)pfxSpawn(new V(e.p.x+R(-.3,.3),e.p.y+R(.3,1.6),e.p.z+R(-.3,.3)),new V(0,R(1.5,3),0),.4,.22,FX.fire[Math.random()*3|0],true);
    if(e.burnAcc>=5){damage(e,e.burnAcc,e.burnBy,'Fire',false);e.burnAcc=0}}
  if(e.slowT>0)e.slowT-=dt;
  if(e.frzT>0){e.frzT-=dt;if(e.bodyMat)e.bodyMat.emissive.set(e.frzT>0?'#2a7fd0':'#000000')}
  else if(e.frz>0)e.frz=Math.max(0,e.frz-dt*.5)}}
function pMelee(g,quick){fireCD=g.rate;swingT=.28;
  const o=camera.getWorldPosition(new V()),base=camera.getWorldDirection(new V());
  if(g.kind==='kunai'&&kunaiN>0&&!quick){kunaiN--;if(kunaiT<=0)kunaiT=4;
    const pos=o.clone().addScaledVector(base,.5).add(new V(0,-.05,0));
    launch(player,pos,base.clone().multiplyScalar(40),g.dmg,'Kunai',4,'kunai');noise(.12,.05,4000);return}
  noise(.12,.05,g.kind==='shield'?900:3000);
  if(g.sweep){let n=0;for(const e of ents){if(e===player||!e.alive||(teams&&e.team===player.team))continue;const c=eye(e);c.y-=.5;const v=c.clone().sub(o),d=v.length();if(d>g.range)continue;v.y*=.4;v.normalize();
      if(v.dot(new V(base.x,base.y*.4,base.z).normalize())<.55||!clear(o,c))continue;damage(e,g.dmg,player,g.name,false);burst(c,'#ff3b3b',6);n++}
    for(let i=0;i<8;i++){const a=-.9+i*.25,dv=new V(base.x*Math.cos(a)-base.z*Math.sin(a),0,base.x*Math.sin(a)+base.z*Math.cos(a));pfxSpawn(o.clone().addScaledVector(dv,2.2).add(new V(0,-.3,0)),dv.multiplyScalar(1.5),.25,.25,'#e9eef5',true)}
    if(n)hitMark(false);sfx(180,.18,'sawtooth',.04);return}
  const h=castAll(o,base,g.range);
  if(h&&h.object.userData.ent){const e=h.object.userData.ent;damage(e,g.kind==='kunai'?40:g.dmg,player,g.name,false);hitMark(false);burst(h.point,'#ff3b3b',6);
    if(g.kind==='shield'||g.kind==='fist'){const push=new V(base.x,0,base.z).normalize().multiplyScalar(g.kind==='shield'?9:4);e.v.x+=push.x;e.v.z+=push.z;e.v.y=3}}
  else if(h)sfx(200,.05,'square',.04)}
let dashT=0,dashCD=0,deflT=0,deflCD=0,dashHit=null,dashD=new V(),spinK=0,spinA=0,beamT=0,beamAcc=0;
function meleeSpecial(){const k=slots[cur];if(!player.alive||state!=='play'||trainer)return;
  if(k==='scythe'){if(dashCD>0){hint(`Dash ready in ${Math.ceil(dashCD)} s`);return}dashCD=4;dashT=.32;dashHit=new Set();dashD.set(-Math.sin(yaw),0,-Math.cos(yaw));player.v.y=Math.max(player.v.y,3);swingT=.28;sfx(140,.25,'sawtooth',.05);noise(.25,.08,800)}
  else if(k==='katana'){if(deflCD>0){hint(`Deflect ready in ${Math.ceil(deflCD)} s`);return}deflCD=5;deflT=.8;swingT=.28;sfx(1600,.12,'triangle',.05);hint('Deflecting!')}}
function quickMelee(){if(!player.alive||state!=='play'||trainer)return;const g=GUNS[LO.m];
  if(GUNS[slots[cur]].melee){if(fireCD<=0)pShoot();return}
  if(qmCD>0)return;qmCD=Math.max(.6,g.rate+.25);inspectT=0;zoomed=false;pMelee(g,true);fireCD=Math.max(fireCD,.3);kick=.1;sfx(260,.08,'triangle',.05)}
const shells=[],shellG=new THREE.CylinderGeometry(.012,.012,.05,6).rotateZ(Math.PI/2),shellM=new THREE.MeshPhongMaterial({color:'#d4a53a',shininess:80,specular:'#ffe9a8'});
function ejectShell(g){if(g.proj||g.kind==='sling'||(LO.gfx??2)===0)return;let sh=shells.find(q=>q.t<=0);if(!sh){if(shells.length>=24)return;sh={m:new THREE.Mesh(shellG,shellM),v:new V(),t:0};scene.add(sh.m);shells.push(sh)}
  const f=camera.getWorldDirection(new V()),rt=new V(-f.z,0,f.x).normalize(),p=camera.getWorldPosition(new V());
  sh.m.position.copy(p).addScaledVector(f,.45).addScaledVector(rt,.12).add(new V(0,-.1,0));sh.v.copy(rt).multiplyScalar(R(2,3)).add(new V(0,R(1.8,2.6),0)).addScaledVector(f,R(-.5,.3)).add(player.v.clone().multiplyScalar(.8));
  sh.t=1.1;sh.m.visible=true;sh.m.rotation.set(R(0,3),R(0,3),R(0,3))}
function shellUpdate(dt){for(const q of shells){if(q.t<=0)continue;q.t-=dt;q.v.y-=grav*dt;q.m.position.addScaledVector(q.v,dt);q.m.rotation.x+=dt*14;q.m.rotation.y+=dt*9;
  const gy=groundY(q.m.position.x,q.m.position.z,q.m.position.y+.1);if(q.m.position.y<gy+.012){q.m.position.y=gy+.012;q.v.y*=-.3;q.v.x*=.5;q.v.z*=.5;if(Math.abs(q.v.y)>.4&&player.alive&&q.t>.5)sfx(2400+R(0,800),.03,'triangle',.012)}
  if(q.t<=0)q.m.visible=false}}
function pShoot(){
  const k=slots[cur],g=GUNS[k];if(fireCD>0||relT>0||drawT>.15||!player.alive)return;
  fired=true;inspectT=0;
  if(g.util){if(isThrow(LO.u))startHold();else pUtil();return}
  if(g.melee){pMelee(g);return}
  const o=camera.getWorldPosition(new V()),base=camera.getWorldDirection(new V());
  if(g.proj){fireCD=g.rate;kick=.08;player.lastShot=now;const mz=muzOf(k);
    launch(player,mz,base.clone().multiplyScalar(g.pspeed).add(new V(0,1.2,0)),g.dmg,g.name,g.pgrav,'stone');sfx(320,.12,'triangle',.06);return}
  const SK=skinOf(g,getLook(k));
  if(g.rocket||g.lob||g.orb){if(mags[cur]<=0){reload();return}mags[cur]--;fireCD=g.rate;kick=.16;player.lastShot=now;const mz=muzOf(k);
    const v=base.clone().multiplyScalar(g.pspeed);if(g.lob)v.y+=3;
    launch(player,mz,v,g.dmg,g.name,g.lob?g.pgrav:0,g.rocket?'rocket':g.lob?'glnade':'orb',SK&&SK.fx);if(ms)ms.shots++;
    flash.visible=true;flash.scale.setScalar(1.6);setTimeout(()=>flash.visible=false,60);slideK=1;noise(g.rocket?.5:.2,g.rocket?.2:.1,g.rocket?600:1200);sfx(g.snd,.15,'sawtooth',.05);
    if(mags[cur]===0)setTimeout(reload,250);return}
  if(g.flame||g.mist){if(mags[cur]<=0){reload();return}mags[cur]--;fireCD=g.rate;player.lastShot=now;streamFire(g,o,base,muzOf(k),player,SK&&SK.fx);if(mags[cur]===0)setTimeout(reload,180);return}
  if(g.spin&&spinK<1)return;
  if(!g.inf){if(mags[cur]<=0){reload();return}mags[cur]--}
  fireCD=g.rate;if(trainer)trainer.shots++;if(ms)ms.shots++;kick=Math.min(.25,kick+(g.dmg>40?.14:g.dmg>24?.05:.035));player.lastShot=now;
  const sp=curSpread(),mz=muzOf(k);let anyHit=false,head=false;
  const d=base.clone().add(new V(R(-sp,sp),R(-sp,sp),R(-sp,sp))).normalize();
  const h=castAll(o,d,160);const end=h?h.point:o.clone().addScaledVector(d,160);
  tracer(zoomed?o.clone().add(new V(0,-.1,0)):mz,end,(SK&&SK.tr)||g.tr||'#fff3a0');if(SK&&SK.money)moneyFx(mz,d);if(net)net.sh={n:++net.shn,a:[r2(mz.x),r2(mz.y),r2(mz.z)],b:[r2(end.x),r2(end.y),r2(end.z)]};
  if(h){const ud=h.object.userData;if(ud.tgt)trHit(h.object,h.point);else if(ud.ent){anyHit=true;head=ud.head;damage(ud.ent,g.dmg*(ud.head?2:1),player,g.name,ud.head);burst(h.point,'#ff3b3b',3)}
    else{burst(h.point,'#d8d2c0',2,2);decal(h)}}
  if(anyHit){hitMark(head);if(ms)ms.hits++}
  ejectShell(g);
  flash.visible=true;flash.rotation.z=R(0,3);flash.scale.setScalar(R(.75,1.25)*(g.dmg>40?1.35:1));setTimeout(()=>flash.visible=false,40);slideK=1;if(g.name==='Sniper')boltT=.0001;muzLight.intensity=1.6;
  if(g.dmg>40)noise(.3,.18,1800);else noise(.08,.08,3500);sfx(g.snd,.08,'sawtooth',.05);
  if(!g.inf&&mags[cur]===0)setTimeout(reload,180);
}
let nadeHold=null;const isThrow=k=>k==='nade'||k==='molotov'||k==='warp';
const trajN=48,trajLine=new THREE.Line(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(trajN*3),3)),new THREE.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.9,depthTest:false,fog:false}));
trajLine.renderOrder=9;trajLine.frustumCulled=false;trajLine.visible=false;scene.add(trajLine);
const trajEnd=new THREE.Mesh(new THREE.TorusGeometry(.7,.08,6,24),new THREE.MeshBasicMaterial({color:'#ff5a5f',depthTest:false,fog:false}));trajEnd.rotation.x=Math.PI/2;trajEnd.renderOrder=9;trajEnd.visible=false;scene.add(trajEnd);
const nadePow=()=>nadeHold?Math.max(.18,1-nadeHold.t/1.3):1;
function nadeVel(pw){const d=camera.getWorldDirection(new V());return d.clone().multiplyScalar(17*pw).add(new V(player.v.x*.5,1.2+2.3*pw,player.v.z*.5))}
function startHold(){const g=GUNS[LO.u];if(!isThrow(LO.u)||nadeHold||!player.alive||utilCD>0||trainer||state!=='play'||utilN<=0)return;nadeHold={t:0};inspectT=0}
function releaseHold(){if(!nadeHold)return;const pw=nadePow();nadeHold=null;trajLine.visible=trajEnd.visible=false;pUtil(pw)}
function holdUpdate(dt){if(!nadeHold){trajLine.visible=trajEnd.visible=false;return}
  if(!player.alive||state!=='play'||utilN<=0){nadeHold=null;trajLine.visible=trajEnd.visible=false;return}
  nadeHold.t+=dt;const d=camera.getWorldDirection(new V()),p=camera.getWorldPosition(new V()).addScaledVector(d,.6),v=nadeVel(nadePow()),a=trajLine.geometry.attributes.position.array;
  let n=0,hit=false;const st=.045;
  for(;n<trajN;n++){a[n*3]=p.x;a[n*3+1]=p.y;a[n*3+2]=p.z;if(hit)continue;
    for(let k=0;k<2;k++){v.y-=grav*.8*st;p.addScaledVector(v,st);if(hitS(p.x,p.y-.12,p.z,.12,.24)||(!voidMap&&p.y<.13)){hit=true;break}}}
  trajLine.geometry.attributes.position.needsUpdate=true;trajLine.visible=true;
  trajEnd.visible=hit;if(hit){trajEnd.position.set(p.x,groundY(p.x,p.z,p.y+.5)+.06,p.z)}}
function pUtil(pw){const g=GUNS[LO.u];if(!player.alive||utilCD>0||trainer)return;if(pw===undefined)pw=1;
  if(g.kind==='horn'){if(hornCD>0){hint(`Warhorn ready in ${Math.ceil(hornCD)} s`);return}}else if(utilN<=0)return;
  if(g.kind==='medkit'&&player.hp>=MAXHP){hint('Health is already full');return}
  if(g.kind==='horn')hornCD=g.cd;else utilN--;utilCD=.8;swingT=.28;
  if(g.kind==='nade'||g.kind==='molotov'||g.kind==='warp'){const d=camera.getWorldDirection(new V());
    throwNade(player,camera.getWorldPosition(new V()).addScaledVector(d,.6),nadeVel(pw),g.kind)}
  else if(g.kind==='horn'){player.buffT=8;player.hp=Math.min(MAXHP,player.hp+40);banner('WAR CRY!','+30% speed · +25% damage');
    sfx(220,1.1,'sawtooth',.06);sfx(277,1.1,'sawtooth',.05);sfx(330,1.1,'sawtooth',.04)}
  else if(g.kind==='freeze'){beamT=2.5;sfx(1200,.4,'sine',.04)}
  else if(g.kind==='medkit'){player.hp=Math.min(MAXHP,player.hp+100);const h=$('heal');h.style.opacity=1;setTimeout(()=>h.style.opacity=0,300);sfx(660,.2,'triangle',.06);setTimeout(()=>sfx(990,.25,'triangle',.06),120)}
}
const beamLine=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new V(),new V(0,0,-1)]),new THREE.LineBasicMaterial({color:'#9fe8ff',transparent:true,opacity:.9,fog:false}));beamLine.frustumCulled=false;beamLine.visible=false;scene.add(beamLine);
function beamUpdate(dt){beamT-=dt;const o=camera.getWorldPosition(new V()),d=camera.getWorldDirection(new V());
  if(beamT<=0||!player.alive||state!=='play'){beamT=0;beamLine.visible=false;return}
  const h=castAll(o,d,32),end=h?h.point:o.clone().addScaledVector(d,32),mz=muzOf(slots[cur]).addScaledVector(d,.2);
  const a=beamLine.geometry.attributes.position.array;a[0]=mz.x;a[1]=mz.y-.05;a[2]=mz.z;a[3]=end.x;a[4]=end.y;a[5]=end.z;beamLine.geometry.attributes.position.needsUpdate=true;beamLine.visible=true;beamLine.material.opacity=.6+Math.random()*.4;
  if(Math.random()<.5)pfxSpawn(end.clone(),new V(R(-1,1),R(0,1.5),R(-1,1)),.4,.2,'#dff6ff',true);
  const e=h&&h.object.userData.ent;if(e&&e!==player&&!(teams&&e.team===player.team)){e.slowT=.3;e.frz=(e.frz||0)+dt/1.1;beamAcc+=dt*14;if(beamAcc>=4){damage(e,beamAcc,player,'Freeze Ray',false);beamAcc=0}
    if(e.frz>=1&&!(e.frzT>0)){e.frz=0;e.frzT=1.7;hint(`${e.name} is frozen!`);sfx(2400,.2,'triangle',.05)}}}
const dnums=[];
function dnum(t,amt,head){if(amt<1||!t.mesh)return;const el=document.createElement('div');el.className='dnum'+(head?' h':'');el.textContent=Math.round(amt);$('dnums').append(el);
  dnums.push({el,p:new V(t.p.x+R(-.3,.3),t.p.y+2.2,t.p.z+R(-.3,.3)),t:0});if(dnums.length>14){const o=dnums.shift();o.el.remove()}}
function dnumUpdate(dt){const v=new V();for(let i=dnums.length-1;i>=0;i--){const d=dnums[i];d.t+=dt;
  if(d.t>.8||state!=='play'){d.el.remove();dnums.splice(i,1);continue}
  v.copy(d.p);v.y+=d.t*1.2;v.project(camera);if(v.z>1){d.el.style.display='none';continue}
  d.el.style.display='block';d.el.style.left=((v.x+1)/2*innerWidth)+'px';d.el.style.top=((1-v.y)/2*innerHeight)+'px';d.el.style.opacity=String(Math.min(1,2*(1-d.t/.8)))}}
function hint(t){const h=$('hint');h.textContent=t;h.style.display='block';clearTimeout(h._t);h._t=setTimeout(()=>h.style.display='none',2500)}

/* ================= projectiles (stones, kunais) ================= */
const projs=[];
const rocketG=new THREE.CylinderGeometry(.06,.06,.4,10).rotateX(Math.PI/2),noseG=new THREE.ConeGeometry(.06,.14,10).rotateX(-Math.PI/2),orbG=new THREE.SphereGeometry(.13,12,10),glG=new THREE.SphereGeometry(.09,10,8);
function launch(by,pos,vel,dmg,how,grav,kind,fx){let m;
  if(kind==='kunai'){const lk=by===player?getLook('kunai'):null;m=buildGun('kunai',false,lk);m.scale.setScalar(1.4);if(lk&&lk.s===SPECIAL)m.userData.spin=1}
  else if(kind==='rocket'){m=new THREE.Group();m.add(new THREE.Mesh(rocketG,mat(fx==='firework'?'#d62839':'#4b5320')));const n=new THREE.Mesh(noseG,mat(fx==='firework'?'#ffd23f':'#2b2d3a'));n.position.z=-.27;m.add(n)}
  else if(kind==='glnade')m=new THREE.Mesh(glG,mat('#2f6d5a'));
  else if(kind==='orb')m=new THREE.Mesh(orbG,glowMat('#c6ff3d'));
  else m=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,.09),mat('#8d8d96'));
  m.position.copy(pos);scene.add(m);projs.push({m,p:pos.clone(),v:vel,dmg,how,grav,by,t:kind==='glnade'?2.6:kind==='orb'?2:3,kind,fx,bnc:0})}
function projBoom(q,p){explode(p,q.by,{dmg:q.dmg,r:q.kind==='rocket'?5.5:4.6,how:q.how,fx:q.fx});scene.remove(q.m)}
function projUpdate(dt){
  for(let i=projs.length-1;i>=0;i--){const q=projs[i];q.t-=dt;q.v.y-=q.grav*dt;const prev=q.p.clone();q.p.addScaledVector(q.v,dt);
    const d=q.p.clone().sub(prev),L=d.length();
    const h=L>1e-6?castAll(prev,d.normalize(),L,o=>o.userData.ent!==q.by):null;
    q.m.position.copy(q.p);if(q.kind==='kunai'||q.kind==='rocket'){q.m.lookAt(q.p.clone().sub(q.v));if(q.m.userData.spin)q.m.rotateZ(now*25)}else{q.m.rotation.x+=dt*10}
    if(q.kind==='rocket'&&Math.random()<.8)pfxSpawn(q.p.clone(),new V(R(-.3,.3),R(0,.6),R(-.3,.3)),.7,.22,q.fx==='firework'?['#ff3fa4','#ffd23f','#2ef2ff'][Math.random()*3|0]:'#cfcfcf',q.fx==='firework');
    if(q.kind==='orb'&&Math.random()<.6)pfxSpawn(q.p.clone(),new V(),.25,.18,'#c6ff3d',true);
    if((q.kind==='rocket'||q.kind==='glnade')&&(q.t<=dt||(!voidMap&&q.p.y<.1))&&!h){projs.splice(i,1);projBoom(q,q.p);continue}
    if(h&&(q.kind==='rocket'||q.kind==='glnade'||q.kind==='orb')){const ud=h.object.userData;
      if(q.kind==='rocket'||ud.ent||(q.kind==='glnade'&&q.bnc>=1)){if(q.kind==='orb'){damage(ud.ent,q.dmg*(ud.head?2:1),q.by,q.how,ud.head);if(q.by===player)hitMark(ud.head);burst(h.point,'#c6ff3d',6);scene.remove(q.m)}else projBoom(q,h.point.clone().addScaledVector(d,-.15));projs.splice(i,1);continue}
      if(q.bnc<(q.kind==='orb'?2:1)){const n=h.face.normal;q.p.copy(h.point).addScaledVector(n,.06);const vd=q.v.dot(n);q.v.addScaledVector(n,-2*vd);if(q.kind==='glnade')q.v.multiplyScalar(.55);q.bnc++;sfx(q.kind==='orb'?1300:300,.05,'triangle',.03);continue}
      scene.remove(q.m);projs.splice(i,1);burst(h.point,'#c6ff3d',4);continue}
    if(h){const ud=h.object.userData;
      if(ud.ent){damage(ud.ent,q.dmg*(ud.head?2:1),q.by,q.how,ud.head);if(q.by===player)hitMark(ud.head);burst(h.point,'#ff3b3b',4)}
      else{burst(h.point,'#d8d2c0',3,2);sfx(260,.05,'square',.03)}
      q.t=0}
    if(q.t<=0||q.p.y<(voidMap?-60:-1)){scene.remove(q.m);projs.splice(i,1)}}
}

/* ================= grenades & fire ================= */
const grenades=[];
function throwNade(by,pos,vel,kind){if(net&&by===player)net.gr={n:++net.grn,p:[r2(pos.x),r2(pos.y),r2(pos.z)],v:[r2(vel.x),r2(vel.y),r2(vel.z)],k:kind};const m=buildGun(kind,false);m.scale.setScalar(1.6);m.position.copy(pos);scene.add(m);grenades.push({m,p:pos.clone(),v:vel,t:kind==='molotov'?4:1.9,by,kind});sfx(500,.1,'triangle',.04)}
function groundY(x,z,y){let g=voidMap?-999:0;for(const s of solids)if(x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1&&s.y1<=y+.3)g=Math.max(g,s.y1);return g}
function nadeUpdate(dt){
  for(let i=grenades.length-1;i>=0;i--){const n=grenades[i];n.t-=dt;n.v.y-=grav*.8*dt;let bumped=false;
    for(const ax of ['x','y','z']){n.p[ax]+=n.v[ax]*dt;if(hitS(n.p.x,n.p.y-.12,n.p.z,.12,.24)||(!voidMap&&n.p.y<.13)){bumped=true;n.p[ax]-=n.v[ax]*dt;n.v[ax]*=-.4;if(ax==='y'){n.v.x*=.75;n.v.z*=.75}}}
    n.m.position.copy(n.p);n.m.rotation.x+=dt*8;n.m.rotation.z+=dt*5;
    if((n.kind==='molotov'||n.kind==='warp')&&bumped)n.t=0;
    if(n.p.y<-40){scene.remove(n.m);grenades.splice(i,1);continue}
    if(n.t<=0){scene.remove(n.m);grenades.splice(i,1);if(n.kind==='molotov')ignite(n.p,n.by);else if(n.kind==='warp')warpTo(n.by,n.p);else explode(n.p,n.by)}}
}
function warpTo(e,p){if(!e||!e.alive)return;const y=groundY(p.x,p.z,p.y+.5);const to=new V(p.x,Math.max(y,voidMap?y:0)+.05,p.z);
  for(let i=0;i<24;i++){pfxSpawn(eye(e),new V(R(-3,3),R(-1,3),R(-3,3)),.6,.25,'#c58cff',true);pfxSpawn(to.clone().add(new V(0,1,0)),new V(R(-3,3),R(-1,3),R(-3,3)),.6,.25,'#e0a3ff',true)}
  e.p.copy(to);e.v.set(0,0,0);unstick(e);sfx(900,.25,'sine',.06);setTimeout(()=>sfx(1400,.2,'sine',.05),90)}
function explode(p,by,o){o=o||{};const ED=o.dmg||115,ER=o.r||6.5,EH=o.how||'Grenade';
  const m=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),new THREE.MeshBasicMaterial({color:'#ffb347',transparent:true,opacity:.9,fog:false}));m.position.copy(p);scene.add(m);booms.push({m,t:0});
  expLight.position.copy(p).y+=1;expLight.intensity=5;burst(p,'#ff9a3c',18,6);if(o.fx==='firework')for(let i=0;i<30;i++)pfxSpawn(p.clone(),new V(R(-1,1),R(-.3,1),R(-1,1)).normalize().multiplyScalar(R(6,10)),1,.25,['#ff3fa4','#ffd23f','#2ef2ff','#7cff3d'][i%4],true);burst(p,'#5b5b66',14,4);
  const pd=player.alive?p.distanceTo(eye(player)):99;shake=Math.min(1,shake+Math.max(0,1-pd/18));noise(.9,Math.max(.05,.35-pd/80),900);
  for(const e of ents){if(!e.alive)continue;const c=new V(e.p.x,e.p.y+1,e.p.z),d=c.distanceTo(p);
    if(d<ER&&clear(p.clone().add(new V(0,.3,0)),c)){const k=1-d/ER;if(e!==by)damage(e,Math.round(ED*k),by,EH,false);
      if(!e.remote&&e.alive){const dir=c.clone().sub(p);dir.y=Math.max(dir.y,.2);dir.normalize();const f=(e===by?19:13)*Math.max(.35,k);
        e.v.x+=dir.x*f;e.v.z+=dir.z*f;e.v.y=Math.max(e.v.y,0)+f*(.55+dir.y*.45);e.onG=false}}}
}
const fires=[],fireLights=[0,1].map(()=>{const l=new THREE.PointLight('#ff7a2f',0,10,2);scene.add(l);return l});
const flameM=[new THREE.MeshBasicMaterial({color:'#ff7a2f',transparent:true,opacity:.85}),new THREE.MeshBasicMaterial({color:'#ffd23f',transparent:true,opacity:.85})];
const flameG=new THREE.BoxGeometry(.5,1,.5);flameG.translate(0,.5,0);
function ignite(p,by){const y=groundY(p.x,p.z,p.y);if(y<-100)return;const g=new THREE.Group();g.position.set(p.x,y+.02,p.z);
  const fl=[];for(let i=0;i<16;i++){const a=R(0,6.28),r=Math.sqrt(Math.random())*3.2;const m=new THREE.Mesh(flameG,flameM[i%2]);m.position.set(Math.cos(a)*r,0,Math.sin(a)*r);m.rotation.y=R(0,3);g.add(m);fl.push(m)}
  const scorch=new THREE.Mesh(new THREE.CircleGeometry(3.4,20),new THREE.MeshBasicMaterial({color:'#1d1410',transparent:true,opacity:.6,depthWrite:false}));scorch.rotation.x=-Math.PI/2;scorch.position.y=.01;g.add(scorch);
  scene.add(g);const light=fireLights[fires.length%2];light.position.set(p.x,y+1.2,p.z);
  fires.push({g,fl,t:6,tick:0,by,y,x:p.x,z:p.z,light});noise(.6,.2,1200);sfx(180,.4,'sawtooth',.04)}
function fireUpdate(dt){
  for(let i=fires.length-1;i>=0;i--){const f=fires[i];f.t-=dt;f.tick-=dt;const k=Math.min(1,f.t/1.2);
    f.fl.forEach((m,j)=>m.scale.set(k,k*(.6+Math.abs(Math.sin(now*9+j*1.7))*1.3),k));f.light.intensity=1.6*k*(.8+Math.random()*.4);
    if(Math.random()<.3)burst(new V(f.x+R(-2.5,2.5),f.y+.8,f.z+R(-2.5,2.5)),'#5b5b66',1,1);
    if(f.tick<=0){f.tick=.25;for(const e of ents)if(e.alive&&Math.hypot(e.p.x-f.x,e.p.z-f.z)<3.4&&e.p.y>f.y-1&&e.p.y<f.y+1.6)damage(e,e===f.by?3:6,f.by,'Molotov',false)}
    if(f.t<=0){scene.remove(f.g);f.g.children.forEach(o=>{if(o.geometry!==flameG)o.geometry.dispose()});f.light.intensity=0;fires.splice(i,1)}}
}

/* ================= combat ================= */
const DIFF=[{acc:.15,rate:2.1,react:2.3},{acc:.26,rate:1.5,react:1.7},{acc:.38,rate:1.15,react:1.25}];let diff=DIFF[1],teams=0,dEff=DIFF[1];
function setEff(){dEff=teams?{acc:Math.min(.97,diff.acc*2.6),rate:diff.rate/2.6,react:diff.react/2.6,dmg:.85}:{acc:Math.min(.95,diff.acc*2),rate:diff.rate/2,react:diff.react/2,dmg:.7}}
const TW=5;let tw=[0,0],rwT=0,rNo=1,matchW=-1;
const teamAlive=t=>ents.filter(e=>e.team===t&&e.alive).length,hpSum=t=>ents.filter(e=>e.team===t&&e.alive).reduce((a,e)=>a+e.hp,0);
function checkTeamRound(){if(!teams||rwT>0||state!=='play')return;const a=teamAlive(0),b=teamAlive(1);if(a&&b)return;teamRoundOver(a?0:b?1:-1)}
function teamRoundOver(w){if(w>=0)tw[w]++;rwT=3;const mine=w===player.team;
  if(w>=0&&tw[w]>=TW){matchW=w;rwT=1.8}
  banner(w<0?'DRAW':mine?'ROUND WON!':'ROUND LOST',`${tw[0]} – ${tw[1]}`);sfx(mine?660:w<0?440:220,.4,'triangle',.07)}
function newTeamRound(){rNo++;clearWorld();roundT=90;killerRef=null;for(const e of ents)e.alive=false;for(const e of ents)spawn(e);
  banner(`ROUND ${rNo}`,`${tw[0]} – ${tw[1]} · first to ${TW}`)}
const tScore=t=>ents.filter(e=>e.team===t).reduce((a,e)=>a+e.kills,0);
let state='menu',now=0,roundT=360,killerRef=null,hzT=0,goal=20;
function banner(t1,t2){const b=$('banner');b.innerHTML='';const a=document.createElement('div');a.className='b1';a.textContent=t1;b.append(a);
  if(t2){const c=document.createElement('div');c.className='b2';c.textContent=t2;b.append(c)}
  b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');clearTimeout(b._t);b._t=setTimeout(()=>b.innerHTML='',1800)}
const NOBLOCK={Grenade:1,Molotov:1,Fall:1,Fire:1,RPG:1,'Grenade Launcher':1};
function damage(t,amt,by,how,head,netd){
  if(!netd){if(by&&by.remote)return;if(t.remote){if(t.alive&&amt>0)netHit(t,amt,how,head);return}}
  if(!t.alive||now-t.spawnAt<1.5||amt<=0)return;
  if(teams&&by&&by!==t&&by.team===t.team)return;
  if(by&&by!==t){t.lastBy=by;t.lastByT=now}
  if(by&&by.buffT>0&&by!==t)amt*=1.25;
  if(t===player&&by&&by!==player&&deflT>0&&!NOBLOCK[how]){const a=Math.atan2(by.p.x-player.p.x,by.p.z-player.p.z),f=Math.atan2(-Math.sin(yaw),-Math.cos(yaw));let rel=a-f;rel=Math.atan2(Math.sin(rel),Math.cos(rel));
    if(Math.abs(rel)<1.4){sfx(2200,.06,'square',.04);burst(camera.getWorldPosition(new V()).add(camera.getWorldDirection(new V()).multiplyScalar(.7)),'#ffffff',4,3);return}}
  if(t===player&&by&&by!==player&&slots[cur]==='shield'&&!NOBLOCK[how]){
    const a=Math.atan2(by.p.x-player.p.x,by.p.z-player.p.z),f=Math.atan2(-Math.sin(yaw),-Math.cos(yaw));let rel=a-f;rel=Math.atan2(Math.sin(rel),Math.cos(rel));
    if(Math.abs(rel)<1.15){amt*=.15;sfx(1800,.06,'square',.03);burst(camera.getWorldPosition(new V()).add(camera.getWorldDirection(new V()).multiplyScalar(.8)),'#ffe680',2,2)}}
  if(by===player&&t!==player){dnum(t,amt,head);if(ms){ms.dmg+=Math.min(amt,Math.max(0,t.hp))}}
  t.hp-=amt;t.lastHit=now;if(t.bodyMat&&t!==player){t.flashT=.12;t.bodyMat.emissive.set('#ff2a2a')}
  if(t===player){const d=$('dmg');d.style.opacity=Math.min(1,.25+amt/40);clearTimeout(d._t);d._t=setTimeout(()=>d.style.opacity=0,200);if(amt>2)sfx(140,.12,'square',.06);
    if(by&&by!==player){const a=Math.atan2(by.p.x-player.p.x,by.p.z-player.p.z),f=Math.atan2(-Math.sin(yaw),-Math.cos(yaw));const di=$('dir');di.style.transform=`rotate(${-(a-f)}rad)`;di.style.opacity=1;clearTimeout(di._t);di._t=setTimeout(()=>di.style.opacity=0,600)}}
  if(t.hp<=0){if(net&&t===player){net.dc++;net.kb=by&&by.remote?by.peer:null;net.kh=how}t.hp=0;t.alive=false;t.deaths++;t.respawnT=teams?1e9:3;t.streak=0;t.buffT=0;
    if(by&&by!==t){by.kills++;by.streak++;by.multi=now-by.lastKill<4?by.multi+1:1;by.lastKill=now}
    feed(by,t,how,head);msKill(by,t,how,head);
    if(t.isBot){t.dieT=.9;burst(eye(t),t.color,22,4);burst(eye(t),'#ffd2a6',8,4)}
    else{killerRef=by;player.mesh.visible=false;if(tp)burst(eye(t),t.color,22,4);{const rs=teams?'You come back next round.':'Respawning in 3 s.';$('deadS').textContent=by&&by!==player?`${by.name} got you with ${how}. ${rs}`:rs}zoomed=false;mouseDown=false}
    if(by===player&&t!==player){const mm=['','','DOUBLE KILL!','TRIPLE KILL!','RAMPAGE!'];
      if(by.multi>=2)banner(mm[Math.min(4,by.multi)],`You eliminated ${t.name}`);else if(by.streak%5===0)banner(`${by.streak} IN A ROW!`,`You eliminated ${t.name}`);else banner(head?'HEADSHOT!':'+1',`You eliminated ${t.name}`);
      sfx(880,.15,'triangle',.07)}
    if(teams)checkTeamRound();else if(by&&state==='play'&&by.kills>=goal)endRound(by);
  }
}
function feed(by,t,how,head){const d=document.createElement('div');const self=!by||by===t;d.append(self?t.name:by.name);const em=document.createElement('em');em.textContent=`[${how}${head?' · head':''}]`;d.append(em);d.append(self?'self':t.name);
  if(by===player||t===player)d.style.background='#ff5a5fdd';$('feed').prepend(d);setTimeout(()=>d.remove(),5000);
  while($('feed').children.length>5)$('feed').lastChild.remove()}
function rangeF(g,d){if(g.zoom&&g.zoom<30)return .9;if(g.zoom)return Math.max(.5,1-d/80);if(g.pistol)return Math.max(.2,1-d/35);return Math.max(.25,1-d/48)}
function botShoot(b,t,dist){
  const g=GUNS[b.gun],o=b.gunMesh.userData.muz.getWorldPosition(new V()),te=eye(t);te.y-=.4;b.lastShot=now;b.mag--;
  if(g.rocket||g.lob){const miss=1-dEff.acc;const aim=te.clone().add(new V(R(-2,2)*miss,g.rocket?-1:0,R(-2,2)*miss));let v;
    if(g.lob){const dx=aim.x-o.x,dz=aim.z-o.z,T=Math.max(.35,Math.hypot(dx,dz)/g.pspeed);v=new V(dx/T,(aim.y-o.y+.5*g.pgrav*T*T)/T,dz/T)}else v=aim.sub(o).normalize().multiplyScalar(g.pspeed);
    launch(b,o,v,g.dmg*(dEff.dmg||.55),g.name,g.lob?g.pgrav:0,g.rocket?'rocket':'glnade');const pd=player.alive?player.p.distanceTo(b.p):40;noise(.3,.1*Math.max(0,1-pd/50),700);return}
  const p=dEff.acc*rangeF(g,dist)*(Math.hypot(t.v.x,t.v.z)>3?.8:1)*(b.onG?1:.6);const hit=Math.random()<p;
  const e=te.clone();if(!hit)e.add(new V(R(-1,1),R(-.6,.9),R(-1,1)));const bs=b.looks&&skinOf(g,b.looks[b.gun]);tracer(o,e,(bs&&bs.tr)||g.tr||'#ffcf8a');if(bs&&bs.money)moneyFx(o,e.clone().sub(o).normalize());
  const pd=player.alive?player.p.distanceTo(b.p):40,vol=Math.max(0,1-pd/50);
  if(g.dmg>40)noise(.25,.12*vol,1400);else noise(.07,.06*vol,3000);
  if(hit)damage(t,g.dmg*(dEff.dmg||.55),b,g.name,false);
}
function botUpdate(b,dt){
  if(b.flashT>0){b.flashT-=dt;if(b.flashT<=0)b.bodyMat.emissive.set('#000000')}
  if(!b.alive){if(b.dieT>0){b.dieT-=dt;const k=Math.min(1,(.9-b.dieT)/.35);b.mesh.rotation.x=-k*k*Math.PI/2;b.mesh.position.y=b.p.y+.25*k;if(b.dieT<=0){b.mesh.visible=false;b.mesh.rotation.x=0}}
    b.respawnT-=dt;if(b.respawnT<=0)spawn(b);return}
  const g=GUNS[b.gun];if(b.swingT>0)b.swingT-=dt;
  if(b.frzT>0){b.v.x=b.v.z=0;move(b,dt);b.mesh.position.copy(b.p);return}
  b.thinkT-=dt;
  if(b.thinkT<=0){b.thinkT=R(.25,.4);let best=null,bd=1e9;
    for(const e of ents)if(e!==b&&e.alive&&!(teams&&e.team===b.team)){const d=b.p.distanceTo(e.p),pref=e===player?d*1.15:d;if(d<(g.zoom?60:45)&&pref<bd&&los(b,e)){bd=pref;best=e}}
    if(best&&best!==b.target)b.aimT=R(.25,.55)*dEff.react;b.target=best;
    if(best&&b.nades>0&&bd>8&&bd<22&&Math.random()<.02){b.nades--;const tp=best.p,dx=tp.x-b.p.x,dz=tp.z-b.p.z,T=Math.hypot(dx,dz)/14;
      throwNade(b,eye(b),new V(dx/T,(tp.y-b.p.y-.6+10*T*T)/T,dz/T),'nade')}}
  let mx=0,mz=0;const t=b.target;
  if(b.relT>0){b.relT-=dt;if(b.relT<=0)b.mag=g.mag}
  for(const f of hazards)if(Math.hypot(b.p.x-f.x,b.p.z-f.z)<f.r+1.5){const dx=b.p.x-f.x,dz=b.p.z-f.z,d=Math.hypot(dx,dz)||1;mx+=dx/d*2;mz+=dz/d*2}
  for(const f of fires)if(Math.hypot(b.p.x-f.x,b.p.z-f.z)<4){const dx=b.p.x-f.x,dz=b.p.z-f.z,d=Math.hypot(dx,dz)||1;mx+=dx/d*2;mz+=dz/d*2}
  if(t&&t.alive&&b.lo){const dd=Math.hypot(t.p.x-b.p.x,t.p.z-b.p.z),gp=GUNS[b.lo.p];b.swCD=(b.swCD||0)-dt;
    if(b.swCD<=0){b.swCD=.4;
      if(dd<3.2&&b.slot!=='m'){botSwitch(b,'m');b.swCD=1.2}
      else if(b.slot==='m'&&dd>6.5)botSwitch(b,b.mags.p>0||(b.pEmptyAt&&now-b.pEmptyAt>gp.rel)?'p':'s');
      else if(b.slot==='p'&&b.mag<=0&&dd<28&&Math.random()<.7){b.pEmptyAt=now;botSwitch(b,'s');b.swCD=1.5}
      else if(b.slot==='p'&&gp.zoom&&gp.zoom<30&&dd<9&&Math.random()<.5){botSwitch(b,'s');b.swCD=2}
      else if(b.slot==='s'&&(b.pEmptyAt?now-b.pEmptyAt>gp.rel+.5:true)&&(dd>12||Math.random()<.15)){botSwitch(b,'p');b.swCD=1.5}}}
  else if(b.lo&&b.slot!=='p'&&!t){botSwitch(b,'p')}
  if(GUNS[b.gun]!==g)return;
  if(t&&t.alive){const dx=t.p.x-b.p.x,dz=t.p.z-b.p.z,dist=Math.hypot(dx,dz)||1;b.yaw=Math.atan2(dx,dz);
    b.strafeT-=dt;if(b.strafeT<=0){b.strafe=Math.random()<.5?-1:1;b.strafeT=R(.5,1.5);if(b.onG&&!voidMap&&Math.random()<.3){b.v.y=8.5;b.wantDbl=Math.random()<.6}}
    const want=g.melee?1.1:g.zoom&&g.zoom<30?22:g.mag>32?9:13;
    const fx=dx/dist,fz=dz/dist,fw=g.melee?(dist>want?1.2:0):dist>want+3?1:dist<want-4?-.7:0,sf=g.melee?.25:.8;mx+=fx*fw-fz*b.strafe*sf;mz+=fz*fw+fx*b.strafe*sf;
    b.aimT-=dt;b.fireT-=dt;
    if(g.melee){if(b.aimT<=0&&b.fireT<=0&&dist<g.range+.5&&Math.abs(t.p.y-b.p.y)<1.6){b.fireT=g.rate*1.25;b.lastShot=now;b.swingT=.25;
        if(Math.random()<Math.min(.95,dEff.acc+.25)){damage(t,g.dmg*(dEff.dmg||.55)*1.15,b,g.name,false);burst(eye(t),'#ff3b3b',4)}noise(.1,.04*Math.max(0,1-(player.alive?player.p.distanceTo(b.p):40)/30),3000)}}
    else if(b.aimT<=0&&b.relT<=0&&b.fireT<=0){if(b.burst<=0)b.burst=g.auto?R(3,8)|0:1;botShoot(b,t,dist);b.burst--;
      b.fireT=b.burst>0?g.rate*1.4:R(.3,.7)*dEff.rate+g.rate*1.3;if(g.inf)b.mag=999;if(b.mag<=0){b.relT=g.rel*1.2;b.burst=0}}
  }else{if(!b.wp||Math.hypot(b.wp.x-b.p.x,b.wp.z-b.p.z)<1.5||b.stuckT>1.2){b.wp=randPt();b.stuckT=0}
    const dx=b.wp.x-b.p.x,dz=b.wp.z-b.p.z,d=Math.hypot(dx,dz)||1;mx+=dx/d;mz+=dz/d;b.yaw=Math.atan2(dx,dz);
    if(b.mag<g.mag*.4&&b.relT<=0)b.relT=g.rel}
  let L=Math.hypot(mx,mz);if(L>1){mx/=L;mz/=L}
  if(voidMap&&L>.05&&(!groundAt(b.p.x+mx*1.2,b.p.z+mz*1.2,b.p.y)||!groundAt(b.p.x+mx*.6,b.p.z+mz*.6,b.p.y))){mx=0;mz=0;L=0;b.wp=null;b.strafe*=-1;b.stuckT+=.2}
  b.slCD=(b.slCD||0)-dt;let slm=1;
  if(b.slT>0){b.slT-=dt;const k=Math.max(0,b.slT/.7);mx=b.slX;mz=b.slZ;slm=1+1.4*k;if(!b.onG)b.slT=Math.min(b.slT,.05)}
  else if(b.onG&&!voidMap&&L>.5&&b.slCD<=0&&Math.random()<dt*(t?.45:.12)){b.slT=.7;b.slCD=R(2.5,5);b.slX=mx/L;b.slZ=mz/L}
  if(!b.onG&&b.wantDbl&&b.v.y<1.5&&!voidMap){b.wantDbl=false;b.v.y=8.2;burst(new V(b.p.x,b.p.y+.1,b.p.z),'#ffffff',6,2)}
  if(b.onG&&b.v.y<=0)b.wantDbl=false;
  const spd=3.8*g.speed*slm*(b.slowT>0?.5:1);b.v.x=mx*spd+(b.v.x-mx*spd)*Math.max(0,1-dt*8);b.v.z=mz*spd+(b.v.z-mz*spd)*Math.max(0,1-dt*8);
  const ox=b.p.x,oz=b.p.z;move(b,dt);
  const moved=Math.hypot(b.p.x-ox,b.p.z-oz);
  if(L>.3&&moved<dt*1.2){b.stuckT+=dt;if(b.onG&&!voidMap){b.v.y=8.5;b.wantDbl=true}}else b.stuckT=Math.max(0,b.stuckT-dt);
  if(now-b.lastHit>4)b.hp=Math.min(MAXHP,b.hp+24*dt);
  b.walk+=moved*3.2;const s=Math.sin(b.walk)*.7*Math.min(1,moved/dt/3);
  b.legs[0].rotation.x=s;b.legs[1].rotation.x=-s;b.armL.rotation.x=-s*.6;
  b.armR.rotation.x=(t?-.05:.35)-(b.swingT>0?Math.sin(b.swingT/.25*Math.PI)*1.3:0);b.gunMesh.position.z=.5-(b.relT>0?.15:0);
  b.mesh.position.copy(b.p);if(b.slT>0){b.mesh.position.y-=.35;b.mesh.rotation.x=-.45}else b.mesh.rotation.x=0;let dr=b.yaw-b.mesh.rotation.y;dr=Math.atan2(Math.sin(dr),Math.cos(dr));b.mesh.rotation.y+=dr*Math.min(1,dt*12);
}

/* ================= player ================= */
const keys={};let tmove={x:0,y:0},tFire=false,bob=0;
function playerUpdate(dt){
  if(teams){if(rwT>0){rwT-=dt;if(rwT<=0){rwT=0;if(matchW>=0){endRound(ents.find(e=>e.team===matchW));return}newTeamRound()}}
    else{roundT-=dt;if(roundT<=0){roundT=0;const a=teamAlive(0),b=teamAlive(1);if(a!==b)teamRoundOver(a>b?0:1);else{const ha=hpSum(0),hb=hpSum(1);teamRoundOver(Math.abs(ha-hb)<1?-1:ha>hb?0:1)}}}}
  else{if(!trainer)roundT-=dt;if(roundT<=0){roundT=0;endRound([...ents].sort((a,b)=>b.kills-a.kills||a.deaths-b.deaths)[0]);return}}
  holdUpdate(dt);utilCD-=dt;qmCD-=dt;hornCD=Math.max(0,hornCD-dt);player.buffT=Math.max(0,player.buffT-dt);$('buff').style.opacity=player.buffT>0?.9:0;
  if(kunaiN<3){kunaiT-=dt;if(kunaiT<=0){kunaiN++;kunaiT=kunaiN<3?4:0}}
  const g=GUNS[slots[cur]];
  if(!player.alive){player.respawnT-=dt;
    const tgt=killerRef&&killerRef.alive&&killerRef!==player?eye(killerRef):null;
    camera.position.lerp(new V(player.p.x,player.p.y+3.2,player.p.z),Math.min(1,dt*2));if(tgt)camera.lookAt(tgt);
    for(const k in viewGuns)viewGuns[k].visible=false;$('scope').style.display='none';player.mesh.visible=false;
    if(player.respawnT<=0)spawn(player);return}
  let f=0,s=0;if(keys[KB.fwd]||keys.ArrowUp)f++;if(keys[KB.back]||keys.ArrowDown)f--;if(keys[KB.right]||keys.ArrowRight)s++;if(keys[KB.left]||keys.ArrowLeft)s--;
  f-=tmove.y;s+=tmove.x;const L=Math.hypot(f,s);if(L>1){f/=L;s/=L}
  const sprint=keys[KB.sprint]&&f>0&&slideT<=0;
  const sp=(sprint?7.6:5.4)*(g.speed||1)*(zoomed?.5:1)*(player.buffT>0?1.3:1)*(g.spin&&spinK>0?.8:1);
  const fx=-Math.sin(yaw),fz=-Math.cos(yaw);let wx=(fx*f+(-fz)*s)*sp,wz=(fz*f+fx*s)*sp;
  slideCD-=dt;if(slideT>0){slideT-=dt;const k=Math.max(0,slideT/.8),v=5+9*k;wx=slideX*v+wx*.15;wz=slideZ*v+wz*.15;if(!player.onG&&slideT>.1)slideT=.1}
  eyeH+=((slideT>0?.95:1.6)-eyeH)*Math.min(1,dt*14);
  const kk=player.onG?Math.max(0,1-dt*14):Math.max(0,1-dt*3);
  player.v.x=wx+(player.v.x-wx)*kk;player.v.z=wz+(player.v.z-wz)*kk;
  dashCD-=dt;deflCD-=dt;deflT-=dt;
  if(dashT>0){dashT-=dt;player.v.x=dashD.x*21;player.v.z=dashD.z*21;
    for(const e of ents){if(e===player||!e.alive||dashHit.has(e)||(teams&&e.team===player.team))continue;if(Math.hypot(e.p.x-player.p.x,e.p.z-player.p.z)<2&&Math.abs(e.p.y-player.p.y)<2){dashHit.add(e);damage(e,40,player,'Scythe',false);hitMark(false);burst(eye(e),'#ff3b3b',6)}}
    if(Math.random()<.6)pfxSpawn(eye(player).add(new V(0,-.8,0)),new V(0,.5,0),.3,.4,'#9aa4b1',false)}
  if(g.spin){if((mouseDown||tFire)&&relT<=0&&player.alive)spinK=Math.min(1,spinK+dt/.5);else spinK=Math.max(0,spinK-dt/.8);spinA+=dt*spinK*38;if(spinK>0&&Math.random()<dt*8)noise(.05,.02*spinK,300)}else spinK=0;
  if(beamT>0)beamUpdate(dt);
  if(player.onG)dblUsed=false;
  if(keys[KB.jump]&&player.onG){player.v.y=8.5;dblUsed=false;slideT=Math.min(slideT,.05)}
  {const vy=player.v.y;move(player,dt);if(player.onG&&!wasG&&vy<-7){landK=Math.min(1,-vy/16);noise(.08,.05*landK,600)}wasG=player.onG}
  if(now-player.lastHit>4)player.hp=Math.min(MAXHP,player.hp+24*dt);
  fireCD-=dt;inspectT=Math.max(0,inspectT-dt);drawT=Math.max(0,drawT-dt);swingT=Math.max(0,swingT-dt);
  if(relT>0){relT-=dt;if(relT<=0){relT=0;mags[cur]=g.mag}}
  if((mouseDown||tFire)&&(g.auto||!fired))pShoot();
  const hs=Math.hypot(player.v.x,player.v.z);bob+=hs*dt*(sprint?1.9:1.5);
  const sh=shake*.25;
  camera.position.set(player.p.x+R(-sh,sh),player.p.y+eyeH-landK*.12+R(-sh,sh),player.p.z+R(-sh,sh));camera.rotation.set(pitch+kick*.5,yaw,0);
  kick=Math.max(0,kick-dt*.7);
  const zoomOn=zoomed&&g.zoom&&relT===0;
  const adsOn=zoomed&&!g.zoom&&!g.melee&&!g.util&&relT===0;adsK+=((adsOn?1:0)-adsK)*Math.min(1,dt*14);
  camera.fov+=((zoomOn?g.zoom:adsOn?(g.proj?66:58):slideT>0?84:sprint?82:75)-camera.fov)*Math.min(1,dt*14);camera.updateProjectionMatrix();
  const vg=viewGuns[slots[cur]];vg.visible=!zoomOn;
  if(g.kind==='shield'){vg.position.set(-.36+Math.sin(bob)*.01,-.5+Math.abs(Math.cos(bob))*.01-drawT*.6,-.62);const k=swingT/.28;vg.position.z-=Math.sin(k*Math.PI)*.25;vg.rotation.set(0,.25,0)}
  else if(g.kind==='fist'){const k=swingT/.28,pz=Math.sin(k*Math.PI)*.25;vg.position.set(.2+Math.sin(bob)*.012,-.3+Math.abs(Math.cos(bob))*.012-drawT*.6,-.45);vg.children[0].children.forEach(m=>{m.position.z=m.userData.z0-(m.userData.pu?pz:0)});vg.rotation.set(0,0,0)}
  else{const px=g.pistol||g.util||g.proj?.22:.25;
    vg.position.set(px+Math.sin(bob)*.014,-.25+Math.abs(Math.cos(bob))*.014-(relT>0?.16:0)-drawT*.6,-.46+kick*.9);
    vg.rotation.set(kick*1.5+(relT>0?-.55:0)+(sprint?-.25:0),sprint?.5:0,0);
    if(g.melee||g.util){const k=swingT/.28;vg.rotation.x=-Math.sin(k*Math.PI)*1.2;vg.rotation.y=Math.sin(k*Math.PI)*.8}
    if(inspectT>0){const k=1-inspectT/2.4,e=Math.sin(Math.min(1,k)*Math.PI),q=e*e*(3-2*e);vg.position.x-=.12*q;vg.position.y+=.07*q;vg.position.z+=.1*q;vg.rotation.y+=q*1.3;vg.rotation.z+=q*.35;vg.rotation.x+=Math.sin(k*Math.PI*2)*.18}}
  {let dy=yaw-swPY;dy=Math.atan2(Math.sin(dy),Math.cos(dy));const dp=pitch-swPP;swPY=yaw;swPP=pitch;const kk2=Math.min(1,dt*10);
    swX+=(-Math.max(-.06,Math.min(.06,dy*1.6))-swX)*kk2;swY+=(Math.max(-.05,Math.min(.05,dp*1.2))-swY)*kk2;
    vg.position.x+=swX*(1-adsK*.7);vg.position.y+=swY*(1-adsK*.7)-landK*.05;vg.rotation.z+=swX*1.5*(1-adsK);
    if(adsK>.01&&!g.melee&&!g.util){const tx=0,ty=-(vg.userData.top||.09)-.018,tz=g.pistol?-.32:-.38;vg.position.x+=(tx-vg.position.x)*adsK;vg.position.y+=(ty-vg.position.y)*adsK;vg.position.z+=(tz-vg.position.z)*adsK;vg.rotation.x*=1-adsK*.8;vg.rotation.y*=1-adsK}landK=Math.max(0,landK-dt*4)}
  {slideK=Math.max(0,slideK-dt*14);if(boltT>0){boltT+=dt;if(boltT>1)boltT=0}
    const rk=relT>0&&g.rel?1-relT/g.rel:0,bk=boltT>0?Math.sin(Math.min(1,boltT/.9)*Math.PI):0;
    for(const m of vg.children[0].children){const u=m.userData;if(!u.mv)continue;
      if(u.mv==='spin'){const a=u.sa+spinA;m.position.x=u.sr*Math.cos(a);m.position.y=u.sy+u.sr*Math.sin(a)}
      else if(u.mv==='slide')m.position.z=u.z0+slideK*.055;
      else if(u.mv==='bolt')m.position.z=u.z0+(g.name==='Sniper'?bk*.08:slideK*.05+(rk>.75&&rk<.9?.06:0));
      else if(u.mv==='hammer')m.rotation.x=-.4+slideK*.6;
      else if(u.mv==='cyl')m.rotation.z+=slideK>.9?.0:0,m.position.x=rk>0&&rk<.85?-.06*Math.sin(Math.min(1,rk/.2)*Math.PI/2):0;
      else if(u.mv==='mag'){let off=0;if(rk>0){off=rk<.3?rk/.3:rk<.6?1:rk<.85?1-(rk-.6)/.25:0}m.position.y=u.y0-off*.35;m.visible=!(rk>.3&&rk<.6)}}}
  $('scope').style.display=zoomOn?'block':'none';$('cross').style.display=zoomOn?'none':'block';$('cross').classList.toggle('ads',adsK>.6);
  $('cross').style.setProperty('--g',(5+curSpread()*500+kick*40).toFixed(1)+'px');
  const pm=player.mesh,useTP=tp&&!zoomOn;pm.visible=useTP;
  if(useTP){const cp=Math.cos(pitch),fwd=new V(-Math.sin(yaw)*cp,Math.sin(pitch),-Math.cos(yaw)*cp),right=new V(Math.cos(yaw),0,-Math.sin(yaw));
    const piv=new V(player.p.x,player.p.y+1.75,player.p.z).addScaledVector(right,.7),back=fwd.clone().multiplyScalar(-1);let dist=3.4;
    const h=rayWorld(piv,back,dist);if(h)dist=Math.max(.3,h.distance-.25);
    camera.position.copy(piv).addScaledVector(back,dist);for(const k in viewGuns)viewGuns[k].visible=false;
    pm.position.copy(player.p);pm.rotation.order='YXZ';pm.rotation.y=yaw+Math.PI;pm.rotation.x=slideT>0?-.85:0;
    player.walk+=hs*dt*1.1;const sw_=Math.sin(player.walk*3)*.7*Math.min(1,hs/4);player.legs[0].rotation.x=sw_;player.legs[1].rotation.x=-sw_;player.armL.rotation.x=-sw_*.6;
    player.armR.rotation.x=-pitch-Math.sin(swingT/.28*Math.PI)*1.2+(relT>0?.5:0)}
}

/* ================= HUD ================= */
const board=()=>teams?[0,1].map(t=>`<h4 style="margin:6px 0;color:${t===player.team?'#4d96ff':'#ff3b3b'}">${t===player.team?'Your team':'Enemy team'} · ${tw[t]} round${tw[t]===1?'':'s'} won</h4><table><tr><th>Player</th><th>Elims</th><th>Deaths</th></tr>`+ents.filter(e=>e.team===t).sort((a,b)=>b.kills-a.kills)
  .map(e=>`<tr class="${e===player?'me':''}"><td><i style="background:${e.color}"></i>${e.name}</td><td>${e.kills}</td><td>${e.deaths}</td></tr>`).join('')+'</table>').join(''):'<table><tr><th>Player</th><th>Elims</th><th>Deaths</th></tr>'+[...ents].sort((a,b)=>b.kills-a.kills||a.deaths-b.deaths)
  .map(e=>`<tr class="${e===player?'me':''}"><td><i style="background:${e.color}"></i>${e.name}</td><td>${e.kills}</td><td>${e.deaths}</td></tr>`).join('')+'</table>';
const mctx=$('mini').getContext('2d');
function ammoText(g,i){if(g.util)return LO.u==='horn'?(hornCD>0?Math.ceil(hornCD)+' s':'Ready'):`${utilN} left`;if(g.kind==='kunai')return `${kunaiN} / 3`;if(g.melee||g.proj||g.inf)return '∞';return relT>0&&i===cur?'…':`${mags[i]} / ${g.mag}`}
function hud(){
  if(state!=='play')return;
  const hp=Math.ceil(player.hp);$('hpN').textContent=hp;const b=$('hpB');b.style.width=(hp/MAXHP*100)+'%';b.style.background=hp>120?'#7ee06d':hp>60?'#ffd23f':'#ff5a5f';
  const g=GUNS[slots[cur]];
  $('amN').textContent=ammoText(g,cur);$('amW').textContent=(relT>0?'Reloading · ':'')+g.name+(cur!==3&&!trainer?`  ·  G: ${GUNS[LO.u].name} ${utilTxt()}`:'');
  $('slots').innerHTML=slots.map((k,i)=>`<span class="${i===cur?'on':''}">${i+1} ${GUNS[k].name}${i===3?' '+utilTxt():''}</span>`).join('');
  if(trainer){const T=trainer,tt=Math.max(0,Math.ceil(T.t));$('pk').innerHTML=`Score <b>${T.score}</b>`;$('timer').textContent=`${Math.floor(tt/60)}:${String(tt%60).padStart(2,'0')}`;
    $('lead').innerHTML=`Accuracy <b>${T.shots?Math.round(T.hits/T.shots*100):0}%</b> · Streak <b>${T.streak}</b>`}
  else if(teams){$('pk').innerHTML=`Round ${rNo} · You <b>${tw[0]}</b> – <b>${tw[1]}</b> Enemy`;const m=Math.floor(roundT/60),s=Math.floor(roundT%60);$('timer').textContent=`${m}:${String(s).padStart(2,'0')}`;$('lead').innerHTML=`Alive <b>${teamAlive(0)}</b> v <b>${teamAlive(1)}</b> · first to ${TW}`}
  else{$('pk').innerHTML=`You: <b>${player.kills}</b> / ${goal}`;
  const m=Math.floor(roundT/60),s=Math.floor(roundT%60);$('timer').textContent=`${m}:${String(s).padStart(2,'0')}`;
  const top=[...ents].filter(e=>e!==player).sort((a,b)=>b.kills-a.kills)[0];$('lead').innerHTML='';$('lead').append('Leader: ');const lb=document.createElement('b');lb.textContent=top?`${top.name} ${top.kills}`:'—';$('lead').append(lb)}
  $('dead').style.display=player.alive?'none':'block';
  const showB=keys[KB.board];$('board').style.display=showB?'block':'none';if(showB)$('board').innerHTML=board();
  if(miniBg){const sc=140/(2*S+2),O=S+1;mctx.drawImage(miniBg,0,0);
    for(const f of fires){mctx.fillStyle='#ff7a2f99';mctx.beginPath();mctx.arc((f.x+O)*sc,(f.z+O)*sc,3.4*sc,0,7);mctx.fill()}
    for(const e of bots)if(e.alive&&(now-e.lastShot<1.3||(teams&&e.team===player.team))){mctx.fillStyle=teams?(e.team===player.team?'#4d96ff':'#ff3b3b'):e.color;mctx.beginPath();mctx.arc((e.p.x+O)*sc,(e.p.z+O)*sc,4,0,7);mctx.fill();mctx.strokeStyle='#1d1b2e';mctx.lineWidth=1.5;mctx.stroke()}
    mctx.save();mctx.translate((player.p.x+O)*sc,(player.p.z+O)*sc);mctx.rotate(-yaw);mctx.fillStyle='#ffd23f';mctx.strokeStyle='#1d1b2e';mctx.lineWidth=2;
    mctx.beginPath();mctx.moveTo(0,-7);mctx.lineTo(5,5);mctx.lineTo(0,2);mctx.lineTo(-5,5);mctx.closePath();mctx.fill();mctx.stroke();mctx.restore()}
}

/* ================= UI ================= */
const thumbs=[];
function mapPrev(i,extra){extra=extra||'';if(thumbs[i])return `<div class="prev"><img src="${thumbs[i]}" alt="">${extra}</div>`;const M=MAPS[i],ks=Object.keys(M.pal).filter(k=>M.pal[k][1]!=='neon'),c=k=>M.pal[ks[k%ks.length]][0];
  return `<div class="prev" style="background:linear-gradient(${M.sky[0]},${M.sky[1]} 62%,${M.floor[0]} 62%)"><svg viewBox="0 0 160 66" preserveAspectRatio="none" aria-hidden="true">
  <rect x="18" y="26" width="26" height="22" fill="${c(1)}" stroke="#1d1b2e" stroke-width="2"/><rect x="62" y="14" width="36" height="34" fill="${c(2)}" stroke="#1d1b2e" stroke-width="2"/>
  <rect x="112" y="30" width="22" height="18" fill="${c(3)}" stroke="#1d1b2e" stroke-width="2"/><rect x="40" y="36" width="14" height="12" fill="${c(0)}" stroke="#1d1b2e" stroke-width="2"/></svg>${extra}</div>`}
let pickMap=0;
function renderMapPick(){const sc=$('mapPick').scrollTop;setTimeout(()=>{$('mapPick').scrollTop=sc});const M=MAPS[pickMap];$('bigPrev').innerHTML=mapPrev(pickMap,`<span class="cap">${M.name} · ${M.desc}</span>`);$('mapPick').innerHTML=MAPS.map((M,i)=>M.hidden?'':`<button class="mcard" data-m="${i}" aria-pressed="${i===pickMap}">${mapPrev(i)}<span class="mn">${M.name}<small>${M.desc}</small></span></button>`).join('')}
$('mapPick').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;pickMap=+b.dataset.m;renderMapPick();if(state==='menu')loadMap(pickMap)});
const LOK=['p','s','m','u'];
function renderLoSum(){$('loSum').innerHTML=LOK.map((s,i)=>{const k=LO[s];return `<div class="gsum">${gunSVG(k,getLook(k))}<span><b>${GUNS[k].name}</b><small>${CATN[i]} · ${i+1}${i===3?' or G':''}</small></span></div>`}).join('')}
let loView='ak',loFrom='menu';
function stats(k){const g=GUNS[k];
  if(g.cd)return[['Cooldown',1,g.cd+' s']];if(g.util)return[['Uses per life',g.uses/2,g.uses]];
  if(g.melee)return[['Damage',Math.min(1,g.dmg/100),g.dmg],['Attack speed',Math.min(1,(1/g.rate)/3.2),(1/g.rate).toFixed(1)+'/s'],['Reach',g.range/3,g.range+' m'],['Mobility',Math.min(1,(g.speed-.8)/.45),'']];
  if(g.inf)return[['Damage',Math.min(1,g.dmg/100),g.dmg],['Fire rate',Math.min(1,(1/g.rate)/15),(1/g.rate).toFixed(1)+'/s'],['Accuracy',Math.max(.05,1-g.spread/.08),''],['Mobility',Math.min(1,(g.speed-.8)/.35),''],['Magazine',1,'∞']];
  if(g.flame||g.mist)return[['Damage',Math.min(1,g.dmg/(g.rate*100)/1.6),Math.round(g.dmg/g.rate)+'/s'],['Range',g.range/12,g.range+' m'],['Mobility',Math.min(1,(g.speed-.8)/.35),''],['Fuel',Math.min(1,g.mag/100),g.mag]];
  if(g.rocket||g.lob||g.orb)return[['Damage',Math.min(1,g.dmg/120),g.dmg],['Fire rate',Math.min(1,(1/g.rate)/3),(1/g.rate).toFixed(1)+'/s'],['Mobility',Math.min(1,(g.speed-.8)/.35),''],['Magazine',Math.min(1,g.mag/8),g.mag]];
  if(g.proj)return[['Damage',Math.min(1,g.dmg/100),g.dmg],['Fire rate',Math.min(1,(1/g.rate)/15),(1/g.rate).toFixed(1)+'/s'],['Accuracy',.9,''],['Mobility',Math.min(1,(g.speed-.8)/.35),''],['Magazine',1,'∞']];
  return[['Damage',Math.min(1,g.dmg/100),g.dmg],['Fire rate',Math.min(1,(1/g.rate)/15),(1/g.rate).toFixed(1)+'/s'],
  ['Accuracy',Math.max(.05,1-g.spread/.08),''],['Mobility',Math.min(1,(g.speed-.8)/.35),''],['Magazine',Math.min(1,g.mag/40),g.mag]]}
function renderLo(){
  renderCoins();
  const card=k=>`<button class="gcard${owns(k)?'':' lock'}" data-g="${k}" aria-pressed="${LOK.some(s=>LO[s]===k)}">${gunSVG(k,getLook(k))}<span>${GUNS[k].name}</span>${owns(k)?'':`<span class="pr">Locked · ${PRICE[k]}</span>`}</button>`;
  $('loCats').innerHTML=CATS.map((c,i)=>`<h3${i?'':' style="margin-top:0"'}>${CATN[i]} (${i+1}${i===3?' / G':''})</h3><div class="gcards">${c.map(card).join('')}</div>`).join('');
  const g=GUNS[loView];
  const L=getLook(loView);
  const buy=owns(loView)?'':`<div style="margin:8px 0 4px"><button class="big" id="buyW" ${PG.coins<PRICE[loView]?'disabled':''}>BUY · ${PRICE[loView]} coins</button></div><p class="note" style="margin:0 0 6px">${PG.coins<PRICE[loView]?`You need ${PRICE[loView]-PG.coins} more coins. Finish tasks to earn them.`:'Buy it to put it in your loadout.'}</p>`;
  $('loD').innerHTML=gunSVG(loView,L)+`<h3>${g.name}${owns(loView)?'':' 🔒'}</h3><p>${g.desc}</p>`+buy+stats(loView).map(([n,v,t])=>`<div class="stat"><span>${n} ${t!==''?'<b>'+t+'</b>':''}</span><i><b style="width:${(Math.max(0,v)*100).toFixed(0)}%"></b></i></div>`).join('')+(g.zoom?'<p style="margin-top:10px">Has a scope.</p>':'')+
   `<h3>Skin <small>${skinName(loView,L)}</small></h3><div class="sk">${SKINS.concat([Object.assign({sp:1},WSK[loView])]).map((sk,i)=>`<button data-sk="${i}" aria-pressed="${i===L.s}" title="${sk.n}" style="background:${i?`linear-gradient(135deg,${sk.a||sk.k||g.col} 60%,${sk.c||sk.ne||sk.w||'#fff'})`:g.col}${sk.sp?';outline:2px dashed #ffd23f;grid-column:span 2':''}">${sk.sp?'★ ':''}${sk.n}</button>`).join('')}</div>
   <h3>Wrap <small>${L.w>=0?WRAPS[L.w].n:'None'} · ${WRAPS.length} wraps</small></h3><div class="wr"><button data-wr="-1" aria-pressed="${L.w<0}" title="None">None</button>${WRAPS.map((w,i)=>`<button data-wr="${i}" aria-pressed="${i===L.w}" title="${w.n}"><img src="${wrapURL(i)}" alt="${w.n}"></button>`).join('')}</div>
   <div class="row" style="margin-top:10px"><button id="wrapAll">Use this skin and wrap on all weapons</button></div>`;
  $('loNote').textContent=loFrom==='menu'?'':'Your new loadout is given on your next respawn.';
}
function lookChanged(keys){for(const k of keys)if(viewGuns[k]){camera.remove(viewGuns[k]);delete viewGuns[k]}if(player.alive&&(state==='play'||state==='pause'))showGun();renderLoSum()}
$('loadout').addEventListener('click',e=>{const sk=e.target.closest('[data-sk]'),wr=e.target.closest('[data-wr]');
  if(sk||wr){const L=Object.assign({},getLook(loView));if(sk)L.s=+sk.dataset.sk;if(wr)L.w=+wr.dataset.wr;LO.look[loView]=L;saveLO();lookChanged([loView]);const sc=$('loD').querySelector('.wr').scrollTop;renderLo();$('loD').querySelector('.wr').scrollTop=sc;return}
  if(e.target.closest('#wrapAll')){const L=getLook(loView);for(const k in GUNS)LO.look[k]=Object.assign({},L);saveLO();lookChanged(Object.keys(GUNS));renderLo();hint('Applied to every weapon');return}
  if(e.target.closest('#buyW')){const k=loView,pr=PRICE[k];if(owns(k)||PG.coins<pr)return;PG.coins-=pr;PG.owned.push(k);savePG();LO[LOK[GUNS[k].slot]]=k;saveLO();sfx(880,.2,'triangle',.07);hint(`${GUNS[k].name} unlocked!`);renderLo();renderLoSum();return}
  const b=e.target.closest('[data-g]');if(!b)return;const k=b.dataset.g;loView=k;if(owns(k)){LO[LOK[GUNS[k].slot]]=k;saveLO()}renderLo()});
function openLo(from){loFrom=from;loView=LO.p;renderLo();show('loadout')}
$('openLo').addEventListener('click',()=>openLo('menu'));
const CODES={ALLWEAPONS:{d:'All weapons unlocked!',f:()=>{for(const k in PRICE)if(!PG.owned.includes(k))PG.owned.push(k)}},
  KILLVERITY:{d:'+500 coins',f:()=>{PG.coins+=500}},FREECOINS:{d:'+250 coins',f:()=>{PG.coins+=250}},JUMPPAD:{d:'+300 coins',f:()=>{PG.coins+=300}}};
function redeem(){const raw=$('codeIn').value,c=raw.toUpperCase().replace(/[^A-Z0-9]/g,''),m=$('codeMsg');if(!PG.codes)PG.codes={};
  if(!c){m.textContent='Type a code first.';return}const C=CODES[c];
  if(!C){m.textContent='That code does not exist.';sfx(180,.2,'square',.05);return}
  if(PG.codes[c]&&!(c==='ALLWEAPONS'&&Object.keys(PRICE).some(k=>!PG.owned.includes(k)))){m.textContent='You already used this code.';return}
  PG.codes[c]=1;C.f();savePG();renderCoins();renderLoSum();m.textContent=`Code redeemed: ${C.d}`;$('codeIn').value='';sfx(880,.25,'triangle',.07);setTimeout(()=>sfx(1320,.2,'triangle',.06),120)}
$('openCodes').addEventListener('click',()=>{$('codeMsg').textContent='';renderCoins();show('codesOv');setTimeout(()=>$('codeIn').focus(),50)});
$('codeGo').addEventListener('click',redeem);$('codeIn').addEventListener('keydown',e=>{if(e.key==='Enter')redeem()});$('codeBack').addEventListener('click',()=>show('menu'));
$('openTasks').addEventListener('click',()=>{renderTasks();renderCoins();show('tasksOv')});$('tkBack').addEventListener('click',()=>show('menu'));$('pLo').addEventListener('click',()=>openLo('pause'));$('eLo').addEventListener('click',()=>openLo('end'));
$('loBack').addEventListener('click',()=>{renderLoSum();show(loFrom)});
$('sens').value=LO.sens;$('sensV').textContent=(+LO.sens).toFixed(1);
$('sens').addEventListener('input',e=>{LO.sens=+e.target.value;$('sensV').textContent=LO.sens.toFixed(1);saveLO()});

/* ================= online play ================= */
let net=null,remotes=[];
const NCOLS=['#ffd23f','#ff8fd0','#4d96ff','#ff3b3b','#7ee06d','#ff9f43','#9b8cff','#2ef2ff'];
const roomP=(window.claude&&typeof window.claude.use==='function')?window.claude.use('room').catch(()=>null):Promise.resolve(null);
const cleanName=s=>String(s||'').replace(/[^A-Za-z0-9 _\-ąčęėįšųūžĄČĘĖĮŠŲŪŽ]/g,'').trim().slice(0,14)||'Player';
const cleanCol=c=>/^#[0-9a-f]{6}$/i.test(String(c))?c:'#ffffff';
const r2=v=>Math.round(v*100)/100;
function netHit(t,amt,how,head){net.hseq++;net.hits.push({to:t.peer,d:Math.round(amt*10)/10,how:String(how).slice(0,20),h:head?1:0,id:net.hseq});if(net.hits.length>12)net.hits.shift()}
function netSend(){if(!net||!net.nr)return;const P=player;
  net.nr.presence({nm:net.name,col:net.col,host:net.host?1:0,round:net.round,map:net.map,seed:net.seed,goal,
    p:[r2(P.p.x),r2(P.p.y),r2(P.p.z)],yw:r2(yaw),pt:r2(pitch),al:P.alive&&state!=='menu'?1:0,hp:Math.round(P.hp),w:slots[cur],lk:getLook(slots[cur]),
    k:P.kills,d:P.deaths,dc:net.dc,kb:net.kb,kh:net.kh,hits:net.hits,sh:net.sh,gr:net.gr}).catch(()=>{})}
function rebuildEnts(){ents=[player,...bots,...remotes]}
function makeRemote(pe){const pr=pe.presence,e=makeEnt(cleanName(pr.nm),cleanCol(pr.col),true);e.remote=true;e.peer=pe.peer;e.gun=null;e.kills=0;e.deaths=0;
  e.lastHitId=Math.max(0,...((Array.isArray(pr.hits)?pr.hits:[]).map(h=>+h.id||0)));e.dc=+pr.dc||0;e.shn=pr.sh?pr.sh.n:0;e.grn=pr.gr?pr.gr.n:0;e.spawnAt=-9;
  remotes.push(e);rebuildEnts();return e}
function removeRemote(e){scene.remove(e.mesh);for(let i=hitbox.length-1;i>=0;i--)if(hitbox[i].userData.ent===e)hitbox.splice(i,1);remotes=remotes.filter(x=>x!==e);rebuildEnts()}
function clearRemotes(){for(const e of [...remotes])removeRemote(e)}
const arr3=a=>Array.isArray(a)&&a.length===3&&a.every(n=>typeof n==='number'&&isFinite(n));
function netUpdate(dt){
  if(!net||!net.nr)return;const peers=net.nr.peers(),seen=new Set();
  for(const pe of peers){if(pe.sameTab){net.me=pe.peer;continue}if(pe.kind!=='viewer')continue;const pr=pe.presence||{};seen.add(pe.peer);
    if(!net.inGame||pr.round!==net.round||!arr3(pr.p))continue;
    let e=remotes.find(x=>x.peer===pe.peer);if(!e)e=makeRemote(pe);
    const tx=pr.p[0],ty=pr.p[1],tz=pr.p[2],far=Math.hypot(tx-e.p.x,tz-e.p.z)>6,k=far?1:Math.min(1,dt*14);
    const ox=e.p.x,oz=e.p.z;e.p.x+=(tx-e.p.x)*k;e.p.y+=(ty-e.p.y)*k;e.p.z+=(tz-e.p.z)*k;e.v.set((e.p.x-ox)/Math.max(dt,.001),0,(e.p.z-oz)/Math.max(dt,.001));
    e.yaw=+pr.yw||0;const pitchR=+pr.pt||0;e.alive=!!pr.al;e.hp=+pr.hp||0;e.kills=pr.k|0;e.deaths=pr.d|0;
    if(typeof pr.w==='string'&&GUNS[pr.w]&&(pr.w!==e.gun||JSON.stringify(pr.lk)!==e.lkS)){e.gun=pr.w;e.lkS=JSON.stringify(pr.lk);
      const L=pr.lk&&typeof pr.lk==='object'?{s:Math.max(0,Math.min(SKINS.length-1,pr.lk.s|0)),w:Math.max(-1,Math.min(WRAPS.length-1,pr.lk.w|0))}:{s:0,w:-1};
      if(e.gunMesh)e.armR.remove(e.gunMesh);e.gunMesh=buildGun(pr.w,false,L);e.gunMesh.scale.setScalar(1.25);e.gunMesh.rotation.y=Math.PI;e.gunMesh.position.set(0,.05,.5);e.armR.add(e.gunMesh)}
    e.mesh.visible=e.alive;e.mesh.position.copy(e.p);e.mesh.rotation.y=e.yaw+Math.PI;e.armR.rotation.x=-pitchR;
    const sp=Math.hypot(e.v.x,e.v.z);e.walk+=sp*dt*1.1;const s=Math.sin(e.walk*3)*.7*Math.min(1,sp/4);e.legs[0].rotation.x=s;e.legs[1].rotation.x=-s;e.armL.rotation.x=-s*.6;
    if(Array.isArray(pr.hits))for(const h of pr.hits){if(!h||h.to!==net.me||!(h.id>e.lastHitId))continue;e.lastHitId=h.id;
      if(player.alive)damage(player,Math.max(0,Math.min(200,+h.d||0)),e,String(h.how||'?').replace(/[^\w \-]/g,'').slice(0,20),!!h.h,true)}
    if(typeof pr.dc==='number'&&pr.dc>e.dc){e.dc=pr.dc;const killer=pr.kb===net.me?player:remotes.find(x=>x.peer===pr.kb)||null;
      feed(killer||e,e,String(pr.kh||'?').replace(/[^\w \-]/g,'').slice(0,20),false);burst(eye(e),e.color,22,4);
      if(killer===player){player.kills++;banner('+1',`You eliminated ${e.name}`);sfx(880,.15,'triangle',.07)}}
    if(pr.sh&&pr.sh.n!==e.shn){e.shn=pr.sh.n;if(arr3(pr.sh.a)&&arr3(pr.sh.b)){tracer(new V(...pr.sh.a),new V(...pr.sh.b),'#ffcf8a');const d=player.p.distanceTo(e.p);noise(.08,.07*Math.max(0,1-d/50),3000)}}
    if(pr.gr&&pr.gr.n!==e.grn){e.grn=pr.gr.n;if(arr3(pr.gr.p)&&arr3(pr.gr.v)&&(pr.gr.k==='nade'||pr.gr.k==='molotov'))throwNade(e,new V(...pr.gr.p),new V(...pr.gr.v),pr.gr.k)}}
  for(const e of [...remotes])if(!seen.has(e.peer))removeRemote(e);
  if(net.inGame&&state==='play'){const w=[player,...remotes].find(e=>e.kills>=goal);if(w)netEnd(w)}
  if(!net.host){const h=peers.find(p=>!p.sameTab&&p.presence&&p.presence.host===1);
    if(h&&typeof h.presence.round==='number'&&h.presence.round>net.round&&MAPS[h.presence.map]&&!MAPS[h.presence.map].hidden){net.round=h.presence.round;net.map=h.presence.map;net.seed=h.presence.seed|0;
      goal=[20,30,40,50].includes(h.presence.goal)?h.presence.goal:20;netStartRound()}}
}
function netStartRound(){teams=0;setEff();initAudio();if(ac&&ac.state==='suspended')ac.resume();trEndClean();$('hud').classList.remove('tr');
  clearRemotes();pickMap=net.map;mapSeed=net.seed*131+net.round;loadMap(net.map);setBots(0);clearWorld();
  player.kills=0;player.deaths=0;net.dc=0;net.kb=null;net.inGame=true;roundT=goal*18;hornCD=0;spawn(player);
  $('feed').innerHTML='';state='play';show(null);lock();banner(MAPS[net.map].name,`Online · first to ${goal} wins!`)}
function netEnd(w){state='netend';mouseDown=false;zoomed=false;player.mesh.visible=false;if(document.pointerLockElement)document.exitPointerLock();
  for(const k in viewGuns)viewGuns[k].visible=false;camera.fov=75;camera.updateProjectionMatrix();
  $('neT').textContent=w===player?'You win!':`${w.name} wins`;$('neB').innerHTML=board();$('neNext').hidden=!net.host;$('neWait').hidden=net.host;show('netEnd')}
function netLobby(){if(!net)return;$('nA').hidden=true;$('nB').hidden=false;$('nShow').textContent=net.code.toUpperCase();
  const ps=net.nr?net.nr.peers().filter(p=>p.kind==='viewer'):[];$('nPlayers').innerHTML='';
  for(const p of ps){const d=document.createElement('div');d.className='np';const pr=p.presence||{};const i=document.createElement('i');i.style.background=cleanCol(pr.col);d.append(i);
    d.append(cleanName(pr.nm)+(p.sameTab?' (you)':'')+(pr.host===1?' · host':''));$('nPlayers').append(d)}
  $('nStart').hidden=!net.host;$('nInfo').textContent=net.host?`Map: ${MAPS[pickMap].name} · first to ${goal}. Pick these in the menu before creating.`:'Waiting for the host to start…'}
async function netOpen(create){const room=await roomP;$('nMsg').textContent='';
  if(!room){$('nMsg').textContent='Online play does not work in this view. Open the game on claude.ai while signed in.';return}
  const name=cleanName($('nName').value);LO.nname=name;saveLO();
  let code;if(create){const ch='abcdefghjkmnpqrstuvwxyz23456789';code='';for(let i=0;i<5;i++)code+=ch[Math.random()*ch.length|0]}
  else{code=String($('nCode').value).toLowerCase().replace(/[^a-z0-9]/g,'');if(code.length<4){$('nMsg').textContent='Type the code your friend got.';return}}
  $('nMsg').textContent='Connecting…';
  try{const nr=await room.join('kv-'+code);
    net={nr,code,host:create,name,col:LO.ncol||NCOLS[Math.random()*NCOLS.length|0],round:0,map:pickMap,seed:Math.random()*1e6|0,hits:[],hseq:0,sh:null,shn:0,gr:null,grn:0,dc:0,kb:null,kh:'',me:null,inGame:false,timer:null};
    LO.ncol=net.col;saveLO();net.timer=setInterval(()=>{netSend();if($('netOv').classList.contains('show'))netLobby()},60);$('nMsg').textContent='';netLobby()}
  catch(e){$('nMsg').textContent='Could not connect. Try again.'}}
function netLeave(){if(!net)return;clearInterval(net.timer);try{net.nr.leave()}catch(e){}clearRemotes();net=null;mapSeed=null;$('nA').hidden=false;$('nB').hidden=true}
$('openNet').addEventListener('click',()=>{$('nName').value=LO.nname||('Player'+(Math.random()*90+10|0));show('netOv');if(net)netLobby()});
$('nCreate').addEventListener('click',()=>netOpen(true));$('nJoin').addEventListener('click',()=>netOpen(false));
$('nCode').addEventListener('keydown',e=>{if(e.key==='Enter')netOpen(false)});
$('nCopy').addEventListener('click',()=>{try{navigator.clipboard.writeText(net.code.toUpperCase()).then(()=>hint('Code copied'),()=>{})}catch(e){}});
$('nStart').addEventListener('click',()=>{if(!net||!net.host)return;net.round++;net.map=pickMap;netStartRound()});
$('nLeave').addEventListener('click',()=>{netLeave();show('netOv')});$('nBack').addEventListener('click',()=>{if(!net||!net.inGame)show('menu')});
$('neNext').addEventListener('click',()=>{if(!net||!net.host)return;const ok=[...MAPS.keys()].filter(i=>!MAPS[i].hidden);net.round++;net.map=ok[Math.random()*ok.length|0];net.seed=Math.random()*1e6|0;netStartRound()});
$('neLeave').addEventListener('click',()=>toMenu());

/* --- aim trainer --- */
let trainer=null,trSel={w:'ak',d:60};const TRW=['ak','aug','sn'];
const tgTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');['#e2453c','#ffffff','#e2453c','#ffffff','#e2453c'].forEach((col,i)=>{g.fillStyle=col;g.beginPath();g.arc(64,64,64-i*12.5,0,7);g.fill()});return new THREE.CanvasTexture(c)})();
const tgMats=[new THREE.MeshLambertMaterial({color:'#f4f4f4'}),new THREE.MeshLambertMaterial({map:tgTex}),new THREE.MeshLambertMaterial({color:'#f4f4f4'})],tgGeo=new THREE.CylinderGeometry(.6,.6,.12,28);
const trKey=(w,d)=>`block-arena-aim-${w}-${d}`;const trBestOf=(w,d)=>{try{return +localStorage.getItem(trKey(w,d))||0}catch(e){return 0}};
function trSpawn(){const m=new THREE.Mesh(tgGeo,tgMats);m.rotation.x=Math.PI/2;const x=R(-14,14),y=R(1.2,5.5),z=R(-17,-3);m.position.set(x,y,z);m.userData.tgt=true;m.scale.setScalar(.01);m.castShadow=true;scene.add(m);
  trainer.tg.push({m,born:now,life:trainer.w==='sn'?3.4:2.6,vx:Math.random()<.35?R(1.5,3.2)*(Math.random()<.5?-1:1):0})}
function trHit(m,pt){const T=trainer;if(!T)return;const i=T.tg.findIndex(t=>t.m===m);if(i<0)return;const t=T.tg[i];
  const bull=Math.hypot(pt.x-m.position.x,pt.y-m.position.y)<.14*m.scale.x;T.hits++;T.streak++;T.react.push(now-t.born);
  const pts=(bull?100:50)+Math.min(50,(T.streak-1)*5);T.score+=pts;burst(m.position,bull?'#ffd23f':'#e2453c',10,3);scene.remove(m);T.tg.splice(i,1);
  hitMark(bull);if(bull)banner('BULLSEYE!','+'+pts);sfx(bull?1400:900,.08,'triangle',.06)}
function trainerUpdate(dt){const T=trainer;T.t-=dt;if(T.t<=0){trFinish();return}
  for(let i=T.tg.length-1;i>=0;i--){const t=T.tg[i],age=now-t.born;t.m.scale.setScalar(Math.min(1,Math.max(.01,age/.15)));
    if(t.vx){t.m.position.x+=t.vx*dt;if(Math.abs(t.m.position.x)>15)t.vx*=-1}
    if(age>t.life){scene.remove(t.m);T.tg.splice(i,1);T.missed++;T.streak=0}}
  T.spawnT-=dt;if(T.tg.length<3&&T.spawnT<=0){trSpawn();T.spawnT=.35}}
function trEndClean(){if(!trainer)return;for(const t of trainer.tg)scene.remove(t.m);trainer=null}
function startTrainer(w,d){teams=0;setEff();netLeave();initAudio();if(ac&&ac.state==='suspended')ac.resume();trEndClean();trSel={w,d};
  trainer={w,d,t:d,score:0,shots:0,hits:0,missed:0,streak:0,react:[],tg:[],spawnT:.8};
  loadMap(MAPS.length-1);clearWorld();player.kills=player.deaths=0;roundT=1e9;spawn(player);player.p.set(0,0,15);yaw=0;pitch=0;
  $('hud').classList.add('tr');$('feed').innerHTML='';state='play';show(null);lock();banner('AIM TRAINER',`${GUNS[w].name} · ${d} s`)}
function trFinish(){const T=trainer;state='trend';mouseDown=false;zoomed=false;if(document.pointerLockElement)document.exitPointerLock();
  for(const k in viewGuns)viewGuns[k].visible=false;camera.fov=75;camera.updateProjectionMatrix();
  const acc=T.shots?Math.round(T.hits/T.shots*100):0,rt=T.react.length?Math.round(T.react.reduce((a,b)=>a+b,0)/T.react.length*1000):0,best=trBestOf(T.w,T.d),nb=T.score>best;
  if(nb)try{localStorage.setItem(trKey(T.w,T.d),T.score)}catch(e){}
  for(const t of T.tg)scene.remove(t.m);T.tg=[];
  $('trRes').innerHTML=`<p class="sub">${GUNS[T.w].name} · ${T.d} s${nb?' · <b style="color:var(--c)">New best!</b>':''}</p><div class="trres">`+
    [['Score',T.score],['Best',Math.max(best,T.score)],['Accuracy',acc+'%'],['Targets hit',T.hits],['Targets missed',T.missed],['Avg. reaction',rt?rt+' ms':'—']].map(([a,b])=>`<div><b>${b}</b>${a}</div>`).join('')+'</div>';
  show('trEnd')}
function renderTr(){$('trW').innerHTML=TRW.map(k=>`<button class="gcard" data-w="${k}" aria-pressed="${k===trSel.w}">${gunSVG(k)}<span>${GUNS[k].name}</span></button>`).join('');
  [...$('trD').children].forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.d===trSel.d)));
  const b=trBestOf(trSel.w,trSel.d);$('trBest').textContent=b?`Your best with ${GUNS[trSel.w].name} for ${trSel.d} s: ${b}`:'No score yet for this weapon and length.'}
$('trW').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;trSel.w=b.dataset.w;renderTr()});
$('trD').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;trSel.d=+b.dataset.d;renderTr()});
$('openTr').addEventListener('click',()=>{renderTr();show('trSetup')});$('trBack').addEventListener('click',()=>show('menu'));
$('trGo').addEventListener('click',()=>startTrainer(trSel.w,trSel.d));$('trAgain').addEventListener('click',()=>startTrainer(trSel.w,trSel.d));
$('trSet').addEventListener('click',()=>{trEndClean();renderTr();show('trSetup')});$('trMenu').addEventListener('click',toMenu);

/* --- vote --- */
let vote=null,vTick=0;
function startVote(){const o=shuffle([...MAPS.keys()].filter(i=>!MAPS[i].hidden)).slice(0,3);vote={opts:o,votes:[0,0,0],mine:-1,t:12,done:false,bots:bots.map(()=>R(1,10))};renderVote()}
function renderVote(){if(!vote)return;const W=vote.done?vote.win:-1;
  $('vote').innerHTML=vote.opts.map((m,i)=>`<button class="mcard" data-v="${i}" aria-pressed="${vote.done?i===W:i===vote.mine}" ${vote.done?'disabled':''}>${mapPrev(m,`<span class="vc">${vote.votes[i]}</span>`)}<span class="mn">${MAPS[m].name}</span></button>`).join('');
  $('vBar').style.width=(vote.t/12*100)+'%';
  $('vTxt').textContent=vote.done?`Next map: ${MAPS[vote.opts[W]].name}`:`Voting ends in ${Math.ceil(vote.t)} s`;
  const nb=$('next');nb.disabled=!vote.done;nb.textContent=vote.done?'PLAY':'WAITING…'}
$('vote').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b||vote.done)return;const i=+b.dataset.v;if(vote.mine>=0)vote.votes[vote.mine]--;vote.mine=i;vote.votes[i]++;sfx(660,.08,'triangle',.05);renderVote()});
function voteUpdate(dt){if(!vote||vote.done)return;vote.t-=dt;
  vote.bots.forEach((at,i)=>{if(at>0&&12-vote.t>=at){vote.bots[i]=-1;const lead=vote.votes.indexOf(Math.max(...vote.votes));vote.votes[Math.random()<.35&&vote.votes[lead]>0?lead:Math.random()*3|0]++;renderVote()}});
  if(vote.t<=0){vote.t=0;const mx=Math.max(...vote.votes),c=vote.votes.map((v,i)=>v===mx?i:-1).filter(i=>i>=0);vote.win=c[Math.random()*c.length|0];vote.done=true;
    pickMap=vote.opts[vote.win];loadMap(pickMap);renderMapPick();sfx(523,.3,'triangle',.07);renderVote()}
  else if((vTick+=dt)>.25){vTick=0;renderVote()}}

/* --- flow --- */
let lockOK=null;const cv=renderer.domElement;
const touchDev=matchMedia('(pointer:coarse)').matches;
function lock(){if(touchDev)return;try{const p=cv.requestPointerLock();if(p&&p.catch)p.catch(noLock)}catch(e){noLock()}}
function noLock(){lockOK=false;hint('Hold a mouse button and drag to look around')}
document.addEventListener('pointerlockchange',()=>{const L=document.pointerLockElement===cv;if(L)lockOK=true;else if(state==='play'&&lockOK)pauseGame()});
document.addEventListener('pointerlockerror',noLock);
function show(id){for(const o of ['menu','pause','end','loadout','keysOv','tasksOv','mapOv','codesOv','trSetup','trEnd','netOv','netEnd'])$(o).classList.toggle('show',o===id);$('hud').classList.toggle('show',id===null||id==='pause');$('touch').classList.toggle('show',touchDev&&id===null)}
function clearWorld(){for(const n of grenades)scene.remove(n.m);grenades.length=0;for(const q of projs)scene.remove(q.m);projs.length=0;
  for(const f of fires){scene.remove(f.g);f.light.intensity=0}fires.length=0}
function startRound(){
  netLeave();
  trEndClean();$('hud').classList.remove('tr');
  initAudio();if(ac&&ac.state==='suspended')ac.resume();
  setEff();if(mapIdx!==pickMap)loadMap(pickMap);else setBots(MAPS[mapIdx].bots??7);
  for(const e of ents){e.kills=0;e.deaths=0;e.alive=false}
  clearWorld();roundT=goal*18;hornCD=0;qmCD=0;tw=[0,0];rNo=1;rwT=0;matchW=-1;if(teams)roundT=90;bots.forEach(spawn);spawn(player);ms={k:0,h:0,dead:0,coins:0,shots:0,hits:0,dmg:0,best:0};
  $('feed').innerHTML='';state='play';show(null);lock();banner(MAPS[mapIdx].name,teams?`${teams}v${teams} · first team to win ${TW} rounds!`:`Free for all · first to ${goal} wins!`);
}
function pauseGame(){if(state!=='play')return;state='pause';mouseDown=false;zoomed=false;$('pBoard').innerHTML=trainer?'<p class="sub">Aim Trainer</p>':board();show('pause')}
function endRound(w){if(net){netEnd(w);return}state='end';player.mesh.visible=false;mouseDown=false;zoomed=false;if(document.pointerLockElement)document.exitPointerLock();
  for(const k in viewGuns)viewGuns[k].visible=false;camera.fov=75;camera.updateProjectionMatrix();$('buff').style.opacity=0;
  $('endT').textContent=teams?(!w?'Draw!':w.team===player.team?'Your team wins!':'Enemy team wins'):w===player?'You win!':`${w.name} wins`;$('eBoard').innerHTML=board();{const m=ms;$('eStats').innerHTML=m&&!net?[['Eliminations',m.k],['Deaths',m.dead],['Accuracy',(m.shots?Math.round(m.hits/m.shots*100):0)+'%'],['Damage',Math.round(m.dmg)],['Headshots',m.h],['Best streak',m.best]].map(([a,b])=>`<span>${a} <b>${b}</b></span>`).join(''):''}$('eCoins').textContent=msEnd(teams?!!w&&w.team===player.team:w===player);startVote();show('end');const won=teams?w&&w.team===player.team:w===player;sfx(won?660:220,.6,'triangle',.08)}
function toMenu(){ms=null;netLeave();teams=0;setEff();setBots(MAPS[mapIdx].bots??7);setTimeout(makeThumbs,200);trEndClean();$('hud').classList.remove('tr');if(mapIdx!==pickMap)loadMap(pickMap);state='menu';player.alive=false;player.mesh.visible=false;vote=null;if(document.pointerLockElement)document.exitPointerLock();for(const k in viewGuns)viewGuns[k].visible=false;camera.fov=75;camera.updateProjectionMatrix();renderLoSum();renderMapPick();show('menu')}

let mpMode=0,mpSel=0;
function renderMp(){const M=MAPS[mpSel];$('mpT').textContent=(mpMode?`${mpMode}v${mpMode}`:'Free For All')+' · choose a map';
  $('mpS').textContent=mpMode?`No respawns · first team to win ${TW} rounds`:`First to ${goal} eliminations`;
  $('mpBig').innerHTML=mapPrev(mpSel,`<span class="cap">${M.name} · ${M.desc}</span>`);
  const sc=$('mpGrid').scrollTop;$('mpGrid').innerHTML=MAPS.map((M,i)=>M.hidden?'':`<button class="mcard" data-mp="${i}" aria-pressed="${i===mpSel}">${mapPrev(i)}<span class="mn">${M.name}</span></button>`).join('');$('mpGrid').scrollTop=sc}
function openMp(mode){mpMode=mode;mpSel=MAPS[pickMap].hidden?0:pickMap;renderMp();show('mapOv')}
$('mpGrid').addEventListener('click',e=>{const b=e.target.closest('[data-mp]');if(!b)return;mpSel=+b.dataset.mp;sfx(500,.05,'triangle',.04);renderMp()});
$('mpRnd').addEventListener('click',()=>{const ok=[...MAPS.keys()].filter(i=>!MAPS[i].hidden);mpSel=ok[Math.random()*ok.length|0];renderMp();const c=$('mpGrid').querySelector(`[data-mp="${mpSel}"]`);if(c)c.scrollIntoView({block:'nearest'})});
$('mpBack').addEventListener('click',()=>show('menu'));
$('mpGo').addEventListener('click',()=>{teams=mpMode;pickMap=mpSel;renderMapPick();startRound()});
$('play').addEventListener('click',()=>openMp(0));
document.querySelectorAll('[data-tm]').forEach(b=>b.addEventListener('click',()=>openMp(+b.dataset.tm)));$('next').addEventListener('click',()=>{if(vote&&vote.done)startRound()});
$('resume').addEventListener('click',()=>{state='play';show(null);lock()});
$('toMenu').addEventListener('click',toMenu);$('toMenu2').addEventListener('click',toMenu);
$('diff').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;diff=DIFF[+b.dataset.d];setEff();[...$('diff').children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});

let capture=null;
function renderKeys(){$('keyList').innerHTML=Object.keys(KDEF).map(k=>`<span>${KLAB[k]}</span><button data-k="${k}" ${capture===k?'aria-pressed="true"':''}>${capture===k?'Press a key…':kname(KB[k])}</button>`).join('');
  const kh=$('keyHelp');if(kh)kh.innerHTML=[[`${kname(KB.fwd)} ${kname(KB.left)} ${kname(KB.back)} ${kname(KB.right)}`,'move'],[`${kname(KB.sprint)} / ${kname(KB.jump)} / ${kname(KB.slide)}`,'sprint / jump / slide'],[kname(KB.melee),'quick melee'],
    ['Mouse','aim and shoot · right click to scope'],[`${kname(KB.s1)}–${kname(KB.s4)} / wheel`,`switch slot · ${kname(KB.reload)} reload`],[`${kname(KB.util)} / ${kname(KB.cam)}`,'use utility (hold to aim) / switch camera'],[`${kname(KB.board)} / Esc`,'scoreboard / pause']]
    .map(([a,b])=>`<b>${a}</b><span>${b}</span>`).join('')}
const saveKB=()=>{try{localStorage.setItem('block-arena-keys',JSON.stringify(KB))}catch(e){}};
let keysFrom='menu';
$('keyList').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;capture=b.dataset.k;renderKeys()});
addEventListener('keydown',e=>{if(!capture)return;e.preventDefault();e.stopImmediatePropagation();
  if(e.code!=='Escape'){for(const k in KB)if(KB[k]===e.code&&k!==capture)KB[k]=KB[capture];KB[capture]=e.code;saveKB()}capture=null;renderKeys()},true);
$('openKeys').addEventListener('click',()=>{keysFrom='menu';capture=null;renderKeys();show('keysOv')});
$('pKeys').addEventListener('click',()=>{keysFrom='pause';capture=null;renderKeys();show('keysOv')});
$('keysBack').addEventListener('click',()=>{capture=null;renderKeys();show(keysFrom)});
$('keysReset').addEventListener('click',()=>{KB=Object.assign({},KDEF);saveKB();capture=null;renderKeys()});
addEventListener('keydown',e=>{keys[e.code]=true;
  if(capture){e.preventDefault();return}
  const c=e.code;if(state==='play'&&(Object.values(KB).includes(c)||c==='Space'||c==='Tab'))e.preventDefault();
  if(state!=='play')return;
  if(c===KB.jump&&!e.repeat)doJump();if(c===KB.s1)sw(0);if(c===KB.s2)sw(1);if(c===KB.s3)sw(2);if(c===KB.s4)sw(3);
  if(c===KB.reload)reload();if(c===KB.util&&!e.repeat){if(isThrow(LO.u))startHold();else pUtil()}if(c===KB.swap)sw(cur===0?1:0);if(c===KB.slide&&!e.repeat)trySlide();if(c===KB.inspect&&!e.repeat)startInspect();if(c===KB.melee&&!e.repeat)quickMelee();
  if(c===KB.cam){tp=!tp;LO.tp=tp;saveLO();renderCam();hint(tp?'Third person':'First person')}
  if(c===KB.pause||(c==='Escape'&&lockOK===false))pauseGame()});
addEventListener('keyup',e=>{keys[e.code]=false;if(e.code===KB.util)releaseHold()});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;mouseDown=false});
cv.addEventListener('mousedown',e=>{if(state!=='play')return;if(!document.pointerLockElement&&lockOK!==false)lock();
  if(e.button===0)mouseDown=true;if(e.button===2)meleeSpecial();{const g2=GUNS[slots[cur]];if(e.button===2&&(g2.zoom||(!g2.melee&&!g2.util)))zoomed=true}});
addEventListener('mouseup',e=>{if(e.button===0){mouseDown=false;fired=false;releaseHold()}if(e.button===2)zoomed=false});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('mousemove',e=>{if(state!=='play'||!player.alive)return;const L=document.pointerLockElement===cv;if(!L&&!e.buttons)return;
  const s=.0022*LO.sens*(zoomed?camera.fov/75:1);yaw-=e.movementX*s;pitch=Math.max(-1.5,Math.min(1.5,pitch-e.movementY*s))});
addEventListener('wheel',e=>{if(state==='play')sw((cur+(e.deltaY>0?1:3))%4)},{passive:true});

const tl=$('touch'),stk=$('stick');let sId=null,sx=0,sy=0,lId=null,lx=0,ly=0;
tl.addEventListener('pointerdown',e=>{if(e.target!==tl)return;tl.setPointerCapture(e.pointerId);
  if(e.clientX<innerWidth/2&&sId===null){sId=e.pointerId;sx=e.clientX;sy=e.clientY;stk.style.display='block';stk.style.left=sx+'px';stk.style.top=sy+'px'}
  else if(lId===null){lId=e.pointerId;lx=e.clientX;ly=e.clientY}});
tl.addEventListener('pointermove',e=>{
  if(e.pointerId===sId){let x=(e.clientX-sx)/50,y=(e.clientY-sy)/50;const L=Math.hypot(x,y);if(L>1){x/=L;y/=L}tmove={x,y};stk.firstChild.style.transform=`translate(${x*32}px,${y*32}px)`}
  else if(e.pointerId===lId&&player.alive){const s=.006*LO.sens*(zoomed?camera.fov/75:1);yaw-=(e.clientX-lx)*s;pitch=Math.max(-1.5,Math.min(1.5,pitch-(e.clientY-ly)*s));lx=e.clientX;ly=e.clientY}});
const tUp=e=>{if(e.pointerId===sId){sId=null;tmove={x:0,y:0};stk.style.display='none';stk.firstChild.style.transform=''}if(e.pointerId===lId)lId=null};
tl.addEventListener('pointerup',tUp);tl.addEventListener('pointercancel',tUp);
const hold=(id,dn,up)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();dn()});if(up){b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up)}};
hold('tFire',()=>{tFire=true},()=>{tFire=false;fired=false});hold('tJump',doJump);
hold('tSw',()=>sw((cur+1)%4));hold('tRel',reload);hold('tNade',pUtil);hold('tSlide',()=>trySlide());hold('tZoom',()=>{if(GUNS[slots[cur]].zoom)zoomed=!zoomed});

function applyGfx(){const q=LO.gfx??2;renderer.setPixelRatio(q===2?Math.min(devicePixelRatio,2):q===1?1:.7);
  sun.castShadow=q>0;shadowMode='';shadowFrame();
  [...$('gfxOpt').querySelectorAll('[data-q]')].forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.q===q)));$('fpsBtn').setAttribute('aria-pressed',String(!!LO.fps));$('fps').style.display=LO.fps?'block':'none'}
$('gfxOpt').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){LO.gfx=+b.dataset.q;saveLO();applyGfx();resize();return}if(e.target.closest('#fpsBtn')){LO.fps=LO.fps?0:1;saveLO();applyGfx()}});
$('vol').value=LO.vol??.8;$('volV').textContent=Math.round((LO.vol??.8)*100)+'%';
$('vol').addEventListener('input',e=>{LO.vol=+e.target.value;$('volV').textContent=Math.round(LO.vol*100)+'%';if(master)master.gain.value=LO.vol;saveLO()});
let fpsN=0,fpsT=0,aqN=0,aqT=0;const aqDone={};
/* daily reward */
(()=>{const dk=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`,td=new Date(),today=dk(td),yd=dk(new Date(td.getTime()-864e5));
  const D=PG.daily||{};if(D.day===today)return;const st=D.day===yd?Math.min(7,(D.streak||0)+1):1,rw=25+25*st;
  PG.daily={day:today,streak:st};PG.coins+=rw;savePG();renderCoins();
  const el=$('daily');el.hidden=false;el.textContent=`Daily reward: +${rw} coins · day ${st} in a row${st<7?' – come back tomorrow for more!':' – max bonus!'}`})();
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
addEventListener('resize',resize);applyGfx();resize();

tp=!!LO.tp;
function renderGoal(){[...$('goalOpt').children].forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.g2===goal)));$('subT').textContent=`Free for all: first to ${goal} eliminations – or the most after ${goal*18/60} minutes – wins. 1v1, 2v2, 3v3: no respawns, first team to win ${TW} rounds wins – and the bots are much tougher.`}
$('goalOpt').addEventListener('click',e=>{const b=e.target.closest('[data-g2]');if(!b)return;goal=+b.dataset.g2;LO.goal=goal;saveLO();renderGoal()});
function renderCam(){[...$('camOpt').children].forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.c==='1')===tp)))}
$('camOpt').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;tp=b.dataset.c==='1';LO.tp=tp;saveLO();renderCam()});
let thumbI=0;
function makeThumbs(){if(state!=='menu')return;const W=480,H=270;let did=0;
  while(thumbI<MAPS.length&&did<2){const i=thumbI++;if(MAPS[i].hidden||thumbs[i])continue;did++;
    renderer.setSize(W,H,false);camera.aspect=W/H;camera.fov=55;camera.updateProjectionMatrix();
    loadMap(i);camera.position.set(S*1.02,S*.8,S*1.12);camera.lookAt(0,-S*.12,0);sky.position.copy(camera.position);if(mapUpdate)mapUpdate(0);
    renderer.render(scene,camera);try{thumbs[i]=renderer.domElement.toDataURL('image/jpeg',.8)}catch(e){}}
  camera.fov=75;resize();
  const mpo=$('mapOv').classList.contains('show');
  if(thumbI<MAPS.length){renderMapPick();if(mpo)renderMp();setTimeout(makeThumbs,30)}else{if(mapIdx!==pickMap)loadMap(pickMap);renderMapPick();if(mpo)renderMp()}}
goal=LO.goal||20;loadMap(0);renderMapPick();renderLoSum();renderCam();renderKeys();renderGoal();renderCoins();bots.forEach(spawn);setTimeout(makeThumbs,80);
let last=performance.now();
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;
  if(net)netUpdate(dt);
  if(state!=='pause'){now+=dt;
    if(state==='play')playerUpdate(dt);
    for(const b of bots){b.buffT=0;botUpdate(b,dt)}
    if(voidMap){const ky=MAPS[mapIdx].killY||-14;for(const e of ents)if(e.alive&&e.p.y<ky){const by=now-(e.lastByT||-99)<6?e.lastBy:null;e.spawnAt=-9;damage(e,9999,by,'Fall',false)}}if(trainer&&state==='play')trainerUpdate(dt);if(hazards.length&&(hzT-=dt)<=0){hzT=.25;for(const h of hazards)for(const e of ents)if(e.alive&&e.p.y<.8&&Math.hypot(e.p.x-h.x,e.p.z-h.z)<h.r){e.lastByT=e.lastByT||-99;damage(e,h.dps*.25,now-e.lastByT<6&&e.lastBy?e.lastBy:null,h.how,false)}}nadeUpdate(dt);projUpdate(dt);fireUpdate(dt);fxUpdate(dt);if(state==='end')voteUpdate(dt)}
  if(state==='menu'||state==='end'){const a=now*.06,r=S*1.25;camera.position.set(Math.sin(a)*r,S*.62,Math.cos(a)*r);camera.lookAt(0,1,0)}
  if(mapUpdate)mapUpdate(dt);
  sky.position.copy(camera.position);
  if(state!=='pause'){padUpdate(dt);pfxUpdate(dt);if(state==='play'||state==='menu')statusUpdate(dt)}
  shadowFrame();shellUpdate(dt);
  renderer.render(scene,camera);hud();dnumUpdate(dt);
  $('lowhp').style.opacity=state==='play'&&player.alive&&player.hp<70&&!trainer?String((70-player.hp)/70):'0';
  if(state==='play'&&!document.hidden){aqN++;aqT+=dt;if(aqT>=4){const f=aqN/aqT;aqN=0;aqT=0;const q=LO.gfx??2;
      if(f<38&&q>0&&!aqDone[q]){aqDone[q]=1;LO.gfx=q-1;saveLO();applyGfx();resize();hint(`Graphics lowered to ${['Low','Medium','High'][LO.gfx]} for smoother play (change it in the menu)`)}}}
  if(LO.fps){fpsN++;fpsT+=dt;if(fpsT>=.5){$('fps').textContent=Math.round(fpsN/fpsT)+' FPS';fpsN=0;fpsT=0}}}
requestAnimationFrame(loop);
}
