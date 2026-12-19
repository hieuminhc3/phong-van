// Local 1920 × 1080 coordinates. Surface reflections and lights move with their
// painted background. The nearest particles travel in the actors' camera plane.
window.EnvironmentStage = (() => {
  const {sin, cos, PI, min, max, abs, exp} = Math;
  const tau = PI * 2;
  const frac = n => n - Math.floor(n);
  const clamp = x => max(0, min(1, x));

  // Backgrounds without weather in the original manifest.
  const extras = {
    'giay-ke-o-kem': 'paper',
    'tiem-truyen-van-phong': 'sunlight',
    'dai-dien-thien-ha-hoi': 'lanterns',
    'rap-chieu-phim-1998': 'projector',
    cliff: 'wind-clouds'
  };
  const counts = {
    'snow-drift': 176, 'storm-mist': 195, 'embers-dark': 90, 'ash-dark': 74,
    'leaves-fall': 29, 'petals-light': 50, 'mystic-sparks': 60,
    'clouds-slow': 15, 'wind-clouds': 24, 'dust-gold': 46,
    'mist-low': 26, 'water-shimmer': 16, paper: 32,
    lanterns: 45, sunlight: 48, projector: 54
  };

  function particles(seed, count) {
    let state = seed;
    const random = () => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    };
    return Array.from({length:count}, () => ({
      x:random(), y:random(), depth:random(), speed:random(), phase:random()*tau
    }));
  }

  function light(g,x,y,w,h,color,opacity) {
    g.save();
    g.translate(x,y);
    g.scale(w,h);
    const halo = g.createRadialGradient(0,0,0,0,0,1);
    halo.addColorStop(0,color);
    halo.addColorStop(.4,color+'80');
    halo.addColorStop(1,color+'00');
    g.globalAlpha *= opacity;
    g.fillStyle = halo;
    g.fillRect(-1,-1,2,2);
    g.restore();
  }

  // Soft, irregular banks of vapour. Cache one feathered texture per colour.
  const clouds = new Map();
  function mist(g,t,y,speed,color,alpha) {
    if (!clouds.has(color)) {
      const sheet = document.createElement('canvas');
      sheet.width = 480;
      sheet.height = 96;
      const brush = sheet.getContext('2d');
      for (let i=0; i<27; i++) {
        const q = (i+1)/28;
        const edge = sin(PI*q);
        light(brush,480*q,54+8*sin(i*2.8),128*edge,edge*(27+13*cos(i*1.7)),color,.24*edge);
      }
      clouds.set(color,sheet);
    }
    for (let i=0; i<7; i++) {
      const x = frac(i*.618+t*speed*(.7+i*.13)/3400)*3400-740;
      const h = 145+42*sin(i*13+t*.47);
      g.globalAlpha = alpha*(.8+.2*cos(t*.42+i));
      g.drawImage(clouds.get(color),x-700,y+68*sin(i*12.3+t*.26)-h/2,1400,h);
    }
    g.globalAlpha = 1;
  }

  // Confine reflected highlights to the strip of water above the stage.
  function ripples(g,t,kind) {
    const night = kind==='mist-low', pond = kind==='leaves-fall';
    const top = pond ? 604 : 575;
    for (let i=0; i<86; i++) {
      const q = frac(.618*i);
      const spread = (frac(i*.4173)-.5);
      const x = night ? 960+spread*(290+q*500) : 960+spread*1570;
      const y = top + q*(pond ? 49 : 68);
      const pulse = (.5+.5*sin(i*7.17+t*(1.7+q)))**3;
      const w = (8+q*39)*pulse;
      g.globalAlpha = pulse*(night?.85:.72);
      g.fillStyle = night ? '#fff2cb' : '#fff6af';
      g.beginPath();
      g.ellipse(x+sin(t*1.3+i)*17,y,w,.8+q*1.4,0,0,tau);
      g.fill();
    }
    g.globalAlpha=1;
  }

  function rays(g,t,projector) {
    const y = projector ? 0 : 148;
    const beam = g.createLinearGradient(0,y,0,940);
    beam.addColorStop(0,projector?'#d4edff':'#fffdda');
    beam.addColorStop(1,'#fff7d800');
    g.fillStyle = beam;
    for (let i=0; i<6; i++) {
      const x = projector ? 915+17*i : 660+i*112;
      const dx = (projector ? (i-2.5)*154 : -415) + 29*sin(t*.45+i);
      g.globalAlpha = .09+.055*cos(t*.84+i*5);
      g.beginPath();
      g.moveTo(x,y);
      g.lineTo(x+(projector?28:82),y);
      g.lineTo(x+dx+240,940);
      g.lineTo(x+dx,940);
      g.fill();
    }
    g.globalAlpha=1;
  }

  function scenery(g,kind,bg,t,hit) {
    const flicker = .76+.12*sin(t*5.2)+.08*sin(t*8.7)+.04*cos(t*13);
    switch (kind) {
      case 'lanterns':
        for (const x of [156,1764,772,1148]) {
          const torch = x>500 && x<1400;
          const pulse = flicker+.12*sin(x+7*t);
          light(g,x,torch?550:265,torch?95:166,torch?118:205,'#ff9717',pulse*.62);
          light(g,x,701,96,131,'#ff8c16',pulse*.25);
        }
        break;
      case 'projector':
      case 'sunlight':
        rays(g,t,kind==='projector');
        break;
      case 'code-grid':
        for (let i=0; i<12; i++) {
          const x = frac(i*.73+t*(.053+.023*cos(i)))*2300-140;
          const y = 64+48*((i*7)%13);
          const beam = g.createLinearGradient(x-210,0,x,0);
          beam.addColorStop(0,'#40dcff00');
          beam.addColorStop(1,'#55dbff99');
          g.fillStyle=beam;
          g.fillRect(x-210,y,210,2);
          g.fillStyle='#adffff';
          g.fillRect(x-3,y-2,5,5);
        }
        break;
      case 'mist-low':
        light(g,960,177,278,267,'#fffbd5',.19+.07*sin(t*.8));
        mist(g,t,610,39,'#badaff',.37);
        ripples(g,t,kind);
        break;
      case 'water-shimmer':
      case 'leaves-fall':
        ripples(g,t,kind);
        break;
      case 'clouds-slow':
      case 'wind-clouds':
        mist(g,t,bg==='cliff'?790:535,kind==='wind-clouds'?118:48,'#fff9dc',.43);
        mist(g,t,217,37,'#fffceb',.24);
        break;
      case 'embers-dark':
        light(g,960,664,690,510,'#ff740c',.43*flicker+.32*hit);
        light(g,960,677,430,89,'#ffb01e',.48*flicker);
        mist(g,t,785,-47,'#ef8136',.21);
        break;
      case 'ash-dark':
        mist(g,t,674,76,'#978882',.4);
        light(g,965,540,901,170,'#ff572b',flicker*.34);
        break;
      case 'mystic-sparks':
        mist(g,t,651,-64,'#c280ff',.42);
        light(g,946,505,621,246,'#d066ff',.28+.11*cos(2*t)+.3*hit);
        break;
      case 'snow-drift':
        mist(g,t,667,75,'#f1faff',.52);
        break;
      case 'storm-mist':
        mist(g,t,325,77,'#8292bc',.31);
        // Short, expanding rings in the court where the rain lands.
        for (let i=0; i<39; i++) {
          const cycle = i*.37+t*(1.28+.32*sin(i));
          const q = frac(cycle), k = Math.floor(cycle);
          g.globalAlpha = .43*(1-q);
          g.strokeStyle='#c6dcff';
          g.lineWidth=1.5;
          g.beginPath();
          g.ellipse(frac(i*.618+k*.387)*1920,706+frac(i*.723+k*.261)*354,2+23*q,1+4*q,0,0,tau);
          g.stroke();
        }
        g.globalAlpha = 1;
        break;
    }
  }

  function leaf(g,r,a,petal) {
    g.rotate(a);
    g.scale(r,r*(.18+.82*abs(cos(a*1.46))));
    g.fillStyle = petal ? '#ff95ab' : '#497329';
    g.beginPath();
    g.moveTo(-1,0);
    if (petal) {
      g.bezierCurveTo(-.55,-.62,.76,-1.14,1,-.23);
      g.lineTo(.76,0);
      g.bezierCurveTo(1.34,.47,.17,1.07,-1,0);
    } else {
      g.quadraticCurveTo(-.16,-.81,1,0);
      g.quadraticCurveTo(-.37,.78,-1,0);
    }
    g.fill();
    g.fillStyle = petal ? '#ffe6eb' : '#96bd49';
    g.beginPath();
    g.moveTo(-.93,0);
    g.quadraticCurveTo(-.11,-.65,.88,0);
    g.fill();
  }

  function drift(g,kind,points,t,impulse,near,weight) {
    const rain = kind==='storm-mist', snow = kind==='snow-drift';
    const ember = kind==='embers-dark', ash = kind==='ash-dark';
    const petal = kind==='petals-light', leaves = petal || kind==='leaves-fall';
    const magic = kind==='mystic-sparks', paper = kind==='paper' || kind==='dust-gold';
    const wind = kind==='wind-clouds' || kind==='clouds-slow';
    const gust = 48*sin(t*.87)+22*sin(t*1.93)+impulse;
    for (const p of points) {
      const {phase:a,depth:z,speed:s} = p;
      const fast = .55+.45*s+.58*z;
      const wave = sin(t*(1.1+s)+a);
      let dx,dy;
      if (rain) {
        dy = 1030*t*fast;
        dx = -.29*dy - gust*.3;
      } else if (snow || leaves || wind || ash) {
        dx = (wind?202:88)*t*fast + (gust+wave*(leaves?62:16))*z;
        dy = (wind?5:ash?56:snow?107:76)*t*fast + 24*cos(t*1.2+a);
      } else {
        dx = (ember?57:18)*wave + (magic?63:16)*t*fast + impulse*z;
        dy = -(ember?183:magic?98:26)*t*fast + 11*cos(t+a);
      }
      const pad = wind ? 240 : 80;
      const span = 1920+2*pad;
      const x = frac(p.x+dx/span)*span-pad;
      const y = frac(p.y+dy/1220)*1220-70;
      const twinkle = .65+.35*sin(a+t*(1+s*2));
      let alpha = weight;
      // Near pass is sparse around faces and stays underneath the caption layer.
      if (near) alpha *= .25+.62*max(clamp((abs(x-960)-480)/380),clamp((abs(y-488)-190)/213));
      if (ember) alpha *= clamp((913-y)/173)*clamp((y+80)/340);
      if (paper) alpha *= .22+.78*clamp(abs(x-960)/750);
      if (kind==='projector') alpha *= clamp((y*.58+195-abs(x-960))/160);
      if (alpha<.01) continue;

      g.save();
      g.translate(x,y);
      g.globalAlpha = alpha;
      if (rain) {
        g.globalAlpha *= .17+z*.43;
        g.strokeStyle = '#dbecff';
        g.lineWidth = .85+z*1.65;
        const h = fast*(near?62:33);
        g.beginPath(); g.moveTo(0,0); g.lineTo(h*.29,-h); g.stroke();
      } else if (snow) {
        const r = 1.25+4.1*z*z;
        g.globalAlpha *= .53+.44*z;
        if (near) light(g,0,0,r*2.4,r*2.4,'#effaff',.68);
        g.fillStyle='#fff';
        g.beginPath(); g.ellipse(0,0,r,r*1.25,-.66,0,tau); g.fill();
      } else if (leaves) {
        g.globalAlpha *= .62+.38*z;
        leaf(g,8+z*15,a+t*(1+s)+wave*.63,petal);
      } else if (wind) {
        const w = 75+159*z;
        g.globalAlpha *= .23+.42*twinkle;
        g.fillStyle='#fffde8';
        g.beginPath(); g.moveTo(-w,7);
        g.quadraticCurveTo(0,-18*wave,w,-12);
        g.quadraticCurveTo(0,-18*wave+3+6*z,-w,7);
        g.fill();
      } else if (ember || ash || magic) {
        const hot = !ash || s>.72;
        const r = 1.4+z*3.6;
        g.globalAlpha *= .39+.61*twinkle;
        if (hot) light(g,0,0,r*5,r*5,magic?'#cf5bff':'#ff570a',.88);
        g.rotate(ash ? t+a : wave*.48);
        g.fillStyle = !hot ? '#322730' : magic ? '#f8dcff' : '#ffbd46';
        g.beginPath(); g.moveTo(0,-r*2.2); g.lineTo(r,0);
        g.lineTo(0,r*1.55); g.lineTo(-r*.75,0); g.fill();
      } else {
        const r = 1.1+z*(paper?4.8:2.8);
        g.globalAlpha *= twinkle*(paper?.68:.9);
        if (!paper) light(g,0,0,r*4,r*4,'#ffdf88',.52);
        g.fillStyle = paper ? '#c08326' : '#fff6be';
        g.rotate(a+t*.66);
        g.fillRect(-r,-r*.62,2*r,1.24*r);
      }
      g.restore();
    }
  }

  function layer(parent,bg,before=null) {
    const node = document.createElement('canvas');
    node.className = 'ambient-layer';
    node.dataset.layoutIgnore = 'true';
    node.dataset.environment = bg;
    node.width = node.height = 1;
    parent.insertBefore(node,before);
    return active => {
      // Inactive scenes share the timeline. Release large backing stores on exit.
      if (!active) {
        if (node.width!==1) node.width = node.height = 1;
        return;
      }
      if (node.width===1) { node.width=1920; node.height=1080; }
      const g = node.getContext('2d');
      g.clearRect(0,0,1920,1080);
      return g;
    };
  }

  function mount({backgrounds,cam,actorsLayer,spec,tl}) {
    const duration = spec.duration;
    const scenes = backgrounds.map(({node,bg,at,to,fade},i) => {
      const kind = (!i ? spec.ambient : null) ?? extras[bg] ?? window.STAGE_DATA.bgEffects[bg];
      const weather = ['storm-mist','snow-drift','leaves-fall','petals-light','embers-dark','ash-dark','wind-clouds'];
      const points = particles(spec.seed+397*i,counts[kind] || 0);
      const far = [], near = [];
      for (const p of points) (p.depth>.86 && weather.includes(kind) ? near : far).push(p);
      return {
        bg,kind,at,to,fade,far,near,
        back:layer(node,bg),
        front:near.length ? layer(cam,bg,actorsLayer.nextSibling) : null
      };
    });

    let previous = -1;
    function paint(t) {
      if (previous===t) return;
      previous=t;
      let hit=0, impulse=0;
      for (const at of spec.shakeAt || []) {
        const age = t-at;
        if (age<0) continue;
        hit += age*8*exp(-age*3);
        impulse += 139*(1-exp(-age*3.8));
      }
      // Match Director's sine.out entrance and power1.out fade to the prior set.
      const sceneAlpha = clamp((duration-t)*6)*(spec.id==='S01'?1:clamp(t*6));
      let remaining = sceneAlpha;
      for (let i=scenes.length-1; i>=0; i--) {
        const {bg,kind,at,to,fade,far,near,back,front} = scenes[i];
        const opacity = !fade ? 1 :
          (at>0 ? sin(PI*.5*clamp((t-at)/fade)) : 1) *
          (to<duration-.04 ? clamp((to-t)/fade)**2 : 1);
        const weight = remaining*opacity;
        remaining *= 1-opacity;
        const visible = weight>.001 && kind && kind!=='none';
        const g = back(visible), fg = front?.(visible);
        if (!g) continue;
        // Background passes already inherit their parent's crossfade.
        g.canvas.style.opacity = String(sceneAlpha);
        scenery(g,kind,bg,t,hit);
        drift(g,kind,far,t,impulse,false,1);
        if (fg) drift(fg,kind,near,t,impulse,true,weight);
      }
    }
    // A property setter runs on silent seeks as well as in the offline player.
    const clock = { get seconds(){return max(0,previous)}, set seconds(t){paint(t)} };
    tl.fromTo(clock,{seconds:0},{seconds:duration,duration,ease:'none',immediateRender:false},0);
    paint(0);
  }
  return {mount};
})();
