// Seconds are local to the edited voice track. Keep character staging and impact cues together.
export function direct(s, scene) {
  const id = Number(scene.id.slice(1)), end = scene.duration_sec;
  const a = s.actors, beats = s.beats = [];
  const actor = (i, opts) => Object.assign(a[i], opts);
  const add = (slug,x,enterAt,exitAt,opts={}) => a.push({slug,x,enterAt,exitAt,...opts});
  const move = (at,x,y=908,dur=.75,scale=1,roll=0,ease='power2.inOut') => ({at,x,y,dur,scale,roll,ease});
  const face = (at,expr) => ({at,expr});
  const cue = (kind,at,to,value,x=960,y=204,size=64) => beats.push({kind,at,to,value,x,y,size});
  const art = (at,to,value) => cue('art',at,to,value);
  const bg = (at,to,value) => cue('bg',at,to,value);
  const fx = (at,to,value,x=960,y=510) => cue('fx',at,to,value,x,y);
  const camera = (...shots) => s.camera=shots.map(([at,scale,x=0,y=0,dur=1.2])=>({at,scale,x,y,dur}));
  const full=[0,1];
  const hall='dai-dien-thien-ha-hoi', cliff='vach-nui-bien-may', dark='thien-ha-hoi-chieu-toi';
  const phong='nhiep-phong', van='bo-kinh-van', suong='tan-suong', ba='hung-ba', lang='doan-lang';
  const fall = (at) => {
    fx(at-.35,end,'cliff');
    art(at+4.15,at+5.95,'vach-nui-roi');
  };
  delete s.cards; delete s.header;
  s.shakeAt=[]; s.slashes=[];
  switch(id) {
    case 3:
      s.bg='co-thu-tien-tri';a.pop();add(ba,1370,2.7,0,{expr:'gian'});
      camera(full,[4,1.12,-50,-35,4]);break;
    case 8:
      cue('qi',10.87,32,'prophecy');
      camera(full,[4,1.17,-45,-40,3],[28,1.32,172,-89,3]);
      actor(0,{exprChanges:[face(12,'vui'),face(26,'ngac-nhien')]});break;
    case 11:
      actor(0,{exitAt:5.2,actionAt:2.8});actor(1,{exitAt:5.2,actionAt:3.9});
      actor(2,{enterAt:10.4}); add(ba,660,5.35,10.2,{expr:'vui'});add(phong,1260,5.5,10.2,{scale:.76});
      fx(2.7,5.1,'duel');camera(full,[10.7,1.15,0,-45]);s.shakeAt=[4.24];break;
    case 12:
      actor(1,{enterAt:15.9});actor(2,{enterAt:19.1});
      camera([0,1.3,225,-56],[13,1],[24,1.12,0,-23]);break;
    case 17:
      actor(0,{enterAt:5.9,actionAt:15.54,vfxAt:18.7,exprChanges:[face(16.25,'ngac-nhien'),face(18.35,'buon')],
        moves:[move(15.5,705,908,.44),move(18.1,738,934,1.1,1.02,7),move(29,468,908,1.4)]});
      actor(1,{x:1150,moves:[move(9,1500,910,.6),move(15.38,990,894,.59,1,-7,'power3.out'),move(16.25,965,938,1.15,.88)],actionAt:16.33,fallAngle:-61,exprChanges:[face(16.35,'nham')]});
      actor(2,{x:1300,enterAt:6.25,action:'guard',exprChanges:[face(16.4,'buon')],moves:[move(17,1190),move(29.2,1490)]});
      add(suong,720,0,5.8,{expr:'binh-thuong'});add(suong,960,29.45,0,{expr:'buon',scale:.86});
      art(8.53,12.48,'chen-tra-giot-doc');
      camera(full,[15.15,1.15,0,-45,.88],[18.28,1.42,150,-175,2.3],[27,1,0,0,2.3]);
      fx(15.8,16.49,'contact',953,704);s.shakeAt=[16.02];break;
    case 19:
      actor(0,{x:338});actor(1,{x:664,strikes:[10.95,22.32]});actor(2,{x:996,strikes:[10.95,22.32]});
      actor(3,{actionAt:22.7,x:1420,moves:[move(22.65,1605,948,.67,.89,5,'power3.out')],exprChanges:[face(22.7,'ngac-nhien'),face(23.7,'buon')]});
      camera(full,[10,1.09,0,-20],[21.4,1.04,0,-10,.55]);
      fx(10.6,13.9,'duel');
      art(19.78,22.53,'ma-ha-vo-luong');fx(22.46,23.3,'contact',1380,755);
      cue('qi',26.78,end,'defeat');s.shakeAt=[11.3,22.72];break;
    case 22:
      actor(0,{x:605,exprChanges:[face(5.56,'ngac-nhien'),face(10.78,'buon')],actionAt:4.74,moves:[move(4.65,772,908,.46),move(9.1,735,910,.5,1,-9)]});
      actor(1,{x:1640,moves:[move(4.54,1010,896,.56),move(5.7,990,899,.96,.72)],actionAt:5.36,fallAngle:-70});
      actor(2,{x:1330,moves:[move(9.8,970,825,.82,.91,-9),move(11.3,1510,910,1,.95)],actionAt:11.2,fallAngle:-34});
      camera(full,[4.35,1.12,0,-68,.8],[9.5,1.15,0,-101],[13.8,1],[23.8,1.06,0,-12]);
      fx(5,5.6,'contact',961,705);s.shakeAt=[5.15];
      for (const b of a)b.exitAt=24.76;
      bg(24.89,end,dark);
      add('khong-tu',655,25,30.3,{expr:'nham'});add('u-nhuoc',1265,26.75,30.3,{expr:'nham'});
      break;
    case 27:
      actor(0,{moves:[move(15,695,860,1,1.2)]});actor(1,{moves:[move(16,1360,915,1,.88)]});
      break;
    case 28:
      actor(1,{slug:phong,action:'attack',actionAt:3.9,x:813});actor(0,{actionAt:3.7});
      actor(2,{exitAt:5.35,actionAt:4.25});actor(3,{enterAt:5.7,actionAt:10.14});
      fx(.02,4.4,'bone');fx(4.25,5.68,'break');camera(full,[5.7,1.14,-85,-30]);s.shakeAt=[4.34,10.12];s.slashes=[10.12];break;
    case 29:
      actor(0,{action:'guard',exitAt:14.71});
      actor(1,{enterAt:14.83,x:640,airborne:true,action:'idle',exprChanges:[face(18.8,'buon')],
        moves:[move(16.25,495,592,.93,.92,-16,'power2.out'),move(17.18,399,730,.93,.98,0,'power2.in')]});
      actor(2,{actionAt:14.38,airborne:true,exprChanges:[face(18.27,'nham')],
        moves:[move(14.24,974,900,.5),move(16.13,829,861,.33,1,8),move(16.46,1080,786,1.75,1,-7,'power2.out'),move(18.26,1300,1510,1.89,.73,-48,'power2.in')]});
      fx(14.52,15.26,'contact',830,664);fall(16.12);
      camera(full,[7,1.12,55,-22,2],[11.22,1.36,-100,-81],[15,1,0,0,.85]);
      s.shakeAt=[14.72];break;
    case 33:
      art(3.92,6.54,'long-nguyen-7-manh');
      actor(2,{exitAt:13.72,moves:[move(11,1210,913,.83)]});
      add('sat-thu-bong-den',1610,11.86,14.42,{scale:.91,action:'attack',actionAt:13.1});
      fx(13.32,13.97,'contact',1375,702);fx(14.04,end,'shards');
      s.shakeAt=[7.2,13.43];s.slashes=[7.2];camera(full,[7,1.1,0,-32],[11,1]);break;
    case 34:
      actor(2,{enterAt:1.98,actionAt:12.1,exprChanges:[face(11.85,'ngac-nhien')],exitAt:13.1});
      actor(0,{actionAt:11.73,exprChanges:[face(8.12,'buon'),face(11.25,'gian')]});actor(1,{actionAt:11.73});
      fx(0,2.04,'shards');
      s.shakeAt=[12.06];s.slashes=[12.06];break;
    case 35:
      actor(2,{enterAt:17.82});actor(0,{moves:[move(11.94,523,862,1,1.17)]});actor(1,{moves:[move(12.4,1030,910,1,.88)]});
      camera(full,[11.4,1.12,45,-28],[17.3,1]);break;
    case 37:
      camera(full,[15.85,1.06,0,-12]);
      [2.2,5.51,8.94].forEach((t,i)=>{actor(i,{enterAt:t,x:392+i*568,exitAt:16.3});});
      bg(16.5,end,dark);[suong,van,phong].forEach((n,i)=>add(n,392+i*568,16.56,0,{expr:'buon',showProp:false}));
      break;
    case 40:
      actor(0,{actionAt:16.37,exitAt:19.25,exprChanges:[face(13,'buon'),face(16.34,'nham')]});
      actor(1,{expr:'binh-thuong',exprChanges:[face(15.27,'nham')],actionAt:16.73,exitAt:18.7});
      actor(2,{enterAt:18.95,moves:[move(20,1255),move(24,985,922,2.2,1.18)]});actor(3,{exitAt:23.8});
      fx(16.6,17.18,'contact',800,711);s.shakeAt=[16.74];
      camera(full,[12,1.08,45,-15],[18.93,1.16,-124,-35],[24.1,1],[33.4,1.32,0,-101]);
      add('bo-thien',559,29.45,34.23,{opacity:.54,expr:'nham'});break;
    case 44:
      s.bg=dark;a[0]={slug:phong,x:640,enterAt:15.1,airborne:true,expr:'buon',moves:[move(20.34,421,559,.96,.92,-18,'power2.out'),move(21.3,382,729,.83,.98,0,'power2.in')]};
      a[1]={slug:van,x:992,enterAt:15.28,airborne:true,flip:true,expr:'nham',moves:[move(20.2,825,845,.3),move(20.5,1070,780,1.4,1,-15),move(22.02,1280,1550,1.78,.77,-42,'power2.in')]};
      add(ba,680,0,6.8);add('khong-tu',1220,0,6.8,{expr:'buon'});add('dich-phong',680,7,14.5,{expr:'buon'});add('bo-thien',1220,7,14.5,{expr:'nham'});
      camera(full,[8,1.1,0,-25],[14,1]);bg(14.7,end,cliff);fx(20,end,'cliff');break;
    case 45:
      s.bg='rap-chieu-phim-1998';camera(full);
      a.forEach((b,i)=>Object.assign(b,{x:[448,960,1472][i],y:985,scale:.9,enterAt:[9.28,7.54,11.05][i]}));
      fx(16,18.95,'duel');break;
    case 1:
      camera([0,1.56,392,-171],[1.84,1.03,0,0,.87]);cue('qi',5.88,10.81,'ascend');break;
    case 2:
      for(const [i,x] of [[1,520],[2,1400]]){
        actor(i,{scale:.72,moves:[move(8.57,x,908,1.43,1.08)]});
      }
      break;
    case 4:
      s.bg='tiem-truyen-van-phong';s.splitScreen=false;a.pop();add('coder-ke-chuyen',1350,0,0,{action:'talk'});camera(full,[4,1.14,60,-37,3]);
      break;
    case 5:
      s.bg='giay-ke-o-kem';s.actors=[];camera(full);art(0,3.63,'manga-trang-den');art(3.63,end,'manhua-hong-kong');
      break;
    case 6:
      actor(0,{enterAt:9.52});actor(1,{enterAt:10.2});camera(full,[12,1.12,0,-36]);
      break;
    case 7:
      s.bg=hall;actor(0,{strikes:[9.5,10.97,12.3]});
      fx(16.45,18.2,'contact',960,839);break;
    case 9:
      a.pop();
      actor(0,{moves:[move(12,960,910,1.15)]});break;
    case 10:
      actor(1,{action:'guard'});fx(8.5,10.1,'blood',1260,645);fx(11.05,13.14,'blood',640,640);break;
    case 13:
      camera(full,[21.92,1.08,0,-30]);a[0].x=960;a[1].x=473;
      break;
    case 14:
      actor(0,{action:'idle',moves:[move(6.4,715,807,.47,1,12),move(6.87,430,908,.48)]});actor(1,{action:'attack',actionAt:19.36});
      fx(19.6,20.4,'contact',1240,754);break;
    case 15:
      bg(9.1,28.67,hall);
      actor(1,{exitAt:27.5});bg(28.7,end,'tiem-truyen-van-phong');break;
    case 16:
      add(phong,1040,3.94,11.29,{opacity:.72});add(van,1460,4.12,11.29,{opacity:.72});actor(0,{exitAt:20.26});actor(2,{moves:[move(20.4,1270)]});
      camera(full,[11,1.1,0,-23],[20,1.43,-213,-117,2.4]);break;
    case 18:
      s.bg=hall;a.pop();actor(0,{action:'talk'});
      camera([0,1.18,140,-35],[11.5,1],[16,1.24,-102,-70,3]);break;
    case 20:
      camera(full,[6,1.04,0,-10],[17,1],[24,1.14,-80,-22]);actor(0,{exitAt:23.57,action:'guard'});for(let j=0;j<3;j++)add('sat-thu-bong-den',230+j*237,1.57+j*.19,23.5+j*.14,{scale:.73,y:683,opacity:.82});
      break;
    case 21:
      actor(1,{x:1410,moves:[move(4.9,1080,908,1.62)]});break;
    case 23:
      actor(3,{enterAt:20.29});
      break;
    case 24:
      actor(1,{enterAt:2.55,action:'guard'});
      fx(5.47,16.92,'bone');fx(16.93,19.65,'break');break;
    case 25:
      actor(0,{exitAt:12.79});actor(1,{enterAt:13,actionAt:13.15});actor(2,{enterAt:14.84});
      fx(8,10.66,'blood',640,642);s.shakeAt=[13.18];break;
    case 26:
      actor(0,{enterAt:17.47});actor(1,{enterAt:19.3,moves:[move(32,963,906,2)],exitAt:35.1});
      add(van,960,0,11.97,{expr:'gian'});add('nhiep-phong-nhap-ma',960,12.14,17.24,{expr:'gian'});
      actor(0,{moves:[move(31.9,962,908,2.2)]});camera([0,1.31,0,-95],[11.94,1.06],[18,1],[32,1.45,0,-128,2]);break;
    case 30:
      actor(1,{enterAt:6.19,exitAt:23.69,opacity:.54});break;
    case 31:
      actor(1,{exitAt:17.88});actor(2,{enterAt:18.08,exitAt:25.24});actor(0,{exitAt:25.3});a.pop();
      add('trac-son',959,25.45,0,{expr:'nham',scale:1.15});camera(full,[13.5,1.3,-191,-83],[22,1],[31,1.24,0,-70,3]);break;
    case 32:
      bg(6.1,18.6,'bo-song-ngu-dan');actor(0,{exitAt:6.12});add('de-thich-thien',960,18.71,0,{action:'float'});
      fx(7,18.72,'ship');
      fx(22,25.7,'blood',960,575);break;
    case 36:
      fx(.25,end,'ice');break;
    case 38:
      actor(1,{exitAt:13.94,actionAt:9});
      actor(2,{exitAt:13.28,actionAt:12.68});fx(14.5,end,'gate');s.shakeAt=[9.3,14.89];s.slashes=[9.3];break;
    case 39:
      actor(1,{exitAt:4.7});fx(1.27,4.9,'gate');fx(6.88,10.2,'gate');
      actor(2,{exitAt:12.08});actor(0,{moves:[move(12.4,960,913,1.8,1.22)]});break;
    case 41:
      s.bg='chien-truong-u-toi';fx(2.92,5.06,'duel');bg(6,end,'bach-long-khe-thien-lac');a.slice(0,3).forEach(b=>b.exitAt=5.68);
      actor(3,{enterAt:6.02,exitAt:11.88});s.shakeAt=[4.16];break;
    case 42:
      s.bg=hall;a.forEach((b,i)=>Object.assign(b,{exitAt:29.91, moves:[move([11.5,14.84,21.6][i],b.x,911,.56,1.21),move([14,21,29.1][i],b.x)]}));
      add(ba,960,30.18,0,{expr:'buon',scale:1.19});break;
    case 43:
      s.bg=dark;actor(0,{enterAt:20.11});actor(1,{moves:[move(19.6,1390)],actionAt:30.3,vfxAt:30.24});
      add('khong-tu',570,0,8.44,{expr:'buon'});[suong,phong,van].forEach((n,i)=>add(n,311+320*i,9+i*.4,19.63,{expr:'gian',scale:.92,showProp:false}));
      bg(19.94,end,'dark-ide-coder');camera(full,[15,1.09,0,-22],[19.54,1]);
      break;
    case 46:
      actor(0,{x:950});camera(full,[6.6,1.17,0,-47]);break;
    case 47:
      a.forEach((b,i)=>Object.assign(b,{x:[303,643,989][i],scale:.91}));camera(full);
      break;
  }
  // A single short label at a time. Leave the spoken explanation to the narrator.
  // [in, out, label, optional centre X/Y]. S06 has no actors in its first nine seconds.
  const titles = {
    2: [[4.86,6.33,'Nhiếp Phong',520],[6.38,8.46,'Bộ Kinh Vân',1400]],
    4: [[.5,3.8,'Phong Vân · 1989']],
    6: [[.28,3.65,'Phong · Gió     /     Vân · Mây',960,490],[3.72,9.5,'Phong vân tế hội',960,490]],
    10: [[.32,3.2,'Nhiếp Nhân Vương',1260]],
    11: [[.38,2.67,'Đoạn Soái',1360]],
    12: [[16.1,18.7,'Tần Sương']],
    13: [[3,5.05,'Bài Vân Chưởng',473],[5.1,7.15,'Thiên Sương Quyền'],[7.2,9.25,'Phong Thần Cước',1440]],
    16: [[13,15.45,'Khổng Từ',982]],
    18: [[1.94,4.45,'Văn Sửu Sửu',580]],
    19: [[13.95,16.25,'Ma Ha Vô Lượng']],
    20: [[7.86,10.25,'Vô Danh']],
    21: [[1.36,3.9,'U Nhược',1410]],
    23: [[6.75,9.12,'Tuyệt Vô Thần',1220],[20.4,22.83,'Tuyệt Tâm',1490]],
    24: [[2.62,5.18,'Thiên Hoàng',1260]],
    27: [[2.66,5.32,'Đoạn Lãng',1320]],
    31: [[.42,2.56,'Phần II'],[8.54,11.05,'Trác Sơn',1340]],
    32: [[.17,2.88,'Đế Thích Thiên']],
    36: [[3.16,5.6,'Mười năm sau']],
    37: [[.48,2.13,'Phần III'],[2.2,5.36,'Thần Phong',392],[5.51,8.7,'Bộ Thiên'],[8.94,12.1,'Dịch Phong',1528]],
    38: [[15.55,18.45,'Kiếm Giới',1390]],
    40: [[4.8,7.54,'Liên Thành Chí',1470]],
    45: [[.3,7.36,'Phong Vân · Hùng Bá Thiên Hạ (1998)',960,293],
         [7.56,9.2,'Trịnh Y Kiện',960,370],[9.25,10.95,'Quách Phú Thành',466,370],
         [11,13.86,'Thiên Diệp Chân Nhất',1450,370]],
    47: [[10.6,14.78,'Coder Kể Chuyện',960,236]]
  };
  for(const [at,to,label,x=960,y=192] of titles[id]||[]){
    cue('ink',at,to,label,x,y,id===6?62:50);
  }
  // Slow reframing during the longest gaps between directed shots.
  const shots=[];
  for(const [i,b] of s.camera.entries()){
    shots.push(b);
    const start=b.at+(i?b.dur??1.1:0);
    if([5,45].includes(id) || (id===29 && start>14) || (id===44 && start>13) || (id===17 && start>17 && start<26)) continue;

    const span=(s.camera[i+1]?.at??end)-start;
    if(span<4.25)continue;
    const drift=b.scale>=1.18?-.048:.052;
    shots.push({at:start+.28,dur:span-.56,scale:b.scale+drift,x:b.x??0,y:(b.y??0)-drift*270,ease:'sine.inOut'});
  }
  s.camera=shots;
  for(const b of s.actors) b.exprChanges=(b.exprChanges||[]).filter(c=>c.at<end-.1);
  s.camera=s.camera.filter(c=>c.at<end-.4);
}


