// Overlays are scheduled on the parent scene timeline, including all exits.
window.Director = (() => {
  // Painted edges stretch with each title. Text stays in live DOM spans so
  // accents remain attached, even when a word is entering or leaving.
  const brush = `<svg class="ink-paper" viewBox="0 0 600 128" preserveAspectRatio="none" aria-hidden="true">
    <path fill="#150f1a" fill-opacity=".55" d="M5 31L31 24 13 20 86 16Q246 22 473 10L582 13 547 19 599 18 571 30 589 31 566 83 596 101 571 102 585 108 475 108Q302 117 79 116L6 122 38 113 2 114 30 98Z"/>
    <path fill="#191625" d="M2 22L43 21 18 15 144 14Q299 17 477 9L572 10 550 16 596 13 575 24 598 25 574 47 591 45 582 59 601 59 578 76 590 77 578 93 598 99 544 99 582 104Q363 105 228 113L8 111 44 106 2 104 19 94 9 85 22 76 4 72 16 63 1 55 21 51 10 35 36 36Z"/>
    <path fill="var(--ink-edge)" opacity=".5" d="M28 33Q231 12 591 29L520 26 561 25 567 80Q323 107 28 94L46 85 25 80 49 75 22 66 41 58Z"/>
    <path fill="#272232" d="M17 10Q121 15 302 9L92 9 6 7ZM178 115Q355 113 583 107L514 112 368 116 418 114 172 120ZM456 6L593 4 527 7Z"/>
    <path fill="var(--ink-gold)" d="M14 33L77 23 41 33ZM595 86L532 95 570 86ZM47 20Q231 26 515 15Q273 29 47 20ZM113 105Q432 100 569 92Q400 105 113 105Z"/>
    <path fill="none" stroke="#191625" stroke-width="2" d="M27 6L142 8M430 4L569 1M0 118L124 114M364 117L558 112"/>
  </svg>`;
  const seal = `<svg class="ink-seal" viewBox="0 0 56 56" aria-hidden="true">
    <path d="M2 3L52 1 55 52 2 55Z" fill="#bd3625"/>
    <path fill="none" stroke="#ffdb97" stroke-width="2" d="M7 8L48 6 50 47 7 50ZM11 39L23 21 30 31 36 24 46 39M16 41L25 29 35 41M10 16H22M11 20H17"/>
    <circle cx="36" cy="16" r="5" fill="#ffe2a4"/>
  </svg>`;
  const palette = {
    'Bài Vân Chưởng':['#c4beff','#423072'],
    'Thiên Sương Quyền':['#98edff','#104a76'],
    'Phong Thần Cước':['#8affe4','#105249'],
    'Ma Ha Vô Lượng':['#ffe197','#693339'],
    'Kiếm Giới':['#e7aeff','#5a2476']
  };

  // For the two definitions, the air and cloud drawings share the same
  // coordinates. They converge toward the idiom on its second appearance.
  function drawEmblems(panel,tl,at,paired) {
    const art=document.createElement('div');
    art.className='ink-sky';
    art.innerHTML=`<svg viewBox="0 0 1440 438" width="1440" height="438" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <g class="ink-wind" stroke="#106865" stroke-width="9">
        <path d="M40 167C142 157 240 203 259 137C275 84 193 91 209 131Q219 151 235 130"/>
        <path d="M0 192C161 176 314 249 349 125C373 39 260 33 276 101Q286 127 310 103" stroke-width="13"/>
        <path d="M78 221C179 201 307 276 347 185M111 246C152 238 222 260 266 259" stroke-width="5"/>
        <path d="M169 85Q99 65 80 103Q141 133 169 85M99 100L147 91" stroke-width="5"/>
      </g>
      <g class="ink-cloud" stroke="#564488" stroke-width="9">
        <path d="M1093 214H1355C1431 214 1433 131 1365 131C1363 51 1246 28 1215 113C1167 87 1127 122 1132 164C1066 162 1065 214 1101 214"/>
        <path d="M1154 184H1286C1359 184 1358 98 1295 100C1251 101 1249 155 1286 150Q1301 148 1297 134M1226 245H1389M1186 271H1311" stroke-width="7"/>
        <path d="M1122 245H1192M1375 184H1335" stroke-width="5"/>
      </g>
    </svg>`;
    panel.prepend(art);
    const icons=art.querySelectorAll('g');
    for(const [i,icon] of icons.entries()){
      const start=at+(paired ? .19+i*.9 : .12+i*.08);
      for(const path of icon.querySelectorAll('path')){
        path.setAttribute('pathLength','1');
        path.setAttribute('stroke-dasharray','1 1');
      }
      tl.fromTo(icon.querySelectorAll('path'),{strokeDashoffset:1},
        {strokeDashoffset:0,duration:.68,stagger:.075,ease:'power2.inOut'},start);
      tl.fromTo(icon,{x:i?58:-58,opacity:0},
        {x:(i?-1:1)*(paired?240:346),opacity:1,duration:paired ? .94 : 1.36,ease:'power3.out'},start);
    }
  }

  function title(slot,tl,spec,{at,to,kind,value,x,y,size}) {
    const [text,sub]=kind==='name'?value:[value];
    const skill=palette[text], definition=spec.id==='S06', paired=definition&&text.includes('/');
    const chapter=/^(Phần II|Phần III|Mười năm sau)$/.test(text);
    const film=spec.id==='S45'&&text.includes('1998');
    const style=definition?'definition':chapter?'chapter':skill?'skill':film?'film':'name';
    const duration=to-at;
    const enter=Math.min(duration*.24,(definition||film) ? .78 : chapter ? .55 : .45);
    const leave=Math.min(.28,enter*.51);
    const box=document.createElement('div');
    box.className='ink-title ink-'+style;
    box.style.left=x+'px';
    box.style.top=y+'px';
    box.style.fontSize=(definition?84:chapter?66:skill?56:(size||54))+'px';
    if(skill){
      box.style.setProperty('--ink-gold',skill[0]);
      box.style.setProperty('--ink-edge',skill[1]);
    }
    slot.appendChild(box);
    if(definition)drawEmblems(box,tl,at,paired);
    const panel=document.createElement('div');
    panel.className='ink-panel';
    box.appendChild(panel);
    gsap.set(panel,{x:0,y:0});
    panel.innerHTML=`<div class="ink-reveal">${brush}</div>
      ${style==='name'?seal:''}<div class="ink-copy"></div>
      <div class="ink-line"><div class="ink-glint"></div></div>`;
    const find=selector=>panel.querySelector(selector);
    const copy=find('.ink-copy');
    const words=text.trim().split(/\s+/).map((word,i)=>{
      const span=document.createElement('span');
      span.textContent=word;
      if(i)copy.append(' ');
      if(word==='·'||word==='/'||/^\(?\d{4}\)?$/.test(word)||chapter&&i>0)span.className='ink-accent';
      if(paired&&word==='/')span.classList.add('ink-divider');
      if(paired&&word==='Gió')span.style.color='#8cebd9';
      if(paired&&word==='Mây')span.style.color='#dfc7ff';
      copy.append(span);
      return span;
    });
    if(sub){
      const line=document.createElement('div');
      line.className='ink-sub';
      line.textContent=sub;
      copy.append(line);
      tl.fromTo(line,{opacity:0,y:8},{opacity:1,y:0,duration:enter*.6},at+enter*.35);
    }
    const curtain=find('.ink-reveal'), line=find('.ink-line'), glint=find('.ink-glint');
    const symmetric=chapter||film||definition;
    tl.fromTo(slot,{opacity:0},{opacity:1,duration:.055,ease:'none'},at);
    tl.fromTo(curtain,{clipPath:symmetric?'inset(0% 50% 0% 50%)':'inset(0% 100% 0% 0%)'},
      {clipPath:'inset(0% 0% 0% 0%)',duration:enter*.79,ease:'power3.out'},at);
    const from=skill?{x:-32,skewX:-15}:{y:symmetric?30:15,scale:symmetric?1.12:1};
    tl.fromTo(words,{...from,opacity:0},
      {x:0,y:0,scale:1,skewX:0,opacity:1,stagger:{amount:enter*.34,from:chapter?'center':'start'},
       duration:enter*.57,ease:'power3.out'},at+enter*(symmetric ? .28 : .12));
    if(style==='name')tl.fromTo(find('.ink-seal'),{scale:1.75,rotation:-17,opacity:0},
      {scale:1,rotation:-5,opacity:1,duration:enter*.4,ease:'power3.out'},at+enter*.37);
    tl.fromTo(line,{scaleX:0,transformOrigin:symmetric?'50% 50%':'0% 50%'},
      {scaleX:1,duration:enter*.67,ease:'power2.out'},at+enter*.29);
    tl.fromTo(glint,{opacity:0},{opacity:1,duration:.08},at+enter*.48);
    tl.fromTo(glint,{xPercent:-50},{xPercent:50,ease:'power2.out',duration:enter*1.2},at+enter*.48);
    tl.to(glint,{opacity:0,duration:enter*.55},at+enter*1.08);
    if(skill){
      const slash=document.createElement('div');
      slash.className='ink-slash';
      panel.append(slash);
      tl.fromTo(slash,{scaleX:0,rotation:-9,opacity:1,transformOrigin:'0% 50%'},
        {scaleX:1,duration:.17,ease:'power2.out'},at);
      tl.to(slash,{scaleY:0,opacity:0,duration:.15,ease:'power2.out'},at+.125);
    }
    tl.to(panel,{y:skill?0:-8,x:skill?24:0,duration:leave,ease:'power2.in'},to-leave);
    tl.to(slot,{opacity:0,duration:leave,ease:'power2.in'},to-leave);
  }

  function mount({viewport,cam,bgWrap,actorsLayer,spec,tl}) {
    const backgrounds=[{node:bgWrap,bg:spec.bg,at:0,to:spec.duration,fade:0}];
    const element=(parent,tag,css)=>{
      const node=document.createElement(tag);
      node.style.cssText='position:absolute;pointer-events:none;'+css;
      node.setAttribute('data-layout-ignore','true');
      parent.appendChild(node);
      return node;
    };
    const full='inset:0; width:1920px;height:1080px;';
    for(const {kind,at,to,value:v,x,y,size} of spec.beats||[]){
      if(kind==='qi'){
        window.DragonStage.mount(cam,actorsLayer,tl,spec,at,to,v);
        continue;
      }
      const len=to-at;
      const behind=kind==='bg'||v==='cliff';
      const slot=element(behind?cam:viewport,'div',full+(behind?'':'z-index:'+(kind==='art'?43:48)));
      if(kind==='ink'||kind==='name'){
        title(slot,tl,spec,{at,to,kind,value:v,x,y,size});
        continue;
      }
      if(behind)cam.insertBefore(slot,actorsLayer);
      const fade=Math.min(.22,len/4);
      if(behind)backgrounds.push({node:slot,bg:v,at,to,fade});
      if(at>0)tl.fromTo(slot,{opacity:0},{opacity:1,duration:fade,ease:'sine.out'},at);
      if(to<spec.duration-.04)tl.to(slot,{opacity:0,duration:fade},to-fade);
      if(kind==='bg'||kind==='art'){
        slot.style.overflow='hidden';
        const img=element(slot,'img',full+'object-fit:cover;');img.alt='';
        img.src='assets/'+(behind?'backgrounds':'inserts')+'/'+v+'.png';
        if(!behind){
          img.style.transformOrigin='50% 50%';
          if(v==='vach-nui-roi')gsap.set(slot,{scaleX:-1});
          const travel={
            'manga-trang-den':[{scale:1.22,x:149,y:71},{scale:1.08,x:-46,y:-25}],
            'manhua-hong-kong':[{scale:1.19,x:-144,y:-64},{scale:1.28,x:191,y:103}],
            'ma-ha-vo-luong':[{scale:1.01,x:0,y:0},{scale:1.38,x:53,y:112}],
            'vach-nui-roi':[{scale:1.21,x:71,y:83},{scale:1.11,x:-55,y:-57}]
          };
          const [from,to]=travel[v]||[{scale:1.01},{scale:1.13}];
          tl.fromTo(img,from,{...to,duration:len,ease:v==='ma-ha-vo-luong'?'power2.in':'sine.inOut'},at);
        }
      }else{
        const g=element(slot,'div',full);
        let svg='';
        if(v==='cliff'){
          // Fill the floor with a second strip of the same sky, then place a ledge under Phong.
          const sky=element(slot,'div','inset:0;overflow:hidden;');
          const view=element(sky,'img','left:0;top:0;width:1920px;height:1850px;');view.src='assets/backgrounds/vach-nui-bien-may.png';
          slot.appendChild(g);
          svg='<path fill="#4f3843" d="M0 725 L410 723 591 735 694 778 627 794 564 923 503 958 466 1080H0Z"/><path fill="#8a604f" d="M0 776L600 788 512 907 416 882 322 1031 285 878 101 990 0 1010Z"/><path fill="#dcae70" d="M0 693L103 686 148 689 266 685 366 692 561 714 694 778 510 771 394 788 277 784 221 795 156 777 0 768Z"/><path fill="#653e33" d="M0 812L71 824 212 794 76 864 41 987 0 1010ZM240 808L345 797 308 828 333 900 278 851ZM426 818L568 784 521 849 496 835 452 962Z"/><path fill="#a06940" d="M0 731L189 747 53 755ZM320 737L458 730 507 748ZM438 757L570 753 629 768Z"/><path stroke="#ffdfa1" fill="none" stroke-width="10" d="M0 693L366 692 561 714 694 778"/>';
        }else if(v==='contact'||v==='blood'){
          const c=v==='blood'?'#de1b37':'#ffe693';
          g.style.transformOrigin=x+'px '+y+'px';
          svg='<g transform="translate('+x+' '+y+')" fill="'+c+'">'+Array.from({length:16},(_,j)=>'<path d="M-10 28 L0 '+(j%2?91:179)+' 10 28Z" transform="rotate('+j*22.5+')"/>').join('')+'</g>';
          tl.fromTo(g,{scale:.15,opacity:1},{scale:1.38,opacity:0,duration:len,ease:'power2.out'},at);
        }else if(v==='duel'){
          svg=['#65e1ff','#ff6239'].map((c,j)=>'<g transform="'+(j?'translate(1920 0) scale(-1 1)':'')+'"><path fill="'+c+'" d="M310 493 Q590 137 970 540 Q554 287 310 493"/><path fill="#fff5d1" d="M385 430 Q634 234 960 532 Q608 273 385 430"/></g>').join('');
          tl.fromTo(g,{scale:.68},{scale:1.12,duration:len},at);
        }else if(v==='shards'){
          svg=[777,1110].map((p,i)=>'<g transform="translate('+p+' 276) rotate('+(i?19:-19)+')"><path d="M-74 0L-43 -85 48 -77 85 0 0 141Z" fill="#682185" stroke="#ffe582" stroke-width="9"/><path d="M-67 2L58 -44 0 128Z" fill="#bb70eb"/></g>').join('');
        }else if(v==='bone'||v==='break'){
          svg='<g transform="translate(958 348)" fill="#fff4ce" stroke="#754617" stroke-width="6">'+Array.from({length:13},(_,j)=>'<g transform="translate('+((j-6)*60)+' '+Math.round(50*Math.cos(j*.59))+') rotate('+(v==='break'?j*29:0)+')"><path d="M-22 -35 Q-57 -76 -12 -98 L0 -62 27 -47 22 24 Q37 96 7 111 L0 38 -24 26Z"/></g>').join('')+'</g>';
          gsap.set(g,{y:-38});if(v==='break')tl.to(g,{y:178,opacity:0,duration:len,ease:'power2.in'},at);
        }else if(v==='gate'){
          svg='<path d="M1004 0L850 345 1015 290 795 670 952 562 893 1000 1154 399 989 475 1145 209 972 254Z" fill="#431185" stroke="#fbd2ff" stroke-width="12"/>';
          tl.fromTo(g,{scaleX:.03},{scaleX:1,duration:.51},at);
          if(to<spec.duration-.1)tl.to(g,{scaleX:.02,duration:.38},to-.42);
        }else if(v==='ice'){
          svg='<path d="M0 395L120 190 300 389 445 113 681 346 886 98 1128 307 1350 134 1593 381 1774 115 1920 302V1080H0Z" fill="#a4eaff" opacity=".69" stroke="#ecffff" stroke-width="18"/>';
          tl.fromTo(g,{y:955},{y:45,duration:2.76,ease:'power3.out'},at);
        }else if(v==='ship'){
          svg='<g fill="#46251f"><path d="M278 783L773 768 687 842 384 842Z"/><path d="M520 460H532V790H520Z"/></g><path d="M536 474Q727 554 689 727L536 748Z" fill="#ba4429" stroke="#743022" stroke-width="10"/><path d="M507 524L340 751 509 743Z" fill="#fff0c3"/>';
          gsap.set(g,{y:-213,scale:.86,transformOrigin:"540px 840px"});tl.to(g,{x:744,duration:len,ease:'none'},at);
        }
        g.innerHTML='<svg width="1920" height="1080" viewBox="0 0 1920 1080">'+svg+'</svg>';
      }
    }
    return backgrounds;
  }
  return {mount};
})();

