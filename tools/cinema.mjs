import {camera} from './camera.mjs';

// Coordinates are in world space. A strike is timed by contact, not the start of the wind-up.
export function cinema(s){
  const n=Number(s.id.slice(1)), a=s.actors;
  camera(s,n);
  s.beats=s.beats.filter(b=>b.kind!=='fx'||!['duel','contact','blood','gate','ice'].includes(b.value));
  s.slashes=[];
  s.film=[];
  const add=(kind,t,end,c,x,y,size,opts={})=>{
    if(t<0||end<=t||end>s.duration+.002)throw Error(s.id+' '+kind+' '+t+'-'+end);
    s.film.push({kind,t,end,c,x,y,size,...opts});
  };
  const aura=(t,end,c,x,size=1,y=906)=>add('aura',t,end,c,x,y,size);
  const hit=(t,c,x,size=1,y=742,life=.81)=>add('burst',t,t+life,c,x,y,size);
  const send=(t,c,x,tx,kind='palm',size=1,y=776,ty=745,flight=.5)=>add(kind,t-flight,t+.18,c,x,y,size,{tx,ty,contact:t});
  const seal=(t,end,c,x,y,size=1)=>add('seal',t,end,c,x,y,size);
  const swords=(t,end,c,x,y,size=1)=>add('swords',t,end,c,x,y,size);
  const move=(i,...list)=>{
    const actor=a[i];
    for(const [at,x,dur,y=908,roll=0,ease='power2.out'] of list)
      (actor.moves??=[]).push({at,x,dur,y,roll,ease});
    actor.moves.sort((a,b)=>a.at-b.at);
  };
  const attack=(i,...strikes)=>Object.assign(a[i],{action:'attack',strikes});
  switch(n){
    case 1:aura(2.45,5.93,'gold',640,.84);break;
    case 2:aura(8.5,12.95,'wind',520,.7);aura(9.08,12.95,'cloud',1400,.72);break;
    case 7:
      aura(6.9,9.88,'ice',960,1.12);
      send(10.25,'ice',1070,1820,'palm',1.18,754,592);
      send(11.72,'cloud',1070,1870,'palm',1.4,752,761);
      send(13.08,'wind',1010,1800,'arc',1.33,887,467);
      attack(0,9.5,10.97,12.3,14.43,16.12);
      for(const [i,c] of ['ice','cloud','wind'].entries())send(15.35,c,1070,1835,'ray',.65,761,488+150*i,.67);
      seal(15.67,20.98,'gold',960,650,1.07);
      aura(16.03,20.84,'gold',960,1.33);hit(16.55,'gold',960,1.09,808);
      break;
    case 10:aura(8.36,10.43,'blood',640,.9);aura(10.82,13.86,'blood',1260,1.08);break;
    case 11:
      attack(0,1.18,3.58);attack(1,1.86,3.6);
      move(0,[1.36,736,.35,870,6],[1.8,665,.26],[2.47,502,.34,909,-7],[3.11,528,.33],[3.8,736,.39,888,7],[4.25,534,.49,858,-8],[4.74,512,.29]);
      move(1,[1.82,1450,.28,901,8],[2.12,1190,.34,854,-5],[2.56,1290,.34],[3.84,1191,.32,892,-6],[4.24,1388,.55,874,7],[4.79,1410,.26]);
      send(1.98,'ice',817,1280,'arc',.8,698,614,.43);send(2.55,'fire',1139,713,'arc',.8,736,794,.39);
      aura(2.76,4.03,'ice',529,.96);aura(3,4.08,'fire',1300,.92);
      send(4.24,'ice',799,963,'arc',1.28,675,712,.38);send(4.24,'fire',1121,963,'arc',1.21,711,712,.36);
      hit(4.24,'fire',963,1.42,712);hit(4.28,'ice',944,.86,696);
      break;
    case 14:
      aura(4.3,6.54,'wind',520);send(7.03,'wind',650,937,'arc',1.1,805,555,.49);
      aura(17.86,19.55,'cloud',1400);send(19.6,'cloud',1290,964,'palm',1.15);
      hit(19.6,'cloud',955,.65);break;
    case 15:{
      a[0].exprChanges.push({at:9.6,expr:'gian'},{at:16.7,expr:'vui'});
      a[0].flip=true;a[2].flip=false;
      a.push(...[196,1724].map((x,i)=>({slug:'sat-thu-bong-den',expr:'gian',x,scale:.79,flip:!!i,enterAt:10.41+i*.62,exitAt:15.95,enterFrom:i?'right':'left'})));
      move(0,[9.25,642,.95],[12.52,462,.4,762,-12],[13,570,.42],[16,480,.72]);
      move(2,[9.5,1288,1.1],[13.82,1453,.47,896,6],[15.29,1310,.46],[16,1440,.72]);
      move(3,[11.34,315,.87],[13,192,.42,824,-17],[13.42,219,.32],[15.21,101,.57,900,-22]);
      move(4,[11.7,1588,1.3],[14.46,1705,.34,849,14],[14.8,1682,.32],[15.21,1810,.49,875,23]);
      attack(0,12.32,14.55);attack(2,13.64,14.59);
      aura(10.3,12.73,'wind',642);aura(11.77,14,'cloud',1288);
      send(13,'wind',467,292,'arc',.84,792,760,.37);hit(13,'wind',306,.72);
      send(14.46,'cloud',1460,1628,'palm',.77,765,779,.46);hit(14.46,'cloud',1609,.76);
      send(15.21,'wind',498,213,'arc',.95);send(15.21,'cloud',1500,1702,'arc',.92);
      break;
    }
    case 16:aura(6.95,10.7,'void',480,.77);break;
    case 17:send(16.02,'cloud',774,950,'palm',.63,787,790,.33);hit(16.02,'gold',950,.52,790,.55);break;
    case 19:
      attack(1,10.55,22.26);attack(2,6.18,10.73,22.28);
      move(1,[10.64,732,.41,794,9],[11.42,603,.46,879,-6],[11.88,664,.41]);
      move(2,[6.42,1120,.32,884,6],[7.04,935,.44,900,-9],[7.48,996,.45],[10.94,1118,.28,895,5],[11.49,975,.48],[14,996,.39]);
      move(3,[6.72,1375,.26,908,-4],[7.25,1420,.5],[11.38,1510,.44,898,6],[12.17,1420,.69]);
      aura(4.49,7.4,'gold',1420,1.1);send(7.03,'gold',1318,1140,'palm',.94,751,752,.37);hit(7.03,'gold',1140,.79);
      send(11.3,'wind',803,1282,'arc',1,730,696,.62);send(11.3,'cloud',1141,1290,'palm',1,790,696,.35);
      hit(11.3,'cloud',1287,.95,696);
      aura(13.58,19.97,'wind',664,1.1);aura(14.56,19.97,'cloud',996,1.1);
      add('vortex',15.43,19.99,'wind',854,909,1.15);
      send(22.72,'wind',722,1410,'palm',1.55,812,723,.32);
      send(22.72,'cloud',1060,1410,'palm',1.48,817,723,.32);hit(22.72,'gold',1410,1.72,723,.9);
      break;
    case 20:
      move(0,[4,651,1.53],[7.78,409,.53,890,-9],[8.31,392,.38],[22.67,513,.37],[23.33,183,.39,861,-17]);
      for(let i=3;i<6;i++)move(i,[23.26,a[i].x-209,.54,602,-14]);
      send(7.73,'blood',729,861,'arc',.8,750,774,.38);hit(7.73,'gold',843,.72,776);
      aura(7,10.3,'gold',960,.94);swords(10.98,14.81,'gold',969,658,.78);
      swords(21.11,23.39,'ice',938,692,.91);send(23.32,'ice',865,465,'arc',1.19,732,721,.46);hit(23.32,'ice',468,.93,719);
      break;
    case 22:send(5.15,'ice',802,985,'ray',.75,772,772,.36);hit(5.15,'ice',982,.47,772,.46);break;
    case 23:aura(7.5,12.78,'fire',1220,1.18);break;
    case 24:hit(16.93,'gold',960,1.16,455);break;
    case 25:
      aura(7.27,12.83,'blood',640,.89);seal(11.6,14.72,'blood',640,681,.83);
      hit(13.18,'blood',640,1.39,791);aura(13.03,18.85,'blood',640,1.36);
      send(14.21,'blood',742,1544,'arc',1.1,833,516,.67);break;
    case 26:aura(12.32,17.17,'blood',960,1.04);aura(24,27.62,'blood',1320,.74);break;
    case 28:
      move(0,[2.49,578,.54,848,6],[3.25,460,.52]);move(1,[3.7,898,.44,774,6],[4.42,791,.45]);
      move(2,[4.34,1357,.54,884,10]);attack(0,2.28,3.53,9.27);attack(1,3.68,9.47);
      send(3.17,'cloud',636,1034,'palm',1,741,806);send(4.34,'wind',892,1102,'arc',1.09,813,734);
      send(4.34,'cloud',566,1102,'ray',1.06,784,734,.59);hit(4.34,'gold',1102,1.17,734);
      seal(6.48,10.25,'fire',1420,689,.92);
      send(9.68,'fire',1307,1029,'palm',1.25,735,710,.88);
      send(10.12,'wind',885,1354,'arc',1.1,836,746,.68);hit(10.12,'ice',1354,1.39);
      break;
    case 29:
      aura(.5,4.19,'blood',640,1.09);aura(11.38,14.78,'blood',640,1.32);
      send(14.72,'cloud',1083,727,'palm',1.03,776,783,.55);hit(14.72,'wind',727,.97,783);
      break;
    case 32:aura(21.26,26.8,'fire',960,1.16);seal(30.5,36.4,'ice',960,659,.91);break;
    case 33:
      swords(.25,3.87,'gold',1045,570,1.02);s.film.at(-1).count=7;
      move(0,[6.72,628,.44,788,8],[7.28,492,.49]);move(1,[6.9,1000,.32,884,7],[7.36,815,.51],[9.67,953,.52],[10.64,820,.65]);
      move(2,[7.22,1475,.29],[8.12,1376,.48],[10.23,1488,.64,883,8]);a[3].flip=true;
      attack(0,6.51,9.38);attack(1,6.72,9.52);
      send(7.2,'wind',661,1220,'arc',1,741,718,.5);send(7.2,'ice',1293,1220,'palm',1,804,718,.42);hit(7.2,'ice',1220,.91);
      add('vortex',7.67,10.03,'cloud',763,917,.85);send(10.21,'cloud',986,1361,'ray',1.3);hit(10.21,'cloud',1358,1.12);
      send(13.43,'blood',1519,1243,'ray',.78,717,794,.29);hit(13.43,'blood',1243,.67,794,.57);break;
    case 34:
      aura(3.84,8.7,'fire',1360,1.28);seal(5.41,8.45,'blood',1360,682,.84);
      move(0,[11.54,582,.38,809,7],[12.17,461,.46]);move(1,[11.6,965,.43,889,8],[12.27,801,.51]);
      send(12.06,'wind',627,1327,'arc',1.21,698,773,.46);send(12.06,'cloud',974,1327,'palm',1.2,784,773,.32);
      hit(12.06,'fire',1331,1.51,775);
      break;
    case 36:add('freeze',.1,s.duration,'ice',942,908,1);break;
    case 38:
      attack(1,8.65,11.86);
      move(1,[8.78,752,.48,849,8],[9.4,464,.65,884,-6],[10.05,526,.38],[12,756,.55,901,6],[12.79,598,.54]);
      move(2,[8.72,1163,.53,876,-6],[9.4,1472,.53,846,8],[9.93,1356,.4],[12.49,1488,.39,880,12]);
      send(9.3,'ice',809,952,'arc',1.12,695,678,.36);send(9.3,'gold',1101,952,'arc',1.2,701,678,.39);hit(9.3,'gold',952,1.3,678);
      swords(10.1,12.66,'ice',603,686,.88);send(12.49,'ice',752,1342,'ray',1.01,781,767,.38);hit(12.49,'ice',1342,.82);
      add('rift',14.02,s.duration,'void',960,548,1);hit(14.89,'void',960,1.3,540);break;
    case 39:
      add('rift',1.2,4.9,'void',971,533,.77);add('rift',6.87,10.2,'void',971,533,.83);
      seal(8.7,11.1,'gold',970,553,.69);break;
    case 40:send(16.74,'blood',545,821,'ray',.72,758,771,.29);hit(16.74,'blood',833,.54,774,.48);break;
    case 41:
      attack(0,2.14,3.48);attack(1,3.58);
      move(0,[2.43,438,.36,792,2],[2.83,483,.36]);move(1,[3.71,1022,.39,877,7],[4.3,887,.48]);
      aura(.38,3.99,'wind',480,.98);aura(1.26,3.92,'cloud',780,1.12);
      swords(1.9,4.21,'gold',1007,684,1.21);s.film.at(-1).finish=true;send(4.16,'gold',952,1344,'ray',1.54,794,757,.52);hit(4.16,'gold',1344,1.64,757,1.15);break;
    case 45:send(17.42,'wind',1049,1214,'arc',.91,842,809,.87);send(17.42,'fire',1385,1214,'arc',.93,833,809,.67);hit(17.42,'gold',1214,1,807);
      for(const e of s.film)e.projection=true;break;
  }
  s.film.sort((a,b)=>a.t-b.t);
}
