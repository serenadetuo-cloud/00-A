const LISTENING_DATA_EN = {
  1: {
    phrases: [
      { jp: "What is the intended duration of your stay?", cn: "您打算停留多久？" },
      { jp: "I'm here for a mix of business and a short vacation.", cn: "我是来出差和短途度假的。" },
      { jp: "Do I need to fill out a customs declaration form?", cn: "我需要填海关申报单吗？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "What is the intended duration of your stay?", question: "What is the ___ duration of your stay?", answer: "intended", options: ["intended", "first", "total"] },
      { type: "listen-choose", audio: "I'm here for a mix of business and a short vacation.", question: "I'm here for a ___ of business and vacation.", answer: "mix", options: ["mix", "way", "trip"] }
    ]
  },
  2: {
    phrases: [
      { jp: "I was wondering if there are any subway entrances nearby?", cn: "我在想附近是否有地铁入口？" },
      { jp: "Traffic is quite heavy during peak hours.", cn: "高峰时段交通相当拥堵。" },
      { jp: "Where is the designated rideshare pickup zone?", cn: "指定的共享用车上车点在哪？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Where is the designated rideshare pickup zone?", question: "Where is the ___ rideshare pickup zone?", answer: "designated", options: ["designated", "free", "first"] }
    ]
  },
  3: {
    phrases: [
      { jp: "Actually, I'm allergic to dairy.", cn: "实际上，我对乳制品过敏。" },
      { jp: "Could we potentially be seated in a quieter area?", cn: "我们能不能坐在安静点的区域？" },
      { jp: "What are your chef's recommendations for today?", cn: "主厨今天的推荐是什么？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Actually, I'm allergic to dairy.", question: "I'm ___ to dairy.", answer: "allergic", options: ["allergic", "open", "used"] }
    ]
  },
  4: {
    phrases: [
      { jp: "Is the historical district within walking distance from here?", cn: "历史区从这里步行能到吗？" },
      { jp: "Is it worth checking out the local market on the way?", cn: "路上的当地市场值得一看吗？" },
      { jp: "Turn left at the next intersection.", cn: "在下一个十字路口左转。" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Is the historical district within walking distance from here?", question: "Is it within walking ___ from here?", answer: "distance", options: ["distance", "time", "area"] }
    ]
  },
  5: {
    phrases: [
      { jp: "By any chance, do you have any quiet rooms available on a higher floor?", cn: "碰巧你们高层有安静点的房间吗？" },
      { jp: "Is there a complimentary shuttle to the airport?", cn: "有去机场的免费接送车吗？" },
      { jp: "We'll need a credit card for the security deposit.", cn: "我们需要一张信用卡作为安全押金。" }
    ],
    quiz: [
      { type: "listen-choose", audio: "By any chance, do you have any quiet rooms available on a higher floor?", question: "Do you have any quiet rooms on a ___ floor?", answer: "higher", options: ["higher", "lower", "single"] }
    ]
  },
  6: {
    phrases: [
      { jp: "The thermostat seems to be malfunctioning.", cn: "恒温器似乎坏了。" },
      { jp: "Could you send some extra toiletries up to my room?", cn: "能送些额外的洗漱用品到我房间吗？" },
      { jp: "I'll put the 'Do not disturb' sign on the door.", cn: "我会把“请勿打扰”的牌子挂门口。" }
    ],
    quiz: [
      { type: "listen-choose", audio: "The thermostat seems to be malfunctioning.", question: "The thermostat is ___.", answer: "malfunctioning", options: ["malfunctioning", "cold", "open"] }
    ]
  },
  7: {
    phrases: [
      { jp: "I was wondering what your return policy is?", cn: "我在想你们的退货政策是什么？" },
      { jp: "Are international tourists eligible for a tax refund?", cn: "国际游客可以退税吗？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "I was wondering what your return policy is?", question: "Are tourists ___ for a tax refund?", answer: "eligible", options: ["eligible", "ready", "calling"] }
    ]
  },
  8: {
    phrases: [
      { jp: "Could I have the oat milk latte on the side?", cn: "能不能把燕麦拿铁和奶分开放？" },
      { jp: "Our muffins just came out of the oven.", cn: "我们的玛芬刚出炉。" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Could I have the oat milk latte on the side?", question: "Could I have the syrup on the ___?", answer: "side", options: ["side", "top", "back"] }
    ]
  },
  9: {
    phrases: [
      { jp: "I've been experiencing a persistent cough for a few days.", cn: "我已经持续咳嗽好几天了。" },
      { jp: "Are you allergic to any specific antibiotics?", cn: "你对特定的抗生素过敏吗？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "I've been experiencing a persistent cough for a few days.", question: "I've been experiencing a ___ cough.", answer: "persistent", options: ["persistent", "small", "rare"] }
    ]
  },
  10: {
    phrases: [
      { jp: "Would it be possible to get smaller bills, like tens and twenties?", cn: "能不能换成小面额的，比如 10 块和 20 块？" },
      { jp: "Could you clarify the transaction fee for this service?", cn: "您能说清这项服务的交易费是多少吗？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Could you clarify the transaction fee for this service?", question: "Would it be possible to ___ the fee?", answer: "waive", options: ["waive", "pay", "see"] }
    ]
  },
  11: {
    phrases: [
      { jp: "Is the tour included in the admission price?", cn: "导览包含在门票里吗？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Is the tour included in the admission price?", question: "Is the tour ___ for ticket holders?", answer: "complimentary", options: ["complimentary", "expensive", "closed"] }
    ]
  },
  12: {
    phrases: [
      { jp: "Is it safe to hike the west trail today?", cn: "今天走西边步道安全吗？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Always pay attention to the bear warning signs.", question: "Always pay attention to the bear ___ signs.", answer: "warning", options: ["warning", "free", "welcome"] }
    ]
  },
  13: {
    phrases: [
      { jp: "I'd like two tickets for the IMAX show at 8 PM.", cn: "我要两张 8 点 IMAX 场的票。" }
    ],
    quiz: [
      { type: "listen-choose", audio: "What's the seating layout like?", question: "What is the seating ___ like?", answer: "layout", options: ["layout", "color", "price"] }
    ]
  },
  14: {
    phrases: [
      { jp: "Could I get insurance coverage for these fragile items?", cn: "我能给这些易碎品买保险吗？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "How long does it typically take to reach there?", question: "How long does it ___ take to reach there?", answer: "typically", options: ["typically", "never", "only"] }
    ]
  },
  15: {
    phrases: [
      { jp: "I feel more comfortable navigating the city now.", cn: "我现在对穿梭于城市感到很自在了。" }
    ],
    quiz: [
      { type: "listen-choose", audio: "I'm getting there.", question: "I'm ___ there.", answer: "getting", options: ["getting", "going", "seeing"] }
    ]
  },
  16: {
    phrases: [
      { jp: "What would the total cost come to for three days?", cn: "租三天总费要多少？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "What would the total cost come to for three days?", question: "What would the total cost ___ to?", answer: "come", options: ["come", "be", "go"] }
    ]
  },
  17: {
    phrases: [
      { jp: "Could you possibly help me troubleshoot the settings?", cn: "您能不能帮我排查一下设置？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Could you possibly help me troubleshoot the settings?", question: "I'm having trouble with my data ___.", answer: "connection", options: ["connection", "screen", "power"] }
    ]
  },
  18: {
    phrases: [
      { jp: "What was the keynote speech like from your perspective?", cn: "从你的角度看，主题演讲怎么样？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "It was quite insightful.", question: "It was quite ___.", answer: "insightful", options: ["insightful", "boring", "short"] }
    ]
  },
  19: {
    phrases: [
      { jp: "I was wondering if this scarf contains any synthetic materials?", cn: "我想问这条围巾包含合成材料吗？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Each purchase supports our local artisan community.", question: "Each purchase supports our local ___ community.", answer: "artisan", options: ["artisan", "car", "city"] }
    ]
  },
  20: {
    phrases: [
      { jp: "Would you mind checking if they are suitable for dry cleaning?", cn: "你介意检查下这是否适合干洗吗？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Please handle this silk dress with care.", question: "Please handle this silk dress with ___.", answer: "care", options: ["care", "hand", "water"] }
    ]
  },
  21: {
    phrases: [
      { jp: "Looking back, I realize that my communication has improved tremendously.", cn: "回想起，我意识到我的沟通能力有了巨大提升。" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Your fluency is quite evident now.", question: "Your ___ is quite evident now.", answer: "fluency", options: ["fluency", "name", "job"] }
    ]
  },
  22: {
    phrases: [
      { jp: "What does the temporary membership include exactly?", cn: "临时会员具体包含什么？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Make sure to wipe down the equipment after use.", question: "Make sure to ___ down the equipment.", answer: "wipe", options: ["wipe", "sit", "see"] }
    ]
  },
  23: {
    phrases: [
      { jp: "I was hoping for something sophisticated yet easy to manage.", cn: "我希望能有一种精致但容易打理的造型。" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Maybe some layers to add dimension?", question: "Maybe some layers to add ___?", answer: "dimension", options: ["dimension", "color", "long"] }
    ]
  },
  24: {
    phrases: [
      { jp: "Under what conditions is it safe to swim in this area?", cn: "在什么条件下在这里游泳才安全？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "It's better to wait until the tide recedes.", question: "It's better to wait until the tide ___.", answer: "recedes", options: ["recedes", "comes", "goes"] }
    ]
  },
  25: {
    phrases: [
      { jp: "Is it permitted to take photos without flash in this gallery?", cn: "这画廊许不许不用闪光灯拍照？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Flash photography is strictly prohibited in this wing.", question: "Flash photography is strictly ___.", answer: "prohibited", options: ["prohibited", "allowed", "easy"] }
    ]
  },
  26: {
    phrases: [
      { jp: "I was wondering how long the reporting process would take?", cn: "我在想报案流程要多久？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Did you notice anyone suspicious nearby?", question: "Did you notice anyone ___ nearby?", answer: "suspicious", options: ["suspicious", "good", "kind"] }
    ]
  },
  27: {
    phrases: [
      { jp: "Fulfillment often comes from these small shifts in how we see the world.", cn: "成就感常来自我们看世界的细微转变。" }
    ],
    quiz: [
      { type: "listen-choose", audio: "Travel has shifted my perspective on many things.", question: "Travel has shifted my ___ on many things.", answer: "perspective", options: ["perspective", "city", "job"] }
    ]
  },
  28: {
    phrases: [
      { jp: "What do you consider your most significant contribution?", cn: "你认为你最显著的贡献是什么？" }
    ],
    quiz: [
      { type: "listen-choose", audio: "I led a cross-functional team.", question: "I led a ___ team.", answer: "cross-functional", options: ["cross-functional", "small", "new"] }
    ]
  },
  29: {
    phrases: [
      { jp: "I have eventually reached a point where I can speak without fear.", cn: "我终于达到了可以毫无畏惧说话的程度。" }
    ],
    quiz: [
      { type: "listen-choose", audio: "I have eventually reached a point.", question: "I have ___ reached a point.", answer: "eventually", options: ["eventually", "first", "not"] }
    ]
  },
  30: {
    phrases: [
      { jp: "I cannot express how grateful I am for your guidance.", cn: "我无法表达我对你的指导是多么感激。" }
    ],
    quiz: [
      { type: "listen-choose", audio: "It's time to bid farewell to this amazing city.", question: "It's time to bid ___ to this amazing city.", answer: "farewell", options: ["farewell", "hello", "good"] }
    ]
  }
};
