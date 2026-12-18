"use strict";
// 普通战斗台词、首领对白、成绩评价与台词冷却。角色台词在 heroes.js。
const j = {
    meta: { title: "Token 大作战 v20.6" },
    battleQuotes: {
      start: ["开工抢币！", "往哪边冲？", "先热个身"],
      medkit: ["回口大血！", "救命稻草", "瞬间活过来了"],
      graze: ["好险好险！", "擦边躲过", "差一毫米！"],
      lowHp: ["救命快找血包", "先溜为敬", "再挨一下就寄了"],
      ult: ["闪开闪开！", "往这边突！", "冲鸭！"],
      bossAppear: ["大家伙进场了", "先看它出啥招", "留好冲刺别贪刀"],
      tokenRich: ["满地 Token 捡不完啦！", "兜里快塞爆了", "别漏了那枚！"],
    },
    bossLines: {
      appear: ["429 警告，别插队", "预约排队了吗？", "今日额度已发完"],
      enrage: ["强制限流关门！", "并发太高要宕机了！", "还敢贴脸薅？"],
      defeat: [
        "行吧，放行放行",
        "服务器重启中……",
        "算你狠，额度归你了",
      ],
    },
    rankTiers: [
      {
        id: "tier_1",
        minTokens: 0,
        title: "Token 乞丐",
        comment: "先把脚边那枚捡起来吧，下把一定起飞",
        emotion: "cry",
      },
      {
        id: "tier_2",
        minTokens: 120,
        title: "刚够温饱",
        comment: "总算攒了点本钱，进商店不用光逛不买了",
        emotion: "panic",
      },
      {
        id: "tier_3",
        minTokens: 550,
        title: "商店熟客",
        comment: "老板看你来了，好货都偷偷留柜台底下",
        emotion: "normal",
      },
      {
        id: "tier_4",
        minTokens: 1550,
        title: "扫货大户",
        comment: "整排货架快被你搬空啦！",
        emotion: "happy",
      },
      {
        id: "tier_5",
        minTokens: 3300,
        title: "今日包场",
        comment: "老板连夜去借第二台点钞机了",
        emotion: "happy",
      },
    ],
  },
  je = { graze: 10, lowHp: 9, tokenRich: 9, ult: 8, medkit: 9, verdict: 14 },
  nt = new Set(["bossAppear", "ult", "lowHp"]);
