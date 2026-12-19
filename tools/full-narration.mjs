import {camera} from './camera.mjs';

// Original numbered takes are the clock. Keep the internal rhythm of an action
// (wind-up, contact, recoil) when moving it to a different line of dialogue.
export function fullNarration(s,scene,sentences) {
  const n=+s.id.slice(1), a=s.actors, end=s.duration;
  const sec=x=>+x.toFixed(4);
  const q=id=>{
    const take=sentences[id-1];
    if(take.id!==id||take.scene!==scene.id)throw Error('Mismatched take '+id);
    return sec(take.start_sec-scene.start_sec);
  };
  const place=(slug,x,enterAt=0,exitAt=0,opts={})=>({slug,x,enterAt,exitAt,expr:'binh-thuong',...opts});
  const narrator=(x,t=0,to=0)=>place('coder-ke-chuyen',x,t,to,{action:'talk',expr:'vui'});
  const beat=(kind,at,to,value)=>s.beats.push({kind,at,to,value});
  const move=(at,x,dur=.78,scale=1,y=908,roll=0)=>({at,x,dur,scale,y,roll,ease:'power2.inOut'});
  const label=(value,at,to,x=960,y=192,size=50)=>s.beats.push({kind:'ink',value,at,to,x,y,size});
  const shot=(...points)=>camera(s,n,points);
  const shift=(obj,key,by,from=0)=>{
    if(obj[key]!=null&&obj[key]>=from)obj[key]=sec(obj[key]+by);
  };
  function later(actor,by,from=.001){
    for(const key of ['enterAt','exitAt','actionAt','vfxAt'])shift(actor,key,by,from);
    for(const e of [...actor.moves||[],...actor.exprChanges||[]])shift(e,'at',by,from);
    if(actor.strikes)actor.strikes=actor.strikes.map(t=>t>=from?sec(t+by):t);
  }
  function effects(by){
    for(const e of s.film)for(const k of ['t','end','contact'])shift(e,k,by);
    s.shakeAt=s.shakeAt.map(t=>sec(t+by));
  }
  const phong='nhiep-phong',van='bo-kinh-van',ba='hung-ba',lang='doan-lang';
  const shop='tiem-truyen-van-phong',paper='giay-ke-o-kem';
  switch(n){
    case 3:
      s.bg=shop;
      s.actors=[narrator(1260),place('hoc-sinh-doc-truyen',525,q(11)+1.9,0,{expr:'vui',enterFrom:'left',
        exprChanges:[{at:11.97,expr:'ngac-nhien'},{at:15,expr:'vui'}]})];
      label('Phong Vân · 1989',q(13),q(13)+4,485);
      shot([0,124,-163],[3.1,117,-89],[7,106,28],[12.28,127,175],[15.1,111,50],[-1,116,-85]);
      break;
    case 4:
      s.bg=paper;s.actors=[narrator(960,0,q(15))];s.beats=[];
      beat('art',q(15)-.14,q(16)+.12,'manga-trang-den');
      beat('art',q(16)-.14,end,'manhua-hong-kong');
      shot([0,121,62],[q(15),106,0],[-1,110,0]);
      break;
    case 5:
      s.bg='dinh-nui-vo-lam';s.actors=[narrator(580),place(ba,1430,q(21)+1,0,{expr:'gian',enterFrom:'right'})];s.beats=[];
      for(const [slug,x] of [[phong,1220],[van,1580]])s.actors.push(place(slug,x,q(19),q(21)-.4,{scale:.84,showProp:false}));
      shot([0,103,0],[4.4,106,25],[8.36,111,-53],[13.25,118,-64],[16,109,-44],[-1,126,-110]);
      break;
    case 6:
      s.beats=[];
      s.actors=[narrator(960,0,q(23)-.34),narrator(960,q(26)-.18,q(28)-.4),...a];
      a[0].enterAt=q(28)-.25;a[1].enterAt=q(28)+.35;
      label('Phong · Gió     /     Vân · Mây',q(23)-.19,q(25)-.18,960,488,62);
      label('Phong vân tế hội',q(25)-.1,q(26)-.2,960,488,62);
      shot([0,119,61],[3,103,0],[11.4,109,63],[18.7,104,-29],[23.9,118,32],[25.6,102,0],[30.75,116,-63],[-1,109,42]);
      break;
    case 9:
      a[0].moves.push(move(q(50),782,1.1,1.08));
      a[0].exprChanges.push({at:q(50)+3.3,expr:'ngac-nhien'},{at:q(50)+5.66,expr:'vui'});
      shot([0,122,161],[8,112,90],[14,116,127],[20.6,106,12],[24,123,118],[-1,111,74]);break;
    case 11:{
      const delay=q(56);
      a.forEach(actor=>later(actor,delay));
      a[0].enterAt=delay-.33;
      effects(delay);
      s.beats[0].at=1.3;s.beats[0].to=3.96;
      s.film.push({kind:'aura',c:'fire',t:1.72,end:4.52,x:1360,y:906,size:.84});
      // Ice and fire are named first. The steel meets during the challenge.
      for(const e of s.film.filter(e=>e.kind==='aura'&&e.t>delay)){
        e.t=delay+(e.c==='ice'?.04:1.33);
        e.end=delay+(e.c==='ice'?1.43:2.91);
      }
      shot([0,129,-183],[delay,110,-62],[6.8,103,3],[8.4,117,0],[8.8,103,0,.34],[13,121,91],[q(59),103,0],[19,114,-38],[-1,124,25]);break;
    }
    case 12:{
      const by=q(68)-16.14;
      later(a[1],by);later(a[2],by);
      a[0].exprChanges=[{at:q(63),expr:'buon'},{at:q(65),expr:'gian'}];
      s.beats[0].at=q(68);s.beats[0].to=q(68)+2.6;
      shot([0,120,163],[7,135,225],[17.34,118,133],[21.28,101,0],[26,107,-44],[-1,113,43]);break;
    }
    case 17:
      a.forEach(actor=>later(actor,-.34,19.75));break;
    case 18:
      a[1].exitAt=q(128)-.45;
      a[0].exprChanges.push({at:q(127),expr:'nham'},{at:q(128),expr:'vui'});
      s.actors.push(narrator(1360,q(128)-.14,q(131)-.41),place(ba,1360,q(131)-.18,0,{expr:'nham'}));
      shot([0,123,-162],[7,115,-34],[13,129,190],[19,115,72],[23,106,0],[27.9,124,178],[31.35,105,8],[36.01,116,-67],[-1,131,-182]);break;
    case 27:
      a.forEach(actor=>later(actor,2.59,12));
      s.actors.push(place('doan-soai',959,q(201),q(203)-.45,{scale:.71,y:796,opacity:.69,expr:'gian'}));
      shot([0,106,7],[4,119,-110],[7,106,0],[11.85,112,-34],[15,115,-18],[20.55,131,156],[-1,118,-111]);break;
    case 28:{
      const by=.63;
      a.forEach(actor=>later(actor,by));effects(by);
      for(const b of s.beats){shift(b,'at',by,1);shift(b,'to',by)}
      s.actors.push(place('tan-suong',228,q(209)+.77,q(210)-.35,{expr:'gian',action:'attack',strikes:[4.05],
        scale:.82,moves:[move(4.21,270,.42,.82,843,6),move(5.02,221,.4,.82)]}));
      s.film.push({kind:'ray',t:4.42,end:5.15,contact:4.97,c:'ice',size:.85,x:338,y:837,tx:1102,ty:734});
      shot([0,104,18],[2.6,102,10],[4.46,107,59],[5.23,102,0],[7.63,111,-48],[10.59,123,-147],[11.1,105,-26],[-1,111,-60]);break;
    }
    case 31:
      a[3].enterAt=q(241)-.1;
      s.actors.push(narrator(960,q(239)-.1,q(241)-.42));
      s.beats[0].at=q(232);s.beats[0].to=q(232)+2.25;
      shot([0,101,0],[8.6,117,114],[14.2,125,-158],[18.5,112,-71],[23,122,138],[25.52,105,0],[30.4,121,22],[33.24,104,0],[39.4,118,-32],[-1,128,0]);break;
    case 35:
      a.forEach(actor=>later(actor,10.82,11));
      for(const [i,x] of [[0,520],[1,960]]){
        a[i].moves.unshift(move(q(267)+.4,x,.9,.8),move(q(270)-.89,x,.86,1));
      }
      a[0].exprChanges=[{at:q(268),expr:'buon'},{at:q(270),expr:'vui'}];
      a[2].moves=[move(q(274),1470,.63,1.09),move(q(275),1420,.71)];
      shot([0,127,-36],[5.5,115,92],[11,124,141],[15,116,78],[18.9,125,168],[22.4,108,44],[26.5,117,88],[28.8,104,0],[33.05,117,-124],[36.5,122,-148],[-1,107,-28]);break;
    case 37:
      for(const actor of a.slice(3))actor.exitAt=q(287)-.34;
      s.actors.push(narrator(960,q(287)-.11));
      shot([0,104,0],[4,109,63],[7.6,102,0],[10,106,-45],[16.5,101,0],[23.94,108,0],[26,117,-32],[-1,124,22]);break;
    case 38:
      // Ten silhouettes emerge from the gate before the lake sequence.
      for(let i=0;i<10;i++){
        const t=q(296)+.09*i,dir=i%2?1:-1,j=Math.floor(i/2);
        s.actors.push(place('sat-thu-bong-den',960,t,0,{scale:.18,y:533,opacity:.82,flip:dir<0,
          moves:[move(t+.42,960+dir*(780-j*155),1.23,.57+j*.024,709+j*58,dir*(10-j*2))]}));
      }
      shot([0,109,-28],[6.6,129,0],[7.82,105,0],[9.27,116,17],[9.73,103,-14],[12.42,114,-68],[14.6,121,138],[15.31,101,0],[18.85,112,0],[-1,101,0]);break;
    case 44:{
      const by=q(342)-7.08;
      a.forEach(actor=>later(actor,by,6.96));
      for(const b of s.beats)shift(b,'at',by);
      for(const [slug,x] of [[phong,680],[lang,1220]])s.actors.push(place(slug,x,q(341)-.16,q(342)-.36,{expr:'buon',scale:.93}));
      shot([0,125,128],[6.86,109,0],[8.74,115,-73],[10.49,107,0],[17.96,126,-145],[18.82,107,38],[23.26,117,87],[26.9,102,0],[-1,108,37]);break;
    }
    case 45:{
      const cast=q(350);
      s.actors.push(narrator(960,0,q(349)-.3));
      // Match the original take verbatim, including its order of role names.
      a[0].enterAt=cast-.05;a[1].enterAt=cast+1.62;a[2].enterAt=cast+3.42;
      a[2].exitAt=q(353)-.35;
      s.beats.forEach((b,i)=>{
        const times=[[q(349),cast-.1,960],[cast,cast+1.58,466],[cast+1.64,cast+3.32,960],[cast+3.4,q(351)-.22,1450]];
        [b.at,b.to,b.x]=times[i];
      });
      effects(q(352)+3.32-17.42);
      for(const [i,x] of [[0,704],[1,1208]])a[i].moves=[move(q(353),x,.8,.92,980)];
      shot([0,105,0],[5.87,117,32],[6.72,103,0],[13.75,109,0],[16,103,0],[19.89,106,-39],[22.6,102,0],[28.9,111,-60],[31,104,0],[35.2,113,44],[-1,103,0]);break;
    }
    case 46:
      a[0].exprChanges.push({at:q(357),expr:'ngac-nhien'},{at:q(358),expr:'vui'});
      shot([0,128,-45],[5.9,115,56],[9.6,123,13],[14,109,-32],[-1,117,68]);break;
    case 47:
      // Miniatures stand on the book stack and desk in the host's study.
      for (const [actor,x,y,at] of [[a[0],306,733,q(361)],[a[2],1624,887,q(361)+1.28]]) {
        Object.assign(actor,{x,y,scale:.67,moves:[move(at,x,.43,.78,y),move(at+1.15,x,.5,.67,y)]});
      }
      a[1].moves=[move(q(363),643,.8,1.04),move(q(364)+.55,643,.79,.91)];
      Object.assign(s.beats[0],{at:q(363)+.72,to:end-.62,x:1525,y:187,size:45});
      shot([0,103,17],[4.3,110,79],[9.22,105,22],[12.2,110,81],[14.28,104,4],[17,111,77],[21.5,105,27],[-1,101,0]);break;
  }
  s.film.sort((x,y)=>x.t-y.t);
  for(const b of s.beats)if(Math.abs(b.to-end)<.002)b.to=end;
  for(const b of s.beats)if(b.at<0||b.to>end+.002||b.to<=b.at)throw Error(s.id+' invalid beat '+JSON.stringify(b));
  for(const e of s.film)if(e.t<0||e.end>end+.002||e.end<=e.t)throw Error(s.id+' invalid FX');
}
