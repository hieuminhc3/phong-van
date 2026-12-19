// Long khí. All positions are in the actors' 1920×1080 camera coordinates.
// Each pose gives the snout pivot, pitch, magnification and four bends back to the caster.
window.DragonStage=(()=>{
 const {sin,cos,PI,hypot,max,min,exp}=Math, tau=PI*2;
 const sat=n=>max(0,min(1,n)), frac=n=>n-Math.floor(n);
 const ramp=(a,b,t)=>{const x=sat((t-a)/(b-a));return x*x*(3-2*x)};
 const pulse=(x,w)=>exp(-x*x/(w*w)),mix=(a,b,f)=>a+(b-a)*f;
 const poses={
  ascend:[
   [0,727,780,-.64,.35,659,832,496,810,508,663,620,556],
   [1,872,549,-.85,.58,738,690,470,662,449,486,680,389],
   [1.85,1004,446,-.15,.75,826,453,643,523,416,435,410,663],
   [2.62,1164,376,-.55,.98,926,501,722,305,410,345,375,656],
   [3.6,1390,244,-.2,1.08,1102,405,778,246,379,328,339,668],
   [4.36,1489,343,.16,.96,1213,278,953,429,548,297,287,486],
   [4.93,1703,187,-.67,.65,1360,357,952,249,625,436,366,357]
  ],
  prophecy:[
   [0,676,723,-.9,.38,531,795,358,628,418,380,710,461],
   [1.42,854,436,-.45,.77,641,515,387,427,306,675,385,772],
   [3.22,1265,274,-.34,1.02,938,403,630,229,317,361,288,653],
   [4.7,1479,366,.08,.84,1190,242,916,430,522,289,253,478],
   [6.36,1155,453,.46,.87,947,263,578,243,322,453,409,687],
   [7.74,974,543,-.18,.95,705,441,467,294,236,386,307,641],
   [9.38,1289,265,-.43,1.05,935,450,637,264,324,365,251,640],
   [10.69,1458,311,.14,.95,1205,223,921,393,525,260,317,566],
   [12.08,1238,395,-.12,1.12,914,469,592,316,340,459,318,731],
   [13.57,1143,255,-.51,1.18,814,427,458,264,239,472,385,679],
   [15,1356,347,.16,.96,1045,234,698,438,352,308,237,556],
   [16.65,1158,316,-.55,1.18,837,483,531,295,292,429,315,717],
   [17.68,1017,302,-.22,1.14,749,407,476,274,213,519,388,772],
   [18.94,918,564,.58,.88,687,302,345,324,258,598,396,758],
   [19.82,1019,749,.12,.72,790,629,625,395,349,487,301,760],
   [21.13,1138,820,.03,.43,944,801,762,732,528,642,329,736]
  ],
  defeat:[
   [0,1481,636,.69,.58,1603,755,1783,606,1550,312,1181,381],
   [.82,1170,329,.14,.96,1430,398,1689,301,1810,529,1778,772],
   [1.55,824,362,-.17,.96,1122,241,1417,436,1679,303,1807,636],
   [2.42,691,495,-.54,.75,994,308,1320,299,1620,480,1787,726],
   [3.35,571,718,-.37,.37,836,583,1194,704,1424,615,1746,753]
  ]
 };
 function pose(keys,t){
  let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;
  const a=keys[i],b=keys[i+1],before=keys[max(0,i-1)],after=keys[min(keys.length-1,i+2)];
  const dt=b[0]-a[0],u=sat((t-a[0])/dt);
  return a.map((v,j)=>{
   const m=.83*dt*(b[j]-before[j])/(b[0]-before[0]);
   const n=.83*dt*(after[j]-v)/(after[0]-a[0]);
   return mix(v,b[j],u*u*(3-2*u))+u*(1-u)*((1-u)*m-u*n);
  });
 }
 // A continuous cubic spine. Sample by arc length to keep the traveling light equidistant.
 function spine(p,dir,ox,oy,t){
  const [,x,y,r,k]=p, points=[[x,y],[x-147*k*dir*cos(r),y-147*k*sin(r)]];
  for(let j=5;j<13;j+=2)points.push([p[j]+32*sin(t*2-j),p[j+1]+43*sin(t*2.7-j)]);
  points.push([ox+dir*86*cos(t*3),oy+54*sin(t*3)]);
  const line=[[x,y,0]];let d=0;
  for(let i=0;i<points.length-1;i++){
   const A=points[max(i-1,0)],B=points[i],C=points[i+1],D=points[min(i+2,points.length-1)];
   for(let j=1;j<=16;j++){
    const u=j/16;
    const f=n=>B[n]+.5*u*(C[n]-A[n]+u*(2*A[n]-5*B[n]+4*C[n]-D[n]+u*(3*(B[n]-C[n])+D[n]-A[n])));
    const a=f(0),b=f(1),last=line[line.length-1];
    d+=hypot(a-last[0],b-last[1]);line.push([a,b,d]);
   }
  }
  let l=1;
  return Array.from({length:105},(_,i)=>{
   const u=i/104;
   while(l<line.length-1&&line[l][2]<u*d)l++;
   const [a,b,e]=line[l-1],[c,h,f]=line[l],n=(u*d-e)/max(.00001,f-e),m=max(.01,f-e);
   const w=(56+6*sin(18*u+t*4))*k*(1-u**1.45)+1;
   return {x:mix(a,c,n),y:mix(b,h,n),nx:dir*(b-h)/m,ny:dir*(c-a)/m,w,u};
  });
 }
 function mount(cam,actors,tl,spec,at,to,mode){
  const fall=mode==='defeat', intro=mode==='ascend',dir=fall?-1:1;
  const ba=spec.actors.find(a=>a.slug==='hung-ba');
  const ox=fall?ba.moves.at(-1).x-36:ba.x, oy=fall?837:774;
  function layer(front){
   const c=document.createElement('canvas');c.width=c.height=1;
   c.style.cssText='position:absolute;inset:0;width:1920px;height:1080px;pointer-events:none';
   c.dataset.layoutIgnore='true';c.dataset.qi=front?'front':'back';
   cam.insertBefore(c,front?null:actors);return c;
  }
  const back=layer(false),front=layer(true);
  let g,t,bright,edge,hot,deep;
  function start(canvas){
   if(canvas.width===1){canvas.width=1920;canvas.height=1080}
   g=canvas.getContext('2d');g.clearRect(0,0,1920,1080);g.lineJoin=g.lineCap='round';
  }
  function glow(x,y,w,h,color,alpha){
   g.save();g.translate(x,y);g.scale(w,h);g.globalAlpha*=alpha;
   const f=g.createRadialGradient(0,0,0,0,0,1);
   f.addColorStop(0,color);f.addColorStop(.33,color+'91');f.addColorStop(1,color+'00');
   g.fillStyle=f;g.fillRect(-1,-1,2,2);g.restore();
  }
  function path(q,color,width,alpha=1){
   const a=g.globalAlpha;g.globalAlpha*=alpha;
   if(width){g.strokeStyle=color;g.lineWidth=width;g.stroke(q)}
   else {g.fillStyle=color;g.fill(q)}
   g.globalAlpha=a;
  }
  function pen(s,c,w,a){path(new Path2D(s),c,w,a)}
  function fire(s,a=1){
   const q=new Path2D(s);
   path(q,hot,15,.14*a);path(q,edge,7,.64*a);path(q,bright,2.6,a);
  }
  function spark(x,y,r,c){
   g.save();g.translate(x,y);g.scale(r,r);
   pen('M0 -2 Q.08 -.15 1.14 0 Q.1 .12 0 2 Q-.08 .15 -1.14 0 Q-.1 -.15 0 -2',c);g.restore();
  }
  function head(p,roar){
   const [,x,y,r,k]=p;
   g.save();g.translate(x,y);g.scale(dir*k,k);g.rotate(r);
   glow(-39,0,290,180,hot,.85);glow(17,-13,165,138,edge,.62);
   // Tongues of flame continue the mane and jaw into the flowing filaments.
   for(let j=0;j<11;j++){
    const side=j<6?-1:1,b=j%6,v=sin(t*5+j*2);
    const Y=side*(34+11*b),X=-156-b*26+39*v;
    const s='M 12 '+(Y*.48)+' Q -53 '+(Y*1.55)+' -108 '+(Y*.91)+' T '+X+' '+(Y+32*v)+' Q -135 '+(Y*.62)+' -95 '+(Y*.69)+' T -6 0';
    pen(s,j%2?edge:hot,0,.33);pen(s,j%2?bright:edge,1.7,.7);
   }
   const horns=['M-16 -49 Q-41 -92 -84 -94 Q-125 -95 -157 -143 Q-147 -108 -127 -97 Q-170 -109 -208 -94 Q-177 -95 -143 -82 Q-61 -76 -43 -37','M-66 -64 Q-105 -82 -129 -74 Q-184 -54 -242 -95 Q-216 -59 -183 -52 L-215 -32 Q-169 -48 -133 -50 Q-95 -56 -52 -23'];
   for(const h of horns){pen(h,hot,0,.45);fire(h)}
   const skull='M-139 -18 Q-84 -21 -80 -59 L-49 -48 Q-5 -90 48 -39 L68 -14 Q92 -8 122 -20 Q150 -16 144 11 L111 27 Q73 18 35 24 L-11 50 L-80 42 L-53 16 Q-88 32 -139 -18';
   pen(skull,deep,0,.72);pen(skull,hot,0,.31);
   fire('M-122 -14 Q-64 -26 -80 -59 L-49 -48 Q-5 -90 48 -39 L68 -14 Q92 -8 122 -20 Q150 -16 144 11 L111 27 Q66 13 35 24 L7 36');
   fire('M-86 -61 Q-18 -39 24 -29 L54 -14 Q-13 -13 -32 -36 Q-52 -34 -85 -21');
   pen('M-11 -19 Q23 -19 40 -5 Q8 7 -11 -19',bright);
   glow(20,-10,39,20,bright,.68);
   fire('M95 -11 Q110 6 122 -5 M39 -4 Q30 6 47 12 M-36 0 L-94 21 L-49 23 L-118 64 L-57 54 L-90 90 L-10 52 L12 38');
   pen('M116 23 L105 48 L99 23 M75 21 L65 37 L58 21 M50 22 L45 32 L40 23',bright);
   g.save();g.translate(4,28);g.rotate(.04+roar*.39);
   const jaw='M-23 9 Q-2 24 29 13 Q77 1 119 11 Q95 41 37 35 L-4 58 L6 32 L-41 53';
   pen(jaw,hot,0,.53);fire(jaw);pen('M88 10 L94 -7 L101 12 M60 10 L66 -2 L72 10',bright);g.restore();
   for(let j of [-1,1]){
    const a=sin(t*3.6+j)*28;
    fire('M113 6 C225 '+(j*25)+' 148 '+(j*136+a)+' 37 '+(j*105+a)+' S-163 '+(j*124-a)+' -216 '+(j*55+a),.73);
   }
   for(let j=0;j<5;j++)pen('M'+(-17-j*15)+' '+(5+j*10)+' l-35 22 18 -7',bright,2,.8);
   g.restore();
  }
  function stream(points,breakup){
   const offsets=(o,j)=>points.map(({x,y,nx,ny,w,u})=>{
    const n=o*w+sin(14*u-t*5+j)*w*.24+breakup*76*sin(9*u+j)*sin(PI*u)+8*sin(u*22+j*2+t*4)*u;
    return [x+nx*n,y+ny*n];
   });
   function trace(pts,i=0,end=104){
    const line=new Path2D();for(;i<=end;i++)line.lineTo(...pts[i]);return line;
   }
   function ribbon(a,b,c,alpha){
    const q=trace(offsets(a,1));for(const xy of offsets(b,1).reverse())q.lineTo(...xy);
    path(q,c,0,alpha*(1-ramp(.08,.48,breakup)));
   }
   ribbon(-1.75,1.75,hot,.085);ribbon(-1.28,1.28,hot,.19);
   ribbon(-1,1,deep,.36);ribbon(-.96,.91,hot,.36);ribbon(-.53,.53,edge,.3);
   for(let i=0;i<104;i+=5){
    const {x,y,w}=points[i];glow(x,y,2.8*w,2.8*w,hot,.28);
   }
   // Backlit dorsal spines, swept towards the trailing end.
   for(let i=3;i<82;i+=3){
    const a=points[i],b=points[i+3],c=points[i+5],w=1.38+.25*sin(t*6-i);
    const q=new Path2D();q.moveTo(a.x+a.w*a.nx*.74,a.y+a.w*a.ny*.74);
    q.quadraticCurveTo(b.x+b.w*b.nx*1.48,b.y+b.w*b.ny*1.48,c.x+c.nx*c.w*w,c.y+c.ny*c.w*w);
    q.lineTo(b.x+b.nx*b.w*.78,b.y+b.ny*b.w*.78);
    path(q,edge,0,.55);path(q,bright,1.6,.93);
   }
   for(let j=0;j<17;j++){
    const main=j===2||j===14||j===8,v=offsets((j-8)/6,j*.84);
    const q=trace(v);path(q,main?edge:hot,main?11:5,main?.48:.19);
    path(q,main?bright:edge,main?3.6:1.65,main?.96:.64);
    const pos=Math.floor(107*frac(j*.381-t*.78));
    path(trace(v,pos,min(104,pos+9)),bright,2,.91);
   }
   // Short, tapered flame trails break away from the two outer streams.
   for(let j=0;j<18;j++){
    const i=3+Math.floor(81*frac(j*.618-t*.29)),s=j%2?1:-1;
    const b=points[i],c=points[i+5],e=points[i+13],q=new Path2D();
    const h=(1.78+.64*sin(j+4*t))*s;
    q.moveTo(b.x+b.nx*b.w*s*.68,b.y+b.ny*b.w*s*.68);
    q.quadraticCurveTo(c.x+c.nx*c.w*h,c.y+c.ny*c.w*h,e.x+e.nx*e.w*s,e.y+e.ny*e.w*s);
    q.quadraticCurveTo(c.x+c.nx*c.w*(h-s*.43),c.y+c.ny*c.w*(h-s*.43),b.x+b.nx*b.w*s*.68,b.y+b.ny*b.w*s*.68);
    const a=sin(PI*(i-3)/81);
    path(q,edge,0,.52*a);path(q,bright,1.8,.76*a);
   }
   // Glints follow the local normals as each crest travels up the spine.
   for(let j=0;j<184;j++){
    const u=frac(j*.618-t*(.21+.018*(j%9))),a=points[Math.floor(u*104)];
    const w=(a.w+31+breakup*144)*sin(j*11+t*3)*(1+frac(j*.174));
    const x=a.x+a.nx*w,y=a.y+a.ny*w-breakup*141*frac(j*.91);
    if(j%8===0)glow(x,y,16,16,edge,.8);
    spark(x,y,(1.2+3.3*frac(j*.739))*(.67+.33*sin(t*10+j)),j%4?edge:bright);
   }
  }
  function coil(fore,strength){
   glow(ox,oy+57,fore?141:270,fore?118:309,edge,(fore?.2:.63)*strength);
   for(let j=0;j<6;j++){
    const u=frac(t*.67+j/6),a=t*4.4+j;
    const q=new Path2D();
    const s=fore?0:PI;
    q.ellipse(ox,oy+128-u*344,126+44*sin(u*PI),22+u*16,-.09,s+.13,s+PI-.14);
    const alpha=strength*sin(u*PI)*(fore?.67:1);
    path(q,hot,10,alpha*.32);path(q,edge,3,alpha*.88);
    const ph=s+frac(a*.4)*PI;
    glow(ox+157*cos(ph),oy+128-u*344+29*sin(ph)-14*cos(ph),18,13,bright,alpha*.84);
   }
  }
  function crossing(collapse){
   const a=g.globalAlpha;g.globalAlpha*=collapse;
   for(let j=0;j<2;j++){
    const x=fall?664+332*j:ox+(j?780:0),color=j?'#74cdff':'#5cffe1';
    for(let i=0;i<7;i++){
     const y=755+i*17,dy=sin(3*t+i*.7)*79;
     const q=new Path2D();q.moveTo(x,y);q.bezierCurveTo(x+130,438+dy,855,277+dy,1055,384+dy);
     q.bezierCurveTo(1340,539+dy,1615,296+dy,2020,158+dy);
     path(q,color,19,.085);path(q,color,2.8,.58);path(q,bright,1,.64);
    }
   }
   g.globalAlpha=a;
  }
  function paint(time){
   if(time<at||time>=to){
    for(const c of [back,front])if(c.width>1)c.width=c.height=1;
    return;
   }
   t=time-at;const len=to-at;
   const appear=ramp(0,.43,t),end=ramp(0,fall?.54:.63,len-t);
   const dark=mode==='prophecy'?ramp(10,11.52,t):fall?1:0;
   const breakup=fall?ramp(1.54,3.31,t):intro?ramp(4.2,5,t)*.38:ramp(19.78,21.18,t);
   const roar=mode==='prophecy'?max(pulse(t-12.67,.53),pulse(t-16.23,.71)):pulse(t-(fall?1.32:3.62),.38);
   const cold=dark>0?dark*.91+breakup*.09:0;
   const tint=(a,b)=>'#'+a.map((ch,i)=>Math.round(mix(ch,b[i],cold)).toString(16).padStart(2,'0')).join('');
   bright='#ffffeb';edge=tint([255,219,98],[125,254,255]);hot=tint([255,116,12],[33,126,247]);deep=tint([151,50,6],[28,32,121]);
   const p=pose(poses[mode],t);p[1]+=19*sin(t*3);p[2]+=22*sin(3.22*t);p[3]+=.08*sin(4*t)-roar*.14;
   const points=spine(p,dir,ox,oy,t);
   start(back);g.save();g.globalAlpha=appear*end;
   const veil=g.createLinearGradient(0,0,0,1080);
   veil.addColorStop(0,'rgba(11,12,42,'+(.63+.16*dark)+')');veil.addColorStop(.65,'rgba(24,12,38,.47)');veil.addColorStop(1,'rgba(39,20,45,.18)');
   g.fillStyle=veil;g.fillRect(0,0,1920,1080);
   coil(false,1-breakup);
   const rise=ramp(.06,intro?1.23:.82,t);
   const a=g.globalAlpha;g.globalAlpha*=rise*(1-.65*breakup);
   stream(points,breakup);
   if(roar>.03){
    for(let j=0;j<4;j++){
     const u=frac(t*1.36+j*.25),q=new Path2D();
     q.ellipse(p[1]+dir*(120+u*275),p[2]+sin(p[3])*(120+u*275)+37,10+u*47,42+u*146,p[3]*dir,0,tau);
     path(q,edge,7*(1-u)+1,roar*(1-u)*.7);
    }
   }
   g.globalAlpha*=ramp(.06,.36,rise)*(1-.82*breakup);head(p,roar);
   g.globalAlpha=a;crossing(fall?ramp(.46,2.2,t):mode==='prophecy'?ramp(17.6,19.4,t)*(1-breakup):0);
   glow(p[1],p[2],399,362,bright,(1-rise)*.55+roar*.19);
   g.restore();
   start(front);g.save();g.globalAlpha=appear*end;
   coil(true,1-breakup);
   glow(ox+dir*103,oy-34,111,170,edge,.32+.25*sin(t*4));
   for(let i=0;i<39;i++){
    const u=frac(i*.88+t*.53);
    spark(ox+sin(i*13+t*2)*(95+60*u),oy+111-u*353,(1.4+2.7*sin(u*PI))*sin(u*PI),bright);
   }
   if(!intro){
    const low=fall?ramp(1.52,2.89,t):ramp(18.55,19.98,t);
    for(let i=0;i<6;i++){
     const u=frac(t*.89+i/6),q=new Path2D();
     q.ellipse(fall?1334:965,863,8+u*425,8+u*45,-.035,0,tau);
     path(q,edge,4,low*(1-u)*.8);
    }
   }
   // Keep foreglow clear of the eyes, including the angle of Ba's defeated pose.
   g.globalCompositeOperation='destination-out';
   const mask=g.createRadialGradient(ox,fall?710:638,86,ox,fall?710:638,159);
   mask.addColorStop(0,'#000');mask.addColorStop(1,'#0000');
   g.globalAlpha=1;g.fillStyle=mask;g.fillRect(ox-165,453,330,430);
   g.restore();
  }
  let prev=-1;
  const clock={get seconds(){return max(0,prev)},set seconds(v){if(prev!==v){prev=v;paint(v)}}};
  tl.fromTo(clock,{seconds:0},{seconds:spec.duration,duration:spec.duration,ease:'none',immediateRender:false},0);
 }
 return {mount};
})();

