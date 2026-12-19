// Separate articulated presenter. Authoring coordinates follow the supplied
// portrait; the outer viewBox follows the 1672 x 941 painted study.
window.Storyteller = (() => {
  const {sin,cos,PI,min,max,abs} = Math;
  const clamp = x => min(1,max(0,x));
  const ease = x => .5-.5*cos(PI*clamp(x));

  function portrait(id) {
    const ref = name => 'url(#'+id+'-'+name+')';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1672 941" preserveAspectRatio="none" width="100%" height="100%" style="position:absolute;inset:0">
    <defs>
      <linearGradient id="${id}-hair" x2=".93" y2=".15">
        <stop stop-color="#253c64"/><stop offset=".65" stop-color="#1e3052"/><stop offset="1" stop-color="#2e3851"/>
      </linearGradient>
      <linearGradient id="${id}-skin" x2=".95" y2=".18">
        <stop stop-color="#ffc699"/><stop offset=".43" stop-color="#ffdab0"/><stop offset="1" stop-color="#ffe1ac"/>
      </linearGradient>
      <linearGradient id="${id}-hoodie" x2=".94" y2=".1">
        <stop stop-color="#e4402a"/><stop offset=".56" stop-color="#f85932"/><stop offset="1" stop-color="#ff793f"/>
      </linearGradient>
      <radialGradient id="${id}-warm">
        <stop stop-color="#fff1ae" stop-opacity=".75"/><stop offset=".45" stop-color="#ffb12e" stop-opacity=".39"/><stop offset="1" stop-color="#ffa42d" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="${id}-seat"><path d="M0 0H1672V715H0Z"/></clipPath>
    </defs>
    <g clip-path="${ref('seat')}" stroke="#101d37" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">
    <g transform="translate(827 716) scale(.71) translate(-1198 -1005)">
      <g data-part="torso">
        <!-- Shoulder seams, hood lining and drawcords -->
        <path fill="${ref('hoodie')}" d="M864 1056Q884 882 1028 838L1119 808H1281L1375 839Q1514 882 1540 1056Z"/>
        <path fill="#bf3025" opacity=".75" stroke="none" d="M899 1046Q925 909 1068 863L1036 1048Z"/>
        <path stroke="#ffbd67" stroke-width="9" fill="none" d="M1385 852Q1495 896 1521 1015"/>
        <path fill="none" stroke="#9f2c28" stroke-width="7" d="M1001 966L1010 1039M1409 979L1403 1042"/>
        <path fill="#101d37" stroke="none" d="M1067 901a19 19 0 1 0 38 0a19 19 0 1 0 -38 0M1297 901a19 19 0 1 0 38 0a19 19 0 1 0 -38 0"/>
        <path stroke="#f9e5bb" stroke-width="13" fill="none" d="M1086 900L1079 1031M1316 900L1324 1031"/>
        <path stroke="#fff5cf" stroke-width="8.5" fill="none" d="M1382 928L1365 942L1382 956M1408 919L1393 963M1420 928L1437 942L1420 956"/>
        <path fill="#c93628" d="M1028 839Q963 720 1102 728L1301 724Q1443 718 1374 843Q1209 978 1028 839Z"/>
        <path fill="#e4472d" stroke="none" d="M1039 816Q1010 754 1050 750Q1203 809 1366 748Q1406 770 1361 834Q1205 951 1039 816Z"/>
        <path fill="#ffd3a6" d="M1125 736L1129 814Q1199 877 1276 813L1277 732Z"/>
        <path fill="#e7976f" stroke="none" d="M1132 764V795Q1203 831 1271 798V761Z"/>
      </g>
      <g data-part="head">
        <path fill="#ffb987" d="M1012 558C942 497 906 635 991 638L1026 627ZM1386 541C1452 489 1482 617 1404 623L1377 607Z"/>
        <path fill="none" stroke="#dd8660" stroke-width="7" d="M961 579Q970 557 987 578M1429 559Q1417 542 1405 564"/>
        <path fill="${ref('skin')}" d="M987 483Q994 322 1195 324Q1394 321 1404 491L1405 591C1403 716 1316 781 1199 781C1077 781 986 706 986 598Z"/>
        <path fill="#f9ae83" stroke="none" opacity=".83" d="M994 544Q1013 725 1226 773C1095 786 995 711 992 602Z"/>
        <path fill="none" stroke="#ffeac0" stroke-width="8" d="M1396 580Q1399 662 1345 714"/>
        <path fill="${ref('hair')}" d="M976 568C918 427 946 299 1062 257C1163 220 1268 255 1362 205L1346 263Q1448 314 1413 545L1381 520L1350 407Q1266 417 1224 363Q1179 413 1118 416L1138 373Q1088 414 1019 422L1016 549L988 537Z"/>
        <path fill="#405780" opacity=".8" stroke="none" d="M979 389C1019 274 1151 302 1299 267C1210 338 1071 289 979 389Z"/>
        <path fill="#657ba0" opacity=".44" stroke="none" d="M1012 336Q1040 295 1160 288Q1068 299 1012 336Z"/>
        <path fill="none" stroke="#bb7952" stroke-width="6" d="M1350 218L1336 265Q1421 311 1415 446"/>
        <path fill="none" stroke="#ffb66f" stroke-width="4" d="M1367 292Q1415 333 1414 403"/>
        <g data-part="face">
          <g fill="#ff9372" opacity=".65" stroke="none">
            <ellipse cx="1095" cy="631" rx="49" ry="17"/><ellipse cx="1299" cy="621" rx="48" ry="17"/>
          </g>
          <g data-part="brows" fill="none" stroke-width="11">
            <path d="M1049 477Q1078 456 1115 478M1264 472Q1295 444 1332 464"/>
          </g>
          <path fill="none" stroke-width="7.5" stroke="#cf855a" d="M1191 610L1185 628L1202 630"/>
          <g stroke-width="15" transform="rotate(-2 1197 560)">
            <path fill="none" d="M984 543L1016 538M1173 550Q1192 539 1215 550M1379 538L1406 531"/>
            <rect x="1014" y="496" width="162" height="124" rx="39" fill="#fff1d9" fill-opacity=".91"/>
            <rect x="1214" y="496" width="162" height="124" rx="39" fill="#fff2dc" fill-opacity=".9"/>
            <path stroke="#fffffc" stroke-width="7" d="M1036 532L1054 516M1050 540L1076 516M1236 532L1254 516M1250 540L1276 516"/>
            <g data-part="eyes" fill="#101d37" stroke="none">
              <ellipse cx="1095" cy="562" rx="18" ry="28"/><ellipse cx="1295" cy="562" rx="18" ry="28"/>
              <g fill="white"><circle cx="1100" cy="554" r="6.5"/><circle cx="1300" cy="554" r="6.5"/></g>
            </g>
            <path data-part="lids" fill="none" d="M1074 564Q1094 548 1115 564M1274 564Q1295 548 1316 564" stroke-width="9" opacity="0"/>
          </g>
          <g transform="translate(1199 676) rotate(-2)">
            <path data-part="mouth" fill="#702839" stroke-width="9" d="M-54 0Q0 34 54 0Q0 34 -54 0Z"/>
            <path data-part="teeth" fill="#fff6e1" stroke="none"/>
            <path data-part="tongue" fill="#ff8d80" stroke="none"/>
          </g>
        </g>
      </g>
    </g>
    </g>
    <g data-part="glow">
      <ellipse cx="1219" cy="433" rx="245" ry="297" fill="${ref('warm')}"/>
      <ellipse cx="1241" cy="769" rx="256" ry="67" fill="${ref('warm')}"/>
    </g>
    <path data-part="flame" fill="#fffde6"/>
    <g data-part="motes" fill="#ffe7a9">${Array.from({length:29},(_,i)=>'<circle r="'+(1+i%3*.53)+'"/>').join('')}</g>
    </svg>`;
  }

  // Frame amplitudes are lightly smoothed across adjacent samples. There is
  // no running state, so a reverse seek also restores the correct mouth pose.
  function voiceAt(id,t) {
    const {fps,frames} = window.StorytellerVoice;
    const keys = frames[id], u = t*fps;
    const k = Math.floor(u);
    const value = i => parseInt(keys[i] || '0',16)/15;
    const mean = i => .58*value(i)+.21*(value(i-1)+value(i+1));
    return (1-u+k)*mean(k)+(u-k)*mean(k+1);
  }

  function articulate(parts,actor,id,t,phase,look) {
    const volume = voiceAt(id,t);
    const expression = (actor.exprChanges||[]).findLast(x=>t>=x.at)?.expr || actor.expr;
    const surprise = expression==='ngac-nhien';
    const breath = sin(t*2.3+phase);
    const nod = 2.6*sin(4*t+phase)+3.3*sin(t*1.95)+volume*2;
    const tilt = 1.55*sin(1.24*t+phase)+.85*sin(.78*t)+look*1.6;
    const blink = 1-ease(abs(((t+phase)%3.71)-1.85)/.103);
    const move = (name,transform)=>parts[name].setAttribute('transform',transform);
    move('torso', 'translate(0 '+(4*breath)+')');
    move('head', 'translate('+(6*sin(t*.89)+look*9)+' '+(nod+4*breath)+') rotate('+tilt+' 1198 759)');
    move('face','translate('+(look*7+2*sin(t*.89))+' 0)');
    move('eyes','translate('+(look*8+2*sin(t*1.43))+' 562) scale(1 '+((1-blink)*(surprise?1.1:1))+') translate(0 -562)');
    parts.lids.setAttribute('opacity',clamp((blink-.49)*3));
    move('brows','translate(0 '+(-5*volume-2.8*breath-(surprise?10:0))+') rotate('+(1.2*sin(t*2.5))+' 1198 473)');
    const a = clamp((volume-.045)*1.15);
    const w = 53-(surprise?10:0)-a*(9+10*sin(10*t+phase));
    const h = (expression==='vui'?17:10)*(1-a)+a*(surprise?-8:0);
    const d = 40*a;
    // At rest both curves coincide in a smile. Round the corners as the jaw drops.
    const cheek=w*(1/3+.66*a), bottom=h+d;
    parts.mouth.setAttribute('d',`M${-w} 0 Q0 ${2*h} ${w} 0 C${cheek} ${bottom*4/3} ${-cheek} ${bottom*4/3} ${-w} 0Z`);
    parts.teeth.setAttribute('d',a<.35?'':`M${-w*.69} ${h*.52+4} Q0 ${h*1.48+4} ${w*.69} ${h*.52+4} Q0 ${h*1.48+4+15*a} ${-w*.69} ${h*.52+4}`);
    parts.tongue.setAttribute('d',a<.47?'':`M${-w*.5} ${bottom*.68} Q0 ${bottom*.29} ${w*.5} ${bottom*.68} Q0 ${bottom*1.32-10} ${-w*.5} ${bottom*.68}`);
    const flicker=sin(5.7*t)+.6*sin(9.1*t+phase)+.28*cos(15*t);
    parts.glow.setAttribute('opacity',.51+.17*flicker);
    parts.flame.setAttribute('d',`M1220 462Q1193 451 ${1219+6*flicker} ${390+7*flicker}Q1249 448 1220 462`);
    for (let i=0;i<parts.motes.children.length;i++) {
      const mote = parts.motes.children[i], q=(i*.618+t*(.021+.006*(i%4)))%1;
      const x=(i*317%1580)+53+24*sin(q*8+i);
      mote.setAttribute('cx',x);
      mote.setAttribute('cy',866-q*869);
      mote.setAttribute('opacity',sin(PI*q)*(.42+.25*cos(2*t+i))*(abs(x-828)<211?.18:1));
    }
  }

  // The story remains on its original stage. A moving edge opens a second
  // view only when the host is commenting alongside a character.
  const split = {
    S03:{side:1,at:4.6}, S05:{side:-1,at:3.27},
    S18:{side:1,at:27.4}, S43:{side:-1,at:19.5}
  };
  function mount({viewport,spec,tl,hosts}) {
    const id = spec.id, phase = (spec.seed%31)*.083;
    const stage = document.createElement('div');
    stage.className='storyteller';
    stage.dataset.layoutIgnore='true';
    stage.style.cssText='position:absolute;inset:0;z-index:32;pointer-events:none;overflow:hidden';
    stage.innerHTML=`<div class="study" style="position:absolute;inset:0">
        <img src="assets/backgrounds/thu-phong-dem.png" alt="" style="position:absolute;width:100%;height:100%">
        ${portrait('host-'+id)}
      </div>
      <div class="seam" style="position:absolute;top:0;height:100%;width:10px;background:#ffc770;border-inline:3px solid #351a22"></div>`;
    viewport.appendChild(stage);
    const room = stage.querySelector('.study');
    const seam = stage.querySelector('.seam');
    const parts=Object.fromEntries([...room.querySelectorAll('[data-part]')].map(p=>[p.dataset.part,p]));
    let prev=-1;
    function frame(t) {
      if(prev===t)return;
      prev=t;
      const actor=hosts.find(a=>t>=(a.enterAt||0)&&(!a.exitAt||t<a.exitAt+.22));
      const alpha=actor ? (actor.enterAt?ease((t-actor.enterAt)/.22):1)*
        (actor.exitAt?1-ease((t-actor.exitAt)/.22):1) : 0;
      stage.style.opacity=String(alpha);
      if(!alpha)return;
      const layout=split[id];
      const amount=layout?ease((t-layout.at)/.75):0;
      const direction=layout?.side || 0;
      const cut=amount*960;
      const offset=direction*cut;
      const zoom=id==='S47'?1:1.013+(.5+.5*sin(t*.45+phase))*.068*(1-amount);
      stage.style.clipPath=direction>0?'inset(0 0 0 '+cut+'px)':'inset(0 '+cut+'px 0 0)';
      seam.style.transform='translateX('+(direction>0?cut-5:1915-cut)+'px)';
      seam.style.opacity=String(amount);
      room.style.transform='translateX('+(offset*.5)+'px) scale('+zoom+')';
      articulate(parts,actor,id,t,phase,-direction*amount*(.45+.55*sin(t*1.15)));
    }
    const clock={get seconds(){return max(0,prev)},set seconds(t){frame(t)}};
    tl.fromTo(clock,{seconds:0},{seconds:spec.duration,duration:spec.duration,ease:'none',immediateRender:false},0);
    frame(0);
    return room;
  }
  return {mount};
})();
