"use strict";
// 基础种不抢专家怪名额，不提早放出弹幕和冲锋
// ID、名称、血量、移速、半径、行动记录
const NATIVE_STARTERS = [
  ["v18_hermit","珊瑚寄居蟹",14,60,14,"隔一会儿换边横着爬，贴近了才会直冲你来"],
  ["v18_magma","炉心火蜥",15,51,15,"平时慢吞吞，挨打掉到半血以下就会加速追人"],
  ["v18_fox","冰尾狐",12,61,13,"爱踩着弧线兜侧面，靠近了才收弯"],
  ["v18_chip","短路芯片",13,60,14,"走一段就重新锁方向，横着挪两步能骗它走歪"],
  ["v18_cap","红帽菇",14,56,14,"走三步歇一步，等它停下来再从旁边绕"],
  ["v18_helm","空心盔",16,48,15,"隔远了走得慢，靠近后会加快脚步堵路"],
  ["v18_planet","迷你土星",13,63,14,"靠到你身边就开始绕圈，绕着绕着越贴越近"],
  ["v18_lizard","沙巾蜥",13,58,14,"爱跟着你跑，追得越久脚步越快"],
  ["v18_panda","竹笋团子",15,60,15,"走两步就会换个角度切进来，别沿直线往回跑"],
  ["v18_clown","弹簧小丑",14,54,14,"一蹦一停，盯着它收脚的空当穿过去"],
  ["v18_cloud","闷雷云",13,59,14,"一边飘一边追，受伤后会向另一侧拐弯"],
  ["v18_scarab","砂金圣甲虫",16,53,15,"远处奔着你来，近身沿斜线卡位"]
];
for (const [id,name,hp,speed,r,note] of NATIVE_STARTERS) {
  _t[id]={name,hp,speed,r,damage:5,value:1,move:"nativePursuit",minDanger:0,
    art:id,spriteFace:1,archive:{wave:1,art:id,note}};
}

// 每种常驻怪只属于一个生态，四种老面孔跨区出现
// 同区各图各有一只偏重刷出的招牌怪，仍受首波、危险门槛和同屏上限约束
const LOCAL_PACKS = {
  深海:[["v18_hermit"],["shell","lancer","v9_fan","v9_nest","v12_geyser","v9_rush"]],
  熔岩:[["v18_magma"],["howitzer","cinder","v9_mortar","v9_bulwark"]],
  霜雪:[["v18_fox"],["rime","v12_glacier","v12_mirror","v9_burst"]],
  算力:[["v18_chip"],["sniper","ray","v9_scope","v9_rotor","v12_gate"]],
  菌沼:[["v18_cap"],["brood","v12_meteor","v12_brood","v12_mine"]],
  古堡:[["v18_helm"],["guard","v12_priest","v12_bell","v12_shade"]],
  星域:[["v18_planet"],["warden","v12_spiral","v12_wisp","shade"]],
  荒漠:[["v18_lizard","v18_scarab"],["v12_fang","v12_saw","v12_pincer"]],
  竹山:[["v18_panda"],["bloom","v12_ward","v12_archer","v9_blink"]],
  游乐场:[["v18_clown"],["v12_skate","v12_orb","sting"]],
  云端:[["v18_cloud"],["swift","v12_storm","v9_coral"]]
};
const LOCAL_FAVORITES = {
  mist:"shell",reef:"v9_fan",trench:"v9_rush",kelp:"v9_nest",
  lava:"cinder",geyser:"v9_mortar",foundry:"v9_bulwark",
  glacier:"v12_glacier",blizzard:"rime",
  server:"v9_scope",cache:"sniper",firewall:"v12_gate",matrix:"v9_rotor",relay:"ray",
  spores:"v12_brood",mire:"v12_meteor",
  order:"v12_shade",library:"v12_priest",keep:"guard",chapel:"v12_bell",
  observatory:"warden",orbit:"v12_spiral",nebula:"v12_wisp",
  dunes:"v12_fang",scrapyard:"v12_saw",bamboo:"v12_archer",terrace:"v12_ward",
  carnival:"v12_skate",clockwork:"v12_orb",skyway:"swift"
};
const WANDERING_FOES=["crawler","block","bomb","slime"];
const ECOLOGY_BY_MAP = new Map(maps.map(({id,group:name})=>{
  const [basic,pool]=LOCAL_PACKS[name], favorite=LOCAL_FAVORITES[id];
  const specialists=[favorite,...pool.filter(k=>k!==favorite)].map(k=>{
    const [first,weight,cap]=FOE_DEBUT.get(k);
    return {id:k,first,cap,min:_t[k].minDanger||0,weight:weight*(k===favorite?1.65:1)};
  });
  const native=basic.concat(specialists.map(d=>d.id));
  return [id,{name,basic,native,common:WANDERING_FOES,specialists}];
}));
function ecologyForMap(id) {return ECOLOGY_BY_MAP.get(id);}
function ecologyForEnemy(id) {
  const native=[],common=[];
  for (const [name,[basic,specialists]] of Object.entries(LOCAL_PACKS)) {
    if (basic.includes(id)||specialists.includes(id)) native.push(name);
    if (WANDERING_FOES.includes(id)) common.push(name);
  }
  const special=id==="mini"?"分裂或召唤时出场":_t[id].elite||_t[id].boss?"看波次登场，不挑地图":"";
  return {native,common,special};
}
