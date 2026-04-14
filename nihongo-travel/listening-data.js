/* ========================================
   聴解トレーニング - 听力训练数据
   Listening Comprehension Training Data
   ======================================== */

const LISTENING_DATA_JA = {
  // ============ DAY 1 ============
  1: {
    title: "店员问候 & 基本回应",
    phrases: [
      { jp: "いらっしゃいませ。", cn: "欢迎光临。", context: "进入任何商店、餐厅时店员会说", tip: "你不需要回答，微笑点头即可" },
      { jp: "少々お待ちください。", cn: "请稍等一下。", context: "任何需要等待的场合", tip: "你可以回答「はい」" },
      { jp: "かしこまりました。", cn: "我明白了/好的。", context: "服务人员表示理解你的要求", tip: "比「わかりました」更正式" },
      { jp: "ありがとうございました。", cn: "谢谢您（已完成）。", context: "离开商店/完成交易时", tip: "注意是过去式「ました」，表示感谢已完成的服务" },
    ],
    quiz: [
      { type: "listen-choose", audio: "いらっしゃいませ", question: "店员对你说了什么？", options: ["欢迎光临", "请稍等", "谢谢", "对不起"], answer: "欢迎光临" },
      { type: "listen-choose", audio: "少々お待ちください", question: "这句话是什么意思？", options: ["请坐", "请稍等一下", "请买单", "请拿好"], answer: "请稍等一下" },
      { type: "situational", audio: "いらっしゃいませ", question: "店员说「いらっしゃいませ」，你该怎么做？", options: ["说「ありがとう」", "说「こんにちは」", "微笑点头即可", "说「いらっしゃいませ」"], answer: "微笑点头即可" },
      { type: "dictation", audio: "ありがとうございました", hint: "5个假名开头：あ", answer: "ありがとうございました" },
    ]
  },

  // ============ DAY 2 ============
  2: {
    title: "初次见面的回应",
    phrases: [
      { jp: "お名前は？", cn: "您叫什么名字？", context: "别人问你的名字", tip: "回答：〜です。" },
      { jp: "どちらからですか。", cn: "您从哪里来？", context: "别人问你的来处", tip: "回答：中国から来ました。" },
      { jp: "日本語お上手ですね。", cn: "您日语说得真好。", context: "日本人夸你日语好", tip: "客套话，回答：いいえ、まだまだです。（没有没有，还差得远）" },
      { jp: "お仕事は何をされていますか。", cn: "您做什么工作？", context: "社交场合", tip: "回答：会社員です（公司职员）/ 学生です（学生）" },
    ],
    quiz: [
      { type: "listen-choose", audio: "どちらからですか", question: "对方在问你什么？", options: ["你去哪里", "你从哪里来", "你住在哪里", "你要去哪里"], answer: "你从哪里来" },
      { type: "situational", audio: "日本語お上手ですね", question: "日本人夸你日语好，最佳回复是？", options: ["ありがとう！", "いいえ、まだまだです", "はい、上手です", "そうですね"], answer: "いいえ、まだまだです" },
      { type: "listen-choose", audio: "お名前は", question: "对方在问什么？", options: ["你的年龄", "你的名字", "你的国籍", "你的职业"], answer: "你的名字" },
      { type: "dictation", audio: "どちらからですか", hint: "哪里来：どちら", answer: "どちらからですか" },
    ]
  },

  // ============ DAY 3 ============
  3: {
    title: "数字与价格播报",
    phrases: [
      { jp: "三百五十円になります。", cn: "一共350日元。", context: "收银台播报价格", tip: "「〜になります」是服务用语中「是」的说法" },
      { jp: "千円からお預かりします。", cn: "收您1000日元。", context: "收银员收钱时说", tip: "意思是从1000日元中扣除" },
      { jp: "お釣りは六百五十円です。", cn: "找您650日元。", context: "收银员找零时", tip: "注意听数字部分" },
      { jp: "ポイントカードはお持ちですか。", cn: "您有积分卡吗？", context: "便利店/药妆店结账时", tip: "没有就说「いいえ、ないです」" },
    ],
    quiz: [
      { type: "listen-choose", audio: "千円からお預かりします", question: "收银员在说什么？", options: ["总共1000日元", "收您1000日元", "找您1000日元", "需要1000日元"], answer: "收您1000日元" },
      { type: "situational", audio: "ポイントカードはお持ちですか", question: "店员问你有没有积分卡，你没有该说？", options: ["はい", "いいえ、ないです", "お願いします", "すみません"], answer: "いいえ、ないです" },
      { type: "listen-choose", audio: "三百五十円になります", question: "价格是多少？", options: ["150日元", "250日元", "350日元", "450日元"], answer: "350日元" },
      { type: "dictation", audio: "お釣りです", hint: "找零：おつ", answer: "お釣りです" },
    ]
  },

  // ============ DAY 4 ============
  4: {
    title: "机场工作人员用语",
    phrases: [
      { jp: "パスポートを見せてください。", cn: "请出示护照。", context: "入境审查", tip: "直接递上护照即可" },
      { jp: "滞在の目的は何ですか。", cn: "来访目的是什么？", context: "入境审查", tip: "回答：観光です（旅游）" },
      { jp: "何日間の滞在ですか。", cn: "停留几天？", context: "入境审查", tip: "回答：〜日間です（...天）" },
      { jp: "あちらにお進みください。", cn: "请往那边走。", context: "指引方向", tip: "「あちら」= 那边" },
    ],
    quiz: [
      { type: "listen-choose", audio: "滞在の目的は何ですか", question: "入境官在问什么？", options: ["停留几天", "来访目的", "住在哪里", "有没有申报物品"], answer: "来访目的" },
      { type: "situational", audio: "滞在の目的は何ですか", question: "入境官问你来访目的，你是旅游该说？", options: ["仕事です", "観光です", "勉強です", "買い物です"], answer: "観光です" },
      { type: "listen-choose", audio: "あちらにお進みください", question: "工作人员在说什么？", options: ["请往那边走", "请在这里等", "请回去", "请排队"], answer: "请往那边走" },
      { type: "dictation", audio: "パスポートを見せてください", hint: "护照：パスポート", answer: "パスポートを見せてください" },
    ]
  },

  // ============ DAY 5 ============
  5: {
    title: "车站广播与站务员",
    phrases: [
      { jp: "まもなく電車が参ります。", cn: "电车即将到达。", context: "站台广播", tip: "「参ります」是「来る」的敬语" },
      { jp: "次は渋谷、渋谷です。", cn: "下一站是涩谷。", context: "车内广播", tip: "站名通常会说两遍" },
      { jp: "ドアが閉まります。ご注意ください。", cn: "车门即将关闭，请注意。", context: "车门关闭前广播", tip: "「閉まります」= 关闭" },
      { jp: "お乗り換えのご案内です。", cn: "换乘信息播报。", context: "到达换乘站时的广播", tip: "注意听后面的线路名称" },
    ],
    quiz: [
      { type: "listen-choose", audio: "まもなく電車が参ります", question: "广播在说什么？", options: ["电车已经出发", "电车即将到达", "电车已取消", "请换乘电车"], answer: "电车即将到达" },
      { type: "listen-choose", audio: "ドアが閉まります", question: "这句广播的意思是？", options: ["车门已打开", "车门即将关闭", "请开门", "到站了"], answer: "车门即将关闭" },
      { type: "situational", audio: "次は渋谷です", question: "你要在涩谷下车，听到这个广播后该？", options: ["继续坐着", "准备下车", "换乘", "问路"], answer: "准备下车" },
      { type: "dictation", audio: "次は渋谷です", hint: "下一站：つぎは", answer: "次は渋谷です" },
    ]
  },

  // ============ DAY 6 ============
  6: {
    title: "出租车司机用语",
    phrases: [
      { jp: "どちらまでですか。", cn: "您要去哪里？", context: "上车后司机会问", tip: "回答目的地：〜までお願いします" },
      { jp: "道が混んでいますね。", cn: "路上很堵呢。", context: "堵车时", tip: "「混んでいる」= 拥挤" },
      { jp: "着きましたよ。", cn: "到了哦。", context: "到达目的地时", tip: "准备付钱下车" },
      { jp: "お忘れ物はないですか。", cn: "有没有忘拿东西？", context: "下车时司机提醒", tip: "检查一下随身物品" },
    ],
    quiz: [
      { type: "listen-choose", audio: "どちらまでですか", question: "司机在问什么？", options: ["几个人", "去哪里", "用什么付", "几点了"], answer: "去哪里" },
      { type: "listen-choose", audio: "着きましたよ", question: "司机在告诉你什么？", options: ["快到了", "到了", "走错了", "路很堵"], answer: "到了" },
      { type: "situational", audio: "お忘れ物はないですか", question: "下车时司机提醒你检查遗忘物品，你确认没有后该说？", options: ["はい、大丈夫です", "いいえ", "ありません", "はい、大丈夫です。ありがとうございます"], answer: "はい、大丈夫です。ありがとうございます" },
      { type: "dictation", audio: "どちらまでですか", hint: "哪里：どちら", answer: "どちらまでですか" },
    ]
  },

  // ============ DAY 7 ============
  7: {
    title: "Week 1 听力综合测试",
    phrases: [
      { jp: "いらっしゃいませ。何名様ですか。", cn: "欢迎光临。几位？", context: "进入餐厅", tip: "连续两句话，注意听分段" },
      { jp: "お手洗いはあちらです。", cn: "洗手间在那边。", context: "问厕所方向后的回答", tip: "「お手洗い」= 洗手间的礼貌说法" },
      { jp: "ご予約はされていますか。", cn: "请问有预约吗？", context: "进入餐厅/酒店时", tip: "有就说「はい」，没有就说「いいえ」" },
    ],
    quiz: [
      { type: "listen-choose", audio: "お手洗いはあちらです", question: "对方在告诉你什么？", options: ["出口在那边", "洗手间在那边", "电梯在那边", "前台在那边"], answer: "洗手间在那边" },
      { type: "situational", audio: "ご予約はされていますか", question: "被问有没有预约，你有预约该说？", options: ["いいえ", "はい、予約しています", "予約したいです", "わかりません"], answer: "はい、予約しています" },
      { type: "listen-choose", audio: "ご予約はされていますか", question: "这句话在问什么？", options: ["要预约吗", "有预约吗", "能预约吗", "何时预约的"], answer: "有预约吗" },
      { type: "dictation", audio: "いらっしゃいませ", hint: "欢迎光临", answer: "いらっしゃいませ" },
    ]
  },

  // ============ DAY 8 ============
  8: {
    title: "酒店前台用语",
    phrases: [
      { jp: "何泊のご予定ですか。", cn: "您预计住几晚？", context: "办理入住时", tip: "回答：〜泊です（...晚）" },
      { jp: "お部屋は八階でございます。", cn: "您的房间在8楼。", context: "告知房间楼层", tip: "「でございます」是「です」的尊敬语" },
      { jp: "朝食は七時から九時半までとなっております。", cn: "早餐时间为7点到9点半。", context: "说明早餐时间", tip: "「となっております」是正式的说法" },
      { jp: "こちらがルームキーでございます。", cn: "这是您的房卡。", context: "递给房卡时", tip: "「ルームキー」= room key" },
    ],
    quiz: [
      { type: "listen-choose", audio: "何泊のご予定ですか", question: "前台在问什么？", options: ["住几个人", "住几晚", "什么时候退房", "预约号是多少"], answer: "住几晚" },
      { type: "situational", audio: "何泊のご予定ですか", question: "前台问你住几晚，你住3晚该说？", options: ["三人です", "三泊です", "三日です", "三時です"], answer: "三泊です" },
      { type: "listen-choose", audio: "こちらがルームキーでございます", question: "前台在给你什么？", options: ["护照", "收据", "房卡", "早餐券"], answer: "房卡" },
      { type: "dictation", audio: "お部屋は八階です", hint: "房间：おへや", answer: "お部屋は八階です" },
    ]
  },

  // ============ DAY 9 ============
  9: {
    title: "酒店服务回应",
    phrases: [
      { jp: "申し訳ございません。", cn: "非常抱歉。", context: "出现问题时工作人员道歉", tip: "最正式的道歉方式" },
      { jp: "すぐに確認いたします。", cn: "马上为您确认。", context: "你报告问题后", tip: "「いたします」是「します」的谦让语" },
      { jp: "お部屋にお届けいたします。", cn: "送到您的房间。", context: "你要求送物品时", tip: "「お届け」= 送达" },
      { jp: "他に何かございますか。", cn: "还有其他需要吗？", context: "处理完请求后", tip: "没有就说「いいえ、大丈夫です」" },
    ],
    quiz: [
      { type: "listen-choose", audio: "申し訳ございません", question: "工作人员在说什么？", options: ["谢谢", "欢迎", "非常抱歉", "请稍等"], answer: "非常抱歉" },
      { type: "situational", audio: "他に何かございますか", question: "被问还有没有其他需要，你没有了该说？", options: ["はい", "いいえ、大丈夫です", "お願いします", "分かりません"], answer: "いいえ、大丈夫です" },
      { type: "listen-choose", audio: "すぐに確認いたします", question: "工作人员在告诉你什么？", options: ["不能处理", "马上确认", "明天处理", "请自己看"], answer: "马上确认" },
      { type: "dictation", audio: "申し訳ございません", hint: "道歉：もうしわけ", answer: "申し訳ございません" },
    ]
  },

  // ============ DAY 10 ============
  10: {
    title: "餐厅接待用语",
    phrases: [
      { jp: "何名様ですか。", cn: "几位？", context: "进入餐厅时", tip: "直接回答数字+です" },
      { jp: "こちらへどうぞ。", cn: "请往这边走。", context: "带你去座位", tip: "跟着走就好" },
      { jp: "ただいま満席でございます。", cn: "现在满座了。", context: "餐厅没有空位时", tip: "「満席」= 满座" },
      { jp: "三十分ほどお待ちいただけますか。", cn: "能等大约30分钟吗？", context: "需要排队等位时", tip: "愿意就说「はい」" },
    ],
    quiz: [
      { type: "listen-choose", audio: "ただいま満席でございます", question: "服务员在告诉你什么？", options: ["还有空位", "现在满座了", "只剩吧台", "请预约"], answer: "现在满座了" },
      { type: "situational", audio: "何名様ですか", question: "你是2个人，该怎么回答？", options: ["二人です", "二つです", "二名です", "二番です"], answer: "二人です" },
      { type: "listen-choose", audio: "こちらへどうぞ", question: "服务员在说什么？", options: ["请坐", "请往这边走", "请点餐", "请稍等"], answer: "请往这边走" },
      { type: "dictation", audio: "何名様ですか", hint: "几位：なんめい", answer: "何名様ですか" },
    ]
  },

  // ============ DAY 11 ============
  11: {
    title: "点餐时听到的话",
    phrases: [
      { jp: "ご注文はお決まりですか。", cn: "您决定好要点什么了吗？", context: "服务员来点餐时", tip: "还没决定就说「もう少し待ってください」" },
      { jp: "以上でよろしいですか。", cn: "以上就这些吗？", context: "确认你的点餐", tip: "是的就说「はい」，还要加就继续点" },
      { jp: "お飲み物は何になさいますか。", cn: "饮品要什么？", context: "问你要什么饮料", tip: "「なさいます」是「します」的尊敬语" },
      { jp: "お待たせいたしました。", cn: "让您久等了。", context: "上菜时", tip: "回答「ありがとう」或不回应都可以" },
    ],
    quiz: [
      { type: "listen-choose", audio: "ご注文はお決まりですか", question: "服务员在问什么？", options: ["需要菜单吗", "决定好点什么了吗", "这是您的菜", "需要加菜吗"], answer: "决定好点什么了吗" },
      { type: "situational", audio: "以上でよろしいですか", question: "确认点餐，你不需要再加了该说？", options: ["いいえ", "はい、お願いします", "はい", "もう一つ"], answer: "はい" },
      { type: "listen-choose", audio: "お待たせいたしました", question: "服务员上菜时说什么？", options: ["谢谢光临", "请慢用", "让您久等了", "祝您用餐愉快"], answer: "让您久等了" },
      { type: "dictation", audio: "ご注文はお決まりですか", hint: "点餐：ごちゅうもん", answer: "ご注文はお決まりですか" },
    ]
  },

  // ============ DAY 12 ============
  12: {
    title: "居酒屋常听的话",
    phrases: [
      { jp: "お通しになります。", cn: "这是小菜/前菜。", context: "入座后自动上的小菜", tip: "お通し会收费，通常300-500日元" },
      { jp: "ラストオーダーです。", cn: "最后点单了。", context: "快打烊前", tip: "抓紧时间点最后想要的" },
      { jp: "お酒のおかわりはいかがですか。", cn: "要不要再来一杯？", context: "服务员推荐续杯", tip: "要就说「お願いします」" },
      { jp: "飲み放題は二時間制です。", cn: "畅饮限时2小时。", context: "点畅饮套餐时", tip: "注意时间限制" },
    ],
    quiz: [
      { type: "listen-choose", audio: "ラストオーダーです", question: "服务员在说什么？", options: ["欢迎光临", "请买单", "最后点单了", "酒用完了"], answer: "最后点单了" },
      { type: "situational", audio: "お酒のおかわりはいかがですか", question: "被问要不要续杯，你想要的话该说？", options: ["いいえ", "お願いします", "大丈夫です", "けっこうです"], answer: "お願いします" },
      { type: "listen-choose", audio: "お通しになります", question: "服务员上了一盘小菜说这句话，意思是？", options: ["这是你点的", "这是赠品", "这是前菜/小菜", "这是推荐菜"], answer: "这是前菜/小菜" },
      { type: "dictation", audio: "ラストオーダーです", hint: "最后点单", answer: "ラストオーダーです" },
    ]
  },

  // ============ DAY 13 ============
  13: {
    title: "便利店收银用语",
    phrases: [
      { jp: "温めますか。", cn: "要加热吗？", context: "买便当/饭团时", tip: "要加热说「はい」，不要说「いいえ、大丈夫です」" },
      { jp: "お箸はおつけしますか。", cn: "要放筷子吗？", context: "买食物时", tip: "要就说「はい」" },
      { jp: "袋はご利用ですか。", cn: "需要袋子吗？", context: "结账时", tip: "袋子通常要收费3-5日元" },
      { jp: "レジ袋は有料になります。", cn: "塑料袋是收费的。", context: "说明袋子收费", tip: "「有料」= 收费" },
    ],
    quiz: [
      { type: "listen-choose", audio: "温めますか", question: "店员在问什么？", options: ["要袋子吗", "要筷子吗", "要加热吗", "要收据吗"], answer: "要加热吗" },
      { type: "situational", audio: "お箸はおつけしますか", question: "店员问你要不要筷子，你吃外带需要筷子该说？", options: ["いいえ", "はい、お願いします", "大丈夫です", "いりません"], answer: "はい、お願いします" },
      { type: "listen-choose", audio: "レジ袋は有料になります", question: "店员在告知什么？", options: ["袋子免费", "袋子收费", "没有袋子", "袋子在那边"], answer: "袋子收费" },
      { type: "dictation", audio: "温めますか", hint: "加热：あたため", answer: "温めますか" },
    ]
  },

  // ============ DAY 14 ============
  14: {
    title: "Week 2 听力综合",
    phrases: [
      { jp: "お支払いは現金ですか、カードですか。", cn: "付现金还是刷卡？", context: "结账时", tip: "选一个回答即可" },
      { jp: "ご一緒でよろしいですか。", cn: "放在一起可以吗？", context: "多件商品问是否一起结", tip: "一起就说「はい」" },
      { jp: "ごゆっくりどうぞ。", cn: "请慢慢享用。", context: "上餐/入座后", tip: "一种礼貌用语，不需要特别回应" },
    ],
    quiz: [
      { type: "listen-choose", audio: "お支払いは現金ですか、カードですか", question: "店员在问什么？", options: ["要不要收据", "现金还是刷卡", "要不要袋子", "能不能打折"], answer: "现金还是刷卡" },
      { type: "situational", audio: "お支払いは現金ですか、カードですか", question: "你要用信用卡付款该说？", options: ["現金です", "カードでお願いします", "Suicaで", "わかりません"], answer: "カードでお願いします" },
      { type: "listen-choose", audio: "ごゆっくりどうぞ", question: "服务员说这句话的意思是？", options: ["请快点", "请慢慢享用", "请付款", "请离开"], answer: "请慢慢享用" },
      { type: "dictation", audio: "ごゆっくりどうぞ", hint: "慢慢：ゆっくり", answer: "ごゆっくりどうぞ" },
    ]
  },

  // ============ DAY 15 ============
  15: {
    title: "路人指路常用语",
    phrases: [
      { jp: "この道をまっすぐ行ってください。", cn: "沿着这条路一直走。", context: "指路", tip: "「この道」= 这条路" },
      { jp: "二つ目の信号を右に曲がってください。", cn: "在第二个红绿灯右转。", context: "指路", tip: "注意听数字+「目」= 第几个" },
      { jp: "五分ぐらいで着きますよ。", cn: "大约5分钟就到了。", context: "告知距离", tip: "「ぐらい」= 大约" },
      { jp: "ちょっと遠いですね。タクシーの方がいいですよ。", cn: "有点远呢，坐出租车比较好。", context: "目的地较远时", tip: "「方がいい」= 比较好" },
    ],
    quiz: [
      { type: "listen-choose", audio: "二つ目の信号を右に曲がってください", question: "路人让你在哪里转弯？", options: ["第一个红绿灯左转", "第二个红绿灯右转", "第二个路口左转", "第三个红绿灯右转"], answer: "第二个红绿灯右转" },
      { type: "listen-choose", audio: "ちょっと遠いですね", question: "路人在告诉你什么？", options: ["很近", "有点远", "已经到了", "走路不行"], answer: "有点远" },
      { type: "situational", audio: "五分ぐらいで着きますよ", question: "路人说5分钟就到，你该怎么回？", options: ["ありがとうございます", "すみません", "お願いします", "大丈夫です"], answer: "ありがとうございます" },
      { type: "dictation", audio: "まっすぐ行ってください", hint: "直走：まっすぐ", answer: "まっすぐ行ってください" },
    ]
  },

  // ============ DAY 16 ============
  16: {
    title: "景点工作人员用语",
    phrases: [
      { jp: "大人一枚四百円です。", cn: "成人一张400日元。", context: "售票窗口", tip: "「大人」= 成人，「子供」= 儿童" },
      { jp: "中では撮影禁止です。", cn: "里面禁止拍照。", context: "进入展馆/寺庙内部", tip: "「撮影禁止」= 禁止拍照" },
      { jp: "閉館時間は五時です。", cn: "闭馆时间是5点。", context: "告知营业截止时间", tip: "「閉館」= 闭馆" },
      { jp: "フラッシュはご遠慮ください。", cn: "请不要使用闪光灯。", context: "拍照时的限制", tip: "「ご遠慮ください」= 请不要/请避免" },
    ],
    quiz: [
      { type: "listen-choose", audio: "中では撮影禁止です", question: "工作人员在说什么？", options: ["可以拍照", "里面禁止拍照", "请自由拍照", "只能拍外面"], answer: "里面禁止拍照" },
      { type: "listen-choose", audio: "フラッシュはご遠慮ください", question: "被告知要避免什么？", options: ["大声说话", "用闪光灯", "触摸展品", "饮食"], answer: "用闪光灯" },
      { type: "situational", audio: "閉館時間は五時です", question: "现在4:30，你该怎么做？", options: ["慢慢看", "抓紧时间参观", "明天再来", "等一等"], answer: "抓紧时间参观" },
      { type: "dictation", audio: "撮影禁止です", hint: "拍摄：さつえい", answer: "撮影禁止です" },
    ]
  },

  // ============ DAY 17 ============
  17: {
    title: "路人帮忙拍照时",
    phrases: [
      { jp: "はい、撮りますよ。", cn: "好，要拍了哦。", context: "帮你拍照时", tip: "准备好姿势" },
      { jp: "もう一枚撮りましょうか。", cn: "要不要再拍一张？", context: "拍完后问你", tip: "想要就说「はい、お願いします」" },
      { jp: "きれいに撮れましたよ。", cn: "拍得很好看哦。", context: "给你看照片", tip: "回答「ありがとうございます」" },
      { jp: "ここを押せばいいですか。", cn: "按这里就行吗？", context: "帮忙拍照前确认按钮", tip: "「押せば」= 如果按" },
    ],
    quiz: [
      { type: "listen-choose", audio: "もう一枚撮りましょうか", question: "路人在问你什么？", options: ["照片好看吗", "要不要再拍一张", "可以用你的相机吗", "在哪里拍"], answer: "要不要再拍一张" },
      { type: "situational", audio: "ここを押せばいいですか", question: "对方确认拍照按钮，你该说？", options: ["いいえ", "はい、そこです。お願いします", "わかりません", "ちょっと"], answer: "はい、そこです。お願いします" },
      { type: "listen-choose", audio: "きれいに撮れましたよ", question: "拍照者在告诉你什么？", options: ["拍失败了", "拍得很好看", "光线不好", "再来一张"], answer: "拍得很好看" },
      { type: "dictation", audio: "はい撮りますよ", hint: "拍摄：とります", answer: "はい撮りますよ" },
    ]
  },

  // ============ DAY 18 ============
  18: {
    title: "商店店员用语",
    phrases: [
      { jp: "何かお探しですか。", cn: "您在找什么吗？", context: "店员主动询问", tip: "只是看看就说「見ているだけです」" },
      { jp: "こちらの色もございます。", cn: "也有这个颜色/这种颜色的。", context: "店员推荐其他选择", tip: "「ございます」= 「あります」的敬语" },
      { jp: "試着室はあちらです。", cn: "试衣间在那边。", context: "要试穿时", tip: "跟着指引走" },
      { jp: "サイズはいかがですか。", cn: "尺码合适吗？", context: "试穿后", tip: "合适说「ちょうどいいです」" },
    ],
    quiz: [
      { type: "listen-choose", audio: "何かお探しですか", question: "店员在问什么？", options: ["要袋子吗", "在找什么吗", "要试穿吗", "要打折吗"], answer: "在找什么吗" },
      { type: "situational", audio: "何かお探しですか", question: "店员问你找什么，你只是随便看看该说？", options: ["はい", "見ているだけです", "おすすめは？", "安いのは？"], answer: "見ているだけです" },
      { type: "listen-choose", audio: "サイズはいかがですか", question: "试穿后店员在问什么？", options: ["喜欢吗", "尺码合适吗", "要买吗", "有其他颜色"], answer: "尺码合适吗" },
      { type: "dictation", audio: "試着室はあちらです", hint: "试衣间：しちゃくしつ", answer: "試着室はあちらです" },
    ]
  },

  // ============ DAY 19 ============
  19: {
    title: "伴手礼店常听的话",
    phrases: [
      { jp: "一番人気はこちらです。", cn: "最受欢迎的是这个。", context: "店员推荐", tip: "可以看看实物" },
      { jp: "賞味期限は二週間です。", cn: "保质期是两周。", context: "说明食品保质期", tip: "注意保质期够不够带回家" },
      { jp: "ご自宅用ですか、贈答用ですか。", cn: "自己用的还是送人的？", context: "问包装方式", tip: "送人说「贈答用です」" },
      { jp: "きれいにお包みしますね。", cn: "给您包得漂漂亮亮的。", context: "要包装时", tip: "「お包み」= 包装" },
    ],
    quiz: [
      { type: "listen-choose", audio: "ご自宅用ですか、贈答用ですか", question: "店员在问什么？", options: ["送礼还是自用", "要几个", "要什么口味", "要不要袋子"], answer: "送礼还是自用" },
      { type: "situational", audio: "ご自宅用ですか、贈答用ですか", question: "你要买来送人该说？", options: ["自宅用です", "贈答用です", "プレゼントです", "全部です"], answer: "贈答用です" },
      { type: "listen-choose", audio: "賞味期限は二週間です", question: "保质期是多久？", options: ["两天", "一周", "两周", "一个月"], answer: "两周" },
      { type: "dictation", audio: "一番人気はこちらです", hint: "最受欢迎：いちばんにんき", answer: "一番人気はこちらです" },
    ]
  },

  // ============ DAY 20 ============
  20: {
    title: "结账与免税用语",
    phrases: [
      { jp: "合計で五千四百円になります。", cn: "一共5400日元。", context: "收银台报总价", tip: "注意听数字" },
      { jp: "免税の手続きをいたします。", cn: "我来办理免税手续。", context: "进行免税操作时", tip: "需要等待一会儿" },
      { jp: "パスポートを拝見いたします。", cn: "请让我看一下护照。", context: "免税时需要护照", tip: "「拝見」= 看（非常恭敬的说法）" },
      { jp: "こちらにサインをお願いいたします。", cn: "请在这里签名。", context: "签署免税文件", tip: "签名即可" },
    ],
    quiz: [
      { type: "listen-choose", audio: "パスポートを拝見いたします", question: "店员在要求看什么？", options: ["信用卡", "护照", "收据", "会员卡"], answer: "护照" },
      { type: "listen-choose", audio: "こちらにサインをお願いいたします", question: "店员让你做什么？", options: ["输密码", "签名", "付现金", "出示证件"], answer: "签名" },
      { type: "situational", audio: "合計で五千四百円になります", question: "总价5400日元想用卡付该说？", options: ["現金で", "カードでお願いします", "五千円", "高いです"], answer: "カードでお願いします" },
      { type: "dictation", audio: "免税できます", hint: "免税：めんぜい", answer: "免税できます" },
    ]
  },

  // ============ DAY 21 ============
  21: {
    title: "Week 3 听力综合",
    phrases: [
      { jp: "お連れ様がいらっしゃいますか。", cn: "有同伴吗？", context: "被问是否有同行者", tip: "有就说「はい」" },
      { jp: "只今セール中です。", cn: "现在正在打折。", context: "商店促销时", tip: "「セール」= sale 打折" },
    ],
    quiz: [
      { type: "listen-choose", audio: "只今セール中です", question: "店员在告知什么？", options: ["卖完了", "正在打折", "新品上市", "关门了"], answer: "正在打折" },
      { type: "listen-choose", audio: "お連れ様がいらっしゃいますか", question: "这句话在问什么？", options: ["有预约吗", "有同伴吗", "有会员卡吗", "有零钱吗"], answer: "有同伴吗" },
      { type: "situational", audio: "只今セール中です", question: "听说正在打折，你想看看该说？", options: ["いいえ", "見せてください", "帰ります", "高いです"], answer: "見せてください" },
      { type: "dictation", audio: "只今セール中です", hint: "现在：ただいま", answer: "只今セール中です" },
    ]
  },

  // ============ DAY 22-30 快速版 ============
  22: {
    title: "日常闲聊中的回应",
    phrases: [
      { jp: "そうですね。", cn: "是呢/对呢。", context: "表示同意", tip: "日本人最常用的附和语" },
      { jp: "本当ですか。", cn: "真的吗？", context: "表示惊讶", tip: "表达对你说的话感到惊讶" },
      { jp: "いいですね！", cn: "真不错！", context: "表达赞赏", tip: "很常用的正面反馈" },
    ],
    quiz: [
      { type: "listen-choose", audio: "そうですね", question: "对方在表达什么？", options: ["反对", "同意/附和", "惊讶", "拒绝"], answer: "同意/附和" },
      { type: "listen-choose", audio: "本当ですか", question: "对方在问什么？", options: ["是吗", "真的吗", "好吗", "可以吗"], answer: "真的吗" },
      { type: "dictation", audio: "いいですね", hint: "好/不错", answer: "いいですね" },
    ]
  },

  23: {
    title: "推荐时的常用表达",
    phrases: [
      { jp: "〜がおすすめですよ。", cn: "推荐...哦。", context: "别人给你推荐", tip: "注意听推荐的具体内容" },
      { jp: "ここは有名ですよ。", cn: "这里很有名哦。", context: "推荐景点/餐厅", tip: "可以顺势问更多细节" },
      { jp: "絶対に行った方がいいですよ。", cn: "你一定要去。", context: "强烈推荐", tip: "「絶対に」= 绝对/一定" },
    ],
    quiz: [
      { type: "listen-choose", audio: "絶対に行った方がいいですよ", question: "对方在强烈推荐你做什么？", options: ["不要去", "一定要去", "先想想", "无所谓"], answer: "一定要去" },
      { type: "listen-choose", audio: "ここは有名ですよ", question: "对方在告诉你什么？", options: ["这里很近", "这里很贵", "这里很有名", "这里很远"], answer: "这里很有名" },
      { type: "dictation", audio: "おすすめですよ", hint: "推荐", answer: "おすすめですよ" },
    ]
  },

  24: {
    title: "社交回话",
    phrases: [
      { jp: "趣味は何ですか。", cn: "你的兴趣是什么？", context: "聊天中问爱好", tip: "回答你喜欢的事物" },
      { jp: "日本は初めてですか。", cn: "第一次来日本吗？", context: "常被问到的问题", tip: "是就说「はい、初めてです」" },
      { jp: "いつまで日本にいますか。", cn: "在日本待到什么时候？", context: "问行程", tip: "回答日期或天数" },
    ],
    quiz: [
      { type: "listen-choose", audio: "日本は初めてですか", question: "对方在问什么？", options: ["喜欢日本吗", "第一次来吗", "去过哪里", "来多久了"], answer: "第一次来吗" },
      { type: "situational", audio: "いつまで日本にいますか", question: "你还要在日本待5天，该怎么回答？", options: ["五日です", "あと五日です", "五時です", "五人です"], answer: "あと五日です" },
      { type: "dictation", audio: "趣味は何ですか", hint: "兴趣：しゅみ", answer: "趣味は何ですか" },
    ]
  },

  25: {
    title: "药店/医院用语",
    phrases: [
      { jp: "どうされましたか。", cn: "怎么了？/ 哪里不舒服？", context: "药剂师或医生问诊", tip: "描述你的症状" },
      { jp: "アレルギーはありますか。", cn: "有过敏吗？", context: "买药/看医生时", tip: "有就具体说，没有说「ありません」" },
      { jp: "食後に二錠飲んでください。", cn: "饭后吃两粒。", context: "药剂师告知用法", tip: "「食後」= 饭后，「錠」= 粒/片" },
      { jp: "お大事に。", cn: "请保重/祝你早日康复。", context: "看完病后", tip: "类似英语的 Take care" },
    ],
    quiz: [
      { type: "listen-choose", audio: "どうされましたか", question: "药剂师在问什么？", options: ["要买什么", "哪里痛", "怎么了/哪里不舒服", "有没有保险"], answer: "怎么了/哪里不舒服" },
      { type: "listen-choose", audio: "食後に二錠飲んでください", question: "服药说明是什么？", options: ["饭前吃一片", "饭后吃两粒", "睡前吃两粒", "空腹吃一粒"], answer: "饭后吃两粒" },
      { type: "situational", audio: "アレルギーはありますか", question: "你没有过敏该说？", options: ["はい", "ありません", "わかりません", "大丈夫です"], answer: "ありません" },
      { type: "dictation", audio: "お大事に", hint: "保重", answer: "お大事に" },
    ]
  },

  26: {
    title: "紧急情况回应",
    phrases: [
      { jp: "大丈夫ですか。", cn: "你没事吧？", context: "看你状态不好时", tip: "不太好就说「ちょっと…」" },
      { jp: "警察に連絡しましょうか。", cn: "要帮你报警吗？", context: "遇到麻烦时", tip: "需要就说「はい、お願いします」" },
      { jp: "何かお手伝いしましょうか。", cn: "需要帮忙吗？", context: "路人好心问你", tip: "需要帮助就说具体的请求" },
    ],
    quiz: [
      { type: "listen-choose", audio: "大丈夫ですか", question: "路人在问你什么？", options: ["你好吗", "你没事吧", "你叫什么", "你去哪里"], answer: "你没事吧" },
      { type: "situational", audio: "何かお手伝いしましょうか", question: "路人问你需不需要帮忙，你迷路了该说？", options: ["大丈夫です", "すみません、道に迷いました", "いいえ", "ありがとう"], answer: "すみません、道に迷いました" },
      { type: "dictation", audio: "大丈夫ですか", hint: "没事吗", answer: "大丈夫ですか" },
    ]
  },

  27: {
    title: "电话中常听的话",
    phrases: [
      { jp: "はい、〜でございます。", cn: "您好，这里是...。", context: "电话接通后对方说", tip: "确认是不是你要找的地方" },
      { jp: "何名様でしょうか。", cn: "请问几位？", context: "电话预约时", tip: "回答人数" },
      { jp: "お名前をお願いいたします。", cn: "请问您的姓名。", context: "预约时要求留名", tip: "回答你的姓：〜です" },
      { jp: "復唱いたします。", cn: "我复述一遍。", context: "确认预约信息", tip: "仔细听，确认信息是否正确" },
    ],
    quiz: [
      { type: "listen-choose", audio: "復唱いたします", question: "对方要做什么？", options: ["帮你查", "复述一遍", "帮你取消", "帮你转接"], answer: "复述一遍" },
      { type: "listen-choose", audio: "お名前をお願いいたします", question: "对方在要求什么？", options: ["电话号码", "地址", "姓名", "预约号"], answer: "姓名" },
      { type: "situational", audio: "何名様でしょうか", question: "电话预约被问几位，你3个人该说？", options: ["三時です", "三名です", "三泊です", "三回です"], answer: "三名です" },
      { type: "dictation", audio: "お名前をお願いいたします", hint: "名字：おなまえ", answer: "お名前をお願いいたします" },
    ]
  },

  28: {
    title: "告别时听到的话",
    phrases: [
      { jp: "またいらしてくださいね。", cn: "请一定再来哦。", context: "离开酒店/店铺时", tip: "「いらして」是「来て」的敬语" },
      { jp: "気をつけてお帰りください。", cn: "路上请小心。", context: "告别时的祝福", tip: "回答「ありがとうございます」" },
      { jp: "お元気で。", cn: "保重。", context: "告别时", tip: "简短温暖的告别" },
    ],
    quiz: [
      { type: "listen-choose", audio: "またいらしてくださいね", question: "对方在说什么？", options: ["再见", "请一定再来", "旅途愉快", "欢迎光临"], answer: "请一定再来" },
      { type: "listen-choose", audio: "気をつけてお帰りください", question: "这句话的意思?", options: ["快点回去", "路上小心", "别忘东西", "坐电车回去"], answer: "路上小心" },
      { type: "dictation", audio: "お元気で", hint: "保重", answer: "お元気で" },
    ]
  },

  29: {
    title: "综合听力大挑战",
    phrases: [
      { jp: "恐れ入りますが…", cn: "很抱歉打扰您...", context: "对方礼貌地要说什么", tip: "通常后面跟着一个请求" },
      { jp: "少々お時間よろしいですか。", cn: "可以占用您一点时间吗？", context: "对方有事要说", tip: "「少々」= 一点点" },
    ],
    quiz: [
      { type: "listen-choose", audio: "恐れ入りますが", question: "对方在用什么语气开头？", options: ["很生气", "很礼貌地道歉/打扰", "很开心", "很着急"], answer: "很礼貌地道歉/打扰" },
      { type: "listen-choose", audio: "少々お時間よろしいですか", question: "对方在问什么？", options: ["几点了", "能占用你时间吗", "你有空吗", "你几点走"], answer: "能占用你时间吗" },
      { type: "dictation", audio: "少々お待ちください", hint: "稍等：しょうしょう", answer: "少々お待ちください" },
    ]
  },

  30: {
    title: "毕业听力总测试",
    phrases: [
      { jp: "日本を楽しんでくださいね。", cn: "请好好享受日本吧。", context: "日本人的祝福", tip: "回答「はい、ありがとうございます！」" },
    ],
    quiz: [
      { type: "listen-choose", audio: "日本を楽しんでくださいね", question: "对方在祝你什么？", options: ["早点回去", "好好享受日本", "学好日语", "注意安全"], answer: "好好享受日本" },
      { type: "situational", audio: "日本語お上手ですね", question: "日本人夸你日语好该怎么回应？", options: ["はい！", "いいえ、まだまだです", "そうですね", "ありがとう、さようなら"], answer: "いいえ、まだまだです" },
      { type: "dictation", audio: "ありがとうございました", hint: "谢谢（过去式）", answer: "ありがとうございました" },
    ]
  },
};
