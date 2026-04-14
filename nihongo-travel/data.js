/* ========================================
   30天日语旅行会话突击 - 课程数据
   Travel Japanese 30-Day Lesson Data
   ======================================== */

const LESSONS_JA = [
  // ============================================================
  // DAY 1 - 基本挨拶 Basic Greetings
  // ============================================================
  {
    day: 1,
    title: "基本あいさつ — 基本问候",
    titleShort: "基本问候",
    subtitle: "学会最常用的日语问候语，迈出旅行日语第一步",
    scene: "初次见面",

    vocabulary: [
      { japanese: "こんにちは", reading: "konnichiwa", chinese: "你好（白天）", example: "こんにちは、いい天気ですね。" },
      { japanese: "おはようございます", reading: "ohayou gozaimasu", chinese: "早上好（礼貌）", example: "おはようございます、田中さん。" },
      { japanese: "こんばんは", reading: "konbanwa", chinese: "晚上好", example: "こんばんは、お元気ですか。" },
      { japanese: "ありがとうございます", reading: "arigatou gozaimasu", chinese: "非常感谢（礼貌）", example: "ありがとうございます、助かりました。" },
      { japanese: "すみません", reading: "sumimasen", chinese: "对不起/打扰一下", example: "すみません、ちょっといいですか。" },
      { japanese: "お願いします", reading: "onegai shimasu", chinese: "拜托了/请", example: "これ、お願いします。" },
      { japanese: "はい", reading: "hai", chinese: "是的/好的", example: "はい、わかりました。" },
      { japanese: "いいえ", reading: "iie", chinese: "不是/不用", example: "いいえ、大丈夫です。" },
    ],

    grammar: [
      {
        pattern: "〜です",
        meaning: "...是...",
        explanation: "日语中最基本的判断句结尾。相当于中文的「是」。放在名词或形容词后面，表达礼貌的陈述。这是日语敬语（丁寧語）的基本形式。",
        examples: [
          { jp: "中国人です。", cn: "是中国人。" },
          { jp: "学生です。", cn: "是学生。" },
          { jp: "きれいです。", cn: "很漂亮。" },
        ]
      },
      {
        pattern: "〜は〜です",
        meaning: "...是...",
        explanation: "「は」（读作 wa）是主题助词，用来标记句子的主题。「A は B です」= A 是 B。这是日语中最基本的句型，相当于英语的 'A is B'。",
        examples: [
          { jp: "私は中国人です。", cn: "我是中国人。" },
          { jp: "これはパスポートです。", cn: "这是护照。" },
          { jp: "今日はいい天気です。", cn: "今天天气真好。" },
        ]
      },
      {
        pattern: "〜をお願いします",
        meaning: "请给我...",
        explanation: "旅行中最实用的句型之一。「を」是宾语助词，「お願いします」是「拜托了」的意思。购物、点餐、打车都会用到。",
        examples: [
          { jp: "水をお願いします。", cn: "请给我水。" },
          { jp: "メニューをお願いします。", cn: "请给我菜单。" },
          { jp: "これをお願いします。", cn: "请给我这个。" },
        ]
      }
    ],

    dialogueScene: "在酒店大堂，你刚到达日本",
    dialogue: [
      { speaker: "A", jp: "すみません、こんにちは。", cn: "打扰一下，你好。" },
      { speaker: "B", jp: "こんにちは。いらっしゃいませ。", cn: "你好。欢迎光临。" },
      { speaker: "A", jp: "チェックインをお願いします。", cn: "我想办理入住。" },
      { speaker: "B", jp: "はい。パスポートをお願いします。", cn: "好的。请出示护照。" },
      { speaker: "A", jp: "はい、これです。", cn: "好的，给您。" },
      { speaker: "B", jp: "ありがとうございます。", cn: "谢谢。" },
    ],

    breakdown: [
      {
        sentence: "チェックインをお願いします。",
        parts: [
          { word: "チェックイン", explain: "check-in，办理入住（外来语，来自英语）" },
          { word: "を", explain: "宾语助词，标记动作的对象" },
          { word: "お願いします", explain: "请/拜托了，礼貌的请求方式" },
        ]
      },
      {
        sentence: "パスポートをお願いします。",
        parts: [
          { word: "パスポート", explain: "passport，护照（外来语）" },
          { word: "を", explain: "宾语助词" },
          { word: "お願いします", explain: "请给我/请出示" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "请用日语说「请给我水」", answer: "水をお願いします" },
      { type: "choose", question: "「すみません」最常见的意思是？", options: ["谢谢", "打扰一下/对不起", "再见", "你好"], answer: "打扰一下/对不起" },
      { type: "fill", question: "私（　）中国人です。填入正确的助词", answer: "は" },
      { type: "speak", question: "请大声朗读：こんにちは、チェックインをお願いします。", answer: "こんにちは、チェックインをお願いします。" },
    ],

    culture: "在日本，进入酒店、商店、餐厅时，店员会说「<strong>いらっしゃいませ</strong>」（欢迎光临），你不需要回答，微笑点头即可。日本人非常重视礼貌用语，即使是简单的对话也要用「です/ます」结尾，这是基本的敬语。",

    drama: {
      title: "孤独のグルメ（孤独的美食家）",
      info: "第1季 第1集 — 开头进入餐厅的场景",
      note: "观察主角进入餐厅时店员如何打招呼，以及主角如何简洁地回应。注意「いらっしゃいませ」的使用。",
      searchKeyword: "孤独のグルメ いらっしゃいませ 日本語",
    }
  },

  // ============================================================
  // DAY 2 - 自己紹介 Self Introduction
  // ============================================================
  {
    day: 2,
    title: "自己紹介 — 自我介绍",
    titleShort: "自我介绍",
    subtitle: "学会用日语介绍自己的名字和国籍",
    scene: "社交场合",

    vocabulary: [
      { japanese: "名前", reading: "namae", chinese: "名字", example: "名前は何ですか。" },
      { japanese: "中国", reading: "chuugoku", chinese: "中国", example: "中国から来ました。" },
      { japanese: "旅行", reading: "ryokou", chinese: "旅行", example: "旅行で日本に来ました。" },
      { japanese: "初めまして", reading: "hajimemashite", chinese: "初次见面", example: "初めまして、王です。" },
      { japanese: "よろしくお願いします", reading: "yoroshiku onegai shimasu", chinese: "请多关照", example: "どうぞよろしくお願いします。" },
      { japanese: "日本語", reading: "nihongo", chinese: "日语", example: "日本語を勉強しています。" },
      { japanese: "少し", reading: "sukoshi", chinese: "一点点", example: "日本語は少しだけです。" },
      { japanese: "観光", reading: "kankou", chinese: "观光/旅游", example: "観光で来ました。" },
    ],

    grammar: [
      {
        pattern: "〜から来ました",
        meaning: "从...来的",
        explanation: "「から」表示起点（从），「来ました」是「来る」（来）的过去式礼貌体。用来告诉别人你从哪里来。在旅行中经常用到。",
        examples: [
          { jp: "中国から来ました。", cn: "我从中国来的。" },
          { jp: "上海から来ました。", cn: "我从上海来的。" },
          { jp: "北京から来ました。", cn: "我从北京来的。" },
        ]
      },
      {
        pattern: "〜で〜に来ました",
        meaning: "为了...来到了...",
        explanation: "「で」表示原因/目的，「に」表示方向/目的地。用来说明你来日本的目的。「旅行で日本に来ました」= 为了旅行来了日本。",
        examples: [
          { jp: "旅行で日本に来ました。", cn: "为了旅行来了日本。" },
          { jp: "観光で東京に来ました。", cn: "为了观光来了东京。" },
          { jp: "仕事で大阪に来ました。", cn: "为了工作来了大阪。" },
        ]
      },
      {
        pattern: "〜を勉強しています",
        meaning: "正在学...",
        explanation: "「勉強する」是学习，「しています」是正在做（进行时）。「〜を」标记学习的对象。",
        examples: [
          { jp: "日本語を勉強しています。", cn: "我正在学日语。" },
          { jp: "少し勉強しています。", cn: "学了一点。" },
        ]
      }
    ],

    dialogueScene: "在旅馆遇到同住的日本人",
    dialogue: [
      { speaker: "A", jp: "初めまして。私は王です。", cn: "初次见面。我姓王。" },
      { speaker: "B", jp: "初めまして。田中です。よろしくお願いします。", cn: "初次见面。我是田中。请多关照。" },
      { speaker: "A", jp: "よろしくお願いします。中国から来ました。", cn: "请多关照。我从中国来的。" },
      { speaker: "B", jp: "そうですか。旅行ですか。", cn: "是吗。是来旅行的吗？" },
      { speaker: "A", jp: "はい、観光で来ました。日本語は少しだけです。", cn: "是的，来观光。日语只会一点点。" },
      { speaker: "B", jp: "いいえ、上手ですよ！", cn: "不不，你说得很好！" },
    ],

    breakdown: [
      {
        sentence: "中国から来ました。",
        parts: [
          { word: "中国", explain: "中国（名词）" },
          { word: "から", explain: "从...（助词，表示起点）" },
          { word: "来ました", explain: "来了（「来る」的敬体过去式）" },
        ]
      },
      {
        sentence: "観光で来ました。",
        parts: [
          { word: "観光", explain: "观光/旅游（名词）" },
          { word: "で", explain: "因为/为了（助词，表示原因目的）" },
          { word: "来ました", explain: "来了" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "请用日语说「我从上海来」", answer: "上海から来ました" },
      { type: "choose", question: "自我介绍时第一句通常说？", options: ["こんにちは", "初めまして", "すみません", "お願いします"], answer: "初めまして" },
      { type: "fill", question: "旅行（　）日本に来ました。填入正确的助词", answer: "で" },
      { type: "speak", question: "练习说：初めまして、中国から来ました。よろしくお願いします。", answer: "初めまして、中国から来ました。よろしくお願いします。" },
    ],

    culture: "日本人初次见面时几乎必说「<strong>初めまして</strong>」+「<strong>よろしくお願いします</strong>」，并配以鞠躬。鞠躬大约15-30度即可。交换名片时要双手递接。夸奖你日语好时说「上手（じょうず）ですよ」，这是很常见的客套话。",

    drama: {
      title: "逃げるは恥だが役に立つ（逃避虽可耻但有用）",
      info: "第1集 — 主角们初次见面的场景",
      note: "注意日本人自我介绍的标准流程：名字+鞠躬+よろしくお願いします。",
      searchKeyword: "逃げるは恥だが役に立つ 自己紹介 初対面",
    }
  },

  // ============================================================
  // DAY 3 - 数字・時間 Numbers & Time
  // ============================================================
  {
    day: 3,
    title: "数字と時間 — 数字与时间",
    titleShort: "数字与时间",
    subtitle: "掌握数字说法和时间表达，购物问价必备",
    scene: "日常询问",

    vocabulary: [
      { japanese: "いくら", reading: "ikura", chinese: "多少钱", example: "これはいくらですか。" },
      { japanese: "何時", reading: "nanji", chinese: "几点", example: "今、何時ですか。" },
      { japanese: "〜円", reading: "~en", chinese: "...日元", example: "五百円です。" },
      { japanese: "今", reading: "ima", chinese: "现在", example: "今、何時ですか。" },
      { japanese: "午前", reading: "gozen", chinese: "上午", example: "午前十時です。" },
      { japanese: "午後", reading: "gogo", chinese: "下午", example: "午後三時に会いましょう。" },
      { japanese: "半", reading: "han", chinese: "半（点）", example: "三時半です。" },
      { japanese: "何分", reading: "nanpun", chinese: "几分钟", example: "何分かかりますか。" },
    ],

    grammar: [
      {
        pattern: "〜はいくらですか",
        meaning: "...多少钱？",
        explanation: "购物最常用的句型。「いくら」= 多少钱。把想问价格的东西放在「は」前面即可。如果指着东西问，用「これ」（这个）。",
        examples: [
          { jp: "これはいくらですか。", cn: "这个多少钱？" },
          { jp: "全部でいくらですか。", cn: "一共多少钱？" },
          { jp: "一泊いくらですか。", cn: "住一晚多少钱？" },
        ]
      },
      {
        pattern: "〜時〜分です",
        meaning: "现在...点...分",
        explanation: "表示时间。「〜時」= 点钟，「〜分」= 分。「半」= 30分/半点。注意：4时读「よじ」，7时读「しちじ」，9时读「くじ」。",
        examples: [
          { jp: "今、三時です。", cn: "现在三点。" },
          { jp: "午後五時半です。", cn: "下午五点半。" },
          { jp: "十時十五分です。", cn: "十点十五分。" },
        ]
      },
      {
        pattern: "何分かかりますか",
        meaning: "需要几分钟？",
        explanation: "「何分」= 几分钟，「かかります」= 花费/需要。问路、坐车时经常用到。",
        examples: [
          { jp: "駅まで何分かかりますか。", cn: "到车站需要几分钟？" },
          { jp: "十分かかります。", cn: "需要十分钟。" },
          { jp: "歩いて五分です。", cn: "走路五分钟。" },
        ]
      }
    ],

    dialogueScene: "在便利店买东西",
    dialogue: [
      { speaker: "A", jp: "すみません、これはいくらですか。", cn: "请问，这个多少钱？" },
      { speaker: "B", jp: "三百五十円です。", cn: "350日元。" },
      { speaker: "A", jp: "じゃあ、これをお願いします。", cn: "那请给我这个。" },
      { speaker: "B", jp: "はい、三百五十円です。", cn: "好的，350日元。" },
      { speaker: "A", jp: "すみません、今何時ですか。", cn: "请问，现在几点了？" },
      { speaker: "B", jp: "午後二時半です。", cn: "下午两点半。" },
      { speaker: "A", jp: "ありがとうございます。", cn: "谢谢。" },
    ],

    breakdown: [
      {
        sentence: "これはいくらですか。",
        parts: [
          { word: "これ", explain: "这个（指示代词，指近处的东西）" },
          { word: "は", explain: "主题助词（读作 wa）" },
          { word: "いくら", explain: "多少钱（疑问词）" },
          { word: "ですか", explain: "是...吗？（です + 疑问助词か）" },
        ]
      },
      {
        sentence: "三百五十円です。",
        parts: [
          { word: "三百", explain: "300（さんびゃく）" },
          { word: "五十", explain: "50（ごじゅう）" },
          { word: "円", explain: "日元（えん）" },
          { word: "です", explain: "是（判断句结尾）" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "请用日语问「这个多少钱？」", answer: "これはいくらですか" },
      { type: "choose", question: "「七時」的正确读法是？", options: ["ななじ", "しちじ", "なのじ", "ひちじ"], answer: "しちじ" },
      { type: "fill", question: "駅まで何分（　）かりますか。", answer: "か" },
      { type: "speak", question: "请朗读：すみません、これはいくらですか。", answer: "すみません、これはいくらですか。" },
    ],

    culture: "日本的数字系统中有些特殊读法需要注意：<strong>4</strong>读「よん/し」，<strong>7</strong>读「なな/しち」，<strong>9</strong>读「きゅう/く」。购物时价格通常可以直接看收银台显示的数字，不用太紧张听不懂。日本几乎所有商店都接受现金，大部分也接受信用卡和IC卡（Suica等）。",

    drama: {
      title: "孤独のグルメ（孤独的美食家）",
      info: "任意一集 — 主角在餐厅结账的场景",
      note: "注意结账时的日语表达以及数字的使用。",
      searchKeyword: "孤独のグルメ 会計 いくら",
    }
  },

  // ============================================================
  // DAY 4 - 空港で At the Airport
  // ============================================================
  {
    day: 4,
    title: "空港で — 在机场",
    titleShort: "机场",
    subtitle: "掌握入境、取行李、找交通的关键表达",
    scene: "机场到达",

    vocabulary: [
      { japanese: "空港", reading: "kuukou", chinese: "机场", example: "空港に着きました。" },
      { japanese: "入国審査", reading: "nyuukoku shinsa", chinese: "入境审查", example: "入国審査はどこですか。" },
      { japanese: "荷物", reading: "nimotsu", chinese: "行李", example: "荷物はどこですか。" },
      { japanese: "出口", reading: "deguchi", chinese: "出口", example: "出口はどこですか。" },
      { japanese: "両替", reading: "ryougae", chinese: "换钱/兑换", example: "両替所はどこですか。" },
      { japanese: "案内所", reading: "annaijo", chinese: "咨询处", example: "案内所に行きたいです。" },
      { japanese: "タクシー乗り場", reading: "takushii noriba", chinese: "出租车乘车处", example: "タクシー乗り場はどこですか。" },
      { japanese: "バス", reading: "basu", chinese: "巴士/公交", example: "バスはどこですか。" },
    ],

    grammar: [
      {
        pattern: "〜はどこですか",
        meaning: "...在哪里？",
        explanation: "旅行中使用频率最高的句型！「どこ」= 哪里。无论问路、找地方、找设施都能用。",
        examples: [
          { jp: "トイレはどこですか。", cn: "厕所在哪里？" },
          { jp: "出口はどこですか。", cn: "出口在哪里？" },
          { jp: "バス乗り場はどこですか。", cn: "公交车站在哪里？" },
        ]
      },
      {
        pattern: "〜に行きたいです",
        meaning: "我想去...",
        explanation: "「に」表示目的方向，「行きたい」是「行く」（去）的愿望形式，表示「想去」。加上「です」更礼貌。",
        examples: [
          { jp: "東京駅に行きたいです。", cn: "我想去东京站。" },
          { jp: "ホテルに行きたいです。", cn: "我想去酒店。" },
          { jp: "新宿に行きたいです。", cn: "我想去新宿。" },
        ]
      },
      {
        pattern: "〜をください",
        meaning: "请给我...",
        explanation: "比「お願いします」更直接的请求方式，意思相近。在机场柜台、购物时都能用。",
        examples: [
          { jp: "地図をください。", cn: "请给我地图。" },
          { jp: "Wi-Fiのパスワードをください。", cn: "请给我WiFi密码。" },
          { jp: "領収書をください。", cn: "请给我收据。" },
        ]
      }
    ],

    dialogueScene: "刚到达日本机场，正在寻找指路",
    dialogue: [
      { speaker: "A", jp: "すみません、入国審査はどこですか。", cn: "请问，入境审查在哪里？" },
      { speaker: "B", jp: "あちらです。まっすぐ行ってください。", cn: "在那边。请直走。" },
      { speaker: "A", jp: "ありがとうございます。", cn: "谢谢。" },
      { speaker: "A", jp: "すみません、両替所はどこですか。", cn: "请问，兑换处在哪里？" },
      { speaker: "B", jp: "二階にあります。エスカレーターで上がってください。", cn: "在二楼。请乘电梯上去。" },
      { speaker: "A", jp: "わかりました。ありがとうございます。", cn: "明白了。谢谢。" },
    ],

    breakdown: [
      {
        sentence: "入国審査はどこですか。",
        parts: [
          { word: "入国審査", explain: "入境审查（にゅうこくしんさ）" },
          { word: "は", explain: "主题助词" },
          { word: "どこ", explain: "哪里（疑问词）" },
          { word: "ですか", explain: "...吗？" },
        ]
      },
      {
        sentence: "まっすぐ行ってください。",
        parts: [
          { word: "まっすぐ", explain: "直走/笔直地（副词）" },
          { word: "行って", explain: "「行く」（去）的て形" },
          { word: "ください", explain: "请...（请求表达）" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "请用日语问「厕所在哪里？」", answer: "トイレはどこですか" },
      { type: "choose", question: "「出口」的读法是？", options: ["しゅっこう", "でぐち", "いりぐち", "でくち"], answer: "でぐち" },
      { type: "fill", question: "東京駅（　）行きたいです。", answer: "に" },
      { type: "speak", question: "练习说：すみません、タクシー乗り場はどこですか。", answer: "すみません、タクシー乗り場はどこですか。" },
    ],

    culture: "日本机场标识非常清晰，大多有英文和中文标注。成田/羽田机场的<strong>案内所</strong>（Information）提供多语言服务。建议到达后先买一张<strong>Suica</strong>或<strong>PASMO</strong>交通IC卡，几乎所有电车和便利店都能用。",

    drama: {
      title: "HERO（律政英雄）",
      info: "包含机场场景的日剧",
      note: "注意日语中「どこですか」的使用频率和语调。",
      searchKeyword: "HERO ドラマ 木村拓哉 シーン",
    }
  },

  // ============================================================
  // DAY 5 - 電車・地下鉄 Train & Subway
  // ============================================================
  {
    day: 5,
    title: "電車と地下鉄 — 电车和地铁",
    titleShort: "电车地铁",
    subtitle: "日本旅行最常用的交通方式，学会买票和换乘",
    scene: "车站",

    vocabulary: [
      { japanese: "駅", reading: "eki", chinese: "车站", example: "駅はどこですか。" },
      { japanese: "切符", reading: "kippu", chinese: "车票", example: "切符を買いたいです。" },
      { japanese: "改札", reading: "kaisatsu", chinese: "检票口", example: "改札はどこですか。" },
      { japanese: "ホーム", reading: "hoomu", chinese: "站台", example: "三番ホームです。" },
      { japanese: "乗り換え", reading: "norikae", chinese: "换乘", example: "乗り換えはどこですか。" },
      { japanese: "路線図", reading: "rosenzu", chinese: "路线图", example: "路線図をください。" },
      { japanese: "次の駅", reading: "tsugi no eki", chinese: "下一站", example: "次の駅は何ですか。" },
      { japanese: "終電", reading: "shuuden", chinese: "末班车", example: "終電は何時ですか。" },
    ],

    grammar: [
      {
        pattern: "〜まで行きたいです",
        meaning: "想去到...",
        explanation: "「まで」表示到达点。「行きたい」= 想去。用来告诉站务员你要去的目的地。",
        examples: [
          { jp: "東京駅まで行きたいです。", cn: "我想去东京站。" },
          { jp: "渋谷まで行きたいです。", cn: "我想到涩谷。" },
          { jp: "空港まで行きたいです。", cn: "我想到机场。" },
        ]
      },
      {
        pattern: "〜はどう行きますか",
        meaning: "...怎么去？",
        explanation: "「どう」= 怎么，「行きます」= 去。询问去某个地方的方法。非常实用的问路句型。",
        examples: [
          { jp: "新宿はどう行きますか。", cn: "新宿怎么去？" },
          { jp: "この電車は東京駅に行きますか。", cn: "这趟电车到东京站吗？" },
        ]
      },
      {
        pattern: "〜で降ります",
        meaning: "在...下车",
        explanation: "「で」表示在某处，「降ります」= 下车。告诉司机或确认在哪里下车。",
        examples: [
          { jp: "次の駅で降ります。", cn: "在下一站下车。" },
          { jp: "新宿で降ります。", cn: "在新宿下车。" },
        ]
      }
    ],

    dialogueScene: "在JR车站买票台前",
    dialogue: [
      { speaker: "A", jp: "すみません、渋谷まで行きたいです。", cn: "请问，我想去涩谷。" },
      { speaker: "B", jp: "山手線で行けますよ。三番ホームです。", cn: "可以坐山手线。在3号站台。" },
      { speaker: "A", jp: "切符はいくらですか。", cn: "车票多少钱？" },
      { speaker: "B", jp: "百七十円です。Suicaも使えますよ。", cn: "170日元。也可以用Suica。" },
      { speaker: "A", jp: "Suicaでお願いします。何分かかりますか。", cn: "用Suica。需要多长时间？" },
      { speaker: "B", jp: "十五分ぐらいです。", cn: "大约15分钟。" },
    ],

    breakdown: [
      {
        sentence: "渋谷まで行きたいです。",
        parts: [
          { word: "渋谷", explain: "涩谷（地名，しぶや）" },
          { word: "まで", explain: "到...为止（助词，表示终点）" },
          { word: "行きたい", explain: "想去（「行く」的愿望形）" },
          { word: "です", explain: "礼貌结尾" },
        ]
      },
      {
        sentence: "山手線で行けますよ。",
        parts: [
          { word: "山手線", explain: "山手线（やまのてせん，东京环线）" },
          { word: "で", explain: "用/乘坐（助词，表示手段）" },
          { word: "行けます", explain: "可以去（「行く」的可能形礼貌体）" },
          { word: "よ", explain: "语气词，表示提供信息" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "请用日语说「我想去东京站」", answer: "東京駅まで行きたいです" },
      { type: "choose", question: "「乗り換え」的意思是？", options: ["上车", "下车", "换乘", "等车"], answer: "换乘" },
      { type: "fill", question: "山手線（　）行けますよ。", answer: "で" },
      { type: "speak", question: "练习说：すみません、渋谷まで行きたいです。", answer: "すみません、渋谷まで行きたいです。" },
    ],

    culture: "日本电车系统非常准时和高效。<strong>山手線</strong>（やまのてせん）是东京最重要的环线。车内请保持安静，手机调为静音模式。高峰期（7:30-9:30）会非常拥挤。在车站内，绿色标志是<strong>JR线</strong>，各种颜色标记是不同的<strong>私铁</strong>和<strong>地下鉄</strong>。",

    drama: {
      title: "電車男（电车男）",
      info: "整部剧以电车为背景",
      note: "虽然是爱情喜剧，但能看到大量的电车站场景和日常用语。",
      searchKeyword: "電車男 ドラマ 電車 場面",
    }
  },

  // ============================================================
  // DAY 6 - タクシー Taxi
  // ============================================================
  {
    day: 6,
    title: "タクシーに乗る — 乘坐出租车",
    titleShort: "出租车",
    subtitle: "学会打车、告知目的地、处理付款",
    scene: "出租车",

    vocabulary: [
      { japanese: "タクシー", reading: "takushii", chinese: "出租车", example: "タクシーをお願いします。" },
      { japanese: "ここ", reading: "koko", chinese: "这里", example: "ここで止めてください。" },
      { japanese: "そこ", reading: "soko", chinese: "那里", example: "そこで降ります。" },
      { japanese: "右", reading: "migi", chinese: "右边", example: "右に曲がってください。" },
      { japanese: "左", reading: "hidari", chinese: "左边", example: "左に曲がってください。" },
      { japanese: "止まる", reading: "tomaru", chinese: "停下", example: "ここで止まってください。" },
      { japanese: "住所", reading: "juusho", chinese: "地址", example: "住所はこれです。" },
      { japanese: "クレジットカード", reading: "kurejitto kaado", chinese: "信用卡", example: "クレジットカードは使えますか。" },
    ],

    grammar: [
      {
        pattern: "〜まで行ってください",
        meaning: "请开到...",
        explanation: "「行って」是「行く」的て形，「ください」是请求。对出租车司机说目的地的标准句型。",
        examples: [
          { jp: "ホテルまで行ってください。", cn: "请开到酒店。" },
          { jp: "東京タワーまで行ってください。", cn: "请开到东京塔。" },
          { jp: "この住所まで行ってください。", cn: "请开到这个地址。" },
        ]
      },
      {
        pattern: "〜てください",
        meaning: "请...",
        explanation: "て形 + ください = 请求对方做某事。这是日语中礼貌请求的核心句型，非常万能。",
        examples: [
          { jp: "ここで止まってください。", cn: "请在这里停车。" },
          { jp: "右に曲がってください。", cn: "请右转。" },
          { jp: "ゆっくり走ってください。", cn: "请开慢一点。" },
        ]
      },
      {
        pattern: "〜は使えますか",
        meaning: "能用...吗？",
        explanation: "「使えます」是「使う」（使用）的可能形。问是否可以使用某种支付方式或服务。",
        examples: [
          { jp: "クレジットカードは使えますか。", cn: "能用信用卡吗？" },
          { jp: "Suicaは使えますか。", cn: "能用Suica吗？" },
        ]
      }
    ],

    dialogueScene: "从酒店乘出租车去浅草寺",
    dialogue: [
      { speaker: "A", jp: "浅草寺まで行ってください。", cn: "请开到浅草寺。" },
      { speaker: "B", jp: "はい、わかりました。", cn: "好的，明白了。" },
      { speaker: "A", jp: "だいたい何分かかりますか。", cn: "大概要多长时间？" },
      { speaker: "B", jp: "二十分ぐらいです。", cn: "大约20分钟。" },
      { speaker: "A", jp: "すみません、クレジットカードは使えますか。", cn: "请问，能用信用卡吗？" },
      { speaker: "B", jp: "はい、使えますよ。", cn: "可以用的。" },
      { speaker: "A", jp: "ここで止まってください。ありがとうございます。", cn: "请在这里停。谢谢。" },
    ],

    breakdown: [
      {
        sentence: "浅草寺まで行ってください。",
        parts: [
          { word: "浅草寺", explain: "浅草寺（せんそうじ，东京著名寺庙）" },
          { word: "まで", explain: "到...（助词）" },
          { word: "行って", explain: "「行く」的て形" },
          { word: "ください", explain: "请（请求）" },
        ]
      },
      {
        sentence: "クレジットカードは使えますか。",
        parts: [
          { word: "クレジットカード", explain: "信用卡（外来语）" },
          { word: "は", explain: "主题助词" },
          { word: "使えます", explain: "能使用（「使う」的可能形）" },
          { word: "か", explain: "疑问助词" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "请用日语说「请在这里停车」", answer: "ここで止まってください" },
      { type: "choose", question: "「右に曲がってください」是什么意思？", options: ["请直走", "请右转", "请左转", "请停车"], answer: "请右转" },
      { type: "fill", question: "ホテル（　）行ってください。", answer: "まで" },
      { type: "speak", question: "练习说：すみません、東京タワーまで行ってください。", answer: "すみません、東京タワーまで行ってください。" },
    ],

    culture: "日本出租车的车门是<strong>自动开关</strong>的，不用自己开门。左后方车门会自动打开，下车时也不用关门。出租车起步价在东京约为<strong>500日元</strong>。日本出租车司机服务非常好，不需要给小费。给小费反而可能让司机困惑。",

    drama: {
      title: "東京タクシー（东京出租车）",
      info: "关于出租车司机的日剧",
      note: "可以看到日本出租车内的真实对话场景和礼仪。",
      searchKeyword: "テルマエロマエ 日本語 シーン",
    }
  },

  // ============================================================
  // DAY 7 - Week 1 復習 Review
  // ============================================================
  {
    day: 7,
    title: "第一周まとめ — 第一周总复习",
    titleShort: "Week1 复习",
    subtitle: "回顾本周所学，巩固基础",
    scene: "复习日",

    vocabulary: [
      { japanese: "復習", reading: "fukushuu", chinese: "复习", example: "今日は復習しましょう。" },
      { japanese: "覚える", reading: "oboeru", chinese: "记住", example: "単語を覚えましょう。" },
      { japanese: "練習", reading: "renshuu", chinese: "练习", example: "毎日練習しましょう。" },
      { japanese: "大丈夫", reading: "daijoubu", chinese: "没关系/没问题", example: "大丈夫ですか。" },
      { japanese: "わかりました", reading: "wakarimashita", chinese: "明白了", example: "はい、わかりました。" },
      { japanese: "もう一度", reading: "mou ichido", chinese: "再一次", example: "もう一度お願いします。" },
    ],

    grammar: [
      {
        pattern: "Week 1 核心句型复习",
        meaning: "本周5大必会句型",
        explanation: "这一周我们学了最基础也最实用的旅行日语句型。以下是必须熟练掌握的核心句型，确保能脱口而出。",
        examples: [
          { jp: "〜をお願いします。", cn: "请给我...（万能请求句）" },
          { jp: "〜はどこですか。", cn: "...在哪里？（问路神器）" },
          { jp: "〜はいくらですか。", cn: "...多少钱？（购物必备）" },
          { jp: "〜まで行きたいです。", cn: "想去...（告知目的地）" },
          { jp: "〜てください。", cn: "请...（礼貌请求）" },
        ]
      },
    ],

    dialogueScene: "综合场景 — 模拟从机场到酒店的完整流程",
    dialogue: [
      { speaker: "A", jp: "すみません、タクシー乗り場はどこですか。", cn: "请问，出租车乘车处在哪里？" },
      { speaker: "B", jp: "あちらです。出口の右です。", cn: "在那边。出口的右边。" },
      { speaker: "A", jp: "このホテルまで行ってください。", cn: "请开到这个酒店。" },
      { speaker: "B", jp: "はい。三十分ぐらいかかります。", cn: "好的。大约要30分钟。" },
      { speaker: "A", jp: "チェックインをお願いします。", cn: "请办理入住。" },
      { speaker: "B", jp: "パスポートをお願いします。", cn: "请出示护照。" },
      { speaker: "A", jp: "はい。Wi-Fiのパスワードをください。", cn: "好的。请给我WiFi密码。" },
      { speaker: "B", jp: "こちらです。", cn: "在这里。" },
    ],

    breakdown: [
      {
        sentence: "このホテルまで行ってください。",
        parts: [
          { word: "この", explain: "这个（指示词，修饰名词）" },
          { word: "ホテル", explain: "酒店（外来语）" },
          { word: "まで", explain: "到（终点助词）" },
          { word: "行って", explain: "去（「行く」的て形）" },
          { word: "ください", explain: "请（请求）" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说：请问厕所在哪里？", answer: "すみません、トイレはどこですか" },
      { type: "translate", question: "用日语说：我想去新宿", answer: "新宿まで行きたいです" },
      { type: "choose", question: "在酒店要求办入住该说？", options: ["チェックアウトをお願いします", "チェックインをお願いします", "予約をお願いします", "部屋をお願いします"], answer: "チェックインをお願いします" },
      { type: "speak", question: "请完整模拟：向出租车司机表示想去东京塔，然后问需要多长时间", answer: "東京タワーまで行ってください。何分かかりますか。" },
    ],

    culture: "经过第一周的学习，你已经掌握了<strong>到达日本后的基本生存日语</strong>。下周我们将进入餐饮和住宿的实用场景。记住，日本人非常友善，即使你的日语不太流利，只要态度礼貌（多用すみません和ありがとうございます），他们都会热心帮助你。",

    drama: {
      title: "テルマエ・ロマエ（罗马浴场）",
      info: "电影版 — 外国人在日本的文化冲突",
      note: "轻松的喜剧，可以看到外国人在日本旅行时的各种有趣场景。",
      searchKeyword: "テルマエロマエ 旅行 日本語会話",
    }
  },

  // ============================================================
  // DAY 8 - ホテルチェックイン Hotel Check-in
  // ============================================================
  {
    day: 8,
    title: "ホテルチェックイン — 酒店入住",
    titleShort: "酒店入住",
    subtitle: "掌握预订确认、房间要求、设施询问",
    scene: "酒店前台",

    vocabulary: [
      { japanese: "予約", reading: "yoyaku", chinese: "预订", example: "予約しています。" },
      { japanese: "部屋", reading: "heya", chinese: "房间", example: "部屋は何階ですか。" },
      { japanese: "鍵", reading: "kagi", chinese: "钥匙", example: "鍵をお願いします。" },
      { japanese: "朝食", reading: "choushoku", chinese: "早餐", example: "朝食は何時ですか。" },
      { japanese: "何階", reading: "nangai/nankai", chinese: "几楼", example: "レストランは何階ですか。" },
      { japanese: "エレベーター", reading: "erebeetaa", chinese: "电梯", example: "エレベーターはどこですか。" },
      { japanese: "チェックアウト", reading: "chekkuauto", chinese: "退房", example: "チェックアウトは何時ですか。" },
      { japanese: "禁煙", reading: "kinen", chinese: "禁烟", example: "禁煙ルームをお願いします。" },
    ],

    grammar: [
      {
        pattern: "〜しています",
        meaning: "已经...了/正在...",
        explanation: "「〜しています」是进行时或状态持续。「予約しています」= 已经预订了（表示预订的状态一直持续到现在）。",
        examples: [
          { jp: "予約しています。王です。", cn: "我有预订。姓王。" },
          { jp: "待っています。", cn: "我在等着。" },
        ]
      },
      {
        pattern: "〜は何時ですか",
        meaning: "...是几点？",
        explanation: "问时间安排的固定句型。「何時」= 几点。酒店里问早餐时间、退房时间等都用这个句型。",
        examples: [
          { jp: "朝食は何時ですか。", cn: "早餐几点？" },
          { jp: "チェックアウトは何時ですか。", cn: "退房几点？" },
          { jp: "門限は何時ですか。", cn: "门禁几点？" },
        ]
      },
      {
        pattern: "〜はありますか",
        meaning: "有...吗？",
        explanation: "「あります」= 有（用于物品）。询问酒店是否提供某项设施或服务。",
        examples: [
          { jp: "Wi-Fiはありますか。", cn: "有WiFi吗？" },
          { jp: "アメニティはありますか。", cn: "有洗漱用品吗？" },
          { jp: "コインランドリーはありますか。", cn: "有自助洗衣房吗？" },
        ]
      }
    ],

    dialogueScene: "到达酒店前台办理入住",
    dialogue: [
      { speaker: "A", jp: "こんにちは。予約しています。王です。", cn: "你好。我有预订。我姓王。" },
      { speaker: "B", jp: "王様ですね。確認いたします。禁煙のシングルルームですね。", cn: "王先生对吧。我确认一下。禁烟单人间对吗。" },
      { speaker: "A", jp: "はい、そうです。", cn: "是的，没错。" },
      { speaker: "B", jp: "八階のお部屋です。こちらが鍵です。", cn: "在8楼。这是钥匙。" },
      { speaker: "A", jp: "朝食は何時ですか。", cn: "早餐几点？" },
      { speaker: "B", jp: "朝七時から九時半までです。一階のレストランです。", cn: "早上7点到9点半。在1楼餐厅。" },
      { speaker: "A", jp: "Wi-Fiはありますか。", cn: "有WiFi吗？" },
      { speaker: "B", jp: "はい。パスワードはお部屋にあります。", cn: "有的。密码在房间里。" },
    ],

    breakdown: [
      {
        sentence: "予約しています。王です。",
        parts: [
          { word: "予約", explain: "预订（名词）" },
          { word: "しています", explain: "已经做了/正在做（持续状态）" },
          { word: "王", explain: "王（姓氏）" },
          { word: "です", explain: "是" },
        ]
      },
      {
        sentence: "朝七時から九時半までです。",
        parts: [
          { word: "朝", explain: "早上" },
          { word: "七時", explain: "七点" },
          { word: "から", explain: "从（起点）" },
          { word: "九時半", explain: "九点半" },
          { word: "まで", explain: "到（终点）" },
          { word: "です", explain: "是" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "请用日语说「我有预订，我姓王」", answer: "予約しています。王です" },
      { type: "choose", question: "问「退房几点？」该说", options: ["チェックインは何時ですか", "朝食は何時ですか", "チェックアウトは何時ですか", "部屋は何階ですか"], answer: "チェックアウトは何時ですか" },
      { type: "fill", question: "Wi-Fi（　）ありますか。", answer: "は" },
      { type: "speak", question: "练习说：予約しています。禁煙ルームをお願いします。", answer: "予約しています。禁煙ルームをお願いします。" },
    ],

    culture: "日本酒店的<strong>チェックイン</strong>通常在下午3点以后，<strong>チェックアウト</strong>一般在上午10-11点。日本酒店房间虽然小，但设施非常齐全。大多数酒店提供免费洗漱用品（アメニティ）。很多酒店有<strong>大浴場</strong>（公共浴池），值得体验。",

    drama: {
      title: "ホテルコンシェルジュ（酒店礼宾部）",
      info: "全剧 — 以酒店为舞台的日剧",
      note: "可以看到日本酒店的服务用语和礼仪标准。",
      searchKeyword: "ホテルコンシェルジュ チェックイン フロント 日本語",
    }
  },

  // ============================================================
  // DAY 9 - ホテルでのお願い Hotel Requests
  // ============================================================
  {
    day: 9,
    title: "ホテルでのお願い — 酒店内的请求",
    titleShort: "酒店请求",
    subtitle: "房间问题怎么办？学会在酒店解决各种小问题",
    scene: "酒店房间",

    vocabulary: [
      { japanese: "タオル", reading: "taoru", chinese: "毛巾", example: "タオルをもう一枚ください。" },
      { japanese: "枕", reading: "makura", chinese: "枕头", example: "枕をもう一つお願いします。" },
      { japanese: "エアコン", reading: "eakon", chinese: "空调", example: "エアコンが効きません。" },
      { japanese: "お湯", reading: "oyu", chinese: "热水", example: "お湯が出ません。" },
      { japanese: "掃除", reading: "souji", chinese: "打扫", example: "掃除をお願いします。" },
      { japanese: "壊れている", reading: "kowareteiru", chinese: "坏了", example: "テレビが壊れています。" },
      { japanese: "うるさい", reading: "urusai", chinese: "吵/响", example: "隣がうるさいです。" },
      { japanese: "静か", reading: "shizuka", chinese: "安静", example: "静かな部屋がいいです。" },
    ],

    grammar: [
      {
        pattern: "〜が〜ません",
        meaning: "...不.../...没...",
        explanation: "「が」标记主语，动词否定用「ません」。报告房间问题的核心句型。「出ません」= 不出来，「効きません」= 不起作用。",
        examples: [
          { jp: "お湯が出ません。", cn: "热水出不来。" },
          { jp: "エアコンが効きません。", cn: "空调不工作。" },
          { jp: "テレビがつきません。", cn: "电视打不开。" },
        ]
      },
      {
        pattern: "〜をもう一つください",
        meaning: "请再给我一个...",
        explanation: "「もう」= 再/又，「一つ」= 一个。请求追加物品的句型。注意计数因物品形状不同而变化。",
        examples: [
          { jp: "タオルをもう一枚ください。", cn: "请再给我一条毛巾。" },
          { jp: "枕をもう一つください。", cn: "请再给我一个枕头。" },
          { jp: "毛布をもう一枚お願いします。", cn: "请再给我一条毯子。" },
        ]
      },
      {
        pattern: "〜が壊れています",
        meaning: "...坏了",
        explanation: "「壊れています」= 坏了（处于坏掉的状态）。报告设施故障用。",
        examples: [
          { jp: "シャワーが壊れています。", cn: "淋浴坏了。" },
          { jp: "鍵が壊れています。", cn: "钥匙/锁坏了。" },
          { jp: "ドライヤーが壊れています。", cn: "吹风机坏了。" },
        ]
      }
    ],

    dialogueScene: "打电话到前台报告房间问题",
    dialogue: [
      { speaker: "A", jp: "すみません、部屋のエアコンが効きません。", cn: "不好意思，房间的空调不工作了。" },
      { speaker: "B", jp: "申し訳ございません。すぐ確認します。", cn: "非常抱歉。马上确认。" },
      { speaker: "A", jp: "それから、タオルをもう二枚お願いします。", cn: "另外，请再给我两条毛巾。" },
      { speaker: "B", jp: "はい、すぐにお持ちします。", cn: "好的，马上送过去。" },
      { speaker: "A", jp: "あと、明日の朝、六時にモーニングコールをお願いします。", cn: "还有，请明天早上6点叫醒我。" },
      { speaker: "B", jp: "かしこまりました。六時ですね。", cn: "知道了。6点对吧。" },
    ],

    breakdown: [
      {
        sentence: "部屋のエアコンが効きません。",
        parts: [
          { word: "部屋の", explain: "房间的（「の」= 的）" },
          { word: "エアコン", explain: "空调（外来语）" },
          { word: "が", explain: "主语助词" },
          { word: "効きません", explain: "不起作用（「効く」的否定礼貌体）" },
        ]
      },
      {
        sentence: "すぐにお持ちします。",
        parts: [
          { word: "すぐに", explain: "马上（副词）" },
          { word: "お持ちします", explain: "给您送去（「持つ」的敬语形式）" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「热水出不来」", answer: "お湯が出ません" },
      { type: "choose", question: "「壊れています」是什么意思？", options: ["正在修理", "坏了", "很旧了", "打开了"], answer: "坏了" },
      { type: "fill", question: "タオル（　）もう一枚ください。", answer: "を" },
      { type: "speak", question: "练习说：すみません、シャワーが壊れています。", answer: "すみません、シャワーが壊れています。" },
    ],

    culture: "日本酒店服务非常周到。遇到问题直接打房间电话到前台，他们会很快处理。前台常用的敬语回复包括「<strong>かしこまりました</strong>」（知道了，比わかりました更正式）和「<strong>申し訳ございません</strong>」（非常抱歉）。不用担心语言不通，大多数酒店前台至少会基本英语。",

    drama: {
      title: "マスカレード・ホテル（假面饭店）",
      info: "木村拓哉主演 — 以高级酒店为舞台",
      note: "可以看到酒店员工的标准服务用语和应对方式。",
      searchKeyword: "グランメゾン東京 ホテル 接客 サービス",
    }
  },

  // ============================================================
  // DAY 10 - レストラン入店 Entering a Restaurant
  // ============================================================
  {
    day: 10,
    title: "レストランに入る — 进入餐厅",
    titleShort: "进入餐厅",
    subtitle: "学会预约、入座、看菜单的基本表达",
    scene: "餐厅门口",

    vocabulary: [
      { japanese: "何名様", reading: "nanmeisama", chinese: "几位", example: "何名様ですか。" },
      { japanese: "二人", reading: "futari", chinese: "两个人", example: "二人です。" },
      { japanese: "席", reading: "seki", chinese: "座位", example: "窓際の席がいいです。" },
      { japanese: "メニュー", reading: "menyuu", chinese: "菜单", example: "メニューをお願いします。" },
      { japanese: "窓際", reading: "madogiwa", chinese: "靠窗", example: "窓際がいいです。" },
      { japanese: "個室", reading: "koshitsu", chinese: "包间", example: "個室はありますか。" },
      { japanese: "禁煙席", reading: "kinenseki", chinese: "禁烟座", example: "禁煙席をお願いします。" },
      { japanese: "待つ", reading: "matsu", chinese: "等", example: "どのくらい待ちますか。" },
    ],

    grammar: [
      {
        pattern: "〜がいいです",
        meaning: "想要.../...好",
        explanation: "表达偏好和选择的句型。「が」标记想要的东西，「いい」= 好。",
        examples: [
          { jp: "窓際の席がいいです。", cn: "想要靠窗的座位。" },
          { jp: "禁煙席がいいです。", cn: "想要禁烟座。" },
          { jp: "静かな席がいいです。", cn: "想要安静的座位。" },
        ]
      },
      {
        pattern: "どのくらい〜ますか",
        meaning: "大约多久/多少...？",
        explanation: "「どのくらい」= 大约多少。问等待时间、距离等。",
        examples: [
          { jp: "どのくらい待ちますか。", cn: "大约等多久？" },
          { jp: "どのくらいかかりますか。", cn: "大约需要多长时间？" },
        ]
      },
    ],

    dialogueScene: "晚上走进一家日式餐厅",
    dialogue: [
      { speaker: "B", jp: "いらっしゃいませ。何名様ですか。", cn: "欢迎光临。几位？" },
      { speaker: "A", jp: "二人です。", cn: "两个人。" },
      { speaker: "B", jp: "禁煙席と喫煙席、どちらがよろしいですか。", cn: "禁烟座和吸烟座，您选哪个？" },
      { speaker: "A", jp: "禁煙席をお願いします。窓際がいいです。", cn: "请给我禁烟座。想要靠窗的。" },
      { speaker: "B", jp: "かしこまりました。こちらへどうぞ。", cn: "知道了。请往这边走。" },
      { speaker: "A", jp: "すみません、メニューをお願いします。", cn: "请给我菜单。" },
      { speaker: "B", jp: "はい、こちらメニューです。英語のメニューもありますよ。", cn: "好的，这是菜单。也有英语菜单哦。" },
    ],

    breakdown: [
      {
        sentence: "何名様ですか。",
        parts: [
          { word: "何", explain: "几/什么（疑问词）" },
          { word: "名様", explain: "位（「名」的敬语，用于数人）" },
          { word: "ですか", explain: "是？（疑问）" },
        ]
      },
      {
        sentence: "窓際がいいです。",
        parts: [
          { word: "窓際", explain: "靠窗的位置" },
          { word: "が", explain: "主语/偏好助词" },
          { word: "いいです", explain: "好/想要" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「两个人」", answer: "二人です" },
      { type: "choose", question: "服务员问「何名様ですか」是在问？", options: ["要点什么", "几位", "预约了吗", "想坐哪里"], answer: "几位" },
      { type: "fill", question: "禁煙席（　）お願いします。", answer: "を" },
      { type: "speak", question: "练习说：二人です。窓際の席がいいです。", answer: "二人です。窓際の席がいいです。" },
    ],

    culture: "日本餐厅在门口通常会有<strong>食品模型</strong>（食品サンプル）展示，方便你选择。进入餐厅后等待店员引导入座，不要自己找位子。许多餐厅提供<strong>おしぼり</strong>（热毛巾/湿巾），用来擦手的，不是擦脸的。",

    drama: {
      title: "孤独のグルメ（孤独的美食家）",
      info: "任意一集 — 主角进入餐厅的场景",
      note: "观察从进门到入座的完整流程：いらっしゃいませ → 何名様 → 席の案内。",
      searchKeyword: "深夜食堂 いらっしゃい 注文",
    }
  },

  // ============================================================
  // DAY 11 - 注文する Ordering Food
  // ============================================================
  {
    day: 11,
    title: "注文する — 点餐",
    titleShort: "点餐",
    subtitle: "从读菜单到下单，搞定日本餐厅点餐全流程",
    scene: "餐厅内",

    vocabulary: [
      { japanese: "注文", reading: "chuumon", chinese: "点餐/订单", example: "注文をお願いします。" },
      { japanese: "おすすめ", reading: "osusume", chinese: "推荐", example: "おすすめは何ですか。" },
      { japanese: "定食", reading: "teishoku", chinese: "套餐/定食", example: "焼き魚定食をください。" },
      { japanese: "飲み物", reading: "nomimono", chinese: "饮品", example: "飲み物は何がありますか。" },
      { japanese: "ビール", reading: "biiru", chinese: "啤酒", example: "生ビールをお願いします。" },
      { japanese: "お水", reading: "omizu", chinese: "水", example: "お水をください。" },
      { japanese: "お会計", reading: "okaikei", chinese: "结账", example: "お会計をお願いします。" },
      { japanese: "美味しい", reading: "oishii", chinese: "好吃", example: "とても美味しいです。" },
    ],

    grammar: [
      {
        pattern: "〜をください / 〜をお願いします",
        meaning: "请给我...",
        explanation: "点餐的核心句型。两者意思相近，「お願いします」稍微更礼貌。直接说菜名+をください即可。",
        examples: [
          { jp: "ラーメンをください。", cn: "请给我拉面。" },
          { jp: "生ビールを二つお願いします。", cn: "请给我两杯扎啤。" },
          { jp: "これとこれをください。", cn: "请给我这个和这个。" },
        ]
      },
      {
        pattern: "〜は何がありますか",
        meaning: "有什么...？",
        explanation: "询问可选项目的句型。「何が」= 有什么。",
        examples: [
          { jp: "飲み物は何がありますか。", cn: "有什么饮品？" },
          { jp: "デザートは何がありますか。", cn: "有什么甜点？" },
        ]
      },
      {
        pattern: "〜にします",
        meaning: "我要.../我选...",
        explanation: "做选择时使用。「にする」= 决定要/选择。",
        examples: [
          { jp: "私はラーメンにします。", cn: "我要拉面。" },
          { jp: "ビールにします。", cn: "我选啤酒。" },
        ]
      }
    ],

    dialogueScene: "在一家居酒屋风格的餐厅点餐",
    dialogue: [
      { speaker: "B", jp: "ご注文はお決まりですか。", cn: "您决定好要点什么了吗？" },
      { speaker: "A", jp: "すみません、おすすめは何ですか。", cn: "请问，有什么推荐的？" },
      { speaker: "B", jp: "今日は焼き魚定食がおすすめです。", cn: "今天推荐烤鱼定食。" },
      { speaker: "A", jp: "じゃあ、それにします。あと、生ビールをお願いします。", cn: "那我就要那个吧。另外，请给我一杯扎啤。" },
      { speaker: "B", jp: "はい、少々お待ちください。", cn: "好的，请稍等。" },
      { speaker: "A", jp: "（食後）とても美味しかったです。お会計をお願いします。", cn: "（餐后）非常好吃。请结账。" },
    ],

    breakdown: [
      {
        sentence: "おすすめは何ですか。",
        parts: [
          { word: "おすすめ", explain: "推荐的东西" },
          { word: "は", explain: "主题助词" },
          { word: "何", explain: "什么" },
          { word: "ですか", explain: "是什么？" },
        ]
      },
      {
        sentence: "じゃあ、それにします。",
        parts: [
          { word: "じゃあ", explain: "那么（口语）" },
          { word: "それ", explain: "那个" },
          { word: "に", explain: "助词（选择的标记）" },
          { word: "します", explain: "决定/要（选择的表达）" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「请给我拉面」", answer: "ラーメンをください" },
      { type: "choose", question: "服务员说完菜品后你决定要的话该说？", options: ["それをください", "それにします", "それがいいです", "以上都可以"], answer: "以上都可以" },
      { type: "fill", question: "お会計（　）お願いします。", answer: "を" },
      { type: "speak", question: "练习说：おすすめは何ですか。生ビールをお願いします。", answer: "おすすめは何ですか。生ビールをお願いします。" },
    ],

    culture: "日本餐厅的<strong>お通し</strong>（小菜/前菜）是自动上的，会收取一定费用（通常300-500日元）。结账时通常拿着账单去收银台付款，而不是在座位上付。说「<strong>ごちそうさまでした</strong>」（多谢款待）是用餐结束后的礼貌用语。",

    drama: {
      title: "孤独のグルメ（孤独的美食家）",
      info: "任意一集 — 主角点餐的完整过程",
      note: "观察点餐时的对话节奏：先看菜单 → 问推荐 → 做决定 → 下单。",
      searchKeyword: "深夜食堂 注文 お決まりですか",
    }
  },

  // ============================================================
  // DAY 12 - 居酒屋 Izakaya
  // ============================================================
  {
    day: 12,
    title: "居酒屋で — 在居酒屋",
    titleShort: "居酒屋",
    subtitle: "体验日本夜生活，学会居酒屋专用表达",
    scene: "居酒屋",

    vocabulary: [
      { japanese: "乾杯", reading: "kanpai", chinese: "干杯", example: "乾杯！" },
      { japanese: "とりあえず", reading: "toriaezu", chinese: "先来/首先", example: "とりあえずビール！" },
      { japanese: "焼酎", reading: "shouchu", chinese: "烧酒", example: "焼酎のロックをお願いします。" },
      { japanese: "お酒", reading: "osake", chinese: "酒", example: "お酒は何がありますか。" },
      { japanese: "つまみ", reading: "tsumami", chinese: "下酒菜", example: "つまみを頼みましょう。" },
      { japanese: "枝豆", reading: "edamame", chinese: "毛豆", example: "枝豆をください。" },
      { japanese: "焼き鳥", reading: "yakitori", chinese: "烤鸡肉串", example: "焼き鳥の盛り合わせをお願いします。" },
      { japanese: "飲み放題", reading: "nomihoudai", chinese: "畅饮", example: "飲み放題はありますか。" },
    ],

    grammar: [
      {
        pattern: "〜ましょう",
        meaning: "...吧/让我们...",
        explanation: "「ましょう」是劝诱/提议的形式，相当于英语的 Let's...。邀请别人一起做某事。",
        examples: [
          { jp: "乾杯しましょう。", cn: "干杯吧。" },
          { jp: "もう一杯頼みましょう。", cn: "再点一杯吧。" },
          { jp: "そろそろ帰りましょう。", cn: "差不多回去吧。" },
        ]
      },
      {
        pattern: "〜にする / 〜でお願いします",
        meaning: "要.../用...",
        explanation: "选择特定的量、口味或做法。在居酒屋经常需要指定细节。",
        examples: [
          { jp: "焼酎はロックでお願いします。", cn: "烧酒要加冰的。" },
          { jp: "塩でお願いします。", cn: "要盐味的。" },
          { jp: "大ジョッキでお願いします。", cn: "要大杯的。" },
        ]
      }
    ],

    dialogueScene: "和朋友/同行者去居酒屋",
    dialogue: [
      { speaker: "B", jp: "いらっしゃいませ。何名様ですか。", cn: "欢迎光临。几位？" },
      { speaker: "A", jp: "三人です。飲み放題コースはありますか。", cn: "三个人。有畅饮套餐吗？" },
      { speaker: "B", jp: "はい、二時間飲み放題で三千円です。", cn: "有的，2小时畅饮3000日元。" },
      { speaker: "A", jp: "それでお願いします。とりあえずビールを三つ。", cn: "就这个吧。先来三杯啤酒。" },
      { speaker: "B", jp: "はい。お食事はいかがですか。", cn: "好的。吃的要点什么？" },
      { speaker: "A", jp: "枝豆と焼き鳥の盛り合わせをお願いします。", cn: "请给我毛豆和烤鸡肉串拼盘。" },
      { speaker: "A", jp: "乾杯！", cn: "干杯！" },
    ],

    breakdown: [
      {
        sentence: "とりあえずビールを三つ。",
        parts: [
          { word: "とりあえず", explain: "先来/首先（副词，非常口语化）" },
          { word: "ビール", explain: "啤酒（外来语）" },
          { word: "を", explain: "宾语助词" },
          { word: "三つ", explain: "三个/三杯（みっつ）" },
        ]
      },
      {
        sentence: "二時間飲み放題で三千円です。",
        parts: [
          { word: "二時間", explain: "两小时" },
          { word: "飲み放題", explain: "随便喝/畅饮" },
          { word: "で", explain: "助词（条件/价格）" },
          { word: "三千円", explain: "3000日元" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「先来啤酒！」", answer: "とりあえずビール" },
      { type: "choose", question: "「飲み放題」是什么意思？", options: ["禁止饮酒", "畅饮/随便喝", "酒水另付", "限量供应"], answer: "畅饮/随便喝" },
      { type: "fill", question: "乾杯（　）ましょう。", answer: "し" },
      { type: "speak", question: "练习说：とりあえず生ビールを三つお願いします。乾杯！", answer: "とりあえず生ビールを三つお願いします。乾杯！" },
    ],

    culture: "「<strong>とりあえずビール</strong>」（先来啤酒）是居酒屋文化的经典台词。日本人喝酒前一定要先等所有人的酒到齐，然后一起说「<strong>乾杯</strong>」。注意不要自己给自己倒酒，应该互相倒酒。离开时门口通常会有人说「<strong>ありがとうございました</strong>」。",

    drama: {
      title: "深夜食堂",
      info: "全剧 — 深夜小食堂的故事",
      note: "虽然不是居酒屋，但能看到日本人在小餐馆中的真实对话和点餐方式。",
      searchKeyword: "居酒屋 お通し ラストオーダー 日本語",
    }
  },

  // ============================================================
  // DAY 13 - カフェ・コンビニ Cafe & Convenience Store
  // ============================================================
  {
    day: 13,
    title: "カフェとコンビニ — 咖啡厅和便利店",
    titleShort: "咖啡厅便利店",
    subtitle: "日常最高频的场所，轻松搞定买东西",
    scene: "日常购物",

    vocabulary: [
      { japanese: "コーヒー", reading: "koohii", chinese: "咖啡", example: "コーヒーをお願いします。" },
      { japanese: "ホット", reading: "hotto", chinese: "热的", example: "ホットでお願いします。" },
      { japanese: "アイス", reading: "aisu", chinese: "冰的", example: "アイスコーヒーをください。" },
      { japanese: "サイズ", reading: "saizu", chinese: "尺寸/大小", example: "Mサイズでお願いします。" },
      { japanese: "テイクアウト", reading: "teikuauto", chinese: "外带", example: "テイクアウトでお願いします。" },
      { japanese: "店内", reading: "tennai", chinese: "堂食", example: "店内でお願いします。" },
      { japanese: "温める", reading: "atatameru", chinese: "加热", example: "温めてください。" },
      { japanese: "袋", reading: "fukuro", chinese: "袋子", example: "袋はいりません。" },
    ],

    grammar: [
      {
        pattern: "〜でお願いします",
        meaning: "请用.../要...",
        explanation: "指定方式、规格、选项时使用。「で」表示方式或选择。",
        examples: [
          { jp: "ホットでお願いします。", cn: "要热的。" },
          { jp: "テイクアウトでお願いします。", cn: "要外带。" },
          { jp: "現金でお願いします。", cn: "用现金。" },
        ]
      },
      {
        pattern: "〜はいりません",
        meaning: "不需要...",
        explanation: "「いりません」= 不需要。礼貌地拒绝不需要的东西。",
        examples: [
          { jp: "袋はいりません。", cn: "不需要袋子。" },
          { jp: "レシートはいりません。", cn: "不需要收据。" },
          { jp: "お箸はいりません。", cn: "不需要筷子。" },
        ]
      }
    ],

    dialogueScene: "在星巴克和7-11便利店",
    dialogue: [
      { speaker: "B", jp: "いらっしゃいませ。ご注文は。", cn: "欢迎光临。请问要点什么？" },
      { speaker: "A", jp: "アイスコーヒーのMサイズをお願いします。", cn: "请给我M号冰咖啡。" },
      { speaker: "B", jp: "店内ですか、テイクアウトですか。", cn: "堂食还是外带？" },
      { speaker: "A", jp: "テイクアウトでお願いします。", cn: "外带。" },
      { speaker: "B", jp: "四百円です。", cn: "400日元。" },
      { speaker: "A", jp: "Suicaでお願いします。", cn: "用Suica付。" },
    ],

    breakdown: [
      {
        sentence: "アイスコーヒーのMサイズをお願いします。",
        parts: [
          { word: "アイスコーヒー", explain: "冰咖啡（外来语）" },
          { word: "の", explain: "的（连接词）" },
          { word: "Mサイズ", explain: "M号/中杯" },
          { word: "を", explain: "宾语助词" },
          { word: "お願いします", explain: "请给我" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「要外带」", answer: "テイクアウトでお願いします" },
      { type: "choose", question: "店员问「袋はいりますか」你不要袋子怎么回？", options: ["はい", "いりません", "ください", "大丈夫"], answer: "いりません" },
      { type: "fill", question: "ホット（　）お願いします。", answer: "で" },
      { type: "speak", question: "练习说：アイスコーヒーのMサイズ、テイクアウトでお願いします。", answer: "アイスコーヒーのMサイズ、テイクアウトでお願いします。" },
    ],

    culture: "日本便利店（<strong>コンビニ</strong>）是旅行者的好搭档。24小时营业，可以买到食物、饮料、日用品，还能取现金（ATM）、打印、寄快递。店员会问你「<strong>温めますか</strong>」（要加热吗？），「<strong>お箸はいりますか</strong>」（要筷子吗？），「<strong>袋はいりますか</strong>」（要袋子吗？）。",

    drama: {
      title: "コンビニ人間（便利店人间）",
      info: "小说改编，关于便利店工作的故事",
      note: "虽然是小说/电影，但能了解日本便利店的运营和常用对话。",
      searchKeyword: "コンビニ 店員 温めますか おつり",
    }
  },

  // ============================================================
  // DAY 14 - Week 2 復習
  // ============================================================
  {
    day: 14,
    title: "第二週まとめ — 第二周总复习",
    titleShort: "Week2 复习",
    subtitle: "巩固餐饮住宿场景的核心表达",
    scene: "复习日",

    vocabulary: [
      { japanese: "注文", reading: "chuumon", chinese: "点餐", example: "注文をお願いします。" },
      { japanese: "予約", reading: "yoyaku", chinese: "预订", example: "予約しています。" },
      { japanese: "お会計", reading: "okaikei", chinese: "结账", example: "お会計をお願いします。" },
      { japanese: "おすすめ", reading: "osusume", chinese: "推荐", example: "おすすめは何ですか。" },
    ],

    grammar: [
      {
        pattern: "Week 2 核心句型",
        meaning: "本周必会句型回顾",
        explanation: "本周围绕餐饮住宿，学了以下实用句型。务必脱口而出！",
        examples: [
          { jp: "予約しています。", cn: "我有预订。" },
          { jp: "〜は何時ですか。", cn: "...几点？" },
          { jp: "〜はありますか。", cn: "有...吗？" },
          { jp: "〜が効きません / 出ません。", cn: "...不工作/出不来。" },
          { jp: "おすすめは何ですか。", cn: "有什么推荐的？" },
          { jp: "〜にします。", cn: "我要.../我选..." },
          { jp: "テイクアウトでお願いします。", cn: "外带。" },
        ]
      }
    ],

    dialogueScene: "综合场景 — 模拟一天的餐饮体验",
    dialogue: [
      { speaker: "A", jp: "おはようございます。朝食は何時までですか。", cn: "早上好。早餐到几点？" },
      { speaker: "B", jp: "九時半までです。", cn: "到9点半。" },
      { speaker: "A", jp: "（カフェで）アイスラテのLサイズ、テイクアウトでお願いします。", cn: "（在咖啡厅）大杯冰拿铁，外带。" },
      { speaker: "A", jp: "（レストランで）二人です。おすすめは何ですか。", cn: "（在餐厅）两个人。有什么推荐？" },
      { speaker: "B", jp: "今日のおすすめは天ぷら定食です。", cn: "今天推荐天妇罗定食。" },
      { speaker: "A", jp: "じゃあ、それにします。あと、お水をください。", cn: "那就要那个。另外，请给我水。" },
      { speaker: "A", jp: "美味しかったです。お会計をお願いします。", cn: "很好吃。请结账。" },
    ],

    breakdown: [
      {
        sentence: "アイスラテのLサイズ、テイクアウトでお願いします。",
        parts: [
          { word: "アイスラテ", explain: "冰拿铁" },
          { word: "のLサイズ", explain: "的L号（大杯）" },
          { word: "テイクアウト", explain: "外带" },
          { word: "で", explain: "方式助词" },
          { word: "お願いします", explain: "请" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「有什么推荐的？」", answer: "おすすめは何ですか" },
      { type: "translate", question: "用日语说「请结账」", answer: "お会計をお願いします" },
      { type: "choose", question: "「ごちそうさまでした」什么时候说？", options: ["吃饭前", "吃饭后", "进餐厅时", "点餐时"], answer: "吃饭后" },
      { type: "speak", question: "完整练习：进入餐厅说出人数 → 问推荐 → 点餐 → 结账", answer: "二人です。おすすめは何ですか。じゃあ、それにします。お会計をお願いします。" },
    ],

    culture: "到第二周结束，你已经能自信地应对日本的<strong>酒店</strong>和<strong>餐饮</strong>场景了。记住几个关键时刻：进餐厅说人数、用「おすすめ」问推荐、用「〜にします」确认选择、用「お会計」结账。下周我们进入观光和购物！",

    drama: {
      title: "グランメゾン東京（东京大饭店）",
      info: "木村拓哉主演 — 关于高级法餐厅的故事",
      note: "可以看到高端餐饮的服务用语，虽然比日常更正式，但很有参考价值。",
      searchKeyword: "重版出来 日常会話 お支払い",
    }
  },

  // ============================================================
  // DAY 15 - 道を聞く Asking Directions
  // ============================================================
  {
    day: 15,
    title: "道を聞く — 问路",
    titleShort: "问路",
    subtitle: "在日本街头不迷路，学会听懂方向指示",
    scene: "街头",

    vocabulary: [
      { japanese: "まっすぐ", reading: "massugu", chinese: "直走", example: "まっすぐ行ってください。" },
      { japanese: "曲がる", reading: "magaru", chinese: "转弯", example: "右に曲がってください。" },
      { japanese: "交差点", reading: "kousaten", chinese: "十字路口", example: "次の交差点を右です。" },
      { japanese: "信号", reading: "shingou", chinese: "红绿灯", example: "信号を左に曲がってください。" },
      { japanese: "近い", reading: "chikai", chinese: "近", example: "駅は近いですか。" },
      { japanese: "遠い", reading: "tooi", chinese: "远", example: "ちょっと遠いです。" },
      { japanese: "角", reading: "kado", chinese: "拐角", example: "あの角を曲がって。" },
      { japanese: "向こう", reading: "mukou", chinese: "对面", example: "駅は向こうにあります。" },
    ],

    grammar: [
      {
        pattern: "〜への行き方を教えてください",
        meaning: "请告诉我去...的路",
        explanation: "很礼貌的问路方式。「への」= 去...的，「行き方」= 去法/走法，「教えて」= 告诉。",
        examples: [
          { jp: "東京タワーへの行き方を教えてください。", cn: "请告诉我去东京塔怎么走。" },
          { jp: "駅への行き方を教えてください。", cn: "请告诉我去车站怎么走。" },
        ]
      },
      {
        pattern: "〜を右/左に曲がってください",
        meaning: "在...右/左转",
        explanation: "指示方向的核心句型。「交差点を右に」= 在十字路口右转。",
        examples: [
          { jp: "次の交差点を右に曲がってください。", cn: "在下个十字路口右转。" },
          { jp: "信号を左に曲がってください。", cn: "在红绿灯左转。" },
          { jp: "まっすぐ行って、二つ目の角を右です。", cn: "直走，在第二个拐角右转。" },
        ]
      },
    ],

    dialogueScene: "在东京街头找路去浅草寺",
    dialogue: [
      { speaker: "A", jp: "すみません、浅草寺への行き方を教えてください。", cn: "请问，去浅草寺怎么走？" },
      { speaker: "B", jp: "ここからまっすぐ行って、二つ目の信号を左に曲がってください。", cn: "从这里直走，在第二个红绿灯左转。" },
      { speaker: "A", jp: "左ですね。そこから近いですか。", cn: "左转对吧。从那里近吗？" },
      { speaker: "B", jp: "はい、歩いて五分ぐらいです。大きい門が見えますよ。", cn: "是的，走路大约5分钟。能看到一个大门。" },
      { speaker: "A", jp: "わかりました。ありがとうございます。", cn: "明白了。谢谢。" },
    ],

    breakdown: [
      {
        sentence: "浅草寺への行き方を教えてください。",
        parts: [
          { word: "浅草寺", explain: "浅草寺（地名）" },
          { word: "への", explain: "去...的（方向+の）" },
          { word: "行き方", explain: "走法/去的方法" },
          { word: "を", explain: "宾语助词" },
          { word: "教えて", explain: "告诉（「教える」的て形）" },
          { word: "ください", explain: "请" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语问「去车站怎么走？」", answer: "駅への行き方を教えてください" },
      { type: "choose", question: "「まっすぐ」是什么意思？", options: ["左转", "右转", "直走", "后退"], answer: "直走" },
      { type: "fill", question: "交差点（　）右に曲がってください。", answer: "を" },
      { type: "speak", question: "练习说：すみません、駅への行き方を教えてください。", answer: "すみません、駅への行き方を教えてください。" },
    ],

    culture: "日本人给路非常热心，有些人甚至会亲自带你去目的地。如果听不懂方向说明，可以说「<strong>地図で教えてもらえますか</strong>」（能在地图上给我指一下吗？），或者直接拿出手机地图让对方指。使用<strong>Google Maps</strong>时切换日语可以看到更详细的信息。",

    drama: {
      title: "東京ラブストーリー（东京爱情故事）",
      info: "经典日剧，大量东京街头场景",
      note: "观察东京的街道布局和地标建筑。",
      searchKeyword: "ドクターX 道案内 どこですか",
    }
  },

  // ============================================================
  // DAY 16 - 観光スポット Tourist Spots
  // ============================================================
  {
    day: 16,
    title: "観光スポットで — 在观光景点",
    titleShort: "观光景点",
    subtitle: "参观寺庙、神社、博物馆时的实用会话",
    scene: "观光景点",

    vocabulary: [
      { japanese: "入場料", reading: "nyuujouryou", chinese: "入场费", example: "入場料はいくらですか。" },
      { japanese: "チケット", reading: "chiketto", chinese: "票/门票", example: "チケットを二枚ください。" },
      { japanese: "営業時間", reading: "eigyou jikan", chinese: "营业时间", example: "営業時間は何時までですか。" },
      { japanese: "写真", reading: "shashin", chinese: "照片", example: "写真を撮ってもいいですか。" },
      { japanese: "お土産", reading: "omiyage", chinese: "伴手礼", example: "お土産売り場はどこですか。" },
      { japanese: "きれい", reading: "kirei", chinese: "漂亮", example: "とてもきれいです。" },
      { japanese: "すごい", reading: "sugoi", chinese: "厉害/好棒", example: "すごいですね！" },
      { japanese: "お寺", reading: "otera", chinese: "寺庙", example: "このお寺は有名です。" },
    ],

    grammar: [
      {
        pattern: "〜てもいいですか",
        meaning: "可以...吗？",
        explanation: "征求许可的核心句型。「て形 + もいいですか」= 做...也可以吗？非常有用。",
        examples: [
          { jp: "写真を撮ってもいいですか。", cn: "可以拍照吗？" },
          { jp: "ここに座ってもいいですか。", cn: "可以坐这里吗？" },
          { jp: "触ってもいいですか。", cn: "可以摸吗？" },
        ]
      },
      {
        pattern: "〜は何時までですか",
        meaning: "...到几点？",
        explanation: "问截止时间。「まで」= 到/直到。",
        examples: [
          { jp: "営業時間は何時までですか。", cn: "营业到几点？" },
          { jp: "入場は何時までですか。", cn: "入场到几点？" },
        ]
      },
    ],

    dialogueScene: "在京都金阁寺参观",
    dialogue: [
      { speaker: "A", jp: "すみません、入場料はいくらですか。", cn: "请问，入场费多少钱？" },
      { speaker: "B", jp: "大人四百円です。", cn: "成人400日元。" },
      { speaker: "A", jp: "二枚お願いします。写真を撮ってもいいですか。", cn: "请给我两张。可以拍照吗？" },
      { speaker: "B", jp: "はい、大丈夫ですよ。フラッシュはご遠慮ください。", cn: "可以拍的。请不要用闪光灯。" },
      { speaker: "A", jp: "わかりました。わあ、とてもきれいですね！", cn: "明白了。哇，好漂亮啊！" },
      { speaker: "B", jp: "ありがとうございます。お土産売り場はあちらです。", cn: "谢谢。伴手礼卖场在那边。" },
    ],

    breakdown: [
      {
        sentence: "写真を撮ってもいいですか。",
        parts: [
          { word: "写真", explain: "照片/拍照" },
          { word: "を", explain: "宾语助词" },
          { word: "撮って", explain: "拍摄（「撮る」的て形）" },
          { word: "も", explain: "也/都" },
          { word: "いいですか", explain: "好吗？/可以吗？" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语问「可以拍照吗？」", answer: "写真を撮ってもいいですか" },
      { type: "choose", question: "「ご遠慮ください」是什么意思？", options: ["请随意", "请不要", "请注意", "请小心"], answer: "请不要" },
      { type: "fill", question: "営業時間は何時（　）ですか。", answer: "まで" },
      { type: "speak", question: "练习说：入場料はいくらですか。チケットを二枚ください。", answer: "入場料はいくらですか。チケットを二枚ください。" },
    ],

    culture: "日本的<strong>神社</strong>（じんじゃ）和<strong>お寺</strong>（おてら）是不同的。神社是神道教的，有<strong>鳥居</strong>（红色门）；寺庙是佛教的。参拜神社时先在<strong>手水舎</strong>（洗手处）洗手漱口，然后投香油钱、鞠躬两次、拍手两次、再鞠躬一次。在寺庙里参拜则不需要拍手。",

    drama: {
      title: "鹿男あをによし（鹿男）",
      info: "奈良为舞台 — 大量寺庙和历史景点场景",
      note: "可以看到奈良的神社和寺庙文化，以及旅游相关用语。",
      searchKeyword: "鹿男あをによし 奈良 寺 観光",
    }
  },

  // ============================================================
  // DAY 17 - 写真・お願い Photos & Requests
  // ============================================================
  {
    day: 17,
    title: "写真とお願い — 拍照和请求",
    titleShort: "拍照请求",
    subtitle: "请别人帮忙拍照，以及其他旅行中常见的请求",
    scene: "景点拍照",

    vocabulary: [
      { japanese: "撮る", reading: "toru", chinese: "拍摄", example: "写真を撮りましょう。" },
      { japanese: "一緒に", reading: "issho ni", chinese: "一起", example: "一緒に写真を撮りませんか。" },
      { japanese: "もう一枚", reading: "mou ichimai", chinese: "再来一张", example: "もう一枚お願いします。" },
      { japanese: "ボタン", reading: "botan", chinese: "按钮", example: "このボタンを押してください。" },
      { japanese: "押す", reading: "osu", chinese: "按", example: "ここを押してください。" },
      { japanese: "スマホ", reading: "sumaho", chinese: "手机", example: "スマホで撮ってください。" },
      { japanese: "シャッター", reading: "shattaa", chinese: "快门", example: "シャッターを押してください。" },
      { japanese: "背景", reading: "haikei", chinese: "背景", example: "背景がきれいですね。" },
    ],

    grammar: [
      {
        pattern: "〜てもらえますか",
        meaning: "能帮我...吗？",
        explanation: "比「〜てください」更礼貌的请求方式。请别人帮忙时使用。",
        examples: [
          { jp: "写真を撮ってもらえますか。", cn: "能帮我拍张照吗？" },
          { jp: "日本語で書いてもらえますか。", cn: "能帮我用日语写吗？" },
        ]
      },
      {
        pattern: "〜ませんか",
        meaning: "要不要...？（邀请）",
        explanation: "动词的否定疑问表达邀请。比「〜ましょう」更委婉地邀请对方。",
        examples: [
          { jp: "一緒に写真を撮りませんか。", cn: "要不要一起拍张照？" },
          { jp: "一緒に行きませんか。", cn: "要不要一起去？" },
        ]
      },
    ],

    dialogueScene: "在富士山观景台请路人帮忙拍照",
    dialogue: [
      { speaker: "A", jp: "すみません、写真を撮ってもらえますか。", cn: "不好意思，能帮我拍张照吗？" },
      { speaker: "B", jp: "はい、いいですよ。", cn: "好的，没问题。" },
      { speaker: "A", jp: "このボタンを押してください。", cn: "请按这个按钮。" },
      { speaker: "B", jp: "はい。はい、チーズ！", cn: "好的。来，茄子！" },
      { speaker: "A", jp: "ありがとうございます。もう一枚お願いします。", cn: "谢谢。请再拍一张。" },
      { speaker: "B", jp: "はい。きれいに撮れましたよ。", cn: "好的。拍得很好看哦。" },
      { speaker: "A", jp: "ありがとうございます！一緒に撮りませんか。", cn: "太谢谢了！要不要一起拍一张？" },
    ],

    breakdown: [
      {
        sentence: "写真を撮ってもらえますか。",
        parts: [
          { word: "写真", explain: "照片" },
          { word: "を", explain: "宾语助词" },
          { word: "撮って", explain: "拍（「撮る」的て形）" },
          { word: "もらえますか", explain: "能帮我...吗？（请求的礼貌形式）" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「能帮我拍张照吗？」", answer: "写真を撮ってもらえますか" },
      { type: "choose", question: "请别人「再来一张」怎么说？", options: ["もう一つ", "もう一枚", "もう一回", "もう一本"], answer: "もう一枚" },
      { type: "fill", question: "一緒に写真を撮り（　）せんか。", answer: "ま" },
      { type: "speak", question: "练习说：すみません、写真を撮ってもらえますか。このボタンを押してください。", answer: "すみません、写真を撮ってもらえますか。このボタンを押してください。" },
    ],

    culture: "日本人拍照时说「<strong>はい、チーズ</strong>」（来，茄子/cheese），类似中文的「茄子」。日本人通常很乐意帮忙拍照。注意在某些神社和寺庙内部是<strong>禁止拍摄</strong>的，留意「<strong>撮影禁止</strong>」（禁止拍摄）的标志。",

    drama: {
      title: "ドラゴン桜（龙樱）",
      info: "关于拍照和手机的场景",
      note: "注意日常交际中请人帮忙的表达。",
      searchKeyword: "ドラゴン桜 写真 スマホ お願い",
    }
  },

  // ============================================================
  // DAY 18 - 買い物の基本 Shopping Basics
  // ============================================================
  {
    day: 18,
    title: "買い物の基本 — 购物基础",
    titleShort: "购物基础",
    subtitle: "逛商场、药妆店、百货的基本会话",
    scene: "购物",

    vocabulary: [
      { japanese: "見る", reading: "miru", chinese: "看", example: "ちょっと見ているだけです。" },
      { japanese: "試着", reading: "shichaku", chinese: "试穿", example: "試着してもいいですか。" },
      { japanese: "色", reading: "iro", chinese: "颜色", example: "他の色はありますか。" },
      { japanese: "大きい", reading: "ookii", chinese: "大的", example: "もう少し大きいのはありますか。" },
      { japanese: "小さい", reading: "chiisai", chinese: "小的", example: "小さいのがいいです。" },
      { japanese: "安い", reading: "yasui", chinese: "便宜的", example: "安いですね。" },
      { japanese: "高い", reading: "takai", chinese: "贵的", example: "ちょっと高いですね。" },
      { japanese: "割引", reading: "waribiki", chinese: "打折", example: "割引はありますか。" },
    ],

    grammar: [
      {
        pattern: "〜を探しています",
        meaning: "我在找...",
        explanation: "「探す」= 找/寻找。「探しています」= 正在找。告诉店员你想找什么。",
        examples: [
          { jp: "お土産を探しています。", cn: "我在找伴手礼。" },
          { jp: "Tシャツを探しています。", cn: "我在找T恤。" },
          { jp: "薬を探しています。", cn: "我在找药。" },
        ]
      },
      {
        pattern: "もう少し〜のはありますか",
        meaning: "有没有再...一点的？",
        explanation: "「もう少し」= 再...一点。请求不同规格的物品。",
        examples: [
          { jp: "もう少し安いのはありますか。", cn: "有没有便宜一点的？" },
          { jp: "もう少し大きいのはありますか。", cn: "有没有大一点的？" },
          { jp: "もう少し小さいのはありますか。", cn: "有没有小一点的？" },
        ]
      },
    ],

    dialogueScene: "在百货商场买东西",
    dialogue: [
      { speaker: "B", jp: "いらっしゃいませ。何かお探しですか。", cn: "欢迎光临。您在找什么吗？" },
      { speaker: "A", jp: "Tシャツを探しています。", cn: "我在找T恤。" },
      { speaker: "B", jp: "こちらにございます。サイズはいくつですか。", cn: "在这边。您穿几号？" },
      { speaker: "A", jp: "Mサイズです。試着してもいいですか。", cn: "M号。可以试穿吗？" },
      { speaker: "B", jp: "もちろんです。試着室はあちらです。", cn: "当然可以。试衣间在那边。" },
      { speaker: "A", jp: "ちょっと小さいです。もう少し大きいのはありますか。", cn: "有点小。有再大一号的吗？" },
      { speaker: "B", jp: "Lサイズですね。こちらです。", cn: "L号对吧。这里。" },
    ],

    breakdown: [
      {
        sentence: "Tシャツを探しています。",
        parts: [
          { word: "Tシャツ", explain: "T恤（外来语）" },
          { word: "を", explain: "宾语助词" },
          { word: "探しています", explain: "正在找（「探す」的进行时）" },
        ]
      },
      {
        sentence: "もう少し大きいのはありますか。",
        parts: [
          { word: "もう少し", explain: "再...一点" },
          { word: "大きい", explain: "大的" },
          { word: "の", explain: "代替名词的「の」，指代物品" },
          { word: "は", explain: "主题助词" },
          { word: "ありますか", explain: "有吗？" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「我在找伴手礼」", answer: "お土産を探しています" },
      { type: "choose", question: "「試着してもいいですか」是什么意思？", options: ["可以买吗", "可以试穿吗", "可以看看吗", "可以打折吗"], answer: "可以试穿吗" },
      { type: "fill", question: "もう少し安い（　）はありますか。", answer: "の" },
      { type: "speak", question: "练习说：Tシャツを探しています。試着してもいいですか。", answer: "Tシャツを探しています。試着してもいいですか。" },
    ],

    culture: "在日本购物，如果只是想看看不想买，可以说「<strong>見ているだけです</strong>」（只是看看）。日本的尺码标准和中国/欧美不同，建议一定要试穿。很多店铺提供<strong>包装服务</strong>（ラッピング），如果要作为礼物可以请店员帮忙包装。",

    drama: {
      title: "凪のお暇（凪的新生活）",
      info: "购物和算账的场景",
      note: "听剧中人物购物时的日常寒暄。",
      searchKeyword: "凪のお暇 買い物 ショッピング",
    }
  },

  // ============================================================
  // DAY 19 - お土産を買う Buying Souvenirs
  // ============================================================
  {
    day: 19,
    title: "お土産を買う — 买伴手礼",
    titleShort: "买伴手礼",
    subtitle: "为家人朋友挑选日本特色礼物",
    scene: "纪念品店",

    vocabulary: [
      { japanese: "人気", reading: "ninki", chinese: "受欢迎/热门", example: "一番人気は何ですか。" },
      { japanese: "限定", reading: "gentei", chinese: "限定/限量", example: "限定商品はありますか。" },
      { japanese: "包む", reading: "tsutsumu", chinese: "包装", example: "プレゼント用に包んでください。" },
      { japanese: "別々に", reading: "betsubetsu ni", chinese: "分开（包）", example: "別々に包んでください。" },
      { japanese: "賞味期限", reading: "shoumi kigen", chinese: "赏味期限/保质期", example: "賞味期限はいつまでですか。" },
      { japanese: "お菓子", reading: "okashi", chinese: "点心/零食", example: "日本のお菓子が好きです。" },
      { japanese: "抹茶", reading: "maccha", chinese: "抹茶", example: "抹茶味がいいです。" },
      { japanese: "プレゼント", reading: "purezento", chinese: "礼物", example: "友達へのプレゼントです。" },
    ],

    grammar: [
      {
        pattern: "〜用に〜てください",
        meaning: "请为了...而...",
        explanation: "「用（よう）」= 用途。「プレゼント用に」= 用来送礼。指定用途时使用。",
        examples: [
          { jp: "プレゼント用に包んでください。", cn: "请包装成礼物。" },
          { jp: "お土産用の箱はありますか。", cn: "有伴手礼用的盒子吗？" },
        ]
      },
      {
        pattern: "一番〜は何ですか",
        meaning: "最...的是什么？",
        explanation: "「一番」= 最/第一。问最受欢迎、最好吃、最便宜等。",
        examples: [
          { jp: "一番人気は何ですか。", cn: "最受欢迎的是什么？" },
          { jp: "一番おすすめは何ですか。", cn: "最推荐的是什么？" },
        ]
      },
    ],

    dialogueScene: "在东京的伴手礼店",
    dialogue: [
      { speaker: "A", jp: "すみません、お土産を探しています。一番人気は何ですか。", cn: "请问，我在找伴手礼。最受欢迎的是什么？" },
      { speaker: "B", jp: "抹茶のお菓子が一番人気です。この限定商品もおすすめですよ。", cn: "抹茶点心最受欢迎。这款限定商品也很推荐。" },
      { speaker: "A", jp: "いいですね。五箱ください。別々に包んでください。", cn: "不错。请给我五盒。请分开包装。" },
      { speaker: "B", jp: "はい。プレゼント用ですか。", cn: "好的。是用来送礼的吗？" },
      { speaker: "A", jp: "はい、友達へのプレゼントです。", cn: "是的，送给朋友的礼物。" },
      { speaker: "B", jp: "かしこまりました。きれいに包みますね。", cn: "知道了。给您包得漂漂亮亮的。" },
    ],

    breakdown: [
      {
        sentence: "別々に包んでください。",
        parts: [
          { word: "別々に", explain: "分开地（副词）" },
          { word: "包んで", explain: "包装（「包む」的て形）" },
          { word: "ください", explain: "请" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语问「最受欢迎的是什么？」", answer: "一番人気は何ですか" },
      { type: "choose", question: "「賞味期限」是什么意思？", options: ["打折期限", "保质期", "退货期限", "营业时间"], answer: "保质期" },
      { type: "fill", question: "プレゼント用（　）包んでください。", answer: "に" },
      { type: "speak", question: "练习说：お土産を探しています。一番人気は何ですか。", answer: "お土産を探しています。一番人気は何ですか。" },
    ],

    culture: "日本有很强的<strong>お土産</strong>文化，旅行回来给同事和朋友带伴手礼是很重要的社交礼仪。热门伴手礼包括：<strong>東京ばな奈</strong>（东京香蕉蛋糕）、<strong>白い恋人</strong>（白色恋人，北海道）、<strong>八つ橋</strong>（八桥饼，京都）。买之前注意<strong>賞味期限</strong>（保质期）。",

    drama: {
      title: "おっさんずラブ（大叔之爱）",
      info: "买伴手礼和礼物的场景",
      note: "学习送礼、挑礼物时的用语。",
      searchKeyword: "おっさんずラブ お土産 プレゼント",
    }
  },

  // ============================================================
  // DAY 20 - 支払い・免税 Payment & Tax-free
  // ============================================================
  {
    day: 20,
    title: "支払いと免税 — 付款与免税",
    titleShort: "付款免税",
    subtitle: "结账、退税、各种支付方式一网打尽",
    scene: "收银台",

    vocabulary: [
      { japanese: "現金", reading: "genkin", chinese: "现金", example: "現金で払います。" },
      { japanese: "免税", reading: "menzei", chinese: "免税", example: "免税できますか。" },
      { japanese: "パスポート", reading: "pasupooto", chinese: "护照", example: "パスポートをお願いします。" },
      { japanese: "レシート", reading: "reshiito", chinese: "收据", example: "レシートをお願いします。" },
      { japanese: "お釣り", reading: "otsuri", chinese: "找零", example: "お釣りです。" },
      { japanese: "合計", reading: "goukei", chinese: "合计", example: "合計で五千円です。" },
      { japanese: "ICカード", reading: "ai shii kaado", chinese: "IC卡", example: "ICカードで払えますか。" },
      { japanese: "別々に", reading: "betsubetsu ni", chinese: "分开（付）", example: "別々に払えますか。" },
    ],

    grammar: [
      {
        pattern: "〜で払います",
        meaning: "用...付",
        explanation: "「で」表示支付方式。「払います」= 付款。",
        examples: [
          { jp: "現金で払います。", cn: "用现金付。" },
          { jp: "カードで払います。", cn: "用卡付。" },
          { jp: "PayPayで払います。", cn: "用PayPay付。" },
        ]
      },
      {
        pattern: "〜できますか",
        meaning: "能...吗？",
        explanation: "「できます」= 能/可以。询问是否可以做某事。",
        examples: [
          { jp: "免税できますか。", cn: "能免税吗？" },
          { jp: "カードで払えますか。", cn: "能刷卡吗？" },
          { jp: "分割払いはできますか。", cn: "能分期付款吗？" },
        ]
      },
    ],

    dialogueScene: "在药妆店结账",
    dialogue: [
      { speaker: "B", jp: "合計で八千五百円です。", cn: "一共8500日元。" },
      { speaker: "A", jp: "免税できますか。", cn: "能免税吗？" },
      { speaker: "B", jp: "はい、パスポートを見せてください。", cn: "可以，请出示护照。" },
      { speaker: "A", jp: "はい、どうぞ。", cn: "好的，请看。" },
      { speaker: "B", jp: "免税で七千七百二十七円になります。お支払いは？", cn: "免税后是7727日元。怎么付？" },
      { speaker: "A", jp: "クレジットカードで払います。", cn: "用信用卡付。" },
      { speaker: "B", jp: "はい。レシートとパスポート、お返しします。", cn: "好的。收据和护照还给您。" },
    ],

    breakdown: [
      {
        sentence: "免税できますか。",
        parts: [
          { word: "免税", explain: "免税" },
          { word: "できますか", explain: "能...吗？" },
        ]
      },
      {
        sentence: "クレジットカードで払います。",
        parts: [
          { word: "クレジットカード", explain: "信用卡" },
          { word: "で", explain: "用（方式助词）" },
          { word: "払います", explain: "付款" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「能免税吗？」", answer: "免税できますか" },
      { type: "choose", question: "「お釣り」是什么？", options: ["小费", "找零", "账单", "税金"], answer: "找零" },
      { type: "fill", question: "カード（　）払います。", answer: "で" },
      { type: "speak", question: "练习说：免税できますか。クレジットカードでお願いします。", answer: "免税できますか。クレジットカードでお願いします。" },
    ],

    culture: "在日本购物满<strong>5000日元</strong>（不含税）以上可以免税。需要出示<strong>护照</strong>，并在护照上贴上购物记录单。免税商品分为「消耗品」和「一般商品」两类。药妆店（<strong>ドラッグストア</strong>）如松本清、大国药妆等都可以免税。常见的电子支付包括<strong>PayPay</strong>、<strong>Suica</strong>和信用卡。",

    drama: {
      title: "半沢直樹（半泽直树）",
      info: "百货商场或正式场合",
      note: "尽管是职场剧，可以听到极标准的敬语和商业用语。",
      searchKeyword: "半沢直樹 敬語 挨拶",
    }
  },

  // ============================================================
  // DAY 21 - Week 3 復習
  // ============================================================
  {
    day: 21,
    title: "第三週まとめ — 第三周总复习",
    titleShort: "Week3 复习",
    subtitle: "巩固观光购物的核心表达",
    scene: "复习日",

    vocabulary: [
      { japanese: "道を聞く", reading: "michi wo kiku", chinese: "问路", example: "道を聞きましょう。" },
      { japanese: "写真", reading: "shashin", chinese: "照片", example: "写真を撮りましょう。" },
      { japanese: "買い物", reading: "kaimono", chinese: "购物", example: "買い物に行きましょう。" },
      { japanese: "お土産", reading: "omiyage", chinese: "伴手礼", example: "お土産を買いましょう。" },
    ],

    grammar: [
      {
        pattern: "Week 3 核心句型",
        meaning: "本周必会句型回顾",
        explanation: "本周掌握了观光和购物的关键表达。确保以下句型能脱口而出：",
        examples: [
          { jp: "〜への行き方を教えてください。", cn: "请告诉我去...怎么走。（问路）" },
          { jp: "写真を撮ってもいいですか。", cn: "可以拍照吗？（征求许可）" },
          { jp: "写真を撮ってもらえますか。", cn: "能帮我拍照吗？（请求帮忙）" },
          { jp: "〜を探しています。", cn: "我在找...（购物找商品）" },
          { jp: "もう少し〜のはありますか。", cn: "有...一点的吗？（换规格）" },
          { jp: "免税できますか。", cn: "能免税吗？（结账退税）" },
        ]
      }
    ],

    dialogueScene: "综合情景 — 模拟一天的观光购物",
    dialogue: [
      { speaker: "A", jp: "すみません、浅草寺への行き方を教えてください。", cn: "请问，去浅草寺怎么走？" },
      { speaker: "B", jp: "地下鉄で二駅です。", cn: "坐地铁两站。" },
      { speaker: "A", jp: "（浅草寺で）写真を撮ってもらえますか。", cn: "（在浅草寺）能帮我拍照吗？" },
      { speaker: "B", jp: "いいですよ。はい、チーズ！", cn: "好的。来，茄子！" },
      { speaker: "A", jp: "（お土産屋で）一番人気は何ですか。", cn: "（在伴手礼店）最受欢迎的是什么？" },
      { speaker: "B", jp: "人形焼きが人気ですよ。", cn: "人形烧很受欢迎。" },
      { speaker: "A", jp: "五個ください。免税できますか。", cn: "请给我五个。能免税吗？" },
    ],

    breakdown: [],

    practice: [
      { type: "translate", question: "用日语问「能帮我拍照吗？」", answer: "写真を撮ってもらえますか" },
      { type: "translate", question: "用日语说「我在找伴手礼。最受欢迎的是什么？」", answer: "お土産を探しています。一番人気は何ですか" },
      { type: "choose", question: "「〜てもいいですか」用来？", options: ["点餐", "问路", "征求许可", "结账"], answer: "征求许可" },
      { type: "speak", question: "完整练习一个购物流程：找东西 → 试穿 → 结账", answer: "Tシャツを探しています。試着してもいいですか。これをください。カードで払います。" },
    ],

    culture: "三周结束了！你已经能应对<strong>问路、观光、购物、付款</strong>的各种场景。最后一周我们将学习更高级的沟通技巧，包括表达感受、社交、处理紧急情况等。坚持下去！",

    drama: {
      title: "アンナチュラル（非自然死亡）",
      info: "工作和团队沟通",
      note: "可以听到各种确认和商量的日常日语。",
      searchKeyword: "アンナチュラル 日常会話 場面",
    }
  },

  // ============================================================
  // DAY 22 - 天気と感想 Weather & Impressions
  // ============================================================
  {
    day: 22,
    title: "天気と感想 — 天气和感想",
    titleShort: "天气感想",
    subtitle: "学会聊天气和分享感受，轻松开启对话",
    scene: "日常闲聊",

    vocabulary: [
      { japanese: "天気", reading: "tenki", chinese: "天气", example: "いい天気ですね。" },
      { japanese: "暑い", reading: "atsui", chinese: "热", example: "今日は暑いですね。" },
      { japanese: "寒い", reading: "samui", chinese: "冷", example: "ちょっと寒いですね。" },
      { japanese: "雨", reading: "ame", chinese: "雨", example: "雨が降りそうですね。" },
      { japanese: "楽しい", reading: "tanoshii", chinese: "开心/有趣", example: "旅行は楽しいですか。" },
      { japanese: "素敵", reading: "suteki", chinese: "很棒/好美", example: "素敵な場所ですね。" },
      { japanese: "最高", reading: "saikou", chinese: "最棒/最高", example: "最高です！" },
      { japanese: "感動", reading: "kandou", chinese: "感动", example: "感動しました。" },
    ],

    grammar: [
      {
        pattern: "〜ですね",
        meaning: "...对吧/...呢",
        explanation: "「ね」是寻求共鸣的语气词，表示和对方分享感受。日本人非常频繁使用。",
        examples: [
          { jp: "いい天気ですね。", cn: "天气真好呢。" },
          { jp: "美味しいですね。", cn: "真好吃呢。" },
          { jp: "きれいですね。", cn: "真漂亮呢。" },
        ]
      },
      {
        pattern: "〜と思います",
        meaning: "我觉得...",
        explanation: "表达个人意见和看法。「思います」= 觉得/认为。",
        examples: [
          { jp: "日本は素敵だと思います。", cn: "我觉得日本很棒。" },
          { jp: "このお寺はきれいだと思います。", cn: "我觉得这座寺庙很漂亮。" },
          { jp: "明日は晴れると思います。", cn: "我觉得明天会放晴。" },
        ]
      },
    ],

    dialogueScene: "和日本民宿房东聊天",
    dialogue: [
      { speaker: "B", jp: "今日はいい天気ですね。", cn: "今天天气真好呢。" },
      { speaker: "A", jp: "はい、本当にいい天気ですね。", cn: "是啊，天气真的很好。" },
      { speaker: "B", jp: "日本は楽しいですか。", cn: "在日本玩得开心吗？" },
      { speaker: "A", jp: "はい、とても楽しいです。日本の食べ物は最高です。", cn: "是的，非常开心。日本的食物太棒了。" },
      { speaker: "B", jp: "そうですか。どこが一番良かったですか。", cn: "是吗。哪里最好？" },
      { speaker: "A", jp: "京都が一番きれいだと思いました。感動しました。", cn: "我觉得京都最漂亮。很感动。" },
    ],

    breakdown: [
      {
        sentence: "京都が一番きれいだと思いました。",
        parts: [
          { word: "京都", explain: "京都（地名）" },
          { word: "が", explain: "主语助词" },
          { word: "一番", explain: "最/第一" },
          { word: "きれいだ", explain: "漂亮（な形容词的基本形）" },
          { word: "と", explain: "引用助词（引用想法）" },
          { word: "思いました", explain: "觉得了/认为了" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「天气真好呢」", answer: "いい天気ですね" },
      { type: "choose", question: "「最高」是什么意思？", options: ["最高处", "最棒了", "很贵", "最后"], answer: "最棒了" },
      { type: "fill", question: "日本は素敵だ（　）思います。", answer: "と" },
      { type: "speak", question: "练习说：日本の食べ物は最高です。とても楽しいです。", answer: "日本の食べ物は最高です。とても楽しいです。" },
    ],

    culture: "日本人经常用天气来开启话题，这是一种社交润滑剂。当别人说「いい天気ですね」时，最好附和回答「そうですね」（是呢）。「<strong>ね</strong>」这个语气词非常重要，表示想和对方产生共鸣，多使用会让对话更自然。",

    drama: {
      title: "最高の離婚（最棒的离婚）",
      info: "谈论天气和生活琐事",
      note: "了解日本人怎么聊天气和拉家常。",
      searchKeyword: "最高の離婚 天気 日常会話",
    }
  },

  // ============================================================
  // DAY 23 - おすすめを聞く Recommendations
  // ============================================================
  {
    day: 23,
    title: "おすすめを聞く — 问推荐",
    titleShort: "问推荐",
    subtitle: "问当地人推荐的美食、景点、体验",
    scene: "社交问询",

    vocabulary: [
      { japanese: "おすすめ", reading: "osusume", chinese: "推荐", example: "おすすめのレストランはありますか。" },
      { japanese: "近く", reading: "chikaku", chinese: "附近", example: "近くにコンビニはありますか。" },
      { japanese: "有名", reading: "yuumei", chinese: "有名", example: "有名な場所はどこですか。" },
      { japanese: "行ったことがある", reading: "itta koto ga aru", chinese: "去过", example: "銀座に行ったことがありますか。" },
      { japanese: "食べたい", reading: "tabetai", chinese: "想吃", example: "ラーメンが食べたいです。" },
      { japanese: "特に", reading: "toku ni", chinese: "特别/尤其", example: "特におすすめはどこですか。" },
    ],

    grammar: [
      {
        pattern: "おすすめの〜はありますか",
        meaning: "有推荐的...吗？",
        explanation: "万能的旅行问句。直接问当地人推荐。",
        examples: [
          { jp: "おすすめのレストランはありますか。", cn: "有推荐的餐厅吗？" },
          { jp: "おすすめの観光地はありますか。", cn: "有推荐的观光地吗？" },
          { jp: "おすすめのお土産はありますか。", cn: "有推荐的伴手礼吗？" },
        ]
      },
      {
        pattern: "〜たいです",
        meaning: "想...",
        explanation: "表达愿望。动词ます形去掉「ます」加「たい」。",
        examples: [
          { jp: "寿司が食べたいです。", cn: "想吃寿司。" },
          { jp: "温泉に入りたいです。", cn: "想泡温泉。" },
          { jp: "着物を着てみたいです。", cn: "想试着穿和服。" },
        ]
      },
    ],

    dialogueScene: "在旅馆大厅问前台推荐",
    dialogue: [
      { speaker: "A", jp: "すみません、近くにおすすめのラーメン屋はありますか。", cn: "请问，附近有推荐的拉面店吗？" },
      { speaker: "B", jp: "ここから五分ぐらいのところに美味しいラーメン屋がありますよ。", cn: "离这里步行5分钟左右有一家好吃的拉面店。" },
      { speaker: "A", jp: "何ラーメンがおすすめですか。", cn: "什么味道的拉面推荐？" },
      { speaker: "B", jp: "味噌ラーメンが人気です。", cn: "味增拉面很受欢迎。" },
      { speaker: "A", jp: "明日、京都に行きたいんですが、おすすめの場所はありますか。", cn: "明天想去京都，有推荐的地方吗？" },
      { speaker: "B", jp: "嵐山がとてもきれいですよ。特に竹林がおすすめです。", cn: "岚山很漂亮。特别推荐竹林。" },
    ],

    breakdown: [
      {
        sentence: "近くにおすすめのラーメン屋はありますか。",
        parts: [
          { word: "近く", explain: "附近" },
          { word: "に", explain: "在（位置助词）" },
          { word: "おすすめの", explain: "推荐的" },
          { word: "ラーメン屋", explain: "拉面店" },
          { word: "は", explain: "主题助词" },
          { word: "ありますか", explain: "有吗？" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语问「附近有推荐的餐厅吗？」", answer: "近くにおすすめのレストランはありますか" },
      { type: "choose", question: "「食べたい」是什么意思？", options: ["吃过了", "在吃", "想吃", "能吃"], answer: "想吃" },
      { type: "fill", question: "温泉に入り（　）いです。", answer: "た" },
      { type: "speak", question: "练习说：おすすめの観光地はありますか。寿司が食べたいです。", answer: "おすすめの観光地はありますか。寿司が食べたいです。" },
    ],

    culture: "日本人被问到推荐时通常会很认真地回答。<strong>食べログ</strong>是日本最大的美食评价网站，类似中国的大众点评。评分3.5以上的餐厅通常都很不错。如果你在街上看到排长队的店，基本上都是好吃的。日本人有「<strong>行列文化</strong>」（排队文化），不要害怕排队。",

    drama: {
      title: "となりのチカラ（邻居的力量）",
      info: "求助和咨询的场景",
      note: "学习怎么委婉地向别人寻求建议。",
      searchKeyword: "となりのチカラ おすすめ 相談",
    }
  },

  // ============================================================
  // DAY 24 - 友達を作る Making Friends
  // ============================================================
  {
    day: 24,
    title: "友達を作る — 交流友谊",
    titleShort: "交流友谊",
    subtitle: "和日本人或其他旅行者简单社交",
    scene: "社交场合",

    vocabulary: [
      { japanese: "趣味", reading: "shumi", chinese: "兴趣/爱好", example: "趣味は何ですか。" },
      { japanese: "好き", reading: "suki", chinese: "喜欢", example: "日本の漫画が好きです。" },
      { japanese: "連絡先", reading: "renrakusaki", chinese: "联系方式", example: "連絡先を教えてもらえますか。" },
      { japanese: "LINE", reading: "rain", chinese: "LINE（通讯软件）", example: "LINEを交換しませんか。" },
      { japanese: "また", reading: "mata", chinese: "再/下次", example: "また会いましょう。" },
      { japanese: "楽しかった", reading: "tanoshikatta", chinese: "很开心（过去式）", example: "今日は楽しかったです。" },
    ],

    grammar: [
      {
        pattern: "〜が好きです",
        meaning: "喜欢...",
        explanation: "表达喜好。注意用「が」不用「を」。",
        examples: [
          { jp: "日本料理が好きです。", cn: "喜欢日本料理。" },
          { jp: "アニメが好きです。", cn: "喜欢动漫。" },
          { jp: "旅行が好きです。", cn: "喜欢旅行。" },
        ]
      },
      {
        pattern: "〜しませんか / 〜しましょう",
        meaning: "要不......？/...吧！",
        explanation: "邀请对方做某事。「ませんか」更委婉，「ましょう」更直接。",
        examples: [
          { jp: "LINE交換しませんか。", cn: "要不交换LINE？" },
          { jp: "一緒に食事しませんか。", cn: "要不一起吃饭？" },
          { jp: "また会いましょう。", cn: "下次再见吧。" },
        ]
      },
    ],

    dialogueScene: "在青年旅社和其他旅客聊天",
    dialogue: [
      { speaker: "B", jp: "どちらから来ましたか。", cn: "你从哪里来的？" },
      { speaker: "A", jp: "中国から来ました。日本は初めてです。", cn: "从中国来的。第一次来日本。" },
      { speaker: "B", jp: "そうですか。趣味は何ですか。", cn: "是吗。你有什么兴趣？" },
      { speaker: "A", jp: "旅行とアニメが好きです。", cn: "喜欢旅行和动漫。" },
      { speaker: "B", jp: "いいですね。今日一緒に秋葉原に行きませんか。", cn: "不错呢。今天要不要一起去秋叶原？" },
      { speaker: "A", jp: "いいですね！行きましょう。", cn: "好啊！去吧。" },
      { speaker: "A", jp: "今日は楽しかったです。LINE交換しませんか。", cn: "今天很开心。交换LINE吧？" },
      { speaker: "B", jp: "はい、もちろん。また会いましょう！", cn: "好的，当然。下次再见！" },
    ],

    breakdown: [
      {
        sentence: "日本は初めてです。",
        parts: [
          { word: "日本", explain: "日本" },
          { word: "は", explain: "主题助词" },
          { word: "初めて", explain: "第一次" },
          { word: "です", explain: "是" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「喜欢旅行和动漫」", answer: "旅行とアニメが好きです" },
      { type: "choose", question: "邀请别人一起吃饭最委婉的说法是？", options: ["食事しましょう", "食事しませんか", "食事してください", "食事します"], answer: "食事しませんか" },
      { type: "fill", question: "アニメ（　）好きです。", answer: "が" },
      { type: "speak", question: "练习说：今日は楽しかったです。LINE交換しませんか。また会いましょう。", answer: "今日は楽しかったです。LINE交換しませんか。また会いましょう。" },
    ],

    culture: "在日本社交，<strong>LINE</strong>是最常用的通讯工具（类似微信）。交换联系方式时说「LINE交換しましょう」比比较自然。日本人虽然初次见面可能比较拘谨，但一旦熟悉起来会非常热情。在居酒屋和青年旅社是最容易交到朋友的地方。",

    drama: {
      title: "最高の離婚（最棒的离婚）",
      info: "和朋友交流、看病等日常",
      note: "了解日本医疗或闲聊场景的用语。",
      searchKeyword: "最高の離婚 友人 交流",
    }
  },

  // ============================================================
  // DAY 25 - 体調不良 Feeling Sick
  // ============================================================
  {
    day: 25,
    title: "体調が悪い時 — 身体不舒服时",
    titleShort: "身体不适",
    subtitle: "紧急时刻必备！学会描述症状和求助",
    scene: "药店/医院",

    vocabulary: [
      { japanese: "痛い", reading: "itai", chinese: "痛", example: "頭が痛いです。" },
      { japanese: "頭", reading: "atama", chinese: "头", example: "頭が痛いです。" },
      { japanese: "お腹", reading: "onaka", chinese: "肚子", example: "お腹が痛いです。" },
      { japanese: "熱", reading: "netsu", chinese: "发烧", example: "熱があります。" },
      { japanese: "薬", reading: "kusuri", chinese: "药", example: "薬をください。" },
      { japanese: "病院", reading: "byouin", chinese: "医院", example: "病院に行きたいです。" },
      { japanese: "アレルギー", reading: "arerugii", chinese: "过敏", example: "エビのアレルギーがあります。" },
      { japanese: "気持ち悪い", reading: "kimochi warui", chinese: "恶心/不舒服", example: "気持ち悪いです。" },
    ],

    grammar: [
      {
        pattern: "〜が痛いです",
        meaning: "...痛",
        explanation: "描述疼痛的基本句型。把身体部位放在「が」前面。",
        examples: [
          { jp: "頭が痛いです。", cn: "头疼。" },
          { jp: "お腹が痛いです。", cn: "肚子疼。" },
          { jp: "のどが痛いです。", cn: "嗓子疼。" },
        ]
      },
      {
        pattern: "〜があります（症状）",
        meaning: "有...（症状）",
        explanation: "描述症状。「熱があります」= 有发烧。",
        examples: [
          { jp: "熱があります。", cn: "我发烧了。" },
          { jp: "咳があります。", cn: "我有咳嗽。" },
          { jp: "アレルギーがあります。", cn: "我有过敏。" },
        ]
      },
    ],

    dialogueScene: "在药妆店买药",
    dialogue: [
      { speaker: "A", jp: "すみません、頭が痛いです。薬はありますか。", cn: "不好意思，我头疼。有药吗？" },
      { speaker: "B", jp: "頭痛薬ですね。こちらがおすすめです。", cn: "头疼药对吧。推荐这个。" },
      { speaker: "A", jp: "何かアレルギーがありますか。", cn: "你有什么过敏吗？" },
      { speaker: "A", jp: "いいえ、ありません。それから、お腹の薬もありますか。", cn: "没有。另外，有胃肠药吗？" },
      { speaker: "B", jp: "はい、こちらです。食後に二錠飲んでください。", cn: "有的，在这里。饭后吃两粒。" },
      { speaker: "A", jp: "わかりました。ありがとうございます。", cn: "明白了。谢谢。" },
    ],

    breakdown: [
      {
        sentence: "食後に二錠飲んでください。",
        parts: [
          { word: "食後", explain: "饭后" },
          { word: "に", explain: "在（时间助词）" },
          { word: "二錠", explain: "两粒（にじょう）" },
          { word: "飲んで", explain: "吃/喝（「飲む」的て形）" },
          { word: "ください", explain: "请" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「我头疼」", answer: "頭が痛いです" },
      { type: "choose", question: "「気持ち悪い」是什么意思？", options: ["心情不好", "恶心/不舒服", "很开心", "很紧张"], answer: "恶心/不舒服" },
      { type: "fill", question: "熱（　）あります。", answer: "が" },
      { type: "speak", question: "练习说：すみません、頭が痛いです。薬をください。", answer: "すみません、頭が痛いです。薬をください。" },
    ],

    culture: "日本的<strong>ドラッグストア</strong>（药妆店）不需要处方就能买到很多常用药。推荐的常备药：<strong>EVE（头疼药）</strong>、<strong>太田胃散（胃药）</strong>、<strong>パブロン（感冒药）</strong>。如果情况严重需要去医院，拨打<strong>119</strong>叫救护车是免费的。旅行前建议购买海外旅行保険。",

    drama: {
      title: "コウノドリ（送子鸟）",
      info: "医院场景",
      note: "感受日本医院里的医生和患者对话及关怀语。",
      searchKeyword: "コウノドリ 病院 体調 医師",
    }
  },

  // ============================================================
  // DAY 26 - トラブル Trouble
  // ============================================================
  {
    day: 26,
    title: "トラブル対応 — 应对麻烦",
    titleShort: "应对麻烦",
    subtitle: "迷路、丢东西、求助的紧急日语",
    scene: "紧急情况",

    vocabulary: [
      { japanese: "助けて", reading: "tasukete", chinese: "救命/帮帮我", example: "助けてください！" },
      { japanese: "迷子", reading: "maigo", chinese: "迷路", example: "迷子になりました。" },
      { japanese: "落とす", reading: "otosu", chinese: "弄丢/掉落", example: "財布を落としました。" },
      { japanese: "盗む", reading: "nusumu", chinese: "偷", example: "バッグを盗まれました。" },
      { japanese: "交番", reading: "kouban", chinese: "派出所", example: "交番はどこですか。" },
      { japanese: "警察", reading: "keisatsu", chinese: "警察", example: "警察を呼んでください。" },
      { japanese: "大使館", reading: "taishikan", chinese: "大使馆", example: "中国大使館に連絡したいです。" },
      { japanese: "忘れ物", reading: "wasuremono", chinese: "遗忘的东西", example: "電車に忘れ物をしました。" },
    ],

    grammar: [
      {
        pattern: "〜を落としました / なくしました",
        meaning: "弄丢了.../丢失了...",
        explanation: "「落としました」= 掉了，「なくしました」= 弄丢了。",
        examples: [
          { jp: "財布を落としました。", cn: "钱包掉了。" },
          { jp: "パスポートをなくしました。", cn: "护照弄丢了。" },
          { jp: "スマホをなくしました。", cn: "手机弄丢了。" },
        ]
      },
      {
        pattern: "〜を呼んでください",
        meaning: "请叫...",
        explanation: "紧急求助时使用。",
        examples: [
          { jp: "警察を呼んでください。", cn: "请叫警察。" },
          { jp: "救急車を呼んでください。", cn: "请叫救护车。" },
          { jp: "タクシーを呼んでください。", cn: "请帮我叫出租车。" },
        ]
      },
    ],

    dialogueScene: "在车站丢了钱包去交番报告",
    dialogue: [
      { speaker: "A", jp: "すみません、財布を落としました。", cn: "不好意思，我的钱包弄丢了。" },
      { speaker: "B", jp: "どこで落としましたか。", cn: "在哪里丢的？" },
      { speaker: "A", jp: "たぶん電車の中です。", cn: "大概在电车里。" },
      { speaker: "B", jp: "何線ですか。何時ごろですか。", cn: "哪条线？大约几点？" },
      { speaker: "A", jp: "山手線です。午後二時ごろです。", cn: "山手线。大约下午两点。" },
      { speaker: "B", jp: "わかりました。確認しますので、連絡先を教えてください。", cn: "明白了。我帮你查一下，请留下联系方式。" },
    ],

    breakdown: [
      {
        sentence: "財布を落としました。",
        parts: [
          { word: "財布", explain: "钱包（さいふ）" },
          { word: "を", explain: "宾语助词" },
          { word: "落としました", explain: "弄丢了/掉了（「落とす」的过去式）" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「我弄丢了护照」", answer: "パスポートをなくしました" },
      { type: "choose", question: "报警应该拨打？", options: ["119", "110", "120", "911"], answer: "110" },
      { type: "fill", question: "警察（　）呼んでください。", answer: "を" },
      { type: "speak", question: "练习说：すみません、財布を落としました。交番はどこですか。", answer: "すみません、財布を落としました。交番はどこですか。" },
    ],

    culture: "日本的治安非常好，丢失的物品有很大概率能找回来。去最近的<strong>交番</strong>（派出所）报告即可，警察会帮你查找。日本电车的遗失物品管理很完善，可以联系铁路公司的<strong>忘れ物センター</strong>（遗失物中心）。报警拨打<strong>110</strong>，叫救护车/消防拨打<strong>119</strong>。",

    drama: {
      title: "MIU404",
      info: "处理突发事件和麻烦",
      note: "遇到困难和麻烦时的急促日语表达。",
      searchKeyword: "MIU404 トラブル 助ける",
    }
  },

  // ============================================================
  // DAY 27 - 電話・予約 Phone & Reservations
  // ============================================================
  {
    day: 27,
    title: "電話と予約 — 电话和预约",
    titleShort: "电话预约",
    subtitle: "学会电话用语和预约餐厅、体验活动",
    scene: "电话沟通",

    vocabulary: [
      { japanese: "もしもし", reading: "moshi moshi", chinese: "喂（电话用语）", example: "もしもし、すみません。" },
      { japanese: "予約したい", reading: "yoyaku shitai", chinese: "想预约", example: "予約したいんですが。" },
      { japanese: "日にち", reading: "hinichi", chinese: "日期", example: "日にちは三月十日です。" },
      { japanese: "人数", reading: "ninzuu", chinese: "人数", example: "三人です。" },
      { japanese: "キャンセル", reading: "kyanseru", chinese: "取消", example: "予約をキャンセルしたいです。" },
      { japanese: "変更", reading: "henkou", chinese: "变更", example: "時間を変更したいです。" },
      { japanese: "確認", reading: "kakunin", chinese: "确认", example: "予約の確認をお願いします。" },
      { japanese: "空いている", reading: "aiteiru", chinese: "有空位", example: "土曜日は空いていますか。" },
    ],

    grammar: [
      {
        pattern: "〜たいんですが...",
        meaning: "我想...（婉转的请求）",
        explanation: "「〜たい」+ 「んですが」使请求听起来更婉转。「んですが」暗示你在委婉地请求帮助。",
        examples: [
          { jp: "予約したいんですが。", cn: "我想预约...（请帮帮忙）" },
          { jp: "キャンセルしたいんですが。", cn: "我想取消..." },
          { jp: "変更したいんですが。", cn: "我想变更..." },
        ]
      },
      {
        pattern: "〜は空いていますか",
        meaning: "...有空位吗？",
        explanation: "「空いている」= 空着/有空。确认是否有位置。",
        examples: [
          { jp: "今夜は空いていますか。", cn: "今晚有空位吗？" },
          { jp: "土曜日の夜は空いていますか。", cn: "周六晚上有空位吗？" },
        ]
      },
    ],

    dialogueScene: "打电话去餐厅预约",
    dialogue: [
      { speaker: "B", jp: "はい、レストラン山田です。", cn: "您好，山田餐厅。" },
      { speaker: "A", jp: "もしもし、予約したいんですが。", cn: "喂，我想预约。" },
      { speaker: "B", jp: "ありがとうございます。いつのご予約ですか。", cn: "谢谢。什么时候的预约？" },
      { speaker: "A", jp: "明日の夜七時で、三人です。空いていますか。", cn: "明天晚上7点，三个人。有空位吗？" },
      { speaker: "B", jp: "はい、大丈夫です。お名前をお願いします。", cn: "有的，没问题。请问您的姓名？" },
      { speaker: "A", jp: "王です。", cn: "姓王。" },
      { speaker: "B", jp: "王様、明日夜七時三名様ですね。ご予約承りました。", cn: "王先生，明天晚上7点3位对吧。预约已受理。" },
    ],

    breakdown: [
      {
        sentence: "予約したいんですが。",
        parts: [
          { word: "予約", explain: "预约" },
          { word: "したい", explain: "想做（「する」的愿望形）" },
          { word: "んですが", explain: "...（婉转语气，期待对方帮助）" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「我想预约」（婉转）", answer: "予約したいんですが" },
      { type: "choose", question: "日语接电话第一句说什么？", options: ["こんにちは", "もしもし", "はい", "すみません"], answer: "もしもし" },
      { type: "fill", question: "土曜日は空い（　）いますか。", answer: "て" },
      { type: "speak", question: "练习说：もしもし、予約したいんですが。明日の夜七時で三人です。", answer: "もしもし、予約したいんですが。明日の夜七時で三人です。" },
    ],

    culture: "在日本打电话预约餐厅很常见。热门餐厅建议提前预约。如果你不太会日语，可以请酒店前台帮你打电话预约（这是很常见的做法）。日本人非常重视预约，如果要取消请一定提前联系，「<strong>ドタキャン</strong>」（临时取消）被认为是非常失礼的行为。",

    drama: {
      title: "やすらぎの郷（安乐乡）",
      info: "打电话和预约场景",
      note: "电话日语是非常独特的一套敬语体系，值得一听。",
      searchKeyword: "やすらぎの郷 電話 予約",
    }
  },

  // ============================================================
  // DAY 28 - お別れと感謝 Farewell
  // ============================================================
  {
    day: 28,
    title: "お別れと感謝 — 告别与感谢",
    titleShort: "告别感谢",
    subtitle: "旅程结束，学会温暖地告别和表达感谢",
    scene: "离别",

    vocabulary: [
      { japanese: "お世話になりました", reading: "osewa ni narimashita", chinese: "承蒙关照了", example: "大変お世話になりました。" },
      { japanese: "楽しかった", reading: "tanoshikatta", chinese: "很开心", example: "とても楽しかったです。" },
      { japanese: "忘れない", reading: "wasurenai", chinese: "不会忘记", example: "忘れません。" },
      { japanese: "また来ます", reading: "mata kimasu", chinese: "还会再来", example: "また日本に来ます。" },
      { japanese: "気をつけて", reading: "ki wo tsukete", chinese: "请小心/保重", example: "気をつけて帰ってね。" },
      { japanese: "元気で", reading: "genki de", chinese: "保重", example: "元気でね。" },
      { japanese: "お体に気をつけて", reading: "okarada ni ki wo tsukete", chinese: "请保重身体", example: "お体に気をつけてください。" },
      { japanese: "さようなら", reading: "sayounara", chinese: "再见（较正式）", example: "さようなら、また会いましょう。" },
    ],

    grammar: [
      {
        pattern: "〜てくれてありがとう",
        meaning: "谢谢你...",
        explanation: "感谢对方做了某事。「〜てくれて」= 为我做了...。很温暖的感谢方式。",
        examples: [
          { jp: "案内してくれてありがとう。", cn: "谢谢你带我参观。" },
          { jp: "いろいろ教えてくれてありがとう。", cn: "谢谢你教了我很多。" },
          { jp: "一緒に遊んでくれてありがとう。", cn: "谢谢你陪我玩。" },
        ]
      },
      {
        pattern: "〜のおかげで",
        meaning: "多亏了...",
        explanation: "表达因为某人或某事而有好的结果。",
        examples: [
          { jp: "あなたのおかげで楽しかったです。", cn: "多亏了你才这么开心。" },
          { jp: "皆さんのおかげで素敵な旅になりました。", cn: "多亏大家，这次旅行很美好。" },
        ]
      },
    ],

    dialogueScene: "最后一天离开民宿，和房东告别",
    dialogue: [
      { speaker: "A", jp: "今日チェックアウトです。大変お世話になりました。", cn: "今天退房。非常感谢你的照顾。" },
      { speaker: "B", jp: "こちらこそ、ありがとうございました。楽しかったですか。", cn: "我才要谢谢你。玩得开心吗？" },
      { speaker: "A", jp: "はい、本当に楽しかったです。いろいろ教えてくれてありがとう。", cn: "是的，真的很开心。谢谢你教了我很多。" },
      { speaker: "B", jp: "また日本に来てくださいね。", cn: "一定要再来日本哦。" },
      { speaker: "A", jp: "はい、絶対にまた来ます。お体に気をつけてください。", cn: "会的，一定再来。请保重身体。" },
      { speaker: "B", jp: "王さんも、気をつけて帰ってね。元気で！", cn: "小王你也是，路上小心。保重！" },
    ],

    breakdown: [
      {
        sentence: "大変お世話になりました。",
        parts: [
          { word: "大変", explain: "非常" },
          { word: "お世話になりました", explain: "承蒙照顾了（告别用的感谢词）" },
        ]
      },
      {
        sentence: "いろいろ教えてくれてありがとう。",
        parts: [
          { word: "いろいろ", explain: "各种各样" },
          { word: "教えて", explain: "教了（「教える」的て形）" },
          { word: "くれて", explain: "为我做了（「くれる」的て形）" },
          { word: "ありがとう", explain: "谢谢" },
        ]
      },
    ],

    practice: [
      { type: "translate", question: "用日语说「非常感谢你的照顾」", answer: "大変お世話になりました" },
      { type: "choose", question: "「また来ます」是什么意思？", options: ["不再来了", "还会再来", "第一次来", "经常来"], answer: "还会再来" },
      { type: "fill", question: "いろいろ教えて（　）れてありがとう。", answer: "く" },
      { type: "speak", question: "练习说完整的告别：大変お世話になりました。とても楽しかったです。また来ます。", answer: "大変お世話になりました。とても楽しかったです。また来ます。" },
    ],

    culture: "日本人非常重视<strong>别离的礼仪</strong>。「<strong>お世話になりました</strong>」是告别时最重要的感谢用语，表达对对方照顾的感激。离开时一定要面对对方鞠躬致意。日本人可能会送到门口甚至送到看不见为止，这是他们表达真心的方式。",

    drama: {
      title: "35歳の少女（35岁的少女）",
      info: "道谢和道别场景",
      note: "学习各种表达感谢和情感的句子。",
      searchKeyword: "35歳の少女 お別れ ありがとう",
    }
  },

  // ============================================================
  // DAY 29 - 総合シミュレーション Comprehensive Practice
  // ============================================================
  {
    day: 29,
    title: "総合シミュレーション — 综合实战模拟",
    titleShort: "综合实战",
    subtitle: "模拟完整的日本旅行一天，做最终的口语冲刺",
    scene: "全场景",

    vocabulary: [
      { japanese: "一日", reading: "ichinichi", chinese: "一天", example: "一日中歩きました。" },
      { japanese: "計画", reading: "keikaku", chinese: "计划", example: "今日の計画は何ですか。" },
      { japanese: "出発", reading: "shuppatsu", chinese: "出发", example: "九時に出発しましょう。" },
      { japanese: "到着", reading: "touchaku", chinese: "到达", example: "何時に到着しますか。" },
      { japanese: "疲れた", reading: "tsukareta", chinese: "累了", example: "ちょっと疲れました。" },
      { japanese: "休む", reading: "yasumu", chinese: "休息", example: "少し休みましょう。" },
    ],

    grammar: [
      {
        pattern: "30天核心句型总整理",
        meaning: "全部必会句型一览",
        explanation: "以下是30天学到的最核心的句型。这些句型覆盖了旅行中90%以上的场景。",
        examples: [
          { jp: "〜をお願いします。", cn: "请给我...（万能请求）" },
          { jp: "〜はどこですか。", cn: "...在哪里？（问路）" },
          { jp: "〜はいくらですか。", cn: "...多少钱？（问价）" },
          { jp: "〜まで行きたいです。", cn: "我想去...（目的地）" },
          { jp: "〜てください。", cn: "请...（礼貌请求）" },
          { jp: "〜てもいいですか。", cn: "可以...吗？（征求许可）" },
          { jp: "〜てもらえますか。", cn: "能帮我...吗？（请求帮忙）" },
          { jp: "〜が痛いです。", cn: "...痛。（描述症状）" },
          { jp: "〜にします。", cn: "我要...（做选择）" },
          { jp: "〜たいんですが。", cn: "我想...（婉转请求）" },
        ]
      }
    ],

    dialogueScene: "模拟旅行一天的完整对话",
    dialogue: [
      { speaker: "A", jp: "おはようございます。今日はいい天気ですね。", cn: "早上好。今天天气真好。" },
      { speaker: "A", jp: "すみません、浅草までどう行きますか。", cn: "请问，去浅草怎么走？" },
      { speaker: "B", jp: "銀座線で行けますよ。二十分ぐらいです。", cn: "坐银座线就行。大约20分钟。" },
      { speaker: "A", jp: "切符をお願いします。浅草まで。", cn: "请给我去浅草的票。" },
      { speaker: "A", jp: "（浅草寺で）写真を撮ってもらえますか。", cn: "（在浅草寺）能帮我拍照吗？" },
      { speaker: "A", jp: "ちょっと疲れました。近くにカフェはありますか。", cn: "有点累了。附近有咖啡厅吗？" },
      { speaker: "A", jp: "アイスコーヒーをお願いします。テイクアウトで。", cn: "请给我冰咖啡。外带。" },
      { speaker: "A", jp: "お土産を探しています。一番人気は何ですか。", cn: "我在找伴手礼。最受欢迎的是什么？" },
      { speaker: "A", jp: "五個ください。免税できますか。", cn: "请给我5个。能免税吗？" },
      { speaker: "A", jp: "今夜、居酒屋に行きたいんですが。おすすめはありますか。", cn: "今晚想去居酒屋。有推荐吗？" },
    ],

    breakdown: [],

    practice: [
      { type: "speak", question: "模拟到达日本：入境 → 坐电车 → 到酒店。请连续说出关键句子。", answer: "すみません、出口はどこですか。東京駅まで行きたいです。チェックインをお願いします。予約しています。" },
      { type: "speak", question: "模拟一顿晚餐：进门 → 点餐 → 结账。请连续说出关键句子。", answer: "二人です。おすすめは何ですか。それにします。生ビールもお願いします。お会計をお願いします。" },
      { type: "speak", question: "模拟购物：找东西 → 试穿 → 免税 → 付款。", answer: "Tシャツを探しています。試着してもいいですか。免税できますか。カードでお願いします。" },
      { type: "speak", question: "模拟紧急情况：头疼去药店买药。", answer: "すみません、頭が痛いです。頭痛薬はありますか。これをください。ありがとうございます。" },
    ],

    culture: "恭喜你完成了29天的学习！明天是最后一天，我们将做最终总结。记住，语言学习最重要的是<strong>敢于开口</strong>。日本人对努力说日语的外国人非常友善和耐心。即使说得不完美，他们也会努力理解你。大胆地使用你学到的日语吧！",

    drama: {
      title: "大恋愛（大恋爱）",
      info: "综合日常交流",
      note: "男女主之间的对话，是非常地道的生活日语。",
      searchKeyword: "大恋愛 日本語 会話",
    }
  },

  // ============================================================
  // DAY 30 - Final Review
  // ============================================================
  {
    day: 30,
    title: "卒業！— 毕业日！",
    titleShort: "毕业！",
    subtitle: "30天旅程结束，你已经准备好了！",
    scene: "总结展望",

    vocabulary: [
      { japanese: "卒業", reading: "sotsugyou", chinese: "毕业", example: "30日コースを卒業しました！" },
      { japanese: "自信", reading: "jishin", chinese: "自信", example: "自信がつきました。" },
      { japanese: "第一歩", reading: "daiippo", chinese: "第一步", example: "これが日本語の第一歩です。" },
      { japanese: "頑張る", reading: "ganbaru", chinese: "加油/努力", example: "これからも頑張ります。" },
      { japanese: "夢", reading: "yume", chinese: "梦想", example: "日本旅行が夢でした。" },
      { japanese: "ペラペラ", reading: "perapera", chinese: "流利", example: "いつかペラペラになりたいです。" },
    ],

    grammar: [
      {
        pattern: "全30日間の学習マップ",
        meaning: "30天学习路线总结",
        explanation: "回顾30天以来的学习。你已经掌握了旅行日语的核心能力：基本问候、自我介绍、数字时间、交通出行、住宿、餐饮、观光、购物、社交、紧急应对。接下来的方向是通过实践不断巩固。",
        examples: [
          { jp: "日本語の勉強を続けましょう！", cn: "继续学日语吧！" },
          { jp: "実際に使ってみましょう！", cn: "实际使用起来吧！" },
          { jp: "日本で会いましょう！", cn: "日本见！" },
        ]
      },
    ],

    dialogueScene: "你已经能自信地进行以下所有对话",
    dialogue: [
      { speaker: "A", jp: "すみません、東京タワーへの行き方を教えてください。", cn: "请问，去东京塔怎么走？" },
      { speaker: "B", jp: "ここからバスで十五分ぐらいです。", cn: "从这里坐巴士大约15分钟。" },
      { speaker: "A", jp: "ありがとうございます。近くにおすすめのレストランはありますか。", cn: "谢谢。附近有推荐的餐厅吗？" },
      { speaker: "B", jp: "あちらに美味しいラーメン屋がありますよ。", cn: "那边有一家好吃的拉面店。" },
      { speaker: "A", jp: "いいですね！日本は本当に素敵ですね。もっと日本語を勉強したいです。", cn: "太好了！日本真的很棒。我想更多地学日语。" },
      { speaker: "B", jp: "日本語、上手ですよ！また来てくださいね。", cn: "你的日语很好！一定再来哦。" },
      { speaker: "A", jp: "ありがとうございます。絶対にまた来ます！", cn: "谢谢！一定会再来的！" },
    ],

    breakdown: [],

    practice: [
      { type: "speak", question: "最终挑战：用日语做一段完整的自我介绍（名字、国籍、目的、兴趣）", answer: "初めまして。私は王です。中国から来ました。旅行で日本に来ました。日本料理とアニメが好きです。日本語を勉強しています。よろしくお願いします。" },
      { type: "speak", question: "最终挑战：模拟完整的一天旅行（至少说5个场景的关键句子）", answer: "おはようございます。チェックアウトをお願いします。渋谷まで行きたいです。写真を撮ってもらえますか。ラーメンをお願いします。お土産を探しています。免税できますか。とても楽しかったです。" },
    ],

    culture: "🎉 <strong>おめでとうございます！卒業です！</strong><br><br>30天的学习你已经掌握了旅行所需的核心日语。以下是继续提高的建议：<br><br>📚 <strong>继续学习的资源</strong>：<br>• NHK日语课：免费的官方学习资源<br>• Duolingo 日语课程：每天碎片化练习<br>• YouTube「日本語の森」频道：系统语法讲解<br><br>🎬 <strong>推荐日剧提高</strong>：<br>• 《孤独的美食家》— 餐饮场景丰富<br>• 《深夜食堂》— 日常对话，语速慢<br>• 《逃避虽可耻但有用》— 日常用语多<br><br>🗣️ <strong>最重要的</strong>：去日本旅行，大胆开口说！",

    drama: {
      title: "全课程推荐日剧列表",
      info: "按照学习阶段推荐",
      note: "初级推荐《孤独的美食家》《深夜食堂》— 对话简短、场景清晰。中级推荐《逃避虽可耻但有用》《东京爱情故事》— 日常对话丰富。进阶推荐《半泽直树》《HERO》— 商务和专业用语。",
      searchKeyword: "孤独のグルメ 旅行 旅先",
    }
  },
];
