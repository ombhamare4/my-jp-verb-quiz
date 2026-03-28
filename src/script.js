// ══════════════════════════════════════
// FULL VERB DATA (419 Items) — Original Data
// ══════════════════════════════════════
const rawData = [
  {
    id: 1,
    level: "N5",
    kanji: "起きます",
    kana: "おきます",
    meaning: "get up, wake up",
    group: "II",
  },
  {
    id: 2,
    level: "N5",
    kanji: "寝ます",
    kana: "ねます",
    meaning: "sleep, go to bed",
    group: "II",
  },
  {
    id: 3,
    level: "N5",
    kanji: "働きます",
    kana: "はたらきます",
    meaning: "work",
    group: "I",
  },
  {
    id: 4,
    level: "N5",
    kanji: "休みます",
    kana: "やすみます",
    meaning: "take a rest, holiday",
    group: "I",
  },
  {
    id: 5,
    level: "N5",
    kanji: "勉強します",
    kana: "べんきょうします",
    meaning: "study",
    group: "III",
  },
  {
    id: 6,
    level: "N5",
    kanji: "終わります",
    kana: "おわります",
    meaning: "finish",
    group: "I",
  },
  {
    id: 7,
    level: "N5",
    kanji: "行きます",
    kana: "いきます",
    meaning: "go",
    group: "I",
  },
  {
    id: 8,
    level: "N5",
    kanji: "来ます",
    kana: "きます",
    meaning: "come",
    group: "III",
  },
  {
    id: 9,
    level: "N5",
    kanji: "帰ります",
    kana: "かえります",
    meaning: "go home, return",
    group: "I",
  },
  {
    id: 10,
    level: "N5",
    kanji: "食べます",
    kana: "たべます",
    meaning: "eat",
    group: "II",
  },
  {
    id: 11,
    level: "N5",
    kanji: "飲みます",
    kana: "のみます",
    meaning: "drink",
    group: "I",
  },
  {
    id: 12,
    level: "N5",
    kanji: "吸います",
    kana: "すいます",
    meaning: "smoke",
    group: "I",
  },
  {
    id: 13,
    level: "N5",
    kanji: "見ます",
    kana: "みます",
    meaning: "see, look at, watch",
    group: "II",
  },
  {
    id: 14,
    level: "N5",
    kanji: "聞きます",
    kana: "ききます",
    meaning: "hear, listen",
    group: "I",
  },
  {
    id: 15,
    level: "N5",
    kanji: "読みます",
    kana: "よみます",
    meaning: "read",
    group: "I",
  },
  {
    id: 16,
    level: "N5",
    kanji: "書きます",
    kana: "かきます",
    meaning: "write, draw",
    group: "I",
  },
  {
    id: 17,
    level: "N5",
    kanji: "買います",
    kana: "かいます",
    meaning: "buy",
    group: "I",
  },
  {
    id: 18,
    level: "N5",
    kanji: "撮ります",
    kana: "とります",
    meaning: "take (photo)",
    group: "I",
  },
  {
    id: 19,
    level: "N5",
    kanji: "します",
    kana: "します",
    meaning: "do",
    group: "III",
  },
  {
    id: 20,
    level: "N5",
    kanji: "会います",
    kana: "あいます",
    meaning: "meet (friend)",
    group: "I",
  },
  {
    id: 21,
    level: "N5",
    kanji: "切ります",
    kana: "きります",
    meaning: "cut, slice",
    group: "I",
  },
  {
    id: 22,
    level: "N5",
    kanji: "送ります",
    kana: "おくります",
    meaning: "send",
    group: "I",
  },
  {
    id: 23,
    level: "N5",
    kanji: "あげます",
    kana: "あげます",
    meaning: "give",
    group: "II",
  },
  {
    id: 24,
    level: "N5",
    kanji: "もらいます",
    kana: "もらいます",
    meaning: "receive",
    group: "I",
  },
  {
    id: 25,
    level: "N5",
    kanji: "貸します",
    kana: "かします",
    meaning: "lend",
    group: "I",
  },
  {
    id: 26,
    level: "N5",
    kanji: "借ります",
    kana: "かります",
    meaning: "borrow",
    group: "II",
  },
  {
    id: 27,
    level: "N5",
    kanji: "教えます",
    kana: "おしえます",
    meaning: "teach",
    group: "II",
  },
  {
    id: 28,
    level: "N5",
    kanji: "習います",
    kana: "ならいます",
    meaning: "learn",
    group: "I",
  },
  {
    id: 29,
    level: "N5",
    kanji: "掛けます",
    kana: "かけます",
    meaning: "make (phone call)",
    group: "II",
  },
  {
    id: 30,
    level: "N5",
    kanji: "わかります",
    kana: "わかります",
    meaning: "understand",
    group: "I",
  },
  {
    id: 31,
    level: "N5",
    kanji: "あります",
    kana: "あります",
    meaning: "have / be",
    group: "I",
  },
  {
    id: 32,
    level: "N5",
    kanji: "います",
    kana: "います",
    meaning: "exist (animate)",
    group: "II",
  },
  {
    id: 33,
    level: "N5",
    kanji: "あります",
    kana: "あります",
    meaning: "exist (inanimate)",
    group: "I",
  },
  {
    id: 34,
    level: "N5",
    kanji: "います",
    kana: "います",
    meaning: "stay / be",
    group: "II",
  },
  {
    id: 35,
    level: "N5",
    kanji: "掛かります",
    kana: "かかります",
    meaning: "take (time/money)",
    group: "I",
  },
  {
    id: 36,
    level: "N5",
    kanji: "休みます",
    kana: "やすみます",
    meaning: "take day off",
    group: "I",
  },
  {
    id: 37,
    level: "N5",
    kanji: "遊びます",
    kana: "あそびます",
    meaning: "play / enjoy",
    group: "I",
  },
  {
    id: 38,
    level: "N5",
    kanji: "泳ぎます",
    kana: "およぎます",
    meaning: "swim",
    group: "I",
  },
  {
    id: 39,
    level: "N5",
    kanji: "迎えます",
    kana: "むかえます",
    meaning: "welcome",
    group: "II",
  },
  {
    id: 40,
    level: "N5",
    kanji: "疲れます",
    kana: "つかれます",
    meaning: "get tired",
    group: "II",
  },
  {
    id: 41,
    level: "N5",
    kanji: "出します",
    kana: "だします",
    meaning: "send (letter)",
    group: "I",
  },
  {
    id: 42,
    level: "N5",
    kanji: "入ります",
    kana: "はいります",
    meaning: "enter (shop)",
    group: "I",
  },
  {
    id: 43,
    level: "N5",
    kanji: "出ます",
    kana: "でます",
    meaning: "go out",
    group: "II",
  },
  {
    id: 44,
    level: "N5",
    kanji: "結婚します",
    kana: "けっこんします",
    meaning: "marry",
    group: "III",
  },
  {
    id: 45,
    level: "N5",
    kanji: "買い物します",
    kana: "かいものします",
    meaning: "do shopping",
    group: "III",
  },
  {
    id: 46,
    level: "N5",
    kanji: "食事します",
    kana: "しょくじします",
    meaning: "have meal",
    group: "III",
  },
  {
    id: 47,
    level: "N5",
    kanji: "散歩します",
    kana: "さんぽします",
    meaning: "take walk",
    group: "III",
  },
  {
    id: 48,
    level: "N5",
    kanji: "つけます",
    kana: "つけます",
    meaning: "turn on",
    group: "II",
  },
  {
    id: 49,
    level: "N5",
    kanji: "消します",
    kana: "けします",
    meaning: "turn off",
    group: "I",
  },
  {
    id: 50,
    level: "N5",
    kanji: "開けます",
    kana: "あけます",
    meaning: "open",
    group: "II",
  },
  {
    id: 51,
    level: "N5",
    kanji: "閉めます",
    kana: "しめます",
    meaning: "close, shut",
    group: "II",
  },
  {
    id: 52,
    level: "N5",
    kanji: "急ぎます",
    kana: "いそぎます",
    meaning: "hurry",
    group: "I",
  },
  {
    id: 53,
    level: "N5",
    kanji: "待ちます",
    kana: "まちます",
    meaning: "wait",
    group: "I",
  },
  {
    id: 54,
    level: "N5",
    kanji: "止めます",
    kana: "とめます",
    meaning: "stop, park",
    group: "II",
  },
  {
    id: 55,
    level: "N5",
    kanji: "曲がります",
    kana: "まがります",
    meaning: "turn",
    group: "I",
  },
  {
    id: 56,
    level: "N5",
    kanji: "持ちます",
    kana: "もちます",
    meaning: "hold",
    group: "I",
  },
  {
    id: 57,
    level: "N5",
    kanji: "取ります",
    kana: "とります",
    meaning: "take, pass",
    group: "I",
  },
  {
    id: 58,
    level: "N5",
    kanji: "手伝います",
    kana: "てつだいます",
    meaning: "help",
    group: "I",
  },
  {
    id: 59,
    level: "N5",
    kanji: "呼びます",
    kana: "よびます",
    meaning: "call",
    group: "I",
  },
  {
    id: 60,
    level: "N5",
    kanji: "話します",
    kana: "はなします",
    meaning: "speak, talk",
    group: "I",
  },
  {
    id: 61,
    level: "N5",
    kanji: "見せます",
    kana: "みせます",
    meaning: "show",
    group: "II",
  },
  {
    id: 62,
    level: "N5",
    kanji: "教えます",
    kana: "おしえます",
    meaning: "tell address",
    group: "II",
  },
  {
    id: 63,
    level: "N5",
    kanji: "始めます",
    kana: "はじめます",
    meaning: "start, begin",
    group: "II",
  },
  {
    id: 64,
    level: "N5",
    kanji: "降ります",
    kana: "ふります",
    meaning: "rain",
    group: "I",
  },
  {
    id: 65,
    level: "N5",
    kanji: "コピーします",
    kana: "こぴーします",
    meaning: "copy",
    group: "III",
  },
  {
    id: 66,
    level: "N5",
    kanji: "立ちます",
    kana: "たちます",
    meaning: "stand up",
    group: "I",
  },
  {
    id: 67,
    level: "N5",
    kanji: "座ります",
    kana: "すわります",
    meaning: "sit down",
    group: "I",
  },
  {
    id: 68,
    level: "N5",
    kanji: "使います",
    kana: "つかいます",
    meaning: "use",
    group: "I",
  },
  {
    id: 69,
    level: "N5",
    kanji: "置きます",
    kana: "おきます",
    meaning: "put",
    group: "I",
  },
  {
    id: 70,
    level: "N5",
    kanji: "作ります",
    kana: "つくります",
    meaning: "make, produce",
    group: "I",
  },
  {
    id: 71,
    level: "N5",
    kanji: "売ります",
    kana: "うります",
    meaning: "sell",
    group: "I",
  },
  {
    id: 72,
    level: "N5",
    kanji: "知ります",
    kana: "しります",
    meaning: "get to know",
    group: "I",
  },
  {
    id: 73,
    level: "N5",
    kanji: "住みます",
    kana: "すみます",
    meaning: "live",
    group: "I",
  },
  {
    id: 74,
    level: "N5",
    kanji: "研究します",
    kana: "けんきゅうします",
    meaning: "research",
    group: "III",
  },
  {
    id: 75,
    level: "N5",
    kanji: "知っています",
    kana: "しっています",
    meaning: "know",
    group: "I",
  },
  {
    id: 76,
    level: "N5",
    kanji: "住んでいます",
    kana: "すんでいます",
    meaning: "live in Osaka",
    group: "I",
  },
  {
    id: 77,
    level: "N5",
    kanji: "乗ります",
    kana: "のります",
    meaning: "ride, get on",
    group: "I",
  },
  {
    id: 78,
    level: "N5",
    kanji: "降ります",
    kana: "おります",
    meaning: "get off",
    group: "II",
  },
  {
    id: 79,
    level: "N5",
    kanji: "乗り換えます",
    kana: "のりかえます",
    meaning: "change trains",
    group: "II",
  },
  {
    id: 80,
    level: "N5",
    kanji: "浴びます",
    kana: "あびます",
    meaning: "take shower",
    group: "II",
  },
  {
    id: 81,
    level: "N5",
    kanji: "入れます",
    kana: "いれます",
    meaning: "put in",
    group: "II",
  },
  {
    id: 82,
    level: "N5",
    kanji: "出します",
    kana: "だします",
    meaning: "withdraw",
    group: "I",
  },
  {
    id: 83,
    level: "N5",
    kanji: "入ります",
    kana: "はいります",
    meaning: "enter university",
    group: "I",
  },
  {
    id: 84,
    level: "N5",
    kanji: "出ます",
    kana: "でます",
    meaning: "graduate",
    group: "II",
  },
  {
    id: 85,
    level: "N5",
    kanji: "辞めます",
    kana: "やめます",
    meaning: "quit, retire",
    group: "II",
  },
  {
    id: 86,
    level: "N5",
    kanji: "押します",
    kana: "おします",
    meaning: "push, press",
    group: "I",
  },
  {
    id: 87,
    level: "N5",
    kanji: "覚えます",
    kana: "おぼえます",
    meaning: "memorize",
    group: "II",
  },
  {
    id: 88,
    level: "N5",
    kanji: "忘れます",
    kana: "わすれます",
    meaning: "forget",
    group: "II",
  },
  {
    id: 89,
    level: "N5",
    kanji: "なくします",
    kana: "なくします",
    meaning: "lose",
    group: "I",
  },
  {
    id: 90,
    level: "N5",
    kanji: "出します",
    kana: "だします",
    meaning: "hand in report",
    group: "I",
  },
  {
    id: 91,
    level: "N5",
    kanji: "払います",
    kana: "はらいます",
    meaning: "pay",
    group: "I",
  },
  {
    id: 92,
    level: "N5",
    kanji: "返します",
    kana: "かえします",
    meaning: "give back",
    group: "I",
  },
  {
    id: 93,
    level: "N5",
    kanji: "出かけます",
    kana: "でかけます",
    meaning: "go out",
    group: "II",
  },
  {
    id: 94,
    level: "N5",
    kanji: "脱ぎます",
    kana: "ぬぎます",
    meaning: "take off clothes",
    group: "I",
  },
  {
    id: 95,
    level: "N5",
    kanji: "持って行きます",
    kana: "もっていきます",
    meaning: "take thing",
    group: "I",
  },
  {
    id: 96,
    level: "N5",
    kanji: "持って来ます",
    kana: "もってきます",
    meaning: "bring thing",
    group: "III",
  },
  {
    id: 97,
    level: "N5",
    kanji: "心配します",
    kana: "しんぱいします",
    meaning: "worry",
    group: "III",
  },
  {
    id: 98,
    level: "N5",
    kanji: "残業します",
    kana: "ざんぎょうします",
    meaning: "work overtime",
    group: "III",
  },
  {
    id: 99,
    level: "N5",
    kanji: "出張します",
    kana: "しゅっちょうします",
    meaning: "business trip",
    group: "III",
  },
  {
    id: 100,
    level: "N5",
    kanji: "飲みます",
    kana: "のみます",
    meaning: "take medicine",
    group: "I",
  },
  {
    id: 101,
    level: "N5",
    kanji: "入ります",
    kana: "はいります",
    meaning: "take bath",
    group: "I",
  },
  {
    id: 102,
    level: "N5",
    kanji: "できます",
    kana: "できます",
    meaning: "can, be able to",
    group: "II",
  },
  {
    id: 103,
    level: "N5",
    kanji: "洗います",
    kana: "あらいます",
    meaning: "wash",
    group: "I",
  },
  {
    id: 104,
    level: "N5",
    kanji: "弾きます",
    kana: "ひきます",
    meaning: "play instrument",
    group: "I",
  },
  {
    id: 105,
    level: "N5",
    kanji: "歌います",
    kana: "うたいます",
    meaning: "sing",
    group: "I",
  },
  {
    id: 106,
    level: "N5",
    kanji: "集めます",
    kana: "あつめます",
    meaning: "collect",
    group: "II",
  },
  {
    id: 107,
    level: "N5",
    kanji: "捨てます",
    kana: "すてます",
    meaning: "throw away",
    group: "II",
  },
  {
    id: 108,
    level: "N5",
    kanji: "換えます",
    kana: "かえます",
    meaning: "exchange",
    group: "II",
  },
  {
    id: 109,
    level: "N5",
    kanji: "運転します",
    kana: "うんてんします",
    meaning: "drive",
    group: "III",
  },
  {
    id: 110,
    level: "N5",
    kanji: "予約します",
    kana: "よやくします",
    meaning: "reserve",
    group: "III",
  },
  {
    id: 111,
    level: "N5",
    kanji: "見学します",
    kana: "けんがくします",
    meaning: "visit for study",
    group: "III",
  },
  {
    id: 112,
    level: "N5",
    kanji: "登ります",
    kana: "のぼります",
    meaning: "climb",
    group: "I",
  },
  {
    id: 113,
    level: "N5",
    kanji: "泊まります",
    kana: "とまります",
    meaning: "stay at hotel",
    group: "I",
  },
  {
    id: 114,
    level: "N5",
    kanji: "掃除します",
    kana: "そうじします",
    meaning: "clean room",
    group: "III",
  },
  {
    id: 115,
    level: "N5",
    kanji: "洗濯します",
    kana: "せんたくします",
    meaning: "wash clothes",
    group: "III",
  },
  {
    id: 116,
    level: "N5",
    kanji: "練習します",
    kana: "れんしゅうします",
    meaning: "practice",
    group: "III",
  },
  {
    id: 117,
    level: "N5",
    kanji: "なります",
    kana: "なります",
    meaning: "become",
    group: "I",
  },
  {
    id: 118,
    level: "N5",
    kanji: "要ります",
    kana: "いります",
    meaning: "need, require",
    group: "I",
  },
  {
    id: 119,
    level: "N5",
    kanji: "調べます",
    kana: "しらべます",
    meaning: "check, investigate",
    group: "II",
  },
  {
    id: 120,
    level: "N5",
    kanji: "直します",
    kana: "なおします",
    meaning: "repair, correct",
    group: "I",
  },
  {
    id: 121,
    level: "N5",
    kanji: "修理します",
    kana: "しゅうりします",
    meaning: "repair",
    group: "III",
  },
  {
    id: 122,
    level: "N5",
    kanji: "電話します",
    kana: "でんわします",
    meaning: "phone",
    group: "III",
  },
  {
    id: 123,
    level: "N5",
    kanji: "思います",
    kana: "おもいます",
    meaning: "think",
    group: "I",
  },
  {
    id: 124,
    level: "N5",
    kanji: "言います",
    kana: "いいます",
    meaning: "say",
    group: "I",
  },
  {
    id: 125,
    level: "N5",
    kanji: "足ります",
    kana: "たります",
    meaning: "be enough",
    group: "II",
  },
  {
    id: 126,
    level: "N5",
    kanji: "勝ちます",
    kana: "かちます",
    meaning: "win",
    group: "I",
  },
  {
    id: 127,
    level: "N5",
    kanji: "負けます",
    kana: "まけます",
    meaning: "lose",
    group: "II",
  },
  {
    id: 128,
    level: "N5",
    kanji: "あります",
    kana: "あります",
    meaning: "be held",
    group: "I",
  },
  {
    id: 129,
    level: "N5",
    kanji: "役に立ちます",
    kana: "やくにたちます",
    meaning: "be useful",
    group: "I",
  },
  {
    id: 130,
    level: "N5",
    kanji: "着ます",
    kana: "きます",
    meaning: "put on shirt",
    group: "II",
  },
  {
    id: 131,
    level: "N5",
    kanji: "はきます",
    kana: "はきます",
    meaning: "put on shoes",
    group: "I",
  },
  {
    id: 132,
    level: "N5",
    kanji: "かぶります",
    kana: "かぶります",
    meaning: "put on hat",
    group: "I",
  },
  {
    id: 133,
    level: "N5",
    kanji: "掛けます",
    kana: "かけます",
    meaning: "put on glasses",
    group: "II",
  },
  {
    id: 134,
    level: "N5",
    kanji: "生まれます",
    kana: "うまれます",
    meaning: "be born",
    group: "II",
  },
  {
    id: 135,
    level: "N5",
    kanji: "聞きます",
    kana: "ききます",
    meaning: "ask teacher",
    group: "I",
  },
  {
    id: 136,
    level: "N5",
    kanji: "回します",
    kana: "まわします",
    meaning: "turn",
    group: "I",
  },
  {
    id: 137,
    level: "N5",
    kanji: "引きます",
    kana: "ひきます",
    meaning: "pull",
    group: "I",
  },
  {
    id: 138,
    level: "N5",
    kanji: "変えます",
    kana: "かえます",
    meaning: "change",
    group: "II",
  },
  {
    id: 139,
    level: "N5",
    kanji: "触ります",
    kana: "さわります",
    meaning: "touch door",
    group: "I",
  },
  {
    id: 140,
    level: "N5",
    kanji: "出ます",
    kana: "でます",
    meaning: "change comes out",
    group: "II",
  },
  {
    id: 141,
    level: "N5",
    kanji: "動きます",
    kana: "うごきます",
    meaning: "move, work",
    group: "I",
  },
  {
    id: 142,
    level: "N5",
    kanji: "歩きます",
    kana: "あるきます",
    meaning: "walk",
    group: "I",
  },
  {
    id: 143,
    level: "N5",
    kanji: "渡ります",
    kana: "わたります",
    meaning: "cross bridge",
    group: "I",
  },
  {
    id: 144,
    level: "N5",
    kanji: "気をつけます",
    kana: "きをつけます",
    meaning: "pay attention",
    group: "II",
  },
  {
    id: 145,
    level: "N5",
    kanji: "引っ越しします",
    kana: "ひっこしします",
    meaning: "move house",
    group: "III",
  },
  {
    id: 146,
    level: "N5",
    kanji: "くれます",
    kana: "くれます",
    meaning: "give (me)",
    group: "II",
  },
  {
    id: 147,
    level: "N5",
    kanji: "連れて行きます",
    kana: "つれていきます",
    meaning: "take someone",
    group: "I",
  },
  {
    id: 148,
    level: "N5",
    kanji: "連れて来ます",
    kana: "つれてきます",
    meaning: "bring someone",
    group: "III",
  },
  {
    id: 149,
    level: "N5",
    kanji: "送ります",
    kana: "おくります",
    meaning: "escort someone",
    group: "I",
  },
  {
    id: 150,
    level: "N5",
    kanji: "紹介します",
    kana: "しょうかいします",
    meaning: "introduce",
    group: "III",
  },
  {
    id: 151,
    level: "N5",
    kanji: "案内します",
    kana: "あんないします",
    meaning: "show around",
    group: "III",
  },
  {
    id: 152,
    level: "N5",
    kanji: "説明します",
    kana: "せつめいします",
    meaning: "explain",
    group: "III",
  },
  {
    id: 153,
    level: "N5",
    kanji: "入れます",
    kana: "いれます",
    meaning: "make coffee",
    group: "II",
  },
  {
    id: 154,
    level: "N5",
    kanji: "考えます",
    kana: "かんがえます",
    meaning: "think, consider",
    group: "II",
  },
  {
    id: 155,
    level: "N5",
    kanji: "着きます",
    kana: "つきます",
    meaning: "arrive",
    group: "I",
  },
  {
    id: 156,
    level: "N5",
    kanji: "留学します",
    kana: "りゅうがくします",
    meaning: "study abroad",
    group: "III",
  },
  {
    id: 157,
    level: "N5",
    kanji: "取ります",
    kana: "とります",
    meaning: "grow old",
    group: "I",
  },
  {
    id: 158,
    level: "N4",
    kanji: "見ます、診ます",
    kana: "みます",
    meaning: "check",
    group: "II",
  },
  {
    id: 159,
    level: "N4",
    kanji: "探します、捜します",
    kana: "さがします",
    meaning: "look for, search",
    group: "I",
  },
  {
    id: 160,
    level: "N4",
    kanji: "遅れます",
    kana: "おくれます",
    meaning: "be late",
    group: "II",
  },
  {
    id: 161,
    level: "N4",
    kanji: "間に合います",
    kana: "まにあいます",
    meaning: "be in time",
    group: "I",
  },
  {
    id: 162,
    level: "N4",
    kanji: "やります",
    kana: "やります",
    meaning: "do",
    group: "I",
  },
  {
    id: 163,
    level: "N4",
    kanji: "参加します",
    kana: "さんかします",
    meaning: "attend",
    group: "III",
  },
  {
    id: 164,
    level: "N4",
    kanji: "申し込みます",
    kana: "もうしこみます",
    meaning: "apply for",
    group: "I",
  },
  {
    id: 165,
    level: "N4",
    kanji: "飼います",
    kana: "かいます",
    meaning: "keep a pet",
    group: "I",
  },
  {
    id: 166,
    level: "N4",
    kanji: "建てます",
    kana: "たてます",
    meaning: "build",
    group: "II",
  },
  {
    id: 167,
    level: "N4",
    kanji: "走ります",
    kana: "はしります",
    meaning: "run, drive",
    group: "I",
  },
  {
    id: 168,
    level: "N4",
    kanji: "取ります",
    kana: "とります",
    meaning: "take holiday",
    group: "I",
  },
  {
    id: 169,
    level: "N4",
    kanji: "見えます",
    kana: "みえます",
    meaning: "can be seen",
    group: "II",
  },
  {
    id: 170,
    level: "N4",
    kanji: "聞こえます",
    kana: "きこえます",
    meaning: "can be heard",
    group: "II",
  },
  {
    id: 171,
    level: "N4",
    kanji: "できます",
    kana: "できます",
    meaning: "be completed",
    group: "II",
  },
  {
    id: 172,
    level: "N4",
    kanji: "開きます",
    kana: "ひらきます",
    meaning: "set up, open",
    group: "I",
  },
  {
    id: 173,
    level: "N4",
    kanji: "付けます",
    kana: "つけます",
    meaning: "attach, put on",
    group: "II",
  },
  {
    id: 174,
    level: "N4",
    kanji: "飛びます",
    kana: "とびます",
    meaning: "fly",
    group: "I",
  },
  {
    id: 175,
    level: "N4",
    kanji: "売れます",
    kana: "うれます",
    meaning: "sell, be sold",
    group: "II",
  },
  {
    id: 176,
    level: "N4",
    kanji: "踊ります",
    kana: "おどります",
    meaning: "dance",
    group: "I",
  },
  {
    id: 177,
    level: "N4",
    kanji: "かみます",
    kana: "かみます",
    meaning: "chew, bite",
    group: "I",
  },
  {
    id: 178,
    level: "N4",
    kanji: "選びます",
    kana: "えらびます",
    meaning: "choose",
    group: "I",
  },
  {
    id: 179,
    level: "N4",
    kanji: "違います",
    kana: "ちがいます",
    meaning: "be different",
    group: "I",
  },
  {
    id: 180,
    level: "N4",
    kanji: "通います",
    kana: "かよいます",
    meaning: "go to and from",
    group: "I",
  },
  {
    id: 181,
    level: "N4",
    kanji: "メモします",
    kana: "めもします",
    meaning: "take a memo",
    group: "III",
  },
  {
    id: 182,
    level: "N4",
    kanji: "おしゃべりします",
    kana: "おしゃべりします",
    meaning: "chat",
    group: "III",
  },
  {
    id: 183,
    level: "N4",
    kanji: "開きます",
    kana: "あきます",
    meaning: "door opens",
    group: "I",
  },
  {
    id: 184,
    level: "N4",
    kanji: "閉まります",
    kana: "しまります",
    meaning: "door closes",
    group: "I",
  },
  {
    id: 185,
    level: "N4",
    kanji: "つきます",
    kana: "つきます",
    meaning: "light comes on",
    group: "I",
  },
  {
    id: 186,
    level: "N4",
    kanji: "消えます",
    kana: "きえます",
    meaning: "light goes off",
    group: "II",
  },
  {
    id: 187,
    level: "N4",
    kanji: "込みます",
    kana: "こみます",
    meaning: "get crowded",
    group: "I",
  },
  {
    id: 188,
    level: "N4",
    kanji: "すきます",
    kana: "すきます",
    meaning: "get empty",
    group: "I",
  },
  {
    id: 189,
    level: "N4",
    kanji: "壊れます",
    kana: "こわれます",
    meaning: "break (chair)",
    group: "II",
  },
  {
    id: 190,
    level: "N4",
    kanji: "割れます",
    kana: "われます",
    meaning: "break (glass)",
    group: "II",
  },
  {
    id: 191,
    level: "N4",
    kanji: "折れます",
    kana: "おれます",
    meaning: "break, snap",
    group: "II",
  },
  {
    id: 192,
    level: "N4",
    kanji: "破れます",
    kana: "やぶれます",
    meaning: "tear (paper)",
    group: "II",
  },
  {
    id: 193,
    level: "N4",
    kanji: "汚れます",
    kana: "よごれます",
    meaning: "get dirty",
    group: "II",
  },
  {
    id: 194,
    level: "N4",
    kanji: "付きます",
    kana: "つきます",
    meaning: "be attached",
    group: "I",
  },
  {
    id: 195,
    level: "N4",
    kanji: "外れます",
    kana: "はずれます",
    meaning: "be undone",
    group: "II",
  },
  {
    id: 196,
    level: "N4",
    kanji: "止まります",
    kana: "とまります",
    meaning: "stop",
    group: "I",
  },
  {
    id: 197,
    level: "N4",
    kanji: "まちがえます",
    kana: "まちがえます",
    meaning: "make mistake",
    group: "II",
  },
  {
    id: 198,
    level: "N4",
    kanji: "落とします",
    kana: "おとします",
    meaning: "drop, lose",
    group: "I",
  },
  {
    id: 199,
    level: "N4",
    kanji: "掛かります",
    kana: "かかります",
    meaning: "be locked",
    group: "I",
  },
  {
    id: 200,
    level: "N4",
    kanji: "指します",
    kana: "さします",
    meaning: "point",
    group: "I",
  },
  {
    id: 201,
    level: "N4",
    kanji: "倒れます",
    kana: "たおれます",
    meaning: "fall down",
    group: "II",
  },
  {
    id: 202,
    level: "N4",
    kanji: "はります",
    kana: "はります",
    meaning: "put up, post",
    group: "I",
  },
  {
    id: 203,
    level: "N4",
    kanji: "掛けます",
    kana: "かけます",
    meaning: "hang",
    group: "II",
  },
  {
    id: 204,
    level: "N4",
    kanji: "飾ります",
    kana: "かざります",
    meaning: "display, decorate",
    group: "I",
  },
  {
    id: 205,
    level: "N4",
    kanji: "並べます",
    kana: "ならべます",
    meaning: "arrange, line up",
    group: "II",
  },
  {
    id: 206,
    level: "N4",
    kanji: "植えます",
    kana: "うえます",
    meaning: "plant",
    group: "II",
  },
  {
    id: 207,
    level: "N4",
    kanji: "戻します",
    kana: "もどします",
    meaning: "return, put back",
    group: "I",
  },
  {
    id: 208,
    level: "N4",
    kanji: "まとめます",
    kana: "まとめます",
    meaning: "put in shape",
    group: "II",
  },
  {
    id: 209,
    level: "N4",
    kanji: "片づけます",
    kana: "かたづけます",
    meaning: "tidy up",
    group: "II",
  },
  {
    id: 210,
    level: "N4",
    kanji: "しまいます",
    kana: "しまいます",
    meaning: "put things away",
    group: "I",
  },
  {
    id: 211,
    level: "N4",
    kanji: "決めます",
    kana: "きめます",
    meaning: "decide",
    group: "II",
  },
  {
    id: 212,
    level: "N4",
    kanji: "知らせます",
    kana: "しらせます",
    meaning: "inform",
    group: "II",
  },
  {
    id: 213,
    level: "N4",
    kanji: "相談します",
    kana: "そうだんします",
    meaning: "consult",
    group: "III",
  },
  {
    id: 214,
    level: "N4",
    kanji: "予習します",
    kana: "よしゅうします",
    meaning: "prepare lesson",
    group: "III",
  },
  {
    id: 215,
    level: "N4",
    kanji: "復習します",
    kana: "ふくしゅうします",
    meaning: "review lesson",
    group: "III",
  },
  {
    id: 216,
    level: "N4",
    kanji: "そのままにします",
    kana: "そのままにします",
    meaning: "leave as is",
    group: "III",
  },
  {
    id: 217,
    level: "N4",
    kanji: "始まります",
    kana: "はじまります",
    meaning: "begin, start",
    group: "I",
  },
  {
    id: 218,
    level: "N4",
    kanji: "続けます",
    kana: "つづけます",
    meaning: "continue",
    group: "II",
  },
  {
    id: 219,
    level: "N4",
    kanji: "見つけます",
    kana: "みつけます",
    meaning: "find",
    group: "II",
  },
  {
    id: 220,
    level: "N4",
    kanji: "受けます",
    kana: "うけます",
    meaning: "take exam",
    group: "II",
  },
  {
    id: 221,
    level: "N4",
    kanji: "入学します",
    kana: "にゅうがくします",
    meaning: "enter university",
    group: "III",
  },
  {
    id: 222,
    level: "N4",
    kanji: "卒業します",
    kana: "そつぎょうします",
    meaning: "graduate",
    group: "III",
  },
  {
    id: 223,
    level: "N4",
    kanji: "出席します",
    kana: "しゅっせきします",
    meaning: "attend meeting",
    group: "III",
  },
  {
    id: 224,
    level: "N4",
    kanji: "休憩します",
    kana: "きゅうけいします",
    meaning: "take break",
    group: "III",
  },
  {
    id: 225,
    level: "N4",
    kanji: "運動します",
    kana: "うんどうします",
    meaning: "exercise",
    group: "III",
  },
  {
    id: 226,
    level: "N4",
    kanji: "成功します",
    kana: "せいこうします",
    meaning: "succeed",
    group: "III",
  },
  {
    id: 227,
    level: "N4",
    kanji: "失敗します",
    kana: "しっぱいします",
    meaning: "fail exam",
    group: "III",
  },
  {
    id: 228,
    level: "N4",
    kanji: "合格します",
    kana: "ごうかくします",
    meaning: "pass exam",
    group: "III",
  },
  {
    id: 229,
    level: "N4",
    kanji: "戻ります",
    kana: "もどります",
    meaning: "return",
    group: "I",
  },
  {
    id: 230,
    level: "N4",
    kanji: "やみます",
    kana: "やみます",
    meaning: "rain stops",
    group: "I",
  },
  {
    id: 231,
    level: "N4",
    kanji: "晴れます",
    kana: "はれます",
    meaning: "clear up",
    group: "II",
  },
  {
    id: 232,
    level: "N4",
    kanji: "曇ります",
    kana: "くもります",
    meaning: "get cloudy",
    group: "I",
  },
  {
    id: 233,
    level: "N4",
    kanji: "吹きます",
    kana: "ふきます",
    meaning: "wind blows",
    group: "I",
  },
  {
    id: 234,
    level: "N4",
    kanji: "治ります、直ります",
    kana: "なおります",
    meaning: "recover, be fixed",
    group: "I",
  },
  {
    id: 235,
    level: "N4",
    kanji: "続きます",
    kana: "つづきます",
    meaning: "continue",
    group: "I",
  },
  {
    id: 236,
    level: "N4",
    kanji: "ひきます",
    kana: "ひきます",
    meaning: "catch cold",
    group: "I",
  },
  {
    id: 237,
    level: "N4",
    kanji: "冷やします",
    kana: "ひやします",
    meaning: "cool",
    group: "I",
  },
  {
    id: 238,
    level: "N4",
    kanji: "困ります",
    kana: "こまります",
    meaning: "be in trouble",
    group: "I",
  },
  {
    id: 239,
    level: "N4",
    kanji: "当たります",
    kana: "あたります",
    meaning: "win lottery",
    group: "I",
  },
  {
    id: 240,
    level: "N4",
    kanji: "無理をします",
    kana: "むりをします",
    meaning: "work more than capacity",
    group: "III",
  },
  {
    id: 241,
    level: "N4",
    kanji: "ゆっくりします",
    kana: "ゆっくりします",
    meaning: "take one's time",
    group: "III",
  },
  {
    id: 242,
    level: "N4",
    kanji: "逃げます",
    kana: "にげます",
    meaning: "run away",
    group: "II",
  },
  {
    id: 243,
    level: "N4",
    kanji: "騒ぎます",
    kana: "さわぎます",
    meaning: "make noise",
    group: "I",
  },
  {
    id: 244,
    level: "N4",
    kanji: "あきらめます",
    kana: "あきらめます",
    meaning: "give up",
    group: "II",
  },
  {
    id: 245,
    level: "N4",
    kanji: "投げます",
    kana: "なげます",
    meaning: "throw",
    group: "II",
  },
  {
    id: 246,
    level: "N4",
    kanji: "守ります",
    kana: "まもります",
    meaning: "keep, follow",
    group: "I",
  },
  {
    id: 247,
    level: "N4",
    kanji: "上げます",
    kana: "あげます",
    meaning: "raise, lift",
    group: "II",
  },
  {
    id: 248,
    level: "N4",
    kanji: "下げます",
    kana: "さげます",
    meaning: "lower",
    group: "II",
  },
  {
    id: 249,
    level: "N4",
    kanji: "伝えます",
    kana: "つたえます",
    meaning: "convey",
    group: "II",
  },
  {
    id: 250,
    level: "N4",
    kanji: "注意します",
    kana: "ちゅういします",
    meaning: "be careful",
    group: "III",
  },
  {
    id: 251,
    level: "N4",
    kanji: "外します",
    kana: "はずします",
    meaning: "be away",
    group: "I",
  },
  {
    id: 252,
    level: "N4",
    kanji: "磨きます",
    kana: "みがきます",
    meaning: "brush, polish",
    group: "I",
  },
  {
    id: 253,
    level: "N4",
    kanji: "組み立てます",
    kana: "くみたてます",
    meaning: "assemble",
    group: "II",
  },
  {
    id: 254,
    level: "N4",
    kanji: "折ります",
    kana: "おります",
    meaning: "fold, bend",
    group: "I",
  },
  {
    id: 255,
    level: "N4",
    kanji: "気がつきます",
    kana: "きがつきます",
    meaning: "notice",
    group: "I",
  },
  {
    id: 256,
    level: "N4",
    kanji: "つけます",
    kana: "つけます",
    meaning: "put in sauce",
    group: "II",
  },
  {
    id: 257,
    level: "N4",
    kanji: "見つかります",
    kana: "みつかります",
    meaning: "be found",
    group: "I",
  },
  {
    id: 258,
    level: "N4",
    kanji: "します",
    kana: "します",
    meaning: "wear tie",
    group: "III",
  },
  {
    id: 259,
    level: "N4",
    kanji: "質問します",
    kana: "しつもんします",
    meaning: "ask question",
    group: "III",
  },
  {
    id: 260,
    level: "N4",
    kanji: "咲きます",
    kana: "さきます",
    meaning: "bloom",
    group: "I",
  },
  {
    id: 261,
    level: "N4",
    kanji: "変わります",
    kana: "かわります",
    meaning: "change color",
    group: "I",
  },
  {
    id: 262,
    level: "N4",
    kanji: "困ります",
    kana: "こまります",
    meaning: "be in trouble",
    group: "I",
  },
  {
    id: 263,
    level: "N4",
    kanji: "付けます",
    kana: "つけます",
    meaning: "draw circle",
    group: "II",
  },
  {
    id: 264,
    level: "N4",
    kanji: "拾います",
    kana: "ひろいます",
    meaning: "pick up",
    group: "I",
  },
  {
    id: 265,
    level: "N4",
    kanji: "掛かります",
    kana: "かかります",
    meaning: "get through (phone)",
    group: "I",
  },
  {
    id: 266,
    level: "N4",
    kanji: "交わります",
    kana: "まじわります",
    meaning: "keep company",
    group: "I",
  },
  {
    id: 267,
    level: "N4",
    kanji: "仲よくします",
    kana: "なかよくします",
    meaning: "on good terms",
    group: "III",
  },
  {
    id: 268,
    level: "N4",
    kanji: "届きます",
    kana: "とどきます",
    meaning: "be delivered",
    group: "I",
  },
  {
    id: 269,
    level: "N4",
    kanji: "出ます",
    kana: "でます",
    meaning: "participate",
    group: "II",
  },
  {
    id: 270,
    level: "N4",
    kanji: "打ちます",
    kana: "うちます",
    meaning: "type",
    group: "I",
  },
  {
    id: 271,
    level: "N4",
    kanji: "貯金します",
    kana: "ちょきんします",
    meaning: "save money",
    group: "III",
  },
  {
    id: 272,
    level: "N4",
    kanji: "太ります",
    kana: "ふとります",
    meaning: "get fat",
    group: "I",
  },
  {
    id: 273,
    level: "N4",
    kanji: "やせます",
    kana: "やせます",
    meaning: "lose weight",
    group: "II",
  },
  {
    id: 274,
    level: "N4",
    kanji: "過ぎます",
    kana: "すぎます",
    meaning: "pass (7 o'clock)",
    group: "II",
  },
  {
    id: 275,
    level: "N4",
    kanji: "慣れます",
    kana: "なれます",
    meaning: "get accustomed",
    group: "II",
  },
  {
    id: 276,
    level: "N4",
    kanji: "チャレンジします",
    kana: "チャレンジします",
    meaning: "challenge",
    group: "III",
  },
  {
    id: 277,
    level: "N4",
    kanji: "運びます",
    kana: "はこびます",
    meaning: "carry, transport",
    group: "I",
  },
  {
    id: 278,
    level: "N4",
    kanji: "飛びます",
    kana: "とびます",
    meaning: "fly",
    group: "I",
  },
  {
    id: 279,
    level: "N4",
    kanji: "褒めます",
    kana: "ほめます",
    meaning: "praise",
    group: "II",
  },
  {
    id: 280,
    level: "N4",
    kanji: "しかります",
    kana: "しかります",
    meaning: "scold",
    group: "I",
  },
  {
    id: 281,
    level: "N4",
    kanji: "誘います",
    kana: "さそいます",
    meaning: "invite, join",
    group: "I",
  },
  {
    id: 282,
    level: "N4",
    kanji: "起こします",
    kana: "おこします",
    meaning: "wake someone up",
    group: "I",
  },
  {
    id: 283,
    level: "N4",
    kanji: "招待します",
    kana: "しょうたいします",
    meaning: "invite",
    group: "III",
  },
  {
    id: 284,
    level: "N4",
    kanji: "頼みます",
    kana: "たのみます",
    meaning: "ask, request",
    group: "I",
  },
  {
    id: 285,
    level: "N4",
    kanji: "注意します",
    kana: "ちゅういします",
    meaning: "warn, advise",
    group: "III",
  },
  {
    id: 286,
    level: "N4",
    kanji: "とります",
    kana: "とります",
    meaning: "rob, steal",
    group: "I",
  },
  {
    id: 287,
    level: "N4",
    kanji: "踏みます",
    kana: "ふみます",
    meaning: "step on foot",
    group: "I",
  },
  {
    id: 288,
    level: "N4",
    kanji: "壊します",
    kana: "こわします",
    meaning: "break, destroy",
    group: "I",
  },
  {
    id: 289,
    level: "N4",
    kanji: "汚します",
    kana: "よごします",
    meaning: "make dirty",
    group: "I",
  },
  {
    id: 290,
    level: "N4",
    kanji: "行います",
    kana: "おこないます",
    meaning: "hold, carry out",
    group: "I",
  },
  {
    id: 291,
    level: "N4",
    kanji: "輸出します",
    kana: "ゆしゅつします",
    meaning: "export",
    group: "III",
  },
  {
    id: 292,
    level: "N4",
    kanji: "輸入します",
    kana: "ゆにゅうします",
    meaning: "import",
    group: "III",
  },
  {
    id: 293,
    level: "N4",
    kanji: "翻訳します",
    kana: "ほんやくします",
    meaning: "translate",
    group: "III",
  },
  {
    id: 294,
    level: "N4",
    kanji: "発明します",
    kana: "はつめいします",
    meaning: "invent",
    group: "III",
  },
  {
    id: 295,
    level: "N4",
    kanji: "発見します",
    kana: "はっけんします",
    meaning: "discover",
    group: "III",
  },
  {
    id: 296,
    level: "N4",
    kanji: "設計します",
    kana: "せっけいします",
    meaning: "design",
    group: "III",
  },
  {
    id: 297,
    level: "N4",
    kanji: "埋め立てます",
    kana: "うめたてます",
    meaning: "reclaim",
    group: "II",
  },
  {
    id: 298,
    level: "N4",
    kanji: "利用します",
    kana: "りようします",
    meaning: "use",
    group: "III",
  },
  {
    id: 299,
    level: "N4",
    kanji: "眠ります",
    kana: "ねむります",
    meaning: "sleep",
    group: "I",
  },
  {
    id: 300,
    level: "N4",
    kanji: "彫ります",
    kana: "ほります",
    meaning: "carve, engrave",
    group: "I",
  },
  {
    id: 301,
    level: "N4",
    kanji: "育てます",
    kana: "そだてます",
    meaning: "breed, bring up",
    group: "II",
  },
  {
    id: 302,
    level: "N4",
    kanji: "運びます",
    kana: "はこびます",
    meaning: "transport",
    group: "I",
  },
  {
    id: 303,
    level: "N4",
    kanji: "亡くなります",
    kana: "なくなります",
    meaning: "pass away",
    group: "I",
  },
  {
    id: 304,
    level: "N4",
    kanji: "入院します",
    kana: "にゅういんします",
    meaning: "enter hospital",
    group: "III",
  },
  {
    id: 305,
    level: "N4",
    kanji: "退院します",
    kana: "たいいんします",
    meaning: "leave hospital",
    group: "III",
  },
  {
    id: 306,
    level: "N4",
    kanji: "入れます",
    kana: "いれます",
    meaning: "turn on power",
    group: "II",
  },
  {
    id: 307,
    level: "N4",
    kanji: "切ります",
    kana: "きります",
    meaning: "turn off power",
    group: "I",
  },
  {
    id: 308,
    level: "N4",
    kanji: "掛けます",
    kana: "かけます",
    meaning: "lock",
    group: "II",
  },
  {
    id: 309,
    level: "N4",
    kanji: "答えます",
    kana: "こたえます",
    meaning: "answer question",
    group: "II",
  },
  {
    id: 310,
    level: "N4",
    kanji: "倒れます",
    kana: "たおれます",
    meaning: "building falls",
    group: "II",
  },
  {
    id: 311,
    level: "N4",
    kanji: "焼けます",
    kana: "やけます",
    meaning: "burn down, grilled",
    group: "II",
  },
  {
    id: 312,
    level: "N4",
    kanji: "通ります",
    kana: "とおります",
    meaning: "pass street",
    group: "I",
  },
  {
    id: 313,
    level: "N4",
    kanji: "死にます",
    kana: "しにます",
    meaning: "die",
    group: "I",
  },
  {
    id: 314,
    level: "N4",
    kanji: "びっくりします",
    kana: "びっくりします",
    meaning: "be surprised",
    group: "III",
  },
  {
    id: 315,
    level: "N4",
    kanji: "がっかりします",
    kana: "がっかりします",
    meaning: "be disappointed",
    group: "III",
  },
  {
    id: 316,
    level: "N4",
    kanji: "安心します",
    kana: "あんしんします",
    meaning: "be relieved",
    group: "III",
  },
  {
    id: 317,
    level: "N4",
    kanji: "遅刻します",
    kana: "ちこくします",
    meaning: "be late",
    group: "III",
  },
  {
    id: 318,
    level: "N4",
    kanji: "早退します",
    kana: "そうたいします",
    meaning: "leave early",
    group: "III",
  },
  {
    id: 319,
    level: "N4",
    kanji: "けんかします",
    kana: "けんかします",
    meaning: "quarrel",
    group: "III",
  },
  {
    id: 320,
    level: "N4",
    kanji: "離婚します",
    kana: "りこんします",
    meaning: "divorce",
    group: "III",
  },
  {
    id: 321,
    level: "N4",
    kanji: "ぶつかります",
    kana: "ぶつかります",
    meaning: "bump, collide",
    group: "I",
  },
  {
    id: 322,
    level: "N4",
    kanji: "並びます",
    kana: "ならびます",
    meaning: "stand in queue",
    group: "I",
  },
  {
    id: 323,
    level: "N4",
    kanji: "西洋化します",
    kana: "せいようかします",
    meaning: "be Westernized",
    group: "III",
  },
  {
    id: 324,
    level: "N4",
    kanji: "合います",
    kana: "あいます",
    meaning: "fit, suit",
    group: "I",
  },
  {
    id: 325,
    level: "N4",
    kanji: "数えます",
    kana: "かぞえます",
    meaning: "count",
    group: "II",
  },
  {
    id: 326,
    level: "N4",
    kanji: "測ります、量ります",
    kana: "はかります",
    meaning: "measure",
    group: "I",
  },
  {
    id: 327,
    level: "N4",
    kanji: "確かめます",
    kana: "たしかめます",
    meaning: "confirm",
    group: "II",
  },
  {
    id: 328,
    level: "N4",
    kanji: "合います",
    kana: "あいます",
    meaning: "size fits",
    group: "I",
  },
  {
    id: 329,
    level: "N4",
    kanji: "出発します",
    kana: "しゅっぱつします",
    meaning: "depart",
    group: "III",
  },
  {
    id: 330,
    level: "N4",
    kanji: "到着します",
    kana: "とうちゃくします",
    meaning: "arrive",
    group: "III",
  },
  {
    id: 331,
    level: "N4",
    kanji: "酔います",
    kana: "よいます",
    meaning: "get drunk",
    group: "I",
  },
  {
    id: 332,
    level: "N4",
    kanji: "いらっしゃいます",
    kana: "いらっしゃいます",
    meaning: "come (respectful)",
    group: "I",
  },
  {
    id: 333,
    level: "N4",
    kanji: "積みます",
    kana: "つみます",
    meaning: "load, pile up",
    group: "I",
  },
  {
    id: 334,
    level: "N4",
    kanji: "動かします",
    kana: "うごかします",
    meaning: "operate, move",
    group: "I",
  },
  {
    id: 335,
    level: "N4",
    kanji: "手に入れます",
    kana: "てにいれます",
    meaning: "obtain, get",
    group: "II",
  },
  {
    id: 336,
    level: "N4",
    kanji: "うわさします",
    kana: "うわさします",
    meaning: "gossip",
    group: "III",
  },
  {
    id: 337,
    level: "N4",
    kanji: "いただきます",
    kana: "いただきます",
    meaning: "receive (humble)",
    group: "I",
  },
  {
    id: 338,
    level: "N4",
    kanji: "くださいます",
    kana: "くださいます",
    meaning: "give (respectful)",
    group: "I",
  },
  {
    id: 339,
    level: "N4",
    kanji: "やります",
    kana: "やります",
    meaning: "give to subordinate",
    group: "I",
  },
  {
    id: 340,
    level: "N4",
    kanji: "呼びます",
    kana: "よびます",
    meaning: "invite",
    group: "I",
  },
  {
    id: 341,
    level: "N4",
    kanji: "取り替えます",
    kana: "とりかえます",
    meaning: "exchange",
    group: "II",
  },
  {
    id: 342,
    level: "N4",
    kanji: "親切にします",
    kana: "しんせつにします",
    meaning: "be kind",
    group: "III",
  },
  {
    id: 343,
    level: "N4",
    kanji: "預かります",
    kana: "あずかります",
    meaning: "keep, receive",
    group: "I",
  },
  {
    id: 344,
    level: "N4",
    kanji: "助かります",
    kana: "たすかります",
    meaning: "be of help",
    group: "I",
  },
  {
    id: 345,
    level: "N4",
    kanji: "いじめます",
    kana: "いじめます",
    meaning: "bully",
    group: "II",
  },
  {
    id: 346,
    level: "N4",
    kanji: "助けます",
    kana: "たすけます",
    meaning: "save, help",
    group: "II",
  },
  {
    id: 347,
    level: "N4",
    kanji: "暮らします",
    kana: "くらします",
    meaning: "live, lead life",
    group: "I",
  },
  {
    id: 348,
    level: "N4",
    kanji: "包みます",
    kana: "つつみます",
    meaning: "wrap",
    group: "I",
  },
  {
    id: 349,
    level: "N4",
    kanji: "沸かします",
    kana: "わかします",
    meaning: "boil",
    group: "I",
  },
  {
    id: 350,
    level: "N4",
    kanji: "混ぜます",
    kana: "まぜます",
    meaning: "mix",
    group: "II",
  },
  {
    id: 351,
    level: "N4",
    kanji: "計算します",
    kana: "けいさんします",
    meaning: "calculate",
    group: "III",
  },
  {
    id: 352,
    level: "N4",
    kanji: "増えます",
    kana: "ふえます",
    meaning: "increase",
    group: "II",
  },
  {
    id: 353,
    level: "N4",
    kanji: "減ります",
    kana: "へります",
    meaning: "decrease",
    group: "I",
  },
  {
    id: 354,
    level: "N4",
    kanji: "上がります",
    kana: "あがります",
    meaning: "rise (price)",
    group: "I",
  },
  {
    id: 355,
    level: "N4",
    kanji: "下がります",
    kana: "さがります",
    meaning: "fall (price)",
    group: "I",
  },
  {
    id: 356,
    level: "N4",
    kanji: "切れます",
    kana: "きれます",
    meaning: "snap (string)",
    group: "II",
  },
  {
    id: 357,
    level: "N4",
    kanji: "とれます",
    kana: "とれます",
    meaning: "come off",
    group: "II",
  },
  {
    id: 358,
    level: "N4",
    kanji: "落ちます",
    kana: "おちます",
    meaning: "fall down",
    group: "II",
  },
  {
    id: 359,
    level: "N4",
    kanji: "なくなります",
    kana: "なくなります",
    meaning: "run out",
    group: "I",
  },
  {
    id: 360,
    level: "N4",
    kanji: "泣きます",
    kana: "なきます",
    meaning: "cry",
    group: "I",
  },
  {
    id: 361,
    level: "N4",
    kanji: "笑います",
    kana: "わらいます",
    meaning: "laugh, smile",
    group: "I",
  },
  {
    id: 362,
    level: "N4",
    kanji: "乾きます",
    kana: "かわきます",
    meaning: "dry",
    group: "I",
  },
  {
    id: 363,
    level: "N4",
    kanji: "ぬれます",
    kana: "ぬれます",
    meaning: "get wet",
    group: "II",
  },
  {
    id: 364,
    level: "N4",
    kanji: "滑ります",
    kana: "すべります",
    meaning: "slip",
    group: "I",
  },
  {
    id: 365,
    level: "N4",
    kanji: "起きます",
    kana: "おきます",
    meaning: "accident happens",
    group: "II",
  },
  {
    id: 366,
    level: "N4",
    kanji: "調節します",
    kana: "ちょうせつします",
    meaning: "adjust",
    group: "III",
  },
  {
    id: 367,
    level: "N4",
    kanji: "謝ります",
    kana: "あやまります",
    meaning: "apologize",
    group: "I",
  },
  {
    id: 368,
    level: "N4",
    kanji: "遭います",
    kana: "あいます",
    meaning: "encounter accident",
    group: "I",
  },
  {
    id: 369,
    level: "N4",
    kanji: "信じます",
    kana: "しんじます",
    meaning: "believe, trust",
    group: "II",
  },
  {
    id: 370,
    level: "N4",
    kanji: "用意します",
    kana: "よういします",
    meaning: "prepare",
    group: "III",
  },
  {
    id: 371,
    level: "N4",
    kanji: "キャンセルします",
    kana: "キャンセルします",
    meaning: "cancel",
    group: "III",
  },
  {
    id: 372,
    level: "N4",
    kanji: "うまくいきます",
    kana: "うまくいきます",
    meaning: "go well",
    group: "I",
  },
  {
    id: 373,
    level: "N4",
    kanji: "優勝します",
    kana: "ゆうしょうします",
    meaning: "win championship",
    group: "III",
  },
  {
    id: 374,
    level: "N4",
    kanji: "眠ります",
    kana: "ねむります",
    meaning: "sleep",
    group: "I",
  },
  {
    id: 375,
    level: "N4",
    kanji: "目が覚めます",
    kana: "めがさめます",
    meaning: "wake up",
    group: "II",
  },
  {
    id: 376,
    level: "N4",
    kanji: "鳴ります",
    kana: "なります",
    meaning: "ring",
    group: "I",
  },
  {
    id: 377,
    level: "N4",
    kanji: "セットします",
    kana: "セットします",
    meaning: "set",
    group: "III",
  },
  {
    id: 378,
    level: "N4",
    kanji: "焼きます",
    kana: "やきます",
    meaning: "bake, grill",
    group: "I",
  },
  {
    id: 379,
    level: "N4",
    kanji: "渡します",
    kana: "わたします",
    meaning: "hand over",
    group: "I",
  },
  {
    id: 380,
    level: "N4",
    kanji: "帰って来ます",
    kana: "かえってきます",
    meaning: "come back",
    group: "III",
  },
  {
    id: 381,
    level: "N4",
    kanji: "出ます",
    kana: "でます",
    meaning: "leave, published",
    group: "II",
  },
  {
    id: 382,
    level: "N4",
    kanji: "向かいます",
    kana: "むかいます",
    meaning: "head for",
    group: "I",
  },
  {
    id: 383,
    level: "N4",
    kanji: "手に入ります",
    kana: "てにはいります",
    meaning: "come in, reach",
    group: "I",
  },
  {
    id: 384,
    level: "N4",
    kanji: "入力します",
    kana: "にゅうりょくします",
    meaning: "input",
    group: "III",
  },
  {
    id: 385,
    level: "N4",
    kanji: "集まります",
    kana: "あつまります",
    meaning: "people gather",
    group: "I",
  },
  {
    id: 386,
    level: "N4",
    kanji: "別れます",
    kana: "わかれます",
    meaning: "part, separate",
    group: "II",
  },
  {
    id: 387,
    level: "N4",
    kanji: "長生きします",
    kana: "ながいきします",
    meaning: "live long",
    group: "III",
  },
  {
    id: 388,
    level: "N4",
    kanji: "します",
    kana: "します",
    meaning: "heard, taste, smell",
    group: "III",
  },
  {
    id: 389,
    level: "N4",
    kanji: "さします",
    kana: "さします",
    meaning: "put up umbrella",
    group: "I",
  },
  {
    id: 390,
    level: "N4",
    kanji: "婚約します",
    kana: "こんやくします",
    meaning: "get engaged",
    group: "III",
  },
  {
    id: 391,
    level: "N4",
    kanji: "知り合います",
    kana: "しりあいます",
    meaning: "get acquainted",
    group: "I",
  },
  {
    id: 392,
    level: "N4",
    kanji: "比べます",
    kana: "くらべます",
    meaning: "compare",
    group: "II",
  },
  {
    id: 393,
    level: "N4",
    kanji: "降ろします、下ろします",
    kana: "おろします",
    meaning: "put down, lower",
    group: "I",
  },
  {
    id: 394,
    level: "N4",
    kanji: "届けます",
    kana: "とどけます",
    meaning: "deliver, report",
    group: "II",
  },
  {
    id: 395,
    level: "N4",
    kanji: "世話をします",
    kana: "せわをします",
    meaning: "take care of",
    group: "III",
  },
  {
    id: 396,
    level: "N4",
    kanji: "勤めます",
    kana: "つとめます",
    meaning: "work for company",
    group: "II",
  },
  {
    id: 397,
    level: "N4",
    kanji: "休みます",
    kana: "やすみます",
    meaning: "go to bed, sleep",
    group: "I",
  },
  {
    id: 398,
    level: "N4",
    kanji: "掛けます",
    kana: "かけます",
    meaning: "sit on chair",
    group: "II",
  },
  {
    id: 399,
    level: "N4",
    kanji: "過ごします",
    kana: "すごします",
    meaning: "spend time",
    group: "I",
  },
  {
    id: 400,
    level: "N4",
    kanji: "寄ります",
    kana: "よります",
    meaning: "drop into bank",
    group: "I",
  },
  {
    id: 401,
    level: "N4",
    kanji: "いらっしゃいます",
    kana: "いらっしゃいます",
    meaning: "be, go, come (res.)",
    group: "I",
  },
  {
    id: 402,
    level: "N4",
    kanji: "召し上がります",
    kana: "めしあがります",
    meaning: "eat, drink (res.)",
    group: "I",
  },
  {
    id: 403,
    level: "N4",
    kanji: "おっしゃいます",
    kana: "おっしゃいます",
    meaning: "say (res.)",
    group: "I",
  },
  {
    id: 404,
    level: "N4",
    kanji: "なさいます",
    kana: "なさいます",
    meaning: "do (res.)",
    group: "I",
  },
  {
    id: 405,
    level: "N4",
    kanji: "ご覧になります",
    kana: "ごらんになります",
    meaning: "see (res.)",
    group: "I",
  },
  {
    id: 406,
    level: "N4",
    kanji: "ご存じです",
    kana: "ごぞんじです",
    meaning: "know (res.)",
    group: "I",
  },
  {
    id: 407,
    level: "N4",
    kanji: "出します",
    kana: "だします",
    meaning: "run a fever",
    group: "I",
  },
  {
    id: 408,
    level: "N4",
    kanji: "受賞します",
    kana: "じゅしょうします",
    meaning: "awarded prize",
    group: "III",
  },
  {
    id: 409,
    level: "N4",
    kanji: "参ります",
    kana: "まいります",
    meaning: "go, come (humble)",
    group: "I",
  },
  {
    id: 410,
    level: "N4",
    kanji: "おります",
    kana: "おります",
    meaning: "be (humble)",
    group: "I",
  },
  {
    id: 411,
    level: "N4",
    kanji: "いただきます",
    kana: "いただきます",
    meaning: "eat, drink (humble)",
    group: "I",
  },
  {
    id: 412,
    level: "N4",
    kanji: "申します",
    kana: "もうします",
    meaning: "say (humble)",
    group: "I",
  },
  {
    id: 413,
    level: "N4",
    kanji: "いたします",
    kana: "いたします",
    meaning: "do (humble)",
    group: "I",
  },
  {
    id: 414,
    level: "N4",
    kanji: "拝見します",
    kana: "はいけんします",
    meaning: "see (humble)",
    group: "III",
  },
  {
    id: 415,
    level: "N4",
    kanji: "存じます",
    kana: "ぞんじます",
    meaning: "know (humble)",
    group: "II",
  },
  {
    id: 416,
    level: "N4",
    kanji: "伺います",
    kana: "うかがいます",
    meaning: "ask, visit (humble)",
    group: "I",
  },
  {
    id: 417,
    level: "N4",
    kanji: "お目に掛かります",
    kana: "おめにかかります",
    meaning: "meet (humble)",
    group: "I",
  },
  {
    id: 418,
    level: "N4",
    kanji: "ございます",
    kana: "ございます",
    meaning: "be (polite)",
    group: "I",
  },
  {
    id: 419,
    level: "N4",
    kanji: "〜でございます",
    kana: "~でございます",
    meaning: "be (formal)",
    group: "I",
  },
];

// ══════════════════════════════════════
// INDEXED DB ENGINE (original logic)
// ══════════════════════════════════════
const DB_NAME = "JapaneseQuizDB_MasterV1";
const STORE_NAME = "quizState";

function initDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME))
        db.createObjectStore(STORE_NAME);
    };
    request.onsuccess = (e) => resolve(e.target.result);
    request.onerror = (e) => reject(e.target.error);
  });
}

async function saveToDB(key, val) {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, "readwrite");
  tx.objectStore(STORE_NAME).put(val, key);
}

async function loadFromDB(key) {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, "readonly");
  return new Promise((res) => {
    const req = tx.objectStore(STORE_NAME).get(key);
    req.onsuccess = () => res(req.result);
    req.onerror = () => res(null);
  });
}

// ══════════════════════════════════════
// APP STATE
// ══════════════════════════════════════
let appState = {
  queue: [],
  totalInitial: 0,
  settings: {},
  currentQuestion: null,
  masteredCount: 0,
  testType: "general",
  isAnswering: false,
};
let weakVerbIds = new Set();
let sessionStats = { totalMasteredOverall: 0 };

// ══════════════════════════════════════
// CLOCK
// ══════════════════════════════════════
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  document.getElementById("clock").textContent = "🕐 " + h + ":" + m;
}
setInterval(updateClock, 1000);
updateClock();

// ══════════════════════════════════════
// TIPS
// ══════════════════════════════════════
const TIPS = [
  "Group I verbs (u-verbs) conjugate differently from Group II (ru-verbs). Practice both!",
  "する (suru) and くる (kuru) are irregular Group III verbs. Memorize them first!",
  "The て-form is essential for linking actions and forming progressive tenses.",
  "Transitive and intransitive verb pairs are very important in Japanese!",
  "N5 verbs form the foundation. Master them before moving to N4.",
  "Try the 'weak verb focus' test to drill your trouble spots!",
  "Randomizing questions prevents pattern memorization. Keep it on!",
];
document.getElementById("tip-text").textContent =
  TIPS[Math.floor(Math.random() * TIPS.length)];

// ══════════════════════════════════════
// INIT
// ══════════════════════════════════════
window.onload = async () => {
  const savedState = await loadFromDB("currentSession");
  if (savedState && savedState.queue) {
    document.getElementById("btn-resume").style.display = "";
    document.getElementById("tb-resume").style.display = "";
  }

  const savedWeak = await loadFromDB("weakVerbIds");
  if (savedWeak) weakVerbIds = new Set(savedWeak);

  const savedStats = await loadFromDB("overallStats");
  if (savedStats) sessionStats = savedStats;

  document.getElementById("count-n5").textContent =
    rawData.filter((v) => v.level === "N5").length + " Verbs";
  document.getElementById("count-n4").textContent =
    rawData.filter((v) => v.level === "N4").length + " Verbs";

  updateHomeDashboard();
  setStatus("Ready — " + rawData.length + " verbs loaded");
};

// ══════════════════════════════════════
// HOME DASHBOARD
// ══════════════════════════════════════
function updateHomeDashboard() {
  const masteryPct = Math.floor(
    (sessionStats.totalMasteredOverall / rawData.length) * 100,
  );
  document.getElementById("home-stat-mastery").textContent = masteryPct + "%";
  document.getElementById("home-stat-weak").textContent = weakVerbIds.size;
  document.getElementById("home-stat-count").textContent =
    sessionStats.totalMasteredOverall + "/" + rawData.length;
  document.getElementById("home-stat-progress-bar").style.width =
    masteryPct + "%";
  document.getElementById("status-mid").textContent =
    sessionStats.totalMasteredOverall + " mastered";
}

function setStatus(msg) {
  document.getElementById("status-left").textContent = msg;
}

// ══════════════════════════════════════
// SCREEN NAVIGATION
// ══════════════════════════════════════
function showScreen(id) {
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById("screen-" + id).classList.add("active");
  const labels = {
    start: "Ready",
    settings: "Configuring session...",
    quiz: "Training in progress...",
    dashboard: "Viewing verb list",
    finish: "Session complete!",
  };
  setStatus(labels[id] || "Ready");
  updateHomeDashboard();
}

function showSettings() {
  showScreen("settings");
}

// ══════════════════════════════════════
// QUIZ: START NEW TEST
// ══════════════════════════════════════
async function startNewTest() {
  const levels = [];
  if (document.getElementById("level-n5").checked) levels.push("N5");
  if (document.getElementById("level-n4").checked) levels.push("N4");
  if (levels.length === 0) {
    alert("Please select N4, N5 or both.");
    return;
  }

  const scriptMode = document.querySelector(
    'input[name="script-mode"]:checked',
  ).value;
  const direction = document.getElementById("direction-mode").value;
  const randomize = document.getElementById("randomize-questions").checked;
  const filtered = rawData.filter((d) => levels.includes(d.level));

  appState = {
    queue: randomize ? shuffle([...filtered]) : [...filtered],
    totalInitial: filtered.length,
    settings: { levels, scriptMode, direction, randomize },
    currentQuestion: null,
    masteredCount: 0,
    testType: "general",
    isAnswering: false,
  };

  await saveToDB("currentSession", appState);
  showScreen("quiz");
  nextQuestion();
}

async function resumeTest() {
  const saved = await loadFromDB("currentSession");
  if (saved && saved.queue) {
    appState = saved;
    appState.isAnswering = false;
    showScreen("quiz");
    nextQuestion();
  }
}

async function startWeakTest() {
  const weakList = rawData.filter((v) => weakVerbIds.has(v.id));
  if (weakList.length === 0) return;
  appState = {
    queue: shuffle([...weakList]),
    totalInitial: weakList.length,
    settings: {
      levels: ["N4", "N5"],
      scriptMode: "both",
      direction: "jp-en",
      randomize: true,
    },
    currentQuestion: null,
    masteredCount: 0,
    testType: "weak",
    isAnswering: false,
  };
  showScreen("quiz");
  nextQuestion();
}

// ══════════════════════════════════════
// QUIZ: RENDER QUESTION
// ══════════════════════════════════════
function nextQuestion() {
  if (appState.queue.length === 0 && !appState.currentQuestion) {
    finishSession();
    return;
  }

  document.getElementById("btn-quiz-next").classList.add("hidden");
  document.getElementById("feedback-bar").style.display = "none";
  appState.isAnswering = false;
  appState.currentQuestion = appState.queue.shift();
  updateProgress();

  const verb = appState.currentQuestion;
  const isJpToEn = appState.settings.direction === "jp-en";

  // Question text
  const questionEl = document.getElementById("quiz-question");
  const subLabelEl = document.getElementById("quiz-sub-label");
  const dirLabel = document.getElementById("quiz-direction-label");

  dirLabel.textContent = isJpToEn ? "Japanese → English" : "English → Japanese";

  if (isJpToEn) {
    const jp = getJapaneseText(verb);
    questionEl.textContent = jp;
    // Show sub-reading if "both" mode
    if (appState.settings.scriptMode === "both") {
      subLabelEl.textContent = verb.kana;
    } else {
      subLabelEl.textContent = "";
    }
  } else {
    questionEl.textContent = verb.meaning;
    subLabelEl.textContent = "";
  }

  // Group/level badges
  const groupMap = { I: "g1", II: "g2", III: "g3" };
  const groupTag = document.getElementById("quiz-group-tag");
  groupTag.textContent = "Group " + verb.group;
  groupTag.className = "badge95 " + (groupMap[verb.group] || "g1");

  const levelTag = document.getElementById("quiz-level-tag");
  levelTag.textContent = verb.level;
  levelTag.className = "badge95 " + verb.level.toLowerCase();

  // Build answer choices
  const correctValue = isJpToEn ? verb.meaning : getJapaneseText(verb);
  const distractors = generateDistractors(verb, isJpToEn);
  const choices = shuffle([correctValue, ...distractors]);

  const optionsEl = document.getElementById("quiz-options");
  optionsEl.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice95";
    btn.innerHTML =
      '<span class="choice-num">' + letters[i] + ".</span> " + choice;
    btn.onclick = () => handleAnswer(choice, btn, correctValue);
    optionsEl.appendChild(btn);
  });

  setStatus(
    "Question " + (appState.masteredCount + 1) + " of " + appState.totalInitial,
  );
}

function getJapaneseText(item) {
  const mode = appState.settings.scriptMode;
  if (mode === "hiragana") return item.kana;
  if (mode === "kanji") return item.kanji;
  // "both" — show kanji as primary question, kana as sub-label
  return item.kanji;
}

function generateDistractors(correctItem, isJpToEn) {
  const pool = rawData.filter((d) => d.id !== correctItem.id);
  const shuffled = shuffle([...pool]);
  const results = [];
  const correctText = isJpToEn
    ? correctItem.meaning
    : getJapaneseText(correctItem);
  for (let i = 0; i < shuffled.length && results.length < 3; i++) {
    const val = isJpToEn ? shuffled[i].meaning : getJapaneseText(shuffled[i]);
    if (!results.includes(val) && val !== correctText) results.push(val);
  }
  return results;
}

async function handleAnswer(choice, btn, correctValue) {
  if (appState.isAnswering) return;
  appState.isAnswering = true;

  const isCorrect = choice === correctValue;
  const verb = appState.currentQuestion;

  // Highlight all buttons
  document.querySelectorAll(".choice95").forEach((b) => {
    b.classList.add("disabled");
    b.onclick = null;
    const btnText = b.textContent.substring(3).trim(); // strip "A. " prefix
    if (b.innerHTML.includes(correctValue)) b.classList.add("correct");
    else if (b === btn && !isCorrect) b.classList.add("incorrect");
  });

  // Feedback bar
  const fb = document.getElementById("feedback-bar");
  const ft = document.getElementById("feedback-text");
  fb.style.display = "";
  if (isCorrect) {
    fb.style.background = "#c0ffc0";
    fb.style.boxShadow = "var(--border-sunken)";
    ft.textContent = "✅ Correct! Well done.";
  } else {
    fb.style.background = "#ffc0c0";
    fb.style.boxShadow = "var(--border-sunken)";
    ft.textContent = "❌ Incorrect. Answer: " + correctValue;
  }

  // Update stats
  if (isCorrect) {
    appState.masteredCount++;
    if (appState.testType === "weak") {
      weakVerbIds.delete(verb.id);
      await saveToDB("weakVerbIds", Array.from(weakVerbIds));
    } else {
      sessionStats.totalMasteredOverall = Math.min(
        rawData.length,
        sessionStats.totalMasteredOverall + 1,
      );
      await saveToDB("overallStats", sessionStats);
    }
    appState.currentQuestion = null;
    // Auto-advance on correct
    setTimeout(() => {
      if (appState.masteredCount === appState.totalInitial) {
        finishSession();
      } else {
        nextQuestion();
      }
    }, 900);
  } else {
    // Wrong — push back to queue
    weakVerbIds.add(verb.id);
    await saveToDB("weakVerbIds", Array.from(weakVerbIds));
    appState.queue.push(verb);
    appState.currentQuestion = null;
    document.getElementById("btn-quiz-next").classList.remove("hidden");
  }

  if (appState.testType !== "weak") {
    await saveToDB("currentSession", appState);
  }
  updateHomeDashboard();
  updateProgress();
}

function updateProgress() {
  const total = appState.totalInitial;
  const mastered = appState.masteredCount;
  const percent = total > 0 ? Math.floor((mastered / total) * 100) : 0;
  document.getElementById("quiz-progress-text").textContent = percent + "%";
  document.getElementById("quiz-progress-bar").style.width = percent + "%";
  const remaining = appState.queue.length + (appState.currentQuestion ? 1 : 0);
  document.getElementById("quiz-remaining").textContent = remaining;
  document.getElementById("quiz-score-display").textContent =
    mastered + " correct";
}

function finishSession() {
  document.getElementById("finish-score-text").textContent =
    "Score: " +
    appState.masteredCount +
    " / " +
    appState.totalInitial +
    " (" +
    Math.round((appState.masteredCount / appState.totalInitial) * 100) +
    "%)";
  appState.currentQuestion = null;
  appState.queue = [];
  saveToDB("currentSession", null);
  document.getElementById("btn-resume").style.display = "none";
  document.getElementById("tb-resume").style.display = "none";
  showScreen("finish");
}

async function exitToHome() {
  showScreen("start");
  const savedState = await loadFromDB("currentSession");
  if (savedState && savedState.queue && savedState.queue.length > 0) {
    document.getElementById("btn-resume").style.display = "";
    document.getElementById("tb-resume").style.display = "";
  }
  updateHomeDashboard();
}

// ══════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════
let currentTab = "weak";

async function showDashboard() {
  renderWeakVerbs();
  switchTab("weak");
  showScreen("dashboard");
}

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll(".tab").forEach((t, i) => {
    t.classList.toggle(
      "active",
      (i === 0 && tab === "weak") || (i === 1 && tab === "all"),
    );
  });
  document.getElementById("tab-weak").style.display =
    tab === "weak" ? "flex" : "none";
  document.getElementById("tab-all").style.display =
    tab === "all" ? "flex" : "none";
  if (tab === "all") renderAllVerbs();
}

function renderWeakVerbs() {
  const weak = rawData.filter((v) => weakVerbIds.has(v.id));
  const list = document.getElementById("dashboard-content");
  const empty = document.getElementById("dashboard-empty");
  const weakBtn = document.getElementById("btn-weak-test");

  if (weak.length === 0) {
    empty.classList.remove("hidden");
    list.innerHTML = "";
    weakBtn.classList.add("hidden");
    return;
  }
  empty.classList.add("hidden");
  weakBtn.classList.remove("hidden");

  list.innerHTML = "";
  const groupMap = { I: "g1", II: "g2", III: "g3" };
  weak.forEach((v) => {
    const item = document.createElement("div");
    item.className = "listbox-item";
    item.innerHTML =
      "<span style=\"font-family:'Noto Sans JP',monospace; min-width:90px;\">" +
      v.kana +
      "</span>" +
      '<span style="flex:1; color:#404040; font-size:13px;">' +
      v.meaning +
      "</span>" +
      '<span class="badge95 ' +
      (groupMap[v.group] || "g1") +
      '" style="font-size:11px;">G' +
      v.group +
      "</span>" +
      '<span class="badge95 ' +
      v.level.toLowerCase() +
      '">' +
      v.level +
      "</span>";
    list.appendChild(item);
  });
}

function renderAllVerbs() {
  const search = (
    document.getElementById("search-verbs").value || ""
  ).toLowerCase();
  const filterLevel = document.getElementById("filter-level").value;
  const list = document.getElementById("all-verbs-list");
  list.innerHTML = "";

  const filtered = rawData.filter((v) => {
    const matchLevel = filterLevel === "all" || v.level === filterLevel;
    const matchSearch =
      !search ||
      v.kana.includes(search) ||
      v.kanji.toLowerCase().includes(search) ||
      v.meaning.toLowerCase().includes(search);
    return matchLevel && matchSearch;
  });

  const groupMap = { I: "g1", II: "g2", III: "g3" };
  filtered.forEach((v) => {
    const isWeak = weakVerbIds.has(v.id);
    const item = document.createElement("div");
    item.className = "listbox-item";
    item.innerHTML =
      "<span style=\"font-family:'Noto Sans JP',monospace; min-width:80px; font-size:13px;\">" +
      v.kana +
      "</span>" +
      '<span style="min-width:60px; font-size:12px; color:#404040; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' +
      v.kanji +
      "</span>" +
      '<span style="flex:1; font-size:13px; color:#404040; padding:0 4px;">' +
      v.meaning +
      "</span>" +
      '<span class="badge95 ' +
      (groupMap[v.group] || "g1") +
      '" style="font-size:11px;">G' +
      v.group +
      "</span>" +
      '<span class="badge95 ' +
      v.level.toLowerCase() +
      '">' +
      v.level +
      "</span>" +
      (isWeak
        ? '<span class="badge95 wrong" style="font-size:11px;">⚠</span>'
        : "");
    list.appendChild(item);
  });

  if (filtered.length === 0) {
    list.innerHTML =
      '<div style="padding:10px; color:#808080; font-size:16px;">No verbs found.</div>';
  }
}

// ══════════════════════════════════════
// UTILITIES
// ══════════════════════════════════════
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ══════════════════════════════════════
// ABOUT DIALOG
// ══════════════════════════════════════
function showAbout() {
  document.getElementById("about-dialog").classList.remove("hidden");
}
function closeAbout() {
  document.getElementById("about-dialog").classList.add("hidden");
}
