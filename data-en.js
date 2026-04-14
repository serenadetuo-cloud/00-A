const LESSONS_EN = [
  // Day 1
  {
    day: 1,
    title: "Navigating Customs & Immigration",
    titleShort: "Immigration",
    subtitle: "Handling entry procedures with confidence",
    scene: "Airport Immigration Desk",
    vocabulary: [
      { japanese: "Customs Declaration", reading: "cus-toms dec-la-ra-tion", chinese: "海关申报", example: "Do I need to fill out a customs declaration form?" },
      { japanese: "Baggage Claim", reading: "bag-gage claim", chinese: "行李提取处", example: "Which carousel is for flight AA123?" },
      { japanese: "Duration of stay", reading: "du-ra-tion of stay", chinese: "停留时长", example: "What is the intended duration of your stay?" },
      { japanese: "Business or Leisure", reading: "bus-i-ness or lei-sure", chinese: "商务还是休闲", example: "Are you here for business or leisure?" }
    ],
    grammar: [{ pattern: "I'll be staying for [Time] in [Place].", meaning: "我将在[地方]停留[多长时间]。", explanation: "描述停留计划的正式表达方式。", examples: [{ jp: "I'll be staying for two weeks in Los Angeles.", cn: "我将在洛杉矶停留两周。" }] }],
    dialogueScene: "At the Immigration Counter",
    dialogue: [
      { speaker: "Officer", jp: "Good afternoon. May I see your passport and declaration form, please?", cn: "下午好。请出示您的护照和申报单。" },
      { speaker: "You", jp: "Certainly. Here you are.", cn: "当然。给你。" },
      { speaker: "Officer", jp: "What is the purpose of your visit to the United States?", cn: "您访问美国的目的是什么？" },
      { speaker: "You", jp: "I'm here for a mix of business and a short vacation.", cn: "我是来出差加短途度假的。" }
    ],
    breakdown: [{ sentence: "I'm here for a mix of...", parts: [{ word: "a mix of", explain: "描述多种目的结合的自然表达。" }] }],
    practice: [{ type: "translate", question: "用英语说「我将在波士顿停留五天」", answer: "I'll be staying for five days in Boston." }],
    culture: "入境时如实回答即可，避免开不必要的玩笑。如果是商务出差，最好能提供邀请函或会议记录。",
    drama: { title: "The Terminal", info: "Film (Drama/Comedy)", note: "Observing the complexities of airport immigration and customs procedures.", searchKeyword: "The Terminal airport customs scene" }
  },
  // Day 2
  {
    day: 2,
    title: "Efficient Commuting & Ridesharing",
    titleShort: "Commuting",
    subtitle: "Mastering apps and public transport",
    scene: "Airport Pickup Zone",
    vocabulary: [
      { japanese: "Rideshare", reading: "ride-share", chinese: "共享租车 (Uber/Lyft)", example: "Where is the designated rideshare pickup zone?" },
      { japanese: "Peak hours", reading: "peak hours", chinese: "高峰时段", example: "Traffic is quite heavy during peak hours." },
      { japanese: "Public transit", reading: "pub-lic tran-sit", chinese: "公共交通", example: "The city has an extensive public transit network." },
      { japanese: "Estimated arrival", reading: "es-ti-ma-ted ar-ri-val", chinese: "预计到达时间", example: "What's the estimated arrival time at the hotel?" }
    ],
    grammar: [{ pattern: "I was wondering if there are any [Noun] nearby?", meaning: "我在想附近是否有[某物]？", explanation: "比 'Where is' 更有礼貌的询问方式。", examples: [{ jp: "I was wondering if there are any subway entrances nearby?", cn: "我在想附近是否有地铁入口？" }] }],
    dialogueScene: "Finding a ride to the city",
    dialogue: [
      { speaker: "You", jp: "Excuse me, I'm trying to locate the Uber pickup point. I was wondering if it's nearby?", cn: "打扰一下，我在找 Uber 的上车点。我想知道是不是就在附近？" },
      { speaker: "Staff", jp: "Actually, you need to head to the second level. Just follow the 'Rideshare' signs.", cn: "实际上，您需要去二楼。跟着 'Rideshare' 指示牌走就行。" },
      { speaker: "You", jp: "Got it. Is it typically crowded at this hour?", cn: "明白了。这个点通常会很挤吗？" },
      { speaker: "Staff", jp: "Since it's peak hours, you might have to wait a bit longer than usual.", cn: "因为是高峰时间，您可能需要比平时等得久一点。" }
    ],
    breakdown: [{ sentence: "locate", parts: [{ word: "locate", explain: "相比 'find' 更正式，意为“定位/寻找位置”。" }] }],
    practice: [{ type: "translate", question: "用英语问「我在想附近是否有公交站？」", answer: "I was wondering if there are any bus stops nearby?" }],
    culture: "在美国大城市，使用 Uber 或 Lyft 非常普遍，通常比传统出租车便宜且方便，但要确认上车点。",
    drama: { title: "Succession", info: "TV Series (Drama)", note: "Witnessing high-stakes commuting and professional interactions in a corporate setting.", searchKeyword: "Succession corporate car service scenes" }
  },
  // Day 3
  {
    day: 3,
    title: "Fine Dining & Culinary Etiquette",
    titleShort: "Dining",
    subtitle: "Ordering with dietary precision",
    scene: "Upscale Bistro",
    vocabulary: [
      { japanese: "Recommendation", reading: "rec-om-men-da-shun", chinese: "推荐", example: "What are your chef's recommendations for today?" },
      { japanese: "Dietary restrictions", reading: "di-e-ta-ry res-tric-tion", chinese: "禁忌/过敏", example: "Do you have any options for guests with dietary restrictions?" },
      { japanese: "Beverage", reading: "bev-er-age", chinese: "饮料/酒水", example: "May I see the beverage menu, please?" },
      { japanese: "Complimentary", reading: "com-pli-men-ta-ry", chinese: "免费赠送的", example: "The bread is complimentary." }
    ],
    grammar: [{ pattern: "Could we potentially have [Something]?", meaning: "我们能不能要个[某物]？", explanation: "用于非常委婉地提出额外请求。", examples: [{ jp: "Could we potentially have a table by the window?", cn: "我们能不能要一个靠窗的位子？" }] }],
    dialogueScene: "At a restaurant",
    dialogue: [
      { speaker: "Host", jp: "Good evening. Do you have a reservation under a specific name?", cn: "晚上好。您有以特定姓名进行的预订吗？" },
      { speaker: "You", jp: "Yes, it's under 'Wang'. Also, could we potentially be seated in a quieter area?", cn: "有的，姓王。另外，我们能不能坐到稍微安静一点的区域？" },
      { speaker: "Server", jp: "Certainly. I'll show you to your table. Would you like to start with some beverages?", cn: "当然可以。我带您去位子上。您想先点一些酒水吗？" },
      { speaker: "You", jp: "Actually, I'm allergic to dairy. Could you point out which dishes are suitable for me?", cn: "实际上，我对乳制品过敏。您能指点一下哪些菜适合我吗？" }
    ],
    breakdown: [{ sentence: "be seated", parts: [{ word: "be seated", explain: "入座的正式表达。" }] }],
    practice: [{ type: "translate", question: "用英语说「我对花生过敏」", answer: "I am allergic to peanuts." }],
    culture: "在高档餐厅，过敏史最好提前告知。小费 (Gratuity) 通常不包含在账单中，需支付 18%-22%。",
    drama: { title: "The Bear", info: "TV Series (Drama)", note: "Understanding the intense vocabulary and atmosphere of high-pressure culinary environments.", searchKeyword: "The Bear restaurant service scenes" }
  },
  // Day 4
  {
    day: 4,
    title: "Inquiring about Directions in Detail",
    titleShort: "Exploration",
    subtitle: "Complex directions and landmarks",
    scene: "Visitor Information Center",
    vocabulary: [
      { japanese: "Landmark", reading: "land-mark", chinese: "地标", example: "The museum is a major landmark in this district." },
      { japanese: "Intersection", reading: "in-ter-sec-tion", chinese: "交叉口", example: "Turn left at the next intersection." },
      { japanese: "Adjacent to", reading: "ad-ja-cent to", chinese: "相邻", example: "The library is adjacent to the park." },
      { japanese: "Within walking distance", reading: "with-in walk-ing dis-tance", chinese: "步行可达", example: "Most attractions are within walking distance." }
    ],
    grammar: [{ pattern: "Is it worth [V-ing]?", meaning: "值得[做某事]吗？", explanation: "询问建议或性价比。", examples: [{ jp: "Is it worth visiting the clock tower?", cn: "钟楼值得去参观吗？" }] }],
    dialogueScene: "Planning an afternoon walk",
    dialogue: [
      { speaker: "You", jp: "Excuse me, I'm trying to reach the historical district. Is it within walking distance from here?", cn: "打扰一下，我想去历史区。从这里步行能到吗？" },
      { speaker: "Staff", jp: "It's about a 20-minute walk. Head straight until you reach the main intersection, then turn adjacent to the cathedral.", cn: "大概走 20 分钟。一直走直到大十字路口，然后在大教堂旁边转弯。" },
      { speaker: "You", jp: "I see. Is it worth checking out the local market on the way?", cn: "懂了。路上的当地市场值得一看吗？" },
      { speaker: "Staff", jp: "Definitely! It's quite vibrant and popular with locals.", cn: "绝对值得！那里非常有活力，而且很受当地人欢迎。" }
    ],
    breakdown: [{ sentence: "vibrant", parts: [{ word: "vibrant", explain: "形容地方非常有活力、生机盎然。" }] }],
    practice: [{ type: "translate", question: "用英语问「这里步行能到博物馆吗？」", answer: "Is the museum within walking distance from here?" }],
    culture: "美国人指路时常使用 'blocks' (街区) 或具体的 'landmarks'。如果远，他们会建议你坐公交或打车。",
    drama: { title: "Inception", info: "Film (Sci-Fi)", note: "Exploring complex city layouts and how to describe unique landmarks.", searchKeyword: "Inception city bending scene" }
  },
  // Day 5
  {
    day: 5,
    title: "Professional Hotel Check-in",
    titleShort: "Accommodation",
    subtitle: "Upgrades and specific room requests",
    scene: "Hotel Front Desk",
    vocabulary: [
      { japanese: "Confirmation number", reading: "con-fir-ma-tion num-ber", chinese: "确认号", example: "Could you provide your confirmation number?" },
      { japanese: "Upgrade", reading: "up-grade", chinese: "升房/升级", example: "I was wondering if any room upgrades are currently available?" },
      { japanese: "Deposit", reading: "de-pos-it", chinese: "押金", example: "We'll need a credit card for the security deposit." },
      { japanese: "Check-out policy", reading: "check-out pol-i-cy", chinese: "退房政策", example: "What is your policy on late check-out?" }
    ],
    grammar: [{ pattern: "By any chance, do you have any [Noun] available?", meaning: "碰巧你们有[某物]可用吗？", explanation: "一种非常客气、不抱太大希望但尝试性的询问方式。", examples: [{ jp: "By any chance, do you have any king-size rooms available?", cn: "碰巧你们有大床房可用吗？" }] }],
    dialogueScene: "Checking in at a hotel",
    dialogue: [
      { speaker: "Staff", jp: "Welcome. How can I assist you with your check-in today?", cn: "欢迎。今天我能如何协助您办理入住？" },
      { speaker: "You", jp: "I have a reservation under the name Wang. By any chance, do you have any quiet rooms available on a higher floor?", cn: "我有姓王的预订。碰巧你们高层有安静点的房间吗？" },
      { speaker: "Staff", jp: "Let me check... Yes, we can accommodate that. I'll just need your passport and a card for the deposit.", cn: "我查一下... 有的，我们可以安排。我只需要您的护照和一张付押金的卡。" },
      { speaker: "You", jp: "Excellent. Also, is there a complimentary shuttle to the airport tomorrow?", cn: "太棒了。另外，明天有去机场的免费接送车吗？" }
    ],
    breakdown: [{ sentence: "accommodate", parts: [{ word: "accommodate", explain: "本意为容纳，在酒店语境下常指“满足需求/安排”。" }] }],
    practice: [{ type: "translate", question: "用英语问「你们有高层房间吗？」", answer: "Do you have any rooms on a higher floor?" }],
    culture: "在高档酒店，办理入住时可以礼貌询问是否有 'complimentary upgrade'，有时会有惊喜。",
    drama: { title: "Succession", info: "TV Series (Drama)", note: "Observing high-end hospitality and professional check-in procedures.", searchKeyword: "Hotel check in scenes business" }
  },
  // Day 6
  {
    day: 6,
    title: "Housekeeping & Facility Requests",
    titleShort: "Housekeeping",
    subtitle: "Resolving issues and extra items",
    scene: "Hotel Room Intercom",
    vocabulary: [
      { japanese: "Housekeeping", reading: "house-keep-ing", chinese: "客房服务", example: "Housekeeping will be there in ten minutes." },
      { japanese: "Malfunctioning", reading: "mal-func-tion-ing", chinese: "出故障", example: "The thermostat seems to be malfunctioning." },
      { japanese: "Toiletries", reading: "toi-let-ries", chinese: "洗漱用品", example: "Could you send up some extra toiletries?" },
      { japanese: "Do not disturb", reading: "do not dis-turb", chinese: "请勿打扰", example: "I'll put the 'Do not disturb' sign on the door." }
    ],
    grammar: [{ pattern: "I'm calling to report an issue with [Something].", meaning: "我打电话是想报告[某物]出了问题。", explanation: "正式地向酒店前台报告故障。", examples: [{ jp: "I'm calling to report an issue with the air conditioning.", cn: "我打电话是想报告空调出了问题。" }] }],
    dialogueScene: "Reporting a room issue",
    dialogue: [
      { speaker: "You", jp: "Hello, front desk? I'm calling to report an issue with the shower. It seems to be malfunctioning.", cn: "你好，前台吗？我打电话是想报告浴室出了点问题。好像坏了。" },
      { speaker: "Staff", jp: "I apologize for the inconvenience. Is it a leak or a lack of hot water?", cn: "抱歉给您带来不便。是漏水还是没热水？" },
      { speaker: "You", jp: "There's no hot water at all. Could you send someone to take a look immediately?", cn: "一点热水都没有。能立刻派人来看看吗？" },
      { speaker: "Staff", jp: "Certainly. Maintenance will be at your door shortly.", cn: "当然。维修人员很快就会到您门口。" }
    ],
    breakdown: [{ sentence: "inconvenience", parts: [{ word: "inconvenience", explain: "不便之处。道歉时的常用正式词汇。" }] }],
    practice: [{ type: "translate", question: "用英语说「空调坏了」", answer: "The air conditioning is malfunctioning." }],
    culture: "在美国，如果维修人员进屋修理，即使只有几分钟，礼貌上也可以给 2-5 美元小费。",
    drama: { title: "Room 104", info: "TV Series (Anthology)", note: "Learning how to communicate maintenance issues and room service requests.", searchKeyword: "Hotel room service dialogue" }
  },
  // Day 7
  {
    day: 7,
    title: "Premium Shopping Experience",
    titleShort: "Shopping",
    subtitle: "Inquiring about brands and tax refunds",
    scene: "Luxury Boutique",
    vocabulary: [
      { japanese: "Exclusive", reading: "ex-clu-sive", chinese: "专有的/独家的", example: "Is this collection exclusive to this store?" },
      { japanese: "Boutique", reading: "bou-tique", chinese: "精品店", example: "There's a lovely boutique just around the corner." },
      { japanese: "Tax refund", reading: "tax re-fund", chinese: "退税", example: "Are international tourists eligible for a tax refund?" },
      { japanese: "Alteration", reading: "al-ter-a-shun", chinese: "修改/改衣", example: "Do you offer complimentary alterations for these pants?" }
    ],
    grammar: [{ pattern: "I was wondering what your [Policy] is regarding [Topic]?", meaning: "我在想你们关于[话题]的[政策]是什么？", explanation: "询问正式条例（如退换货）。", examples: [{ jp: "I was wondering what your policy is regarding international returns?", cn: "我在想你们关于国际退货的政策是什么？" }] }],
    dialogueScene: "Shopping in NYC",
    dialogue: [
      { speaker: "Staff", jp: "Good afternoon. Are you looking for anything in particular today?", cn: "下午好。您今天在特地找什么东西吗？" },
      { speaker: "You", jp: "Actually, I'm looking for a classic blazer. I was wondering what your return policy is if it doesn't fit quite right?", cn: "实际上，我在找一件经典西装。我在想如果穿着不太合身，你们的退货政策是什么？" },
      { speaker: "Staff", jp: "We have a 30-day return window with the original receipt. Also, we provide alterations if needed.", cn: "凭原收据有 30 天的回旋期。另外，如果需要，我们也提供修改服务。" },
      { speaker: "You", jp: "That sounds reasonable. I'll take this one, then.", cn: "听起来很合理。那我要这件了。" }
    ],
    breakdown: [{ sentence: "fits quite right", parts: [{ word: "quite right", explain: "“并不是很合适”的委婉说法。" }] }],
    practice: [{ type: "translate", question: "用英语问「退税政策是什么？」", answer: "What is your tax refund policy?" }],
    culture: "美国大多数州的消费税是离柜结算的，标价不含税。部分大商场为游客提供 'Tax-free' 引导。",
    drama: { title: "The Devil Wears Prada", info: "Film (Drama/Comedy)", note: "Refining vocabulary for high-end fashion and shopping etiquette.", searchKeyword: "Pretty woman shopping scene" }
  },
  // Day 8
  {
    day: 8,
    title: "Specialty Coffee & Workspace",
    titleShort: "Coffee Shop",
    subtitle: "Customizing orders and Wi-Fi access",
    scene: "Independent Coffee Roastery",
    vocabulary: [
      { japanese: "Barista", reading: "ba-ris-ta", chinese: "咖啡师", example: "The barista is preparing a fresh batch." },
      { japanese: "Decaf", reading: "dee-caf", chinese: "脱因咖啡", example: "I'd prefer a decaf latte, if possible." },
      { japanese: "Pastry", reading: "pay-stry", chinese: "糕点", example: "Do you have any vegan pastry options?" },
      { japanese: "Stable connection", reading: "sta-ble con-nec-tion", chinese: "稳定的连接", example: "Does the Wi-Fi offer a stable connection for video calls?" }
    ],
    grammar: [{ pattern: "Could I have [Something] on the side?", meaning: "能不能把[某物]分开放（放在一边）？", explanation: "点餐时常用，如糖液或酱料。", examples: [{ jp: "Could I have the milk on the side?", cn: "能不能把牛奶分开放？" }] }],
    dialogueScene: "Ordering a custom drink",
    dialogue: [
      { speaker: "You", jp: "Morning. I'd like a medium oat milk latte, but could I have the syrup on the side?", cn: "早上好。我要中杯燕麦奶拿铁，能不能把糖浆分开放？" },
      { speaker: "Barista", jp: "Of course. Anything to eat? Our muffins just came out of the oven.", cn: "没问题。要点吃的吗？我们的玛芬刚出炉。" },
      { speaker: "You", jp: "I'll pass for now. By the way, is the Wi-Fi password printed on the receipt?", cn: "先不用了。顺便问下，Wi-Fi 密码印在收据上吗？" },
      { speaker: "Barista", jp: "Yes, it is. And we have a few outlets near the corner table if you need to charge up.", cn: "是的。另外如果您要充电，角落的桌子旁有几个插座。" }
    ],
    breakdown: [{ sentence: "came out of the oven", parts: [{ word: "came out of...", explain: "形容食物非常新鲜、刚出炉的熟语。" }] }],
    practice: [{ type: "translate", question: "用英语说「请把糖分开放」", answer: "Could I have the sugar on the side, please?" }],
    culture: "在独立咖啡店工作或学习很常见，但如果是人流高峰期，礼貌上不要占用大桌子太久。",
    drama: { title: "Gilmore Girls", info: "TV Series (Comedy/Drama)", note: "Engaging in quick-witted coffee shop banter and customization.", searchKeyword: "Gilmore girls coffee talk" }
  },
  // Day 9
  {
    day: 9,
    title: "Seeking Medical Consultation",
    titleShort: "Health",
    subtitle: "Describing symptoms and allergies",
    scene: "Urgent Care Center",
    vocabulary: [
      { japanese: "Consultation", reading: "con-sul-ta-shun", chinese: "咨询/就诊", example: "How much is the initial consultation fee?" },
      { japanese: "Prescription", reading: "pre-scrip-shun", chinese: "处方", example: "You'll need a prescription for this medicine." },
      { japanese: "Inflammation", reading: "in-flam-ma-shun", chinese: "炎症/红肿", example: "There's some minor inflammation in the throat." },
      { japanese: "Over-the-counter", reading: "o-ver-the-coun-ter", chinese: "非处方药 (OTC)", example: "Is this an over-the-counter medication?" }
    ],
    grammar: [{ pattern: "I've been experiencing [Symptom] for [Time].", meaning: "我已经[某种症状][多长时间]了。", explanation: "描述病史的标准句式。", examples: [{ jp: "I've been experiencing a sharp pain for two days.", cn: "我已经剧痛两天了。" }] }],
    dialogueScene: "At the doctor's office",
    dialogue: [
      { speaker: "Doctor", jp: "So, what seems to be the trouble today?", cn: "那么，今天哪里不舒服？" },
      { speaker: "You", jp: "I've been experiencing a persistent cough and a slight fever for the past few days.", cn: "过去这几天我一直持续咳嗽，还有点低烧。" },
      { speaker: "Doctor", jp: "I see. Are you allergic to any specific antibiotics?", cn: "明白了。您对特定的抗生素过敏吗？" },
      { speaker: "You", jp: "None that I'm aware of. Should I take a rest or do I need a prescription?", cn: "据我所知没有。我是该休息还是需要开处方药？" }
    ],
    breakdown: [{ sentence: "persistent", parts: [{ word: "persistent", explain: "持续不断的，常用于描述顽固的症状。" }] }],
    practice: [{ type: "translate", question: "用英语说「我牙疼已有三天了」", answer: "I've been experiencing a toothache for three days." }],
    culture: "美国看病昂贵，如果是小感冒，可以去药房买 'OTC' (非处方) 药。严重的话要去 Urgent Care。",
    drama: { title: "Doctor Who", info: "TV Series (Sci-Fi)", note: "Practicing descriptive language for symptoms and medical history.", searchKeyword: "Symptom description scene" }
  },
  // Day 10
  {
    day: 10,
    title: "Financing & Currency Exchange",
    titleShort: "Banking",
    subtitle: "Handling large transactions and fees",
    scene: "Bank Service Window",
    vocabulary: [
      { japanese: "Exchange rate", reading: "ex-change rate", chinese: "汇率", example: "What's the current exchange rate for USD to RMB?" },
      { japanese: "Transaction fee", reading: "tran-sac-tion fee", chinese: "交易费", example: "Is there an additional transaction fee for overseas cards?" },
      { japanese: "Balance", reading: "bal-ance", chinese: "余额", example: "Can I check my current balance?" },
      { japanese: "Identification", reading: "i-den-ti-fi-ca-shun", chinese: "身份证明", example: "I'll need to see a photo identification, such as a passport." }
    ],
    grammar: [{ pattern: "Would it be possible to [Do something]?", meaning: "能不能[做某事]？", explanation: "比 'Can I' 更加正式且有礼貌。", examples: [{ jp: "Would it be possible to waive the fee?", cn: "能不能免除这笔费用？" }] }],
    dialogueScene: "Handling bank matters",
    dialogue: [
      { speaker: "Teller", jp: "How can I help you today?", cn: "今天我能为您做点什么？" },
      { speaker: "You", jp: "I need to exchange some currency. Would it be possible to get smaller bills, like tens and twenties?", cn: "我要换点零钱。能不能换成小额面值的，比如 10 块和 20 块的？" },
      { speaker: "Teller", jp: "Certainly. Just a moment. I'll need your identification first.", cn: "当然。稍等，我得先看下您的证件。" },
      { speaker: "You", jp: "Here's my passport. Also, could you clarify the transaction fee for this service?", cn: "这是护照。另外，您能说清这项服务的交易费是多少吗？" }
    ],
    breakdown: [{ sentence: "clarify", parts: [{ word: "clarify", explain: "澄清/说明清楚。商务沟通中很常用的词。" }] }],
    practice: [{ type: "translate", question: "用英语问「能不能免除费用？」", answer: "Would it be possible to waive the fee?" }],
    culture: "美国人很少携带大量现金。100 美元的大钞在小商店有时会被拒收，多换点 20 美元的更方便。",
    drama: { title: "The Wolf of Wall Street", info: "Film (Drama)", note: "Observing high-stakes financial transactions and formal banking lingo.", searchKeyword: "Bank transaction scenes" }
  },
  // Day 11
  {
    day: 11,
    title: "Advanced Cultural Exploration",
    titleShort: "Museum",
    subtitle: "Guided tours and souvenir authentications",
    scene: "Modern Art Museum",
    vocabulary: [
      { japanese: "Curator", reading: "cu-ra-tor", chinese: "馆长/策划人", example: "The curator is giving a speech on the new exhibit." },
      { japanese: "Interactive", reading: "in-ter-ac-tive", chinese: "互动式的", example: "The museum features several interactive displays." },
      { japanese: "Souvenir", reading: "sou-ve-nir", chinese: "纪念品", example: "I'm looking for a unique souvenir for my friend." },
      { japanese: "Admission", reading: "ad-mis-sion", chinese: "门票/准入", example: "Is there a discount on the admission fee for students?" }
    ],
    grammar: [{ pattern: "I was wondering if I could [Do something]?", meaning: "我在想我是否能[做某事]？", explanation: "客气地提出请求。", examples: [{ jp: "I was wondering if I could take a photo here?", cn: "我在想我是否能在这里拍张照？" }] }],
    dialogueScene: "Asking about a tour",
    dialogue: [
      { speaker: "You", jp: "Excuse me, I was wondering if I could join the next guided tour?", cn: "打扰一下，我在想我能不能参加下一场导览？" },
      { speaker: "Staff", jp: "Certainly! The next tour starts in ten minutes at the main entrance.", cn: "当然可以！下场导览十分钟后在大门处开始。" },
      { speaker: "You", jp: "Is the tour included in the admission price?", cn: "导览包含在门票里吗？" },
      { speaker: "Staff", jp: "Yes, it's complimentary for all ticket holders.", cn: "是的，对所有持票者都是免费的。" }
    ],
    breakdown: [{ sentence: "ticket holders", parts: [{ word: "ticket holders", explain: "持票者。" }] }],
    practice: [{ type: "translate", question: "用英语问「门票包含在内吗？」", answer: "Is the admission price included?" }],
    culture: "美国的博物馆通常有针对学生的优惠，记得带学生证 (ID card)。",
    drama: { title: "Night at the Museum", searchKeyword: "Museum guide scene" }
  },
  // Day 12
  {
    day: 12,
    title: "Outdoor Adventures & Safety",
    titleShort: "Park",
    subtitle: "Equipment rentals and trail difficulty",
    scene: "National Park Visitor Center",
    vocabulary: [
      { japanese: "Equipment", reading: "e-quip-ment", chinese: "设备/装备", example: "Do you provide hiking equipment for rent?" },
      { japanese: "Warning", reading: "warn-ing", chinese: "警告", example: "Please pay attention to the bear warning signs." },
      { japanese: "Challenging", reading: "chal-leng-ing", chinese: "有挑战性的", example: "This trail is quite challenging for beginners." },
      { japanese: "Wilderness", reading: "wil-der-ness", chinese: "荒野/大自然", example: "Respect the wilderness and leave no trace." }
    ],
    grammar: [{ pattern: "Is it safe to [Do something]?", meaning: "去做[某事]安全吗？", explanation: "询问安全建议。", examples: [{ jp: "Is it safe to hike alone?", cn: "一个人徒步安全吗？" }] }],
    dialogueScene: "Inquiring about a hiking trail",
    dialogue: [
      { speaker: "You", jp: "Hi, is it safe to hike the west trail today?", cn: "你好，今天走西边的步道安全吗？" },
      { speaker: "Ranger", jp: "It's safe, but quite challenging. Make sure you have enough water and follow the markers.", cn: "安全，但相当有挑战性。确保带够水并沿着标记走。" },
      { speaker: "You", jp: "I see. Are there any specific animal warnings I should be aware of?", cn: "懂了。有什么特定的动物警告是我该留意的吗？" },
      { speaker: "Ranger", jp: "There have been sightings of coyotes, so just stay on the designated path.", cn: "有人目击过郊狼，所以请待在指定的路径上。" }
    ],
    breakdown: [{ sentence: "sightings", parts: [{ word: "sightings", explain: "（罕见或野生动物的）目击。" }] }],
    practice: [{ type: "translate", question: "用英语问「一个人走安全吗？」", answer: "Is it safe to go alone?" }],
    culture: "在美国国家公园，一定要遵循 'Leave No Trace' 原则，带走所有垃圾。",
    drama: { title: "Into the Wild", searchKeyword: "Wilderness survival scene" }
  },
  // Day 13
  {
    day: 13,
    title: "Cinematic Entertainment & Subtitles",
    titleShort: "Cinema",
    subtitle: "Booking specific formats (IMAX/3D)",
    scene: "Cinema Ticket Counter",
    vocabulary: [
      { japanese: "Showtime", reading: "show-time", chinese: "场次/放映时间", example: "What's the earliest showtime for the new sci-fi film?" },
      { japanese: "Subtitle", reading: "sub-ti-tle", chinese: "字幕", example: "Does the movie have subtitles in English?" },
      { japanese: "Concession", reading: "con-ces-sion", chinese: "（影院）零食贩卖部", example: "Let's head to the concession stand for popcorn." },
      { japanese: "Sold out", reading: "sold out", chinese: "售罄", example: "I'm sorry, the 7 PM show is sold out." }
    ],
    grammar: [{ pattern: "What is [Something] like?", meaning: "[某物]怎么样？", explanation: "询问对某物的感受或描述。", examples: [{ jp: "What is the sound quality like in IMAX?", cn: "IMAX 的音质怎么样？" }] }],
    dialogueScene: "Buying movie tickets",
    dialogue: [
      { speaker: "You", jp: "Hi, I'd like two tickets for the IMAX show at 8 PM. What's the seating layout like?", cn: "你好，我要两张 8 点 IMAX 场的票。座位布局怎么样？" },
      { speaker: "Staff", jp: "It's quite spacious. Would you like to sit in the middle row for the best view?", cn: "非常宽敞。要选中间一排吗？视野最好。" },
      { speaker: "You", jp: "That sounds good. Does it provide closed captions for the hearing impaired?", cn: "听起来不错。有为听障人士提供的闭路字幕吗？" },
      { speaker: "Staff", jp: "Yes, we have devices available at the front desk.", cn: "有的，我们在前台提供相关设备。" }
    ],
    breakdown: [{ sentence: "spacious", parts: [{ word: "spacious", explain: "宽敞的。" }] }],
    practice: [{ type: "translate", question: "用英语问「电影有字幕吗？」", answer: "Does the movie have subtitles?" }],
    culture: "美国的影院通常会有不同的播放格式，IMAX 是视觉效果最好的选择之一。",
    drama: { title: "Hugo", searchKeyword: "Movie theater scene" }
  },
  // Day 14
  {
    day: 14,
    title: "Logistics & International Shipping",
    titleShort: "Post Office",
    subtitle: "Insurance and tracking procedures",
    scene: "Local Post Office",
    vocabulary: [
      { japanese: "Courier", reading: "cou-ri-er", chinese: "快递员", example: "The courier will pick up the package tomorrow." },
      { japanese: "Tracking number", reading: "track-ing num-ber", chinese: "单号/追踪号", example: "Can I have a tracking number for my package?" },
      { japanese: "Insurance coverage", reading: "in-sur-ance cov-er-age", chinese: "保险范围", example: "What does the insurance coverage include for fragile items?" },
      { japanese: "Fragile", reading: "fra-gile", chinese: "易碎的", example: "Please mark this box as 'fragile'." }
    ],
    grammar: [{ pattern: "How long does it typically take to [Do something]?", meaning: "[做某事]通常需要多长时间？", explanation: "询问预期时长。", examples: [{ jp: "How long does it typically take to ship to China?", cn: "寄往中国通常需要多长时间？" }] }],
    dialogueScene: "Shipping a fragile item",
    dialogue: [
      { speaker: "You", jp: "Hi, I'd like to ship this package to Shanghai. It contains fragile items, so could I get insurance coverage?", cn: "你好，我想把这个包裹寄往上海。里面有易碎品，我能买保险吗？" },
      { speaker: "Staff", jp: "Certainly. We can add insurance for an extra fee. How long does it typically take to reach there?", cn: "当然可以。我们可以额外加保险费。通常寄到那需要多久？" },
      { speaker: "You", jp: "That's what I was wondering. Is there a faster shipping option available?", cn: "我也在想这个。有更快的运送选项吗？" },
      { speaker: "Staff", jp: "Yes, our priority shipping takes about 3-5 business days.", cn: "有的，我们的优先运送大约需要 3-5 个工作日。" }
    ],
    breakdown: [{ sentence: "business days", parts: [{ word: "business days", explain: "工作日。" }] }],
    practice: [{ type: "translate", question: "用英语问「到那通常需要多久？」", answer: "How long does it typically take to get there?" }],
    culture: "在美国使用 USPS, FedEx 或 UPS 寄送国际包裹时，追踪号 (Tracking number) 是非常重要的。",
    drama: { title: "The Postman Always Rings Twice", searchKeyword: "Post office scene" }
  },
  // Day 15
  {
    day: 15,
    title: "Mid-Course Progress Review",
    titleShort: "Review",
    subtitle: "Assessing conversational fluency",
    scene: "Quiet Cafe",
    vocabulary: [
      { japanese: "Fluency", reading: "flu-en-cy", chinese: "流利度", example: "My goal is to achieve fluency in travel English." },
      { japanese: "Progress", reading: "pro-gress", chinese: "进步", example: "I've made some good progress this past two weeks." },
      { japanese: "Confidence", reading: "con-fi-dence", chinese: "信心", example: "Speaking more with locals has boosted my confidence." },
      { japanese: "Identify", reading: "i-den-ti-fy", chinese: "识别/确定", example: "I need to identify my weak points in grammar." }
    ],
    grammar: [{ pattern: "I feel more comfortable [V-ing] now.", meaning: "我现在对[做某事]感到更自在了。", explanation: "描述能力的提高。", examples: [{ jp: "I feel more comfortable ordering food now.", cn: "我现在对点餐感到比较自在了。" }] }],
    dialogueScene: "Discussing progress with a partner",
    dialogue: [
      { speaker: "You", jp: "I feel more comfortable navigating the city now. My vocabulary has improved significantly.", cn: "我现在对穿梭于城市感到很自在了。我的词汇量有了显著提高。" },
      { speaker: "Friend", jp: "That's great to hear! Do you feel confident enough to handle more complex situations?", cn: "太棒了！你有信心处理更复杂的场景吗？" },
      { speaker: "You", jp: "I'm getting there. I still need to work on my listening comprehension, though.", cn: "正在努力。不过我还是需要加强我的听力理解。" },
      { speaker: "Friend", jp: "Let's keep practicing every day. You're doing great!", cn: "让我们每天继续练习。你做得很好！" }
    ],
    breakdown: [{ sentence: "I'm getting there", parts: [{ word: "I'm getting there", explain: "我正在接近目标/快要达到了。" }] }],
    practice: [{ type: "translate", question: "用英语说「我现在感到很自在」", answer: "I feel more comfortable now." }],
    culture: "坚持每天练习和复习是提高语言能力的关键。尝试在真实的场景中使用你学到的表达。",
    drama: { title: "Good Will Hunting", searchKeyword: "Progress scenes" }
  },
  // Day 16
  {
    day: 16,
    title: "Renting a Premium Vehicle",
    titleShort: "Car Rental",
    subtitle: "Insurance options and vehicle features",
    scene: "Luxury Car Rental Agency",
    vocabulary: [
      { japanese: "Transmission", reading: "trans-mis-sion", chinese: "变速器/档位", example: "I'm looking for a car with automatic transmission." },
      { japanese: "Collision damage", reading: "col-li-sion dam-age", chinese: "碰撞损坏", example: "What does the collision damage waiver cover?" },
      { japanese: "Refuel", reading: "re-fu-el", chinese: "加油", example: "Do I need to refuel the car before returning it?" },
      { japanese: "Mileage", reading: "mile-age", chinese: "里程", example: "Is there a limit on the daily mileage?" }
    ],
    grammar: [{ pattern: "What would the total [Cost] come to, including [X]?", meaning: "包含[X]，总[费用]是多少？", explanation: "询问含税或杂费的总价。", examples: [{ jp: "What would the total cost come to, including insurance?", cn: "包含保险，总费用是多少？" }] }],
    dialogueScene: "At the rental counter",
    dialogue: [
      { speaker: "You", jp: "Hi, I'd like to inquire about a mid-size SUV. What would the total cost come to for three days, including insurance?", cn: "你好，我想咨询一下中型 SUV。租三天，加上保险，总共多少钱？" },
      { speaker: "Agent", jp: "It'll be 250 dollars in total. Does the collision damage waiver meet your requirements?", cn: "一共 250 美元。这个碰撞险符合您的要求吗？" },
      { speaker: "You", jp: "Yes, that sounds sufficient. By the way, do I need to refuel it before return?", cn: "是的，听起来足够了。顺便问下，我需要在还车前加满油吗？" },
      { speaker: "Agent", jp: "Yes, otherwise there's a refueling surcharge.", cn: "是的，否则会有额外的加油手续费。" }
    ],
    breakdown: [{ sentence: "sufficient", parts: [{ word: "sufficient", explain: "足够/充足。比 'enough' 更正式。" }] }],
    practice: [{ type: "translate", question: "用英语问「总费用是多少？」", answer: "What would the total cost come to?" }],
    culture: "在美国租车，保险通常分为几种。'CDW' (碰撞险) 是最基本的，建议新手购买。",
    drama: { title: "Ford v Ferrari", note: "Vehicle performance discussion.", searchKeyword: "Ford vs Ferrari garage scene" }
  },
  // Day 17
  {
    day: 17,
    title: "Resolving Technical Issues",
    titleShort: "Tech Help",
    subtitle: "Connectivity and device troubleshooting",
    scene: "Authorized Tech Service Center",
    vocabulary: [
      { japanese: "Compatible", reading: "com-pat-i-ble", chinese: "兼容的", example: "Is this SIM card compatible with my device?" },
      { japanese: "Data roaming", reading: "da-ta roam-ing", chinese: "数据漫游", example: "How can I avoid high data roaming charges?" },
      { japanese: "Troubleshoot", reading: "trou-ble-shoot", chinese: "排查故障", example: "I'm trying to troubleshoot my internet connection." },
      { japanese: "Provider", reading: "pro-vi-der", chinese: "运营商/提供商", example: "Who is the local network provider in this area?" }
    ],
    grammar: [{ pattern: "Could you possibly [Do something]?", meaning: "您能不能帮我[做某事]（非常礼貌）？", explanation: "寻求协助的最礼貌方式之一。", examples: [{ jp: "Could you possibly help me reset the settings?", cn: "您能不能帮我重置设置？" }] }],
    dialogueScene: "At a tech store",
    dialogue: [
      { speaker: "You", jp: "Hi, I'm having trouble with my data connection. Could you possibly help me troubleshoot the settings?", cn: "你好，我的数据连接有问题。你能不能帮我排查一下设置？" },
      { speaker: "Staff", jp: "Of course. Let me see the device. It might be an issue with your roaming settings.", cn: "当然。我看看设备。可能是漫游设置的问题。" },
      { speaker: "You", jp: "I see. Is this local SIM card compatible with an international plan?", cn: "懂了。这张当地 SIM 卡能跟国际套餐兼容吗？" },
      { speaker: "Staff", jp: "Yes, it should work perfectly fine. I'll just need to activate it for you.", cn: "是的，应该没问题。我只需要为您激活它。" }
    ],
    breakdown: [{ sentence: "roaming settings", parts: [{ word: "roaming settings", explain: "漫游设置。" }] }],
    practice: [{ type: "translate", question: "用英语问「你能帮我检查下吗？」", answer: "Could you possibly help me check this?" }],
    culture: "出国前最好确认手机是否已解锁 (Unlocked)。主要的运营商有 Verizon 和 T-Mobile。",
    drama: { title: "Mr. Robot", note: "Computing and tech.", searchKeyword: "Mr Robot tech talk" }
  },
  // Day 18
  {
    day: 18,
    title: "Social Networking & Professional Talk",
    titleShort: "Networking",
    subtitle: "Small talk and career discussions",
    scene: "Professional Networking Mixer",
    vocabulary: [
      { japanese: "Experience", reading: "ex-pe-ri-ence", chinese: "经验/阅历", example: "I have several years of experience in the tech industry." },
      { japanese: "Background", reading: "back-ground", chinese: "背景", example: "What is your professional background?" },
      { japanese: "Opportunity", reading: "op-por-tu-ni-ty", chinese: "机会", example: "I'm looking for new career opportunities." },
      { japanese: "Networking", reading: "net-work-ing", chinese: "社交/建立人脉", example: "Networking is essential for professional growth." }
    ],
    grammar: [{ pattern: "What was [Something] like from your perspective?", meaning: "从你的角度看，[某物]怎么样？", explanation: "深入询问对方观点。", examples: [{ jp: "What was the conference like from your perspective?", cn: "从你的角度看，这次会议怎么样？" }] }],
    dialogueScene: "Meeting a new contact",
    dialogue: [
      { speaker: "Person", jp: "Hi, I'm Sarah. Are you enjoying the event so far?", cn: "嗨，我是 Sarah。到目前为止你觉得活动怎么样？" },
      { speaker: "You", jp: "It's quite impressive. What was the keynote speech like from your perspective?", cn: "非常令人印象深刻。从你的角度看，刚才的主题演讲怎么样？" },
      { speaker: "Sarah", jp: "I found it very insightful. What brings you to this industry, if you don't mind me asking?", cn: "我觉得非常有见地。不介意的话，我想问下你是怎么入这行的？" },
      { speaker: "You", jp: "I've always been passionate about technology and its impact on the world.", cn: "我一直对技术及其对世界的影响充满热情。" }
    ],
    breakdown: [{ sentence: "insightful", parts: [{ word: "insightful", explain: "非常有见地的 / 启发性的。" }] }],
    practice: [{ type: "translate", question: "用英语问「你的专业背景是什么？」", answer: "What is your professional background?" }],
    culture: "在美国社交场合，'Small talk' (闲聊) 非常重要，通常从天气、活动质量或职业背景开始。",
    drama: { title: "Social Network", note: "Networking and startups.", searchKeyword: "Social Network party scene" }
  },
  // Day 19
  {
    day: 19,
    title: "Eco-Friendly Shopping & Authentic Gifts",
    titleShort: "Gifts",
    subtitle: "Sustainability and local craftsmanship",
    scene: "Artsy Gift Boutique",
    vocabulary: [
      { japanese: "Sustainable", reading: "sus-tain-a-ble", chinese: "可持续的/环保的", example: "Are these items made from sustainable materials?" },
      { japanese: "Local craftsmanship", reading: "lo-cal crafts-man-ship", chinese: "当地手工艺", example: "I'm looking for a gift that showcases local craftsmanship." },
      { japanese: "Environmentally", reading: "en-vi-ron-men-tal-ly", chinese: "环保地", example: "We aim to be an environmentally friendly store." },
      { japanese: "Handmade", reading: "hand-made", chinese: "手工制作的", example: "Each piece is unique and handmade by local artists." }
    ],
    grammar: [{ pattern: "I was wondering if [Subject] contains any [Material]?", meaning: "我在想[某物]是否包含[材质]？", explanation: "询问细节成分或材质。", examples: [{ jp: "I was wondering if this contains any plastic?", cn: "我在想这个是否包含塑料？" }] }],
    dialogueScene: "Buying an eco-friendly gift",
    dialogue: [
      { speaker: "You", jp: "Hi, I'm looking for a unique souvenir. I was wondering if this scarf contains any synthetic materials?", cn: "你好，我在找一件独特的纪念品。我想问下这条围巾包含合成材料吗？" },
      { speaker: "Staff", jp: "Actually, it's made from 100% organic wool and dyed with natural pigments.", cn: "实际上，它是用 100% 有机羊毛制成的，并使用天然颜料染色。" },
      { speaker: "You", jp: "That's wonderful. I prefer gifts that support local craftsmanship and sustainability.", cn: "那太好了。我更喜欢支持当地手工艺和可持续发展的礼物。" },
      { speaker: "Staff", jp: "I couldn't agree more. Each purchase helps support our local artisan community.", cn: "我再赞同不过了。每笔消费都帮助支持我们的当地工匠社区。" }
    ],
    breakdown: [{ sentence: "I couldn't agree more", parts: [{ word: "I couldn't agree more", explain: "强烈赞同的正式表达。" }] }],
    practice: [{ type: "translate", question: "用英语说「我更喜欢环保的礼物」", answer: "I prefer environmentally friendly gifts." }],
    culture: "在艺术街区，小店通常以 'Sustainable' (可持续) 和 'Local' (本土) 为卖点，价格稍贵但更有诚意。",
    drama: { title: "Portlandia", note: "Eco-friendly culture parody.", searchKeyword: "Portlandia local shop scene" }
  },
  // Day 20
  {
    day: 20,
    title: "Laundry Services & Special Care",
    titleShort: "Laundry",
    subtitle: "Dry cleaning and delicate fabrics",
    scene: "Professional Dry Cleaners",
    vocabulary: [
      { japanese: "Dry cleaning", reading: "dry clean-ing", chinese: "干洗", example: "I have a few suits that need dry cleaning." },
      { japanese: "Delicate", reading: "del-i-cate", chinese: "娇贵的/易损的", example: "Please handle this silk dress with care; it's very delicate." },
      { japanese: "Stain removal", reading: "stain re-mov-al", chinese: "去渍", example: "Do you offer stain removal services for red wine spills?" },
      { japanese: "Pick-up / Drop-off", reading: "pick-up / drop-off", chinese: "取件 / 送件", example: "What are your pick-up and drop-off hours?" }
    ],
    grammar: [{ pattern: "Would you mind [V-ing]?", meaning: "你介意[做某事]吗？", explanation: "极具礼貌的请求方式。", examples: [{ jp: "Would you mind taking extra care with the buttons?", cn: "你介意对纽扣格外小心一点吗？" }] }],
    dialogueScene: "Dropping off clothes",
    dialogue: [
      { speaker: "You", jp: "Hi, I have a few delicate items. Would you mind checking if they are suitable for dry cleaning?", cn: "你好，我有几件娇贵的衣服。你介意检查一下它们是否适合干洗吗？" },
      { speaker: "Staff", jp: "Of course. This silk tie might need a special stain removal process.", cn: "当然可以。这条丝绸领带可能需要特殊的去渍工艺。" },
      { speaker: "You", jp: "Alright. When would the earliest pick-up time be?", cn: "好的。最早什么时候能取？" },
      { speaker: "Staff", jp: "It should be ready by Thursday afternoon. We'll send you a notification.", cn: "周四下午应该就好了。我们会给您发通知。" }
    ],
    breakdown: [{ sentence: "delicate", parts: [{ word: "delicate", explain: "形容衣服材质娇贵，需要特殊处理。" }] }],
    practice: [{ type: "translate", question: "用英语问「你介意小心一点吗？」", answer: "Would you mind being careful?" }],
    culture: "美国的干洗店通常效率很高，部分还提供 'Pickup' (上门取件) 服务，但要注意区分不同材质的洗涤要求。",
    drama: { title: "Seinfeld", note: "Laundry and dry cleaning situations.", searchKeyword: "Seinfeld laundry scene" }
  },
  // Day 21
  {
    day: 21,
    title: "Reflection & Advanced Review",
    titleShort: "Review",
    subtitle: "Synthesizing three weeks of progress",
    scene: "Rooftop Lounge",
    vocabulary: [
      { japanese: "Reflect on", reading: "re-flect on", chinese: "反思/回顾", example: "I'd like to reflect on my language learning journey so far." },
      { japanese: "Synthesize", reading: "syn-the-size", chinese: "综合/合成", example: "We need to synthesize all the information we've gathered." },
      { japanese: "Achievement", reading: "a-chieve-ment", chinese: "成就", example: "Completing 21 days is a significant achievement." },
      { japanese: "Consistent", reading: "con-sis-tent", chinese: "一贯的/坚持的", example: "Consistent practice is the key to success." }
    ],
    grammar: [{ pattern: "Looking back, I realize that [Sentence].", meaning: "回想起来，我意识到[句子]。", explanation: "用于总结一段经历或感悟。", examples: [{ jp: "Looking back, I realize that speaking is more important than grammar.", cn: "回想起来，我意识到说比语法更重要。" }] }],
    dialogueScene: "Reviewing the journey",
    dialogue: [
      { speaker: "You", jp: "Looking back, I realize that my professional communication has improved tremendously.", cn: "回想起来，我意识到我的专业沟通能力有了巨大的提升。" },
      { speaker: "Coach", jp: "I couldn't agree more. Your fluency and confidence are quite evident now.", cn: "我再赞同不过了。你现在的流利度和信心都非常明显。" },
      { speaker: "You", jp: "Thanks. I've been quite consistent with my daily practice.", cn: "谢谢。我一直很坚持每天的练习。" },
      { speaker: "Coach", jp: "That consistency is exactly why you've seen such progress. Let's tackle the final week together!", cn: "那种坚持正是你能看到如此进步的原因。让我们一起攻克最后一周吧！" }
    ],
    breakdown: [{ sentence: "tremendously", parts: [{ word: "tremendously", explain: "极大地 / 非常地。加强语气的副词。" }] }],
    practice: [{ type: "translate", question: "用英语说「坚持练习是关键」", answer: "Consistent practice is the key." }],
    culture: "学习语言不仅仅是记住单词，更是建立自信。庆祝每一个小成就，这会让你更有动力。",
    drama: { title: "The Pursuit of Happyness", searchKeyword: "Reflection scenes" }
  },
  // Day 22
  {
    day: 22,
    title: "Fitness & Wellness Etiquette",
    titleShort: "Gym",
    subtitle: "Membership inquiries and group classes",
    scene: "High-end Fitness Club",
    vocabulary: [
      { japanese: "Membership", reading: "mem-ber-ship", chinese: "会员资格", example: "What are the benefits of a premium membership?" },
      { japanese: "Flexibility", reading: "flex-i-bil-i-ty", chinese: "灵活性/柔韧性", example: "I'm looking for a plan with more flexibility." },
      { japanese: "Instructor", reading: "in-struc-tor", chinese: "教练", example: "The yoga instructor is very experienced." },
      { japanese: "Equipment", reading: "e-quip-ment", chinese: "健身器材", example: "Make sure to wipe down the equipment after use." }
    ],
    grammar: [{ pattern: "What does the [Plan] include exactly?", meaning: "[方案]具体包含什么？", explanation: "询问协议细节。", examples: [{ jp: "What does the monthly plan include exactly?", cn: "月度方案具体包含什么？" }] }],
    dialogueScene: "At the gym reception",
    dialogue: [
      { speaker: "You", jp: "Hi, I'm interested in joining the club for a month. What does the temporary membership include exactly?", cn: "你好，我想加入俱乐部一个月。临时会员具体包含什么？" },
      { speaker: "Staff", jp: "It gives you full access to all equipment and group classes. We also provide workout towels.", cn: "它让你可以使用所有器材和团体课。我们也提供运动毛巾。" },
      { speaker: "You", jp: "I see. Are there any personal training sessions available for a single session price?", cn: "懂了。有单次计费的私教课吗？" },
      { speaker: "Staff", jp: "Yes, we have instructors available for one-on-one sessions if you have specific goals.", cn: "有的，如果您有特定的目标，我们有教练可以提供一对一课程。" }
    ],
    breakdown: [{ sentence: "wipe down", parts: [{ word: "wipe down", explain: "擦拭干净。gymEtiquette 核心词汇。" }] }],
    practice: [{ type: "translate", question: "用英语问「包包含什么？」", answer: "What does it include exactly?" }],
    culture: "在美国健身房，使用完器材后用提供的湿巾 'wipe down' 是一种基本的礼貌。",
    drama: { title: "Rocky Balboa", note: "Training motivation.", searchKeyword: "Rocky training scene" }
  },
  // Day 23
  {
    day: 23,
    title: "Sophisticated Salon Services",
    titleShort: "Barber",
    subtitle: "Consulting on styles and products",
    scene: "Modern Hair Studio",
    vocabulary: [
      { japanese: "Style", reading: "style", chinese: "造型", example: "I'm looking for a modern and low-maintenance style." },
      { japanese: "Texture", reading: "tex-ture", chinese: "质地/发质", example: "What product would you recommend for my hair texture?" },
      { japanese: "Dimension", reading: "di-men-shun", chinese: "层次感/维度", example: "I'd like to add some dimension to my hair with highlights." },
      { japanese: "Consultation", reading: "con-sul-ta-shun", chinese: "咨询", example: "Let's start with a brief consultation before we begin." }
    ],
    grammar: [{ pattern: "I was hoping for [Something].", meaning: "我希望能得到[某物/某种效果]。", explanation: "委婉地表达期望。", examples: [{ jp: "I was hoping for a more natural look.", cn: "我希望能看起来更自然一点。" }] }],
    dialogueScene: "At the hair salon",
    dialogue: [
      { speaker: "Stylist", jp: "So, what kind of look were you going for today?", cn: "那么，你今天想要什么样的造型？" },
      { speaker: "You", jp: "I was hoping for something sophisticated yet easy to manage. Maybe some slight layers to add dimension?", cn: "我希望能有一种精致但又容易打理的造型。也许加一点轻微的层次来增加立体感？" },
      { speaker: "Stylist", jp: "That sounds like a great idea. I'll also suggest a specific product for your hair texture.", cn: "听起来是个好主意。我还会根据你的发质推荐一款特定的产品。" },
      { speaker: "You", jp: "Excellent. Let's go ahead with that.", cn: "太棒了。那就这么办吧。" }
    ],
    breakdown: [{ sentence: "go ahead with", parts: [{ word: "go ahead with", explain: "继续进行某事 / 按照...进行。" }] }],
    practice: [{ type: "translate", question: "用英语说「我希望能自然一点」", answer: "I was hoping for a natural look." }],
    culture: "美国的理发店（Barber）和沙龙（Salon）分工明确。高档沙龙通常包含洗发、按摩等服务，小费比例较高。",
    drama: { title: "Steel Magnolias", note: "Salon talk.", searchKeyword: "Salon scene movie dialogue" }
  },
  // Day 24
  {
    day: 24,
    title: "Coastal Security & Activities",
    titleShort: "Beach",
    subtitle: "Water sports and safety warnings",
    scene: "Beachfront Activity Center",
    vocabulary: [
      { japanese: "Tide", reading: "tide", chinese: "潮汐", example: "The tide is coming in quite fast." },
      { japanese: "Current", reading: "cur-rent", chinese: "水流/洋流", example: "Be careful of the strong underwater currents." },
      { japanese: "Snorkeling", reading: "snor-kel-ing", chinese: "浮潜", example: "Where is the best spot for snorkeling in this area?" },
      { japanese: "Warning sign", reading: "warn-ing sign", chinese: "警告标志", example: "Always pay attention to the warning signs on the shore." }
    ],
    grammar: [{ pattern: "Under what conditions is it safe to [Do]? ", meaning: "在什么条件下[做某事]才安全？", explanation: "询问复杂的安全标准。", examples: [{ jp: "Under what conditions is it safe to swim here?", cn: "在什么条件下在这里游泳才安全？" }] }],
    dialogueScene: "Asking a lifeguard about safety",
    dialogue: [
      { speaker: "You", jp: "Excuse me, under what conditions is it safe to swim in this area today? The currents look quite strong.", cn: "打扰一下，今天什么情况下在这里游泳才安全？水流看起来很急。" },
      { speaker: "Lifeguard", jp: "Actually, we have a yellow flag today, which means proceed with caution. The tide is currently high.", cn: "实际上，今天我们插了黄旗，这意味着要谨慎行事。目前潮水很高。" },
      { speaker: "You", jp: "I see. Is snorkeling still possible further down the beach?", cn: "懂了。在海滩更远一点的地方还可以浮潜吗？" },
      { speaker: "Lifeguard", jp: "It's better to wait until the tide recedes. Safety is our top priority.", cn: "最好等潮水退去。安全是我们最优先考虑的。" }
    ],
    breakdown: [{ sentence: "recedes", parts: [{ word: "recedes", explain: "（潮水/洪水等）退去。" }] }],
    practice: [{ type: "translate", question: "用英语说「在这里游泳安全吗？」", answer: "Is it safe to swim here?" }],
    culture: "美国海滩通常用旗帜表示安全等级：绿旗安全，黄旗需谨慎，红旗严禁下水。",
    drama: { title: "Jaws", note: "Beach safety and warnings.", searchKeyword: "Jaws beach scene" }
  },
  // Day 25
  {
    day: 25,
    title: "Artistic Appreciation & Policies",
    titleShort: "Museum",
    subtitle: "Understanding photography and flash policies",
    scene: "Premium Art Gallery",
    vocabulary: [
      { japanese: "Flash photography", reading: "flash pho-tog-ra-phy", chinese: "闪光灯摄影", example: "Flash photography is strictly prohibited in this wing." },
      { japanese: "Exhibit", reading: "ex-hib-it", chinese: "展览", example: "The new exhibit features modern sculptures." },
      { japanese: "Restoration", reading: "res-to-ra-shun", chinese: "修复/还原", example: "This painting is currently undergoing restoration." },
      { japanese: "Permission", reading: "per-mis-sion", chinese: "许可/准许", example: "Do I need special permission to take photos for commercial use?" }
    ],
    grammar: [{ pattern: "Is it permitted to [Do something]?", meaning: "允许[做某事]吗？", explanation: "比 'Is it allowed' 更正式。", examples: [{ jp: "Is it permitted to use professional cameras here?", cn: "这里允许使用专业相机吗？" }] }],
    dialogueScene: "Inquiring about gallery rules",
    dialogue: [
      { speaker: "You", jp: "Excuse me, is it permitted to take photos without flash in this gallery?", cn: "打扰一下，这个画廊允许不加闪光灯拍照吗？" },
      { speaker: "Staff", jp: "Photography for personal use is fine, but flash is strictly prohibited to protect the artwork.", cn: "个人用途的摄影是可以的，但严禁开启闪光灯以保护艺术品。" },
      { speaker: "You", jp: "I understand. Is there a specific reason why some exhibits are currently closed?", cn: "我明白。有什么特定的原因导致某些展区目前关闭吗？" },
      { speaker: "Staff", jp: "They are undergoing restoration to ensure their long-term preservation.", cn: "它们正在进行修复，以确保长期的保存。" }
    ],
    breakdown: [{ sentence: "prohibited", parts: [{ word: "prohibited", explain: "被禁止的。正式用语。" }] }],
    practice: [{ type: "translate", question: "用英语问「允许拍照吗？」", answer: "Is it permitted to take photos?" }],
    culture: "在艺术馆，尊重规则是非常重要的，尤其是在敏感的艺术品修复区域。",
    drama: { title: "The Thomas Crown Affair", note: "Art gallery situations.", searchKeyword: "Thomas Crown Affair museum scene" }
  },
  // Day 26
  {
    day: 26,
    title: "Critical Reporting & Legal Assistance",
    titleShort: "Emergency",
    subtitle: "Handling theft and serious incidents",
    scene: "Police Precinct",
    vocabulary: [
      { japanese: "Reporting", reading: "re-port-ing", chinese: "报案/报告", example: "I need to report a stolen wallet and documents." },
      { japanese: "Theft", reading: "theft", chinese: "偷窃", example: "Theft is quite common in crowded tourist areas." },
      { japanese: "Witness", reading: "wit-ness", chinese: "证人/见证者", example: "Are there any witnesses who saw the incident?" },
      { japanese: "Official statement", reading: "of-fi-cial state-ment", chinese: "官方声明/笔录", example: "I'll need you to fill out an official statement." }
    ],
    grammar: [{ pattern: "I was wondering how long the [Process] would take?", meaning: "我在想整个[流程]需要多长时间？", explanation: "询问后续步骤的时长。", examples: [{ jp: "I was wondering how long the investigation would take?", cn: "我在想调查需要多长时间？" }] }],
    dialogueScene: "Reporting a theft at the precinct",
    dialogue: [
      { speaker: "You", jp: "I need to file an official report. My bag was stolen in the subway station earlier today.", cn: "我要做一个正式报案。我的包今天早些时候在地铁站被偷了。" },
      { speaker: "Officer", jp: "I'm sorry to hear that. Did you notice anyone suspicious nearby?", cn: "很遗憾听到这个。你注意到附近有可疑人员吗？" },
      { speaker: "You", jp: "Actually, it happened so fast I didn't see anyone. I was wondering how long the reporting process would take?", cn: "实际上，发生得太快了我没看见人。我在想报案流程需要多长时间？" },
      { speaker: "Officer", jp: "It should take about 30 minutes. We'll provide you with a case number for insurance purposes.", cn: "大约需要 30 分钟。我们会为您提供一个案件编号以便理赔使用。" }
    ],
    breakdown: [{ sentence: "suspicious", parts: [{ word: "suspicious", explain: "可疑的。" }] }],
    practice: [{ type: "translate", question: "用英语说「我想报案」", answer: "I need to file a report." }],
    culture: "遇到财物丢失，保留好警察局给的 'Case Number' 是向保险公司申请理赔的唯一凭证。",
    drama: { title: "The Fugitive", note: "Police and investigations.", searchKeyword: "The Fugitive police interview" }
  },
  // Day 27
  {
    day: 27,
    title: "Philosophical Dialogue & Life Outlook",
    titleShort: "Philosophy",
    subtitle: "Deeper conversations on happiness and goals",
    scene: "Late Night Conversation at a Bar",
    vocabulary: [
      { japanese: "Perspective", reading: "per-spec-tive", chinese: "观点/视角", example: "Traveling has shifted my perspective on many things." },
      { japanese: "Fulfillment", reading: "ful-fill-ment", chinese: "成就感/自豪感", example: "Personal growth brings a great sense of fulfillment." },
      { japanese: "Philosophical", reading: "phi-lo-soph-i-cal", chinese: "哲学式的", example: "We had a very philosophical discussion about the future." },
      { japanese: "Contribution", reading: "con-tri-bu-shun", chinese: "贡献", example: "How can we make a meaningful contribution to society?" }
    ],
    grammar: [{ pattern: "Looking back, what has been your [Most X]?", meaning: "回想起来，你[最X的经历/事情]是什么？", explanation: "深入回顾人生的重大时刻。", examples: [{ jp: "Looking back, what has been your biggest challenge?", cn: "回想起来，你最大的挑战是什么？" }] }],
    dialogueScene: "Talking about life goals",
    dialogue: [
      { speaker: "Friend", jp: "Looking back, what has been your most meaningful achievement during this journey?", cn: "回想起来，这次旅程中你最有意义的成就是什么？" },
      { speaker: "You", jp: "It's hard to say, but I think gaining a new perspective on different cultures has been the most valuable.", cn: "很难说，但我认为获得对不同文化的新视角是最有价值的。" },
      { speaker: "Friend", jp: "I agree. Fulfillment often comes from these small shifts in how we see the world.", cn: "我同意。成就感往往来自于我们观察世界的细微转变。" },
      { speaker: "You", jp: "Definitely. It makes me reflect more on my own goals and contribution to others.", cn: "绝对是。这让我更多地反思自己的目标和对他人的贡献。" }
    ],
    breakdown: [{ sentence: "shifted", parts: [{ word: "shifted", explain: "转移/改变。常用于描述思维或视角的转变。" }] }],
    practice: [{ type: "translate", question: "用英语说「这改变了我的观点」", answer: "It changed my perspective." }],
    culture: "美国人喜欢在酒吧或咖啡厅进行较深入的对话 (Deep talks)，涉及个人成就、理想和对社会的看法。",
    drama: { title: "Good Will Hunting", note: "Profound life discussions.", searchKeyword: "Good Will Hunting park bench scene" }
  },
  // Day 28
  {
    day: 28,
    title: "Complex Interview & Career Goals",
    titleShort: "Interview",
    subtitle: "Discussing long-term visions and strengths",
    scene: "Modern Corporate Office",
    vocabulary: [
      { japanese: "Ambition", reading: "am-bi-shun", chinese: "雄心/野心", example: "My long-term ambition is to lead a creative team." },
      { japanese: "Capability", reading: "ca-pa-bil-i-ty", chinese: "能力/才干", example: "I've demonstrated strong leadership capabilities in my previous role." },
      { japanese: "Collaboration", reading: "col-lab-o-ra-shun", chinese: "协作", example: "Collaboration is key to solving complex problems effectively." },
      { japanese: "Strategic", reading: "stra-te-gic", chinese: "战略性的", example: "We need to take a strategic approach to our career growth." }
    ],
    grammar: [{ pattern: "What do you consider your [X]?", meaning: "你认为你的[X]是什么？", explanation: "面试中的核心提问。", examples: [{ jp: "What do you consider your greatest strength?", cn: "你认为你最大的优势是什么？" }] }],
    dialogueScene: "A professional job interview",
    dialogue: [
      { speaker: "Manager", jp: "So, what do you consider your most significant contribution to your previous company?", cn: "那么，你认为你对前公司最显著的贡献是什么？" },
      { speaker: "You", jp: "I led a cross-functional team to improve our strategic collaboration, which resulted in a 20% increase in efficiency.", cn: "我领导了一个跨职能团队来改善战略协作，这使得效率提升了 20%。" },
      { speaker: "Manager", jp: "That's quite impressive. How does that align with your long-term ambitions?", cn: "非常令人印象深刻。这与你的长期目标是如何契合的？" },
      { speaker: "You", jp: "I believe my capabilities in leadership and strategic thinking will allow me to contribute meaningfully here.", cn: "我相信我在领导力和战略思维方面的才能将允许我在这里做出有意义的贡献。" }
    ],
    breakdown: [{ sentence: "cross-functional", parts: [{ word: "cross-functional", explain: "跨部门/跨职能的。职场常用高频词。" }] }],
    practice: [{ type: "translate", question: "用英语说「我很有经验」", answer: "I am very experienced." }],
    culture: "在面试中，不仅要谈论任务，更要通过具体数据展示你的 'Contribution' (贡献) 和 'Strategic thinking' (战略思维)。",
    drama: { title: "The Intern", note: "Modern interview and career talk.", searchKeyword: "The Intern interview scene" }
  },
  // Day 29
  {
    day: 29,
    title: "Course Summary & Future Aspirations",
    titleShort: "Summary",
    subtitle: "Mastering the journey and looking ahead",
    scene: "Graduation Party",
    vocabulary: [
      { japanese: "Accomplishment", reading: "ac-com-plish-ment", chinese: "造就/成就", example: "Completing this curriculum is a major accomplishment." },
      { japanese: "Aspiration", reading: "as-pi-ra-shun", chinese: "志向/抱负", example: "What are your future aspirations regarding the English language?" },
      { japanese: "Mastery", reading: "mas-ter-y", chinese: "精通/掌握", example: "Achieving mastery in a language takes time and dedication." },
      { japanese: "Unwavering", reading: "un-wa-ver-ing", chinese: "毫不动摇的", example: "Your unwavering commitment to learning is inspiring." }
    ],
    grammar: [{ pattern: "I have eventually reached a point where [Sentence].", meaning: "我终于达到了[句子]的程度。", explanation: "描述长期努力后的阶段性跨越。", examples: [{ jp: "I have eventually reached a point where I can speak without fear.", cn: "我终于达到了可以毫无畏惧地说话的程度。" }] }],
    dialogueScene: "A conversation at graduation",
    dialogue: [
      { speaker: "Mentor", jp: "Congratulations! You've eventually reached a point where you can navigate any travel situation with ease.", cn: "恭喜！你终于达到了可以轻松应对任何旅行场景的程度。" },
      { speaker: "You", jp: "Thank you. It feels like a significant accomplishment, but I know it's just the beginning of my journey.", cn: "谢谢。这感觉是一个巨大的成就，但我知道这只是我旅程的开始。" },
      { speaker: "Mentor", jp: "Exactly! Mastery is an ongoing process. What are your aspirations for the next phase?", cn: "没错！精通是一个持续的过程。你下一阶段的抱负是什么？" },
      { speaker: "You", jp: "I hope to apply my unwavering commitment to professional writing and public speaking.", cn: "我希望将我毫不动摇的努力应用到专业写作和公众演讲中。" }
    ],
    breakdown: [{ sentence: "with ease", parts: [{ word: "with ease", explain: "轻松地 / 毫不费力地。" }] }],
    practice: [{ type: "translate", question: "用英语说「我终于做到了」", answer: "I have eventually done it." }],
    culture: "结课不代表结束，而是更高水平学习的开始。尝试通过播客、书籍和社交来维持你的语感。",
    drama: { title: "The King's Speech", searchKeyword: "Speaking progress scene" }
  },
  // Day 30
  {
    day: 30,
    title: "The Ultimate Farewell",
    titleShort: "Farewell",
    subtitle: "Reflecting on growth and preparing for departure",
    scene: "Airport Gate",
    vocabulary: [
      { japanese: "Unforgettable", reading: "un-for-get-ta-ble", chinese: "难忘的", example: "This journey has been an unforgettable experience." },
      { japanese: "Invaluable", reading: "in-val-u-a-ble", chinese: "无价的/极其宝贵的", example: "The connections I made here are invaluable." },
      { japanese: "Perspective", reading: "per-spec-tive", chinese: "视角", example: "I'm returning home with a brand new perspective." },
      { japanese: "Farewell", reading: "fare-well", chinese: "告别", example: "It's time to bid farewell to this amazing city." }
    ],
    grammar: [{ pattern: "I cannot express how grateful I am for [Something].", meaning: "我无法表达我对[某物]是多么感激。", explanation: "极其正式且真诚的感谢方式。", examples: [{ jp: "I cannot express how grateful I am for your hospitality.", cn: "我无法表达我对您的热心款待是多么感激。" }] }],
    dialogueScene: "Saying goodbye to a local friend",
    dialogue: [
      { speaker: "Friend", jp: "I can't believe it's already time for you to leave. Travel safe!", cn: "真不敢相信你已经要走了。一路平安！" },
      { speaker: "You", jp: "I cannot express how grateful I am for your guidance during this unforgettable journey.", cn: "我无法表达我在这次难忘的旅程中对你的指导是多么感激。" },
      { speaker: "Friend", jp: "It was my pleasure. I'm glad this journey gave you an invaluable perspective on life.", cn: "这是我的荣幸。很高兴这段旅程给了你极其宝贵的人生视角。" },
      { speaker: "You", jp: "It certainly did. Farewell, and let's stay in touch!", cn: "确实如此。再见，让我们保持联系！" }
    ],
    breakdown: [{ sentence: "bid farewell", parts: [{ word: "bid farewell", explain: "（正式地）道别。" }] }],
    practice: [{ type: "translate", question: "用英语说「我非常感激」", answer: "I am extremely grateful." }],
    culture: "旅行的意义不仅在于风景，更在于你遇到的那些改变你的人和事。保持开放的心态，世界会变得更宽广。",
    drama: { title: "Cast Away", searchKeyword: "Farewell scene movie" }
  }
];
