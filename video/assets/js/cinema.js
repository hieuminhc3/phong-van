// Two world-space passes surround the actors. Every pixel is a function of local scene time.
window.Cinema=(()=>{
  const {sin,cos,PI,abs,pow,min,max,sqrt}=Math, tau=PI*2;
  const clamp=x=>min(1,max(0,x)), frac=x=>x-Math.floor(x), rand=i=>frac(sin(3.12+i*113.91)*48279.74);
  const colors={
    wind:['#009b87','#47ffca','#d3fff2'],cloud:['#3831ce','#8495ff','#f5e6ff'],
    ice:['#0564ba','#41ddff','#e9ffff'],fire:['#d82104','#ff8c18','#fff5b0'],
    blood:['#730025','#ff2147','#ffc895'],gold:['#df5607','#ffc039','#fff6b9'],
    void:['#3b0fa2','#c254ff','#ffeaff']
  };
  function path(g,p,fill,w=0){
    g.beginPath();g.moveTo(p[0],p[1]);
    for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
    if(w){g.lineWidth=w;g.strokeStyle=fill;g.stroke()}
    else{g.closePath();g.fillStyle=fill;g.fill()}
  }
  function glow(g,x,y,r,c,alpha=1,h=r){
    g.save();g.translate(x,y);g.scale(r,h);g.globalAlpha*=alpha;
    const grad=g.createRadialGradient(0,0,0,0,0,1);
    grad.addColorStop(0,c);grad.addColorStop(.3,c+'96');grad.addColorStop(.65,c+'31');grad.addColorStop(1,c+'00');
    g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore();
  }
  function ring(g,x,y,r,h,c,w,start=0,end=tau,rot=0){
    g.beginPath();g.ellipse(x,y,r,h,rot,start,end);g.lineWidth=w;g.strokeStyle=c;g.stroke();
  }
  // A tapered ribbon around a sampled centre line, with coloured penumbra and white core.
  function silk(g,p,width,pal){
    const n=p.length/2,ns=[];
    for(let i=0;i<n;i++){
      const prev=max(0,i-1)*2,next=min(n-1,i+1)*2,dx=p[next]-p[prev],dy=p[next+1]-p[prev+1];
      const m=sin(PI*i/(n-1))*width/(sqrt(dx*dx+dy*dy)||1);
      ns.push(-dy*m,dx*m);
    }
    for(const [s,c] of [[2.1,pal[0]+'48'],[1.25,pal[0]+'ba'],[.82,pal[1]],[.31,pal[2]],[.12,'#ffffff']]){
      const strip=[];
      for(let i=0;i<p.length;i++)strip.push(p[i]+ns[i]*s);
      for(let i=p.length-2;i>=0;i-=2)strip.push(p[i]-ns[i]*s,p[i+1]-ns[i+1]*s);
      path(g,strip,c);
    }
  }
  function motes(g,t,p,R,H,count){
    for(let i=0;i<count;i++){
      const z=frac(rand(i)+t*(.17+.31*rand(i+53))),a=i*2.4+t*.84;
      const x=cos(a)*R*(.49+rand(i+45)*.68)*(.51+z),y=-z*H;
      const r=(1.2+rand(i*3)*4.4)*sin(z*PI);
      if(i%3===0)glow(g,x,y,r*5,p[1],.84);
      path(g,[x-r,y,x+1,y-r*3,x+r,y,x-1,y+r*1.62],p[2]);
    }
  }
  function aura(g,t,p,front,c){
    const pulse=sin(5*t),R=193+pulse*9;
    if(!front){
      glow(g,0,-184,343,p[0],.89,439);glow(g,0,-178,199,p[1],1,319);
      glow(g,0,-5,331,p[1],.74,67);
      // Flame tongues climb in irregular waves. Wind and cloud have broader orbital trails.
      if(c==='ice'){
        for(let i=-5;i<=5;i++){
          const x=i*38,l=241+147*rand(i)+27*cos(4*t+i);
          path(g,[x-32,-14,1.42*x-26,-l,1.62*x,-l-95,1.44*x+34,-l+25,x+32,-14],p[1]+'cc');
          path(g,[x,-14,1.42*x-26,-l,1.62*x,-l-95],p[2]);
        }
      }
      if(c==='blood'||c==='void'){
        for(const side of [-1,1])for(let i=0;i<4;i++){
          const pts=[];
          for(let j=0;j<=19;j++){
            const a=j/19;
            pts.push(side*(91+123*sin(a*3)+29*sin(t*7+j*4+i*3)+i*15),-495*a+41*cos(t*3+i));
          }
          path(g,pts,'#2c062e',10);path(g,pts,p[1],4);path(g,pts,p[2],1.6);
        }
      }
      for(let i=0;i<(c==='ice'?8:25);i++){
        const z=frac(t*(.55+rand(i)*.47)+rand(i+61)),x=(rand(i+41)*2-1)*R;
        const h=(215+rand(i+37)*325)*(.6+z*.49),w=15+rand(i)*36;
        g.save();g.globalAlpha*=sin(z*PI)*.83;
        const pts=[];
        for(let k=0;k<=22;k++){
          const a=k/22;
          if(c==='wind'||c==='cloud'){
            pts.push(219*cos(i+t*3+a*2.5)*(1-.2*a),-53-a*h);
            continue;
          }
          pts.push(x*(.65+sin(a*3)*.41)+a*37*sin(t*6+i+a*6)+a*a*29*sin(i+8*t),-2-a*h);
        }
        silk(g,pts,w,p);g.restore();
      }
      motes(g,t,p,242,649,65);
    }
    for(let i=0;i<4;i++){
      const start=front?.06:PI+.04,q=frac(.64*t+.25*i),r=R*(1.03+.34*q);
      const y=-26-q*(front?128:319),pt=[];
      for(let k=0;k<=24;k++){
        const a=start+k/24*2.99;
        pt.push(r*cos(a),y+sin(a)*.23*r+(k/24-.5)*(c==='wind'?110:55));
      }
      g.save();g.globalAlpha*=sin(PI*q)*.88;
      silk(g,pt,4+6*q,p);g.restore();
    }
    if(front){
      ring(g,0,-4,R+23,32,p[2],2,0,PI);
      motes(g,t+.38,p,226,216,27);
    }else ring(g,0,-4,R+23,32,p[2],2,PI,tau);
  }
  function seal(g,t,p){
    const r=281+8*sin(t*3);
    glow(g,0,0,r*1.43,p[0],.89);
    for(const R of [r-62,r-55,r,r+9])ring(g,0,0,R,R,p[1],3);
    g.rotate(.23*t);
    for(let i=0;i<48;i++){
      g.rotate(tau/48);
      path(g,[0,-r+6,0,-r+(i%3?16:28)],p[2],i%3?2:5);
      if(i%6===0){
        path(g,[-30,-r+54,0,-r-12,30,-r+54,0,-r+37,-30,-r+54],p[2],2.5);
        path(g,[-6,-r+27,0,-r+5,6,-r+27,0,-r+36],p[1]);
        glow(g,0,-r,37,p[1],.94);
      }
    }
    g.rotate(-.62*t);
    for(let i=0;i<8;i++){
      g.rotate(PI/4);
      path(g,[0,-r+55,154,-154,0,r-55,-154,154,0,-r+55],p[2]+'80',1.7);
      ring(g,0,0,r-27,r-27,p[2],4,0,.38);
    }
  }
  function launch(g,e,t,p){
    const dx=e.tx-e.x,dy=e.ty-e.y,D=Math.hypot(dx,dy),q=clamp(t/(e.contact-e.t)),x=D*pow(q,1.35);
    g.rotate(Math.atan2(dy,dx));g.scale(1,e.size);
    const hand=sin(PI*min(1,t/(e.end-e.t)));
    glow(g,0,0,151,p[1],hand);glow(g,0,0,49,'#ffffff',hand);
    const reach=min(1,q*4);
    if(e.kind==='arc'){
      g.translate(x,0);g.scale(1,dx<0?-1:1);
      g.rotate(-.7+q*1.17);g.scale(reach,reach);
      glow(g,-15,0,147,p[1],.8,234);
      for(let i=0;i<6;i++){
        const pts=[],r=257+i*12;
        for(let j=0;j<=34;j++){
          const a=-1.65+j*.088+i*.074;
          pts.push(-249+cos(a)*r-i*22,sin(a)*r);
        }
        silk(g,pts,i?4:23,p);
      }
      for(let i=0;i<31;i++){
        const a=rand(i)*2.7-1.35,r=212+rand(i+39)*78,u=-249+r*cos(a),v=r*sin(a);
        path(g,[u,v,u-34-rand(i+1)*190,v+8,u-7,v+5],p[2]+'c4');
      }
    }else{
      const ray=e.kind==='ray',a=ray?10:37;
      glow(g,x*.5,0,x*.67+20,p[0],.94,a*3.2);
      for(let i=0;i<(ray?3:6);i++){
        const pts=[];
        for(let j=0;j<=38;j++){
          const u=j/38;
          pts.push(u*x,sin(u*PI)*sin(u*10-t*16+i*1.1)*a*(i===0?.09:1.23));
        }
        silk(g,pts,i===0?a*.94:a*.24,p);
      }
      glow(g,x,0,a*3.7,p[1]);glow(g,x,0,a*1.74,'#ffffff');
      if(!ray)for(let i=0;i<3;i++){
        const f=frac(q*1.94+i/3),r=(54+69*f)*reach;
        ring(g,x*(1-f*.69),0,r*.33,r,p[2]+'c7',3.4,-1.95,1.95);
      }
      else path(g,[0,0,x-55,-7,x+47,0,x-55,7],'#fff');
    }
  }
  function burst(g,t,q,p,front){
    const u=1-pow(1-q,3),r=24+u*431;
    if(!front){
      glow(g,0,0,510,p[0],1-q);
      for(let i=0;i<47;i++){
        const a=i*2.4,x=cos(a),y=sin(a),l=r*(1.1+rand(i)*1.6);
        const w=rand(i)*16;
        path(g,[x*r*.43-y*w,y*r*.43+x*w,x*l,y*l,x*r*.43+y*w,y*r*.43-x*w],p[1]+'72');
      }
      return;
    }
    g.save();g.globalAlpha*=pow(1-q,1.55);
    if(p===colors.ice){
      for(let i=0;i<19;i++){
        g.rotate(tau/19);const l=(.8+rand(i)*.94)*r;
        path(g,[0,0,-18,-l*.62,0,-l,24,-l*.69],p[1]);path(g,[0,0,-18,-l*.62,0,-l],p[2]);
      }
    }
    glow(g,0,0,284,p[1]);glow(g,0,0,123,'#ffffff');
    glow(g,0,0,606,p[2],.96,26);
    for(let i=0;i<3;i++)ring(g,0,0,r*(1-i*.066),r*(1-i*.066),i?p[1]:p[2],i?4:10);
    ring(g,0,111,r*1.45,r*.21,p[2],6);
    for(let i=0;i<10;i++){
      g.rotate(.6283);const d=r*(.85+rand(i));
      path(g,[-16,4,0,-d,16,4],p[2]);path(g,[-6,0,0,-d,8,0],'#fff');
    }
    g.restore();
    for(let i=0;i<90;i++){
      const a=i*2.4,l=(70+rand(i)*550),x=cos(a)*l*u,y=sin(a)*l*u-100*u+332*q*q;
      const w=2+rand(i+35)*10,h=(i%3?3:6)*w*(1-q);
      g.save();g.translate(x,y);g.rotate(a+(i%3?0:q*4));
      path(g,[-h,0,0,-w,w*1.85,0,0,w*.4],i%4?p[1]:'#322539');
      path(g,[-h,0,0,-w,w*1.85,0],i%4?p[2]:p[0]);g.restore();
    }
  }
  function vortex(g,t,p,front,size){
    for(let i=0;i<12;i++){
      const q=frac(t*.51+i/12),r=111+360*q,h=q*717;
      g.save();g.globalAlpha*=sin(PI*q)*.89;
      if(front)g.globalAlpha*=.04+.96*clamp((abs((h+22)*size-265)-137)/86);
      const pts=[];
      for(let j=0;j<=30;j++){
        const a=(front?0:PI)+j*PI/30;
        pts.push(cos(a)*r+sin(t*4+q*6)*44,-h+sin(a)*r*.23-j*3);
      }
      silk(g,pts,7+14*sin(i*7+t*4)**2,i%2?p:colors.cloud);g.restore();
    }
    if(!front){
      glow(g,0,-305,373,p[1],.74,525);
      motes(g,t,p,413,844,91);
    }
  }
  function swords(g,t,q,p,count,finish){
    const exit=pow(clamp((q-.7)/.3),2);
    const half=(count-1)/2;
    for(let i=-half;i<=half;i++){
      g.save();
      const ang=i*1.33/half+.06*sin(2*t);
      const radius=226+24*cos(t*4+i)+57*abs(i%2);
      if(finish){
        // The fan of swords folds into the final thrust.
        const a=clamp((q-.57)/.43)**2;
        g.translate(sin(ang)*radius*(1-a)+186*a,-cos(ang)*radius*(1-a)+49*a);
        g.rotate(ang*(1-a)+1.99*a);
      }else{
        g.rotate(ang);g.translate(0,-radius-exit*319);
      }
      g.scale(.88,.89);
      glow(g,0,-80,53,p[1],.94,159);
      path(g,[0,-209,12,-169,9,-17,37,-27,32,-9,6,1,6,49,0,63,-6,49,-6,1,-32,-9,-37,-27,-9,-17,-12,-169],p[1]);
      path(g,[0,-207,0,-10,-8,-18,-10,-167],p[2]);
      path(g,[0,-171,4,-53,0,-18,-4,-53],'#ffffff');
      path(g,[-31,-19,0,-8,31,-19],p[2],4);
      g.restore();
    }
  }
  function rift(g,t,q,p){
    const w=146*min(1,t*1.56)*(1+.08*sin(t*7)),h=469;
    glow(g,0,0,429,p[0],.9,603);
    g.beginPath();g.ellipse(0,0,w,h,0,0,tau);g.fillStyle='#0b0525';g.fill();
    for(let i=0;i<8;i++){
      const a=t*2+i*.785;
      ring(g,0,0,w*(1+i*.096),h,p[i%3],2+i*.45,a,a+3.08,.18*sin(a));
    }
    for(const side of [-1,1]){
      const pts=[];
      for(let k=0;k<=44;k++)pts.push(side*(sin(k/44*PI)*w+16*sin(k*24+t*18)),(k-22)*22);
      silk(g,pts,14,p);
    }
    motes(g,t,p,224,485,52);
  }
  function freeze(g,t,p,front){
    for(let i=0;i<17;i++){
      const x=i*137-1065,r=rand(i+21),w=86+r*69;
      const h=(front?123+201*r+abs(x)*.41:440+410*r)*clamp((t-.57*r)/2.5);
      const y=174,tip=x+69*sin(i);
      path(g,[x-w,y,x-w*.73,y-h*.64,tip,y-h,x+w*.68,y-h*.59,x+w,y],front?'#428cd6a1':'#3681caeb');
      path(g,[x-w*.73,y-h*.64,tip,y-h,x,y,x-w,y],'#8df4ff9b');
      path(g,[x-w*.73,y-h*.64,tip,y-h,x+w*.68,y-h*.59,x,y-h*.47],'#c5faff85');
      path(g,[x-w*.73,y-h*.64,tip,y-h,x+w*.68,y-h*.59],'#e6ffff',4);
    }
    motes(g,t,p,952,955,72);
  }
  function draw(g,e,time,front){
    const {kind,c,x,y,size}=e,p=colors[c],t=time-e.t,d=e.end-e.t,q=clamp(t/d);
    const strike=!!e.contact,fast=kind==='burst';
    if((front&&['seal','rift','swords'].includes(kind))||(!front&&strike))return;
    g.save();g.translate(x,y);
    if(!strike)g.scale(size,size);
    if(e.projection){
      g.setTransform(1,0,0,1,0,0);
      g.beginPath();g.rect(511,104,900,397);g.clip();
      g.translate(960,308);g.scale(.55,.55);g.translate(x-1214,y-809);
    }
    g.globalAlpha=fast?pow(1-q,.75):min(1,t/(strike?.067:.4),kind==='freeze'?1:(d-t)/(strike?.18:min(.54,d*.3)));
    if(strike)launch(g,e,t,p);
    else if(fast)burst(g,t,q,p,front);
    else if(kind==='aura')aura(g,t,p,front,c);
    else if(kind==='seal')seal(g,t,p);
    else if(kind==='swords')swords(g,t,q,p,e.count||17,e.finish);
    else if(kind==='rift')rift(g,t,q,p);
    else if(kind==='freeze')freeze(g,t,p,front);
    else if(kind==='vortex')vortex(g,t,p,front,size);
    g.restore();
  }
  // Same colour and contour on both sides of a cut. All other cuts are clean.
  function wipe(g,style,q,incoming){
    const color={gold:'#ffcb59',ink:'#100f1b',smoke:'#111528',paper:'#fee9c1',frost:'#a6e5f8',wind:'#062e3a',storm:'#181e45',void:'#210d43',blood:'#4e1120'}[style];
    const u=q*q*(3-2*q);
    if(['smoke','paper','gold','frost'].includes(style)){
      g.globalAlpha=u;g.fillStyle=color;g.fillRect(0,0,1920,1080);
      g.globalAlpha=sin(PI*q);
      if(style!=='smoke')glow(g,1920*(incoming?1-q:q),567,1100,'#fffdeb',.85,711);
    }else if(style==='void'){
      g.fillStyle=color;g.globalAlpha=u;g.fillRect(0,0,1920,1080);
      g.globalAlpha=sin(PI*q);glow(g,960,540,1130*(1-u)+13,'#c765ff',1,987);
    }else{
      if(incoming){g.translate(1920,1080);g.rotate(PI)}
      const pos=3000*u-516;
      for(let i=0;i<108;i++){
        const y=i*10,e=pos+(540-y)*.54+rand(i)*175;
        path(g,[-3,y,e,y,e-32,y+12,-3,y+12],color);
        path(g,[e-13,y,e+rand(i+10)*103,y,e-41,y+6],i%5?color:style==='wind'?'#81ffdf':'#ffda94');
      }
    }
    g.globalAlpha=1;
  }
  function mount({viewport,cam,actorsLayer,spec:s,tl}){
    const layers=[];
    function canvas(i){
      if(!layers[i]){
        const node=document.createElement('canvas');
        node.width=1;node.height=1;
        node.setAttribute('data-layout-ignore','true');
        node.style.cssText='position:absolute;inset:0;width:1920px;height:1080px;pointer-events:none;'+(i===2?'z-index:90;':'');
        if(i===2)viewport.appendChild(node);
        else cam.insertBefore(node,i===0?actorsLayer:null);
        layers[i]=node;
      }
      const node=layers[i];
      if(node.width===1){node.width=1920;node.height=1080}
      const g=node.getContext('2d');g.clearRect(0,0,1920,1080);return g;
    }
    function release(i){
      const node=layers[i];if(node&&node.width>1){node.width=1;node.height=1}
    }
    let time=-1;
    function paint(t){
      if(time===t)return;
      time=t;
      const es=s.film.filter(e=>t>=e.t&&t<e.end);
      if(es.length){
        const back=canvas(0),front=canvas(1);
        let dim=0;
        for(const e of es)dim=max(dim,min(1,(t-e.t)*3,(e.end-t)*3)*(e.kind==='burst'?.43:e.contact?.18:.33));
        back.fillStyle='rgba(6,8,29,'+dim+')';back.fillRect(0,0,1920,1080);
        for(const e of es){draw(back,e,t,false);draw(front,e,t,true)}
      }else{release(0);release(1)}
      const dur=style=>({smoke:.59,paper:.41,ink:.31,wind:.26,void:.51,frost:.42}[style]||.29);
      if(s.incoming&&t<dur(s.incoming))wipe(canvas(2),s.incoming,1-t/dur(s.incoming),true);
      else if(s.outgoing&&t>s.duration-dur(s.outgoing))wipe(canvas(2),s.outgoing,1-(s.duration-t)/dur(s.outgoing),false);
      else release(2);
    }
    // A property setter also runs on a silent seek by the render host.
    const clock={get seconds(){return max(0,time)},set seconds(t){paint(t)}};
    tl.fromTo(clock,{seconds:0},{seconds:s.duration,duration:s.duration,ease:'none',immediateRender:false},0);
    paint(0);
  }
  return {mount};
})();

