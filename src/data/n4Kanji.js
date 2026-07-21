const kanjiData = {
  "1": [
  {
    japanese: "住",
    hiragana: "すむ",
    romaji: "sumu",
    english: "live",
    icon: "🏠",
    onyomiJa: "ジュウ",
    onyomiRomaji: "juu",
    kunyomiJa: "すむ",
    kunyomiRomaji: "sumu",
    examples: [
      { kanji: "住む", kana: "すむ", romaji: "sumu", english: "to live" },
      { kanji: "住民", kana: "じゅうみん", romaji: "juumin", english: "inhabitants" }
    ]
  },

  {
    japanese: "所",
    hiragana: "ところ",
    romaji: "tokoro",
    english: "place",
    icon: "📍",
    onyomiJa: "ショ・ジョ",
    onyomiRomaji: "sho・jo",
    kunyomiJa: "ところ・どころ",
    kunyomiRomaji: "tokoro・dokoro",
    examples: [
      { kanji: "住所", kana: "じゅうしょ", romaji: "juusho", english: "address" },
      { kanji: "台所", kana: "だいどころ", romaji: "daidokoro", english: "kitchen" },
      { kanji: "場所", kana: "ばしょ", romaji: "basho", english: "place" }
    ]
  },

  {
    japanese: "京",
    hiragana: "みやこ",
    romaji: "miyako",
    english: "capital",
    icon: "🏯",
    onyomiJa: "キョウ",
    onyomiRomaji: "kyou",
    kunyomiJa: "みやこ",
    kunyomiRomaji: "miyako",
    examples: [
      { kanji: "東京", kana: "とうきょう", romaji: "Toukyou", english: "Tokyo" }
    ]
  },

  {
    japanese: "都",
    hiragana: "みやこ",
    romaji: "miyako",
    english: "metropolis, capital",
    icon: "🏙️",
    onyomiJa: "ト・ツ",
    onyomiRomaji: "to・tsu",
    kunyomiJa: "みやこ",
    kunyomiRomaji: "miyako",
    examples: [
      { kanji: "東京都", kana: "とうきょうと", romaji: "Toukyou-to", english: "Tokyo Metropolis" },
      { kanji: "都会", kana: "とかい", romaji: "tokai", english: "city" },
      { kanji: "首都", kana: "しゅと", romaji: "shuto", english: "capital city" }
    ]
  },

  {
    japanese: "府",
    hiragana: "ふ",
    romaji: "fu",
    english: "administrative prefecture",
    icon: "🏛️",
    onyomiJa: "フ",
    onyomiRomaji: "fu",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "京都府", kana: "きょうとふ", romaji: "Kyouto-fu", english: "Kyoto Prefecture" },
      { kanji: "大阪府", kana: "おおさかふ", romaji: "Oosaka-fu", english: "Osaka Prefecture" },
      { kanji: "政府", kana: "せいふ", romaji: "seifu", english: "government" }
    ]
  },

  {
    japanese: "県",
    hiragana: "けん",
    romaji: "ken",
    english: "prefecture",
    icon: "🗾",
    onyomiJa: "ケン",
    onyomiRomaji: "ken",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "山口県", kana: "やまぐちけん", romaji: "Yamaguchi-ken", english: "Yamaguchi Prefecture" },
      { kanji: "県知事", kana: "けんちじ", romaji: "kenchiji", english: "prefectural governor" }
    ]
  },

  {
    japanese: "市",
    hiragana: "いち",
    romaji: "ichi",
    english: "city, market",
    icon: "🏙️",
    onyomiJa: "シ",
    onyomiRomaji: "shi",
    kunyomiJa: "いち",
    kunyomiRomaji: "ichi",
    examples: [
      { kanji: "京都市", kana: "きょうとし", romaji: "Kyouto-shi", english: "Kyoto City" },
      { kanji: "市長", kana: "しちょう", romaji: "shichou", english: "mayor" },
      { kanji: "市場", kana: "いちば", romaji: "ichiba", english: "market" }
    ]
  },

  {
    japanese: "区",
    hiragana: "く",
    romaji: "ku",
    english: "ward",
    icon: "🗺️",
    onyomiJa: "ク",
    onyomiRomaji: "ku",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "北区", kana: "きたく", romaji: "Kitaku", english: "Kita Ward" },
      { kanji: "文京区", kana: "ぶんきょうく", romaji: "Bunkyou-ku", english: "Bunkyo Ward" },
      { kanji: "区長", kana: "くちょう", romaji: "kuchou", english: "ward mayor" }
    ]
  },

  {
    japanese: "町",
    hiragana: "まち",
    romaji: "machi",
    english: "town",
    icon: "🏘️",
    onyomiJa: "チョウ",
    onyomiRomaji: "chou",
    kunyomiJa: "まち",
    kunyomiRomaji: "machi",
    examples: [
      { kanji: "下町", kana: "したまち", romaji: "shitamachi", english: "downtown" },
      { kanji: "町長", kana: "ちょうちょう", romaji: "chouchou", english: "town leader" }
    ]
  },

  {
    japanese: "村",
    hiragana: "むら",
    romaji: "mura",
    english: "village",
    icon: "🏡",
    onyomiJa: "ソン",
    onyomiRomaji: "son",
    kunyomiJa: "むら",
    kunyomiRomaji: "mura",
    examples: [
      { kanji: "村人", kana: "むらびと", romaji: "murabito", english: "villager" },
      { kanji: "村長", kana: "そんちょう", romaji: "sonchou", english: "village chief" }
    ]
  }
],
  "2": [
  {
    japanese: "明",
    hiragana: "あかるい",
    romaji: "akarui",
    english: "bright, clear",
    icon: "☀️",
    onyomiJa: "メイ",
    onyomiRomaji: "mei",
    kunyomiJa: "あかるい・あかす・あかり",
    kunyomiRomaji: "akarui・akasu・akari",
    examples: [
      { kanji: "明日", kana: "あした", romaji: "ashita", english: "tomorrow" },
      { kanji: "説明", kana: "せつめい", romaji: "setsumei", english: "explanation" },
      { kanji: "発明", kana: "はつめい", romaji: "hatsumei", english: "invention" }
    ]
  },

  {
    japanese: "暗",
    hiragana: "くらい",
    romaji: "kurai",
    english: "dark",
    icon: "🌑",
    onyomiJa: "アン",
    onyomiRomaji: "an",
    kunyomiJa: "くらい",
    kunyomiRomaji: "kurai",
    examples: [
      { kanji: "暗号", kana: "あんごう", romaji: "angou", english: "secret code" }
    ]
  },

  {
    japanese: "遠",
    hiragana: "とおい",
    romaji: "tooi",
    english: "far",
    icon: "🌄",
    onyomiJa: "エン",
    onyomiRomaji: "en",
    kunyomiJa: "とおい",
    kunyomiRomaji: "tooi",
    examples: [
      { kanji: "遠足", kana: "えんそく", romaji: "ensoku", english: "excursion" }
    ]
  },

  {
    japanese: "近",
    hiragana: "ちかい",
    romaji: "chikai",
    english: "near",
    icon: "📍",
    onyomiJa: "キン",
    onyomiRomaji: "kin",
    kunyomiJa: "ちかい",
    kunyomiRomaji: "chikai",
    examples: [
      { kanji: "近所", kana: "きんじょ", romaji: "kinjo", english: "neighborhood" },
      { kanji: "最近", kana: "さいきん", romaji: "saikin", english: "recently" }
    ]
  },

  {
    japanese: "強",
    hiragana: "つよい",
    romaji: "tsuyoi",
    english: "strong",
    icon: "💪",
    onyomiJa: "キョウ",
    onyomiRomaji: "kyou",
    kunyomiJa: "つよい",
    kunyomiRomaji: "tsuyoi",
    examples: [
      { kanji: "勉強する", kana: "べんきょうする", romaji: "benkyou suru", english: "to study" },
      { kanji: "強風", kana: "きょうふう", romaji: "kyoufuu", english: "strong wind" }
    ]
  },

  {
    japanese: "弱",
    hiragana: "よわい",
    romaji: "yowai",
    english: "weak",
    icon: "🪶",
    onyomiJa: "ジャク",
    onyomiRomaji: "jaku",
    kunyomiJa: "よわい",
    kunyomiRomaji: "yowai",
    examples: [
      { kanji: "強弱", kana: "きょうじゃく", romaji: "kyoujaku", english: "strengths and weaknesses" }
    ]
  },

  {
    japanese: "重",
    hiragana: "おもい",
    romaji: "omoi",
    english: "heavy, important",
    icon: "🏋️",
    onyomiJa: "ジュウ",
    onyomiRomaji: "juu",
    kunyomiJa: "おもい",
    kunyomiRomaji: "omoi",
    examples: [
      { kanji: "重大な", kana: "じゅうだいな", romaji: "juudai na", english: "important, serious" },
      { kanji: "体重", kana: "たいじゅう", romaji: "taijuu", english: "body weight" }
    ]
  },

  {
    japanese: "軽",
    hiragana: "かるい",
    romaji: "karui",
    english: "light",
    icon: "🪶",
    onyomiJa: "ケイ",
    onyomiRomaji: "kei",
    kunyomiJa: "かるい",
    kunyomiRomaji: "karui",
    examples: [
      { kanji: "軽食", kana: "けいしょく", romaji: "keishoku", english: "light meal / snack" }
    ]
  },

  {
    japanese: "太",
    hiragana: "ふとい",
    romaji: "futoi",
    english: "fat, thick",
    icon: "🪵",
    onyomiJa: "タイ",
    onyomiRomaji: "tai",
    kunyomiJa: "ふとい",
    kunyomiRomaji: "futoi",
    examples: [
      { kanji: "太陽", kana: "たいよう", romaji: "taiyou", english: "sun" }
    ]
  },

  {
    japanese: "細",
    hiragana: "ほそい",
    romaji: "hosoi",
    english: "slender, fine",
    icon: "🧵",
    onyomiJa: "サイ",
    onyomiRomaji: "sai",
    kunyomiJa: "ほそい・こまかい",
    kunyomiRomaji: "hosoi・komakai",
    examples: [
      { kanji: "細かい", kana: "こまかい", romaji: "komakai", english: "fine, detailed" },
      { kanji: "細工", kana: "さいく", romaji: "saiku", english: "craftsmanship" }
    ]
  }
],
  "3": [
  {
    japanese: "特",
    hiragana: "とくべつ",
    romaji: "tokubetsu",
    english: "special",
    icon: "⭐",
    onyomiJa: "トク・トッ",
    onyomiRomaji: "toku・totsu",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "特に", kana: "とくに", romaji: "tokuni", english: "especially" },
      { kanji: "特別な", kana: "とくべつな", romaji: "tokubetsu na", english: "special" },
      { kanji: "特急", kana: "とっきゅう", romaji: "tokkyuu", english: "limited express" }
    ]
  },

  {
    japanese: "別",
    hiragana: "わかれる",
    romaji: "wakareru",
    english: "separate",
    icon: "↔️",
    onyomiJa: "ベツ",
    onyomiRomaji: "betsu",
    kunyomiJa: "わかれる・わける",
    kunyomiRomaji: "wakareru・wakeru",
    examples: [
      { kanji: "別れる", kana: "わかれる", romaji: "wakareru", english: "to separate" },
      { kanji: "別々に", kana: "べつべつに", romaji: "betsubetsu ni", english: "separately" },
      { kanji: "区別する", kana: "くべつする", romaji: "kubetsu suru", english: "to distinguish" },
      { kanji: "分類する", kana: "ぶんるいする", romaji: "bunrui suru", english: "to classify" }
    ]
  },

  {
    japanese: "有",
    hiragana: "ある",
    romaji: "aru",
    english: "exist, have",
    icon: "📦",
    onyomiJa: "ユウ",
    onyomiRomaji: "yuu",
    kunyomiJa: "ある",
    kunyomiRomaji: "aru",
    examples: [
      { kanji: "有る", kana: "ある", romaji: "aru", english: "to exist, to have" },
      { kanji: "有名な", kana: "ゆうめいな", romaji: "yuumei na", english: "famous" },
      { kanji: "有料", kana: "ゆうりょう", romaji: "yuuryou", english: "paid, toll" }
    ]
  },

  {
    japanese: "便",
    hiragana: "たより",
    romaji: "tayori",
    english: "convenience, mail",
    icon: "📮",
    onyomiJa: "ベン・ビン",
    onyomiRomaji: "ben・bin",
    kunyomiJa: "たより",
    kunyomiRomaji: "tayori",
    examples: [
      { kanji: "便り", kana: "たより", romaji: "tayori", english: "letter, news" },
      { kanji: "郵便局", kana: "ゆうびんきょく", romaji: "yuubinkyoku", english: "post office" },
      { kanji: "船便", kana: "ふなびん", romaji: "funabin", english: "sea mail" }
    ]
  },

  {
    japanese: "利",
    hiragana: "り",
    romaji: "ri",
    english: "profit, benefit",
    icon: "💹",
    onyomiJa: "リ",
    onyomiRomaji: "ri",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "便利な", kana: "べんりな", romaji: "benri na", english: "convenient" },
      { kanji: "利用する", kana: "りようする", romaji: "riyou suru", english: "to use" },
      { kanji: "利益", kana: "りえき", romaji: "rieki", english: "profit, interest" },
      { kanji: "有利な", kana: "ゆうりな", romaji: "yuuri na", english: "advantageous" }
    ]
  },

  {
    japanese: "不",
    hiragana: "ふ",
    romaji: "fu",
    english: "not, un-",
    icon: "🚫",
    onyomiJa: "フ・ブ",
    onyomiRomaji: "fu・bu",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "不便な", kana: "ふべんな", romaji: "fuben na", english: "inconvenient" },
      { kanji: "不足する", kana: "ふそくする", romaji: "fusoku suru", english: "to run short" },
      { kanji: "不安な", kana: "ふあんな", romaji: "fuan na", english: "anxious" },
      { kanji: "不運な", kana: "ふうんな", romaji: "fuun na", english: "unfortunate" }
    ]
  },

  {
    japanese: "切",
    hiragana: "きる",
    romaji: "kiru",
    english: "cut",
    icon: "✂️",
    onyomiJa: "セツ",
    onyomiRomaji: "setsu",
    kunyomiJa: "きる・きって",
    kunyomiRomaji: "kiru・kitte",
    examples: [
      { kanji: "切る", kana: "きる", romaji: "kiru", english: "to cut" },
      { kanji: "切手", kana: "きって", romaji: "kitte", english: "postage stamp" },
      { kanji: "大切な", kana: "たいせつな", romaji: "taisetsu na", english: "important" },
      { kanji: "親切な", kana: "しんせつな", romaji: "shinsetsu na", english: "kind" }
    ]
  },

  {
    japanese: "元",
    hiragana: "もと",
    romaji: "moto",
    english: "origin",
    icon: "🌱",
    onyomiJa: "ゲン・ガン",
    onyomiRomaji: "gen・gan",
    kunyomiJa: "もと",
    kunyomiRomaji: "moto",
    examples: [
      { kanji: "元気な", kana: "げんきな", romaji: "genki na", english: "healthy, energetic" },
      { kanji: "元日", kana: "がんじつ", romaji: "ganjitsu", english: "New Year's Day" },
      { kanji: "紀元前", kana: "きげんぜん", romaji: "kigenzen", english: "B.C. (Before Christ)" }
    ]
  },

  {
    japanese: "好",
    hiragana: "すき",
    romaji: "suki",
    english: "like",
    icon: "❤️",
    onyomiJa: "コウ",
    onyomiRomaji: "kou",
    kunyomiJa: "すき",
    kunyomiRomaji: "suki",
    examples: [
      { kanji: "好きな", kana: "すきな", romaji: "suki na", english: "favorite" },
      { kanji: "好意", kana: "こうい", romaji: "koui", english: "affection" },
      { kanji: "好物", kana: "こうぶつ", romaji: "koubutsu", english: "favorite food" }
    ]
  },

  {
    japanese: "急",
    hiragana: "いそぐ",
    romaji: "isogu",
    english: "hurry, sudden",
    icon: "🏃",
    onyomiJa: "キュウ",
    onyomiRomaji: "kyuu",
    kunyomiJa: "いそぐ",
    kunyomiRomaji: "isogu",
    examples: [
      { kanji: "急に", kana: "きゅうに", romaji: "kyuu ni", english: "suddenly" },
      { kanji: "特急", kana: "とっきゅう", romaji: "tokkyuu", english: "limited express" },
      { kanji: "急ぐ", kana: "いそぐ", romaji: "isogu", english: "to hurry" },
      { kanji: "急用", kana: "きゅうよう", romaji: "kyuuyou", english: "urgent business" }
    ]
  }
],
  "4": [
  {
    japanese: "低",
    hiragana: "ひくい",
    romaji: "hikui",
    english: "low",
    icon: "📉",
    onyomiJa: "テイ",
    onyomiRomaji: "tei",
    kunyomiJa: "ひくい",
    kunyomiRomaji: "hikui",
    examples: [
      { kanji: "低い", kana: "ひくい", romaji: "hikui", english: "low" },
      { kanji: "低下する", kana: "ていかする", romaji: "teika suru", english: "to fall, decline" },
      { kanji: "低気圧", kana: "ていきあつ", romaji: "teikiatsu", english: "low pressure" }
    ]
  },

  {
    japanese: "広",
    hiragana: "ひろい",
    romaji: "hiroi",
    english: "spacious, wide",
    icon: "🌄",
    onyomiJa: "コウ",
    onyomiRomaji: "kou",
    kunyomiJa: "ひろい",
    kunyomiRomaji: "hiroi",
    examples: [
      { kanji: "広い", kana: "ひろい", romaji: "hiroi", english: "spacious, wide" },
      { kanji: "広場", kana: "ひろば", romaji: "hiroba", english: "plaza" },
      { kanji: "広大な", kana: "こうだいな", romaji: "koudai na", english: "vast" }
    ]
  },

  {
    japanese: "短",
    hiragana: "みじかい",
    romaji: "mijikai",
    english: "short",
    icon: "📏",
    onyomiJa: "タン",
    onyomiRomaji: "tan",
    kunyomiJa: "みじかい",
    kunyomiRomaji: "mijikai",
    examples: [
      { kanji: "短い", kana: "みじかい", romaji: "mijikai", english: "short" },
      { kanji: "短時間", kana: "たんじかん", romaji: "tanjikan", english: "short time" }
    ]
  },

  {
    japanese: "良",
    hiragana: "よい",
    romaji: "yoi",
    english: "good",
    icon: "👍",
    onyomiJa: "リョウ",
    onyomiRomaji: "ryou",
    kunyomiJa: "よい",
    kunyomiRomaji: "yoi",
    examples: [
      { kanji: "良い", kana: "よい", romaji: "yoi", english: "good" },
      { kanji: "良心", kana: "りょうしん", romaji: "ryoushin", english: "conscience" }
    ]
  },

  {
    japanese: "悪",
    hiragana: "わるい",
    romaji: "warui",
    english: "bad",
    icon: "👎",
    onyomiJa: "アク",
    onyomiRomaji: "aku",
    kunyomiJa: "わるい",
    kunyomiRomaji: "warui",
    examples: [
      { kanji: "悪い", kana: "わるい", romaji: "warui", english: "bad" },
      { kanji: "悪人", kana: "あくにん", romaji: "akunin", english: "bad person" }
    ]
  },

  {
    japanese: "正",
    hiragana: "ただしい",
    romaji: "tadashii",
    english: "correct, right",
    icon: "✅",
    onyomiJa: "セイ・ショウ",
    onyomiRomaji: "sei・shou",
    kunyomiJa: "ただしい",
    kunyomiRomaji: "tadashii",
    examples: [
      { kanji: "正しい", kana: "ただしい", romaji: "tadashii", english: "correct" },
      { kanji: "正月", kana: "しょうがつ", romaji: "shougatsu", english: "New Year" },
      { kanji: "正門", kana: "せいもん", romaji: "seimon", english: "main gate" }
    ]
  },

  {
    japanese: "変",
    hiragana: "かわる",
    romaji: "kawaru",
    english: "change, strange",
    icon: "🔄",
    onyomiJa: "ヘン",
    onyomiRomaji: "hen",
    kunyomiJa: "かわる・かえる",
    kunyomiRomaji: "kawaru・kaeru",
    examples: [
      { kanji: "変わる", kana: "かわる", romaji: "kawaru", english: "to change" },
      { kanji: "変な", kana: "へんな", romaji: "hen na", english: "strange" },
      { kanji: "天気が変わる", kana: "てんきがかわる", romaji: "tenki ga kawaru", english: "the weather changes" },
      { kanji: "変化する", kana: "へんかする", romaji: "henka suru", english: "to change" }
    ]
  },

  {
    japanese: "赤",
    hiragana: "あかい",
    romaji: "akai",
    english: "red",
    icon: "🔴",
    onyomiJa: "セキ",
    onyomiRomaji: "seki",
    kunyomiJa: "あかい",
    kunyomiRomaji: "akai",
    examples: [
      { kanji: "赤い", kana: "あかい", romaji: "akai", english: "red" },
      { kanji: "赤ちゃん", kana: "あかちゃん", romaji: "akachan", english: "baby" },
      { kanji: "赤信号", kana: "あかしんごう", romaji: "akashingou", english: "red light" },
      { kanji: "赤道", kana: "せきどう", romaji: "sekidou", english: "equator" }
    ]
  },

  {
    japanese: "青",
    hiragana: "あおい",
    romaji: "aoi",
    english: "blue",
    icon: "🔵",
    onyomiJa: "セイ",
    onyomiRomaji: "sei",
    kunyomiJa: "あおい",
    kunyomiRomaji: "aoi",
    examples: [
      { kanji: "青い", kana: "あおい", romaji: "aoi", english: "blue" },
      { kanji: "青空", kana: "あおぞら", romaji: "aozora", english: "blue sky" },
      { kanji: "青春", kana: "せいしゅん", romaji: "seishun", english: "youth" }
    ]
  },

  {
    japanese: "黒",
    hiragana: "くろい",
    romaji: "kuroi",
    english: "black",
    icon: "⚫",
    onyomiJa: "コク",
    onyomiRomaji: "koku",
    kunyomiJa: "くろい",
    kunyomiRomaji: "kuroi",
    examples: [
      { kanji: "黒い", kana: "くろい", romaji: "kuroi", english: "black" },
      { kanji: "真っ黒", kana: "まっくろ", romaji: "makkuro", english: "pitch black" }
    ]
  }
],
  "5": [
  {
    japanese: "映",
    hiragana: "うつす",
    romaji: "utsusu",
    english: "reflect",
    icon: "🪞",
    onyomiJa: "エイ",
    onyomiRomaji: "ei",
    kunyomiJa: "うつす",
    kunyomiRomaji: "utsusu",
    examples: [
      { kanji: "映す", kana: "うつす", romaji: "utsusu", english: "to reflect" },
      { kanji: "映画", kana: "えいが", romaji: "eiga", english: "movie" },
      { kanji: "映画館", kana: "えいがかん", romaji: "eigakan", english: "movie theater" }
    ]
  },

  {
    japanese: "画",
    hiragana: "が・かく",
    romaji: "ga・kaku",
    english: "picture",
    icon: "🖼️",
    onyomiJa: "ガ・カク",
    onyomiRomaji: "ga・kaku",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "計画", kana: "けいかく", romaji: "keikaku", english: "plan" },
      { kanji: "画家", kana: "がか", romaji: "gaka", english: "painter" },
      { kanji: "日本画", kana: "にほんが", romaji: "nihonga", english: "Japanese painting" }
    ]
  },

  {
    japanese: "音",
    hiragana: "おと",
    romaji: "oto",
    english: "sound",
    icon: "🔊",
    onyomiJa: "オン",
    onyomiRomaji: "on",
    kunyomiJa: "おと",
    kunyomiRomaji: "oto",
    examples: [
      { kanji: "音", kana: "おと", romaji: "oto", english: "sound" },
      { kanji: "発音", kana: "はつおん", romaji: "hatsuon", english: "pronunciation" },
      { kanji: "高音", kana: "こうおん", romaji: "kouon", english: "high note" }
    ]
  },

  {
    japanese: "楽",
    hiragana: "たのしい",
    romaji: "tanoshii",
    english: "enjoyable, easy",
    icon: "🎵",
    onyomiJa: "ガク・ラク",
    onyomiRomaji: "gaku・raku",
    kunyomiJa: "たのしい",
    kunyomiRomaji: "tanoshii",
    examples: [
      { kanji: "楽しい", kana: "たのしい", romaji: "tanoshii", english: "enjoyable" },
      { kanji: "音楽", kana: "おんがく", romaji: "ongaku", english: "music" },
      { kanji: "楽な", kana: "らくな", romaji: "raku na", english: "easy" }
    ]
  },

  {
    japanese: "歌",
    hiragana: "うた",
    romaji: "uta",
    english: "song",
    icon: "🎤",
    onyomiJa: "カ",
    onyomiRomaji: "ka",
    kunyomiJa: "うた・うたう",
    kunyomiRomaji: "uta・utau",
    examples: [
      { kanji: "歌う", kana: "うたう", romaji: "utau", english: "to sing" },
      { kanji: "歌手", kana: "かしゅ", romaji: "kashu", english: "singer" }
    ]
  },

  {
    japanese: "写",
    hiragana: "うつす",
    romaji: "utsusu",
    english: "copy",
    icon: "📄",
    onyomiJa: "シャ",
    onyomiRomaji: "sha",
    kunyomiJa: "うつす",
    kunyomiRomaji: "utsusu",
    examples: [
      { kanji: "写真", kana: "しゃしん", romaji: "shashin", english: "photograph" },
      { kanji: "写す", kana: "うつす", romaji: "utsusu", english: "to copy" }
    ]
  },

  {
    japanese: "真",
    hiragana: "ま",
    romaji: "ma",
    english: "truth",
    icon: "💎",
    onyomiJa: "シン",
    onyomiRomaji: "shin",
    kunyomiJa: "ま",
    kunyomiRomaji: "ma",
    examples: [
      { kanji: "真ん中", kana: "まんなか", romaji: "mannaka", english: "middle" },
      { kanji: "真っ白", kana: "まっしろ", romaji: "masshiro", english: "pure white" },
      { kanji: "真実", kana: "しんじつ", romaji: "shinjitsu", english: "truth" }
    ]
  },

  {
    japanese: "旅",
    hiragana: "たび",
    romaji: "tabi",
    english: "trip",
    icon: "🧳",
    onyomiJa: "リョ",
    onyomiRomaji: "ryo",
    kunyomiJa: "たび",
    kunyomiRomaji: "tabi",
    examples: [
      { kanji: "旅行する", kana: "りょこうする", romaji: "ryokou suru", english: "to take a trip" },
      { kanji: "旅館", kana: "りょかん", romaji: "ryokan", english: "Japanese-style hotel" },
      { kanji: "旅", kana: "たび", romaji: "tabi", english: "trip" }
    ]
  },

  {
    japanese: "世",
    hiragana: "よ",
    romaji: "yo",
    english: "world, generation",
    icon: "🌍",
    onyomiJa: "セ・セイ",
    onyomiRomaji: "se・sei",
    kunyomiJa: "よ",
    kunyomiRomaji: "yo",
    examples: [
      { kanji: "世話をする", kana: "せわをする", romaji: "sewa o suru", english: "to take care of" },
      { kanji: "世の中", kana: "よのなか", romaji: "yononaka", english: "world, society" },
      { kanji: "21世紀", kana: "にじゅういっせいき", romaji: "nijuuisseiki", english: "21st century" }
    ]
  },

  {
    japanese: "界",
    hiragana: "かい",
    romaji: "kai",
    english: "boundary",
    icon: "🌐",
    onyomiJa: "カイ",
    onyomiRomaji: "kai",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "世界", kana: "せかい", romaji: "sekai", english: "world" },
      { kanji: "政界", kana: "せいかい", romaji: "seikai", english: "political world" }
    ]
  }
],
  "6": [
  {
    japanese: "仕",
    hiragana: "つかえる",
    romaji: "tsukaeru",
    english: "serve",
    icon: "🙇",
    onyomiJa: "シ",
    onyomiRomaji: "shi",
    kunyomiJa: "つかえる",
    kunyomiRomaji: "tsukaeru",
    examples: [
      { kanji: "仕事", kana: "しごと", romaji: "shigoto", english: "job" },
      { kanji: "仕方がない", kana: "しかたがない", romaji: "shikata ga nai", english: "there is no choice" }
    ]
  },

  {
    japanese: "事",
    hiragana: "こと",
    romaji: "koto",
    english: "matter",
    icon: "📋",
    onyomiJa: "ジ",
    onyomiRomaji: "ji",
    kunyomiJa: "こと",
    kunyomiRomaji: "koto",
    examples: [
      { kanji: "火事", kana: "かじ", romaji: "kaji", english: "fire" },
      { kanji: "用事", kana: "ようじ", romaji: "youji", english: "business, errand" },
      { kanji: "大事な", kana: "だいじな", romaji: "daiji na", english: "important" },
      { kanji: "事", kana: "こと", romaji: "koto", english: "matter" }
    ]
  },

  {
    japanese: "銀",
    hiragana: "ぎん",
    romaji: "gin",
    english: "silver",
    icon: "🥈",
    onyomiJa: "ギン",
    onyomiRomaji: "gin",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "銀行", kana: "ぎんこう", romaji: "ginkou", english: "bank" },
      { kanji: "銀", kana: "ぎん", romaji: "gin", english: "silver" },
      { kanji: "銀座", kana: "ぎんざ", romaji: "ginza", english: "Ginza" }
    ]
  },

  {
    japanese: "員",
    hiragana: "いん",
    romaji: "in",
    english: "member",
    icon: "👥",
    onyomiJa: "イン",
    onyomiRomaji: "in",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "会社員", kana: "かいしゃいん", romaji: "kaishain", english: "company employee" },
      { kanji: "銀行員", kana: "ぎんこういん", romaji: "ginkouin", english: "bank clerk" },
      { kanji: "店員", kana: "てんいん", romaji: "tenin", english: "store clerk" },
      { kanji: "会員", kana: "かいいん", romaji: "kaiin", english: "membership member" }
    ]
  },

  {
    japanese: "医",
    hiragana: "い",
    romaji: "i",
    english: "medicine",
    icon: "⚕️",
    onyomiJa: "イ",
    onyomiRomaji: "i",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "医者", kana: "いしゃ", romaji: "isha", english: "doctor" },
      { kanji: "医学", kana: "いがく", romaji: "igaku", english: "medical science" },
      { kanji: "医院", kana: "いいん", romaji: "iin", english: "doctor's office" }
    ]
  },

  {
    japanese: "者",
    hiragana: "もの",
    romaji: "mono",
    english: "person",
    icon: "🧑",
    onyomiJa: "シャ",
    onyomiRomaji: "sha",
    kunyomiJa: "もの",
    kunyomiRomaji: "mono",
    examples: [
      { kanji: "歯医者", kana: "はいしゃ", romaji: "haisha", english: "dentist" },
      { kanji: "学者", kana: "がくしゃ", romaji: "gakusha", english: "scholar" },
      { kanji: "作者", kana: "さくしゃ", romaji: "sakusha", english: "author" }
    ]
  },

  {
    japanese: "働",
    hiragana: "はたらく",
    romaji: "hataraku",
    english: "work",
    icon: "💼",
    onyomiJa: "ドウ",
    onyomiRomaji: "dou",
    kunyomiJa: "はたらく",
    kunyomiRomaji: "hataraku",
    examples: [
      { kanji: "働く", kana: "はたらく", romaji: "hataraku", english: "to work" },
      { kanji: "労働者", kana: "ろうどうしゃ", romaji: "roudousha", english: "worker, laborer" }
    ]
  },

  {
    japanese: "屋",
    hiragana: "や",
    romaji: "ya",
    english: "roof, shop",
    icon: "🏠",
    onyomiJa: "オク",
    onyomiRomaji: "oku",
    kunyomiJa: "や",
    kunyomiRomaji: "ya",
    examples: [
      { kanji: "本屋", kana: "ほんや", romaji: "honya", english: "bookstore" },
      { kanji: "屋上", kana: "おくじょう", romaji: "okujou", english: "rooftop" },
      { kanji: "八百屋", kana: "やおや", romaji: "yaoya", english: "greengrocer" },
      { kanji: "部屋", kana: "へや", romaji: "heya", english: "room" }
    ]
  },

  {
    japanese: "産",
    hiragana: "うむ",
    romaji: "umu",
    english: "produce, give birth",
    icon: "🏭",
    onyomiJa: "サン",
    onyomiRomaji: "san",
    kunyomiJa: "うむ",
    kunyomiRomaji: "umu",
    examples: [
      { kanji: "産む", kana: "うむ", romaji: "umu", english: "to give birth" },
      { kanji: "生産する", kana: "せいさんする", romaji: "seisan suru", english: "to produce" },
      { kanji: "財産", kana: "ざいさん", romaji: "zaisan", english: "fortune, property" }
    ]
  },

  {
    japanese: "業",
    hiragana: "ぎょう",
    romaji: "gyou",
    english: "deed, business, industry",
    icon: "🏢",
    onyomiJa: "ギョウ",
    onyomiRomaji: "gyou",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "産業", kana: "さんぎょう", romaji: "sangyou", english: "industry" },
      { kanji: "工業", kana: "こうぎょう", romaji: "kougyou", english: "manufacturing industry" },
      { kanji: "授業", kana: "じゅぎょう", romaji: "jugyou", english: "class, lesson" },
      { kanji: "本日休業", kana: "ほんじつきゅうぎょう", romaji: "honjitsu kyuugyou", english: "closed today" }
    ]
  }
],
  "7":[
  {
    japanese: "林",
    hiragana: "はやし",
    romaji: "hayashi",
    english: "woods, grove",
    icon: "🌳",
    onyomiJa: "リン",
    onyomiRomaji: "rin",
    kunyomiJa: "はやし",
    kunyomiRomaji: "hayashi",
    examples: [
      { kanji: "林", kana: "はやし", romaji: "hayashi", english: "woods, grove" },
      { kanji: "小林さん", kana: "こばやしさん", romaji: "Kobayashi-san", english: "Mr./Ms. Kobayashi" },
      { kanji: "林道", kana: "りんどう", romaji: "rindou", english: "forest road" }
    ]
  },

  {
    japanese: "森",
    hiragana: "もり",
    romaji: "mori",
    english: "forest",
    icon: "🌲",
    onyomiJa: "シン",
    onyomiRomaji: "shin",
    kunyomiJa: "もり",
    kunyomiRomaji: "mori",
    examples: [
      { kanji: "森", kana: "もり", romaji: "mori", english: "forest" },
      { kanji: "森さん", kana: "もりさん", romaji: "Mori-san", english: "Mr./Ms. Mori" },
      { kanji: "森林", kana: "しんりん", romaji: "shinrin", english: "forest" }
    ]
  },

  {
    japanese: "地",
    hiragana: "じめん",
    romaji: "jimen",
    english: "ground",
    icon: "🌍",
    onyomiJa: "チ・ジ",
    onyomiRomaji: "chi・ji",
    kunyomiJa: "じめん",
    kunyomiRomaji: "jimen",
    examples: [
      { kanji: "地図", kana: "ちず", romaji: "chizu", english: "map" },
      { kanji: "地下鉄", kana: "ちかてつ", romaji: "chikatetsu", english: "subway" },
      { kanji: "土地", kana: "とち", romaji: "tochi", english: "land" },
      { kanji: "地震", kana: "じしん", romaji: "jishin", english: "earthquake" }
    ]
  },

  {
    japanese: "池",
    hiragana: "いけ",
    romaji: "ike",
    english: "pond",
    icon: "🏞️",
    onyomiJa: "チ",
    onyomiRomaji: "chi",
    kunyomiJa: "いけ",
    kunyomiRomaji: "ike",
    examples: [
      { kanji: "池", kana: "いけ", romaji: "ike", english: "pond" },
      { kanji: "電池", kana: "でんち", romaji: "denchi", english: "battery" }
    ]
  },

  {
    japanese: "海",
    hiragana: "うみ",
    romaji: "umi",
    english: "sea",
    icon: "🌊",
    onyomiJa: "カイ",
    onyomiRomaji: "kai",
    kunyomiJa: "うみ",
    kunyomiRomaji: "umi",
    examples: [
      { kanji: "海", kana: "うみ", romaji: "umi", english: "sea" },
      { kanji: "海外", kana: "かいがい", romaji: "kaigai", english: "overseas" },
      { kanji: "北海道", kana: "ほっかいどう", romaji: "Hokkaidou", english: "Hokkaido" }
    ]
  },

  {
    japanese: "洋",
    hiragana: "よう",
    romaji: "you",
    english: "ocean",
    icon: "🌊",
    onyomiJa: "ヨウ",
    onyomiRomaji: "you",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "西洋", kana: "せいよう", romaji: "seiyou", english: "the West" },
      { kanji: "東洋", kana: "とうよう", romaji: "touyou", english: "the East" },
      { kanji: "洋服", kana: "ようふく", romaji: "youfuku", english: "Western clothes" },
      { kanji: "大西洋", kana: "たいせいよう", romaji: "taiseiyou", english: "Atlantic Ocean" }
    ]
  },

  {
    japanese: "雪",
    hiragana: "ゆき",
    romaji: "yuki",
    english: "snow",
    icon: "❄️",
    onyomiJa: "セツ",
    onyomiRomaji: "setsu",
    kunyomiJa: "ゆき",
    kunyomiRomaji: "yuki",
    examples: [
      { kanji: "雪", kana: "ゆき", romaji: "yuki", english: "snow" },
      { kanji: "大雪", kana: "おおゆき", romaji: "ooyuki", english: "heavy snow" },
      { kanji: "新雪", kana: "しんせつ", romaji: "shinsetsu", english: "fresh snow" }
    ]
  },

  {
    japanese: "光",
    hiragana: "ひかり",
    romaji: "hikari",
    english: "light",
    icon: "💡",
    onyomiJa: "コウ",
    onyomiRomaji: "kou",
    kunyomiJa: "ひかり・ひかる",
    kunyomiRomaji: "hikari・hikaru",
    examples: [
      { kanji: "光", kana: "ひかり", romaji: "hikari", english: "light" },
      { kanji: "光る", kana: "ひかる", romaji: "hikaru", english: "to shine" },
      { kanji: "日光", kana: "にっこう", romaji: "nikkou", english: "sunlight" },
      { kanji: "観光", kana: "かんこう", romaji: "kankou", english: "sightseeing" }
    ]
  },

  {
    japanese: "台",
    hiragana: "だい",
    romaji: "dai",
    english: "table, stand, platform",
    icon: "🪑",
    onyomiJa: "ダイ・タイ",
    onyomiRomaji: "dai・tai",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "台所", kana: "だいどころ", romaji: "daidokoro", english: "kitchen" },
      { kanji: "〜台", kana: "〜だい", romaji: "~dai", english: "counter for machines and vehicles" },
      { kanji: "土台", kana: "どだい", romaji: "dodai", english: "foundation" }
    ]
  },

  {
    japanese: "風",
    hiragana: "かぜ",
    romaji: "kaze",
    english: "wind",
    icon: "🌬️",
    onyomiJa: "フウ",
    onyomiRomaji: "fuu",
    kunyomiJa: "かぜ",
    kunyomiRomaji: "kaze",
    examples: [
      { kanji: "風", kana: "かぜ", romaji: "kaze", english: "wind" },
      { kanji: "台風", kana: "たいふう", romaji: "taifuu", english: "typhoon" },
      { kanji: "洋風", kana: "ようふう", romaji: "youfuu", english: "Western style" },
      { kanji: "風景", kana: "ふうけい", romaji: "fuukei", english: "scenery" }
    ]
  }
],
  "8": [
  {
    japanese: "季",
    hiragana: "きせつ",
    romaji: "kisetsu",
    english: "season",
    icon: "🍂",
    onyomiJa: "キ",
    onyomiRomaji: "ki",
    kunyomiJa: "きせつ",
    kunyomiRomaji: "kisetsu",
    examples: [
      { kanji: "四季", kana: "しき", romaji: "shiki", english: "four seasons" }
    ]
  },

  {
    japanese: "節",
    hiragana: "ふし",
    romaji: "fushi",
    english: "joint, section",
    icon: "🎋",
    onyomiJa: "セツ",
    onyomiRomaji: "setsu",
    kunyomiJa: "ふし",
    kunyomiRomaji: "fushi",
    examples: [
      { kanji: "季節", kana: "きせつ", romaji: "kisetsu", english: "season" },
      { kanji: "節分", kana: "せつぶん", romaji: "setsubun", english: "traditional end of winter festival" }
    ]
  },

  {
    japanese: "春",
    hiragana: "はる",
    romaji: "haru",
    english: "spring",
    icon: "🌸",
    onyomiJa: "シュン",
    onyomiRomaji: "shun",
    kunyomiJa: "はる",
    kunyomiRomaji: "haru",
    examples: [
      { kanji: "春", kana: "はる", romaji: "haru", english: "spring" },
      { kanji: "青春", kana: "せいしゅん", romaji: "seishun", english: "youth" }
    ]
  },

  {
    japanese: "夏",
    hiragana: "なつ",
    romaji: "natsu",
    english: "summer",
    icon: "🌞",
    onyomiJa: "カ",
    onyomiRomaji: "ka",
    kunyomiJa: "なつ",
    kunyomiRomaji: "natsu",
    examples: [
      { kanji: "夏", kana: "なつ", romaji: "natsu", english: "summer" },
      { kanji: "夏休み", kana: "なつやすみ", romaji: "natsuyasumi", english: "summer vacation" },
      { kanji: "夏祭り", kana: "なつまつり", romaji: "natsumatsuri", english: "summer festival" },
      { kanji: "夏服", kana: "なつふく", romaji: "natsufuku", english: "summer clothes" }
    ]
  },

  {
    japanese: "秋",
    hiragana: "あき",
    romaji: "aki",
    english: "autumn",
    icon: "🍁",
    onyomiJa: "シュウ",
    onyomiRomaji: "shuu",
    kunyomiJa: "あき",
    kunyomiRomaji: "aki",
    examples: [
      { kanji: "秋", kana: "あき", romaji: "aki", english: "autumn" },
      { kanji: "秋田県", kana: "あきたけん", romaji: "Akita-ken", english: "Akita Prefecture" },
      { kanji: "秋分の日", kana: "しゅうぶんのひ", romaji: "shuubun no hi", english: "Autumnal Equinox Day" }
    ]
  },

  {
    japanese: "冬",
    hiragana: "ふゆ",
    romaji: "fuyu",
    english: "winter",
    icon: "❄️",
    onyomiJa: "トウ",
    onyomiRomaji: "tou",
    kunyomiJa: "ふゆ",
    kunyomiRomaji: "fuyu",
    examples: [
      { kanji: "冬", kana: "ふゆ", romaji: "fuyu", english: "winter" },
      { kanji: "冬休み", kana: "ふゆやすみ", romaji: "fuyuyasumi", english: "winter vacation" },
      { kanji: "春夏秋冬", kana: "しゅんかしゅうとう", romaji: "shunkashuutou", english: "the four seasons" }
    ]
  },

  {
    japanese: "暑",
    hiragana: "あつい",
    romaji: "atsui",
    english: "hot",
    icon: "🥵",
    onyomiJa: "ショ",
    onyomiRomaji: "sho",
    kunyomiJa: "あつい",
    kunyomiRomaji: "atsui",
    examples: [
      { kanji: "暑い", kana: "あつい", romaji: "atsui", english: "hot" },
      { kanji: "残暑", kana: "ざんしょ", romaji: "zansho", english: "late-summer heat" }
    ]
  },

  {
    japanese: "寒",
    hiragana: "さむい",
    romaji: "samui",
    english: "cold",
    icon: "🥶",
    onyomiJa: "カン",
    onyomiRomaji: "kan",
    kunyomiJa: "さむい",
    kunyomiRomaji: "samui",
    examples: [
      { kanji: "寒い", kana: "さむい", romaji: "samui", english: "cold" },
      { kanji: "寒波", kana: "かんぱ", romaji: "kanpa", english: "cold wave" }
    ]
  },

  {
    japanese: "暖",
    hiragana: "あたたかい",
    romaji: "atatakai",
    english: "warm",
    icon: "🔥",
    onyomiJa: "ダン",
    onyomiRomaji: "dan",
    kunyomiJa: "あたたかい",
    kunyomiRomaji: "atatakai",
    examples: [
      { kanji: "暖かい", kana: "あたたかい", romaji: "atatakai", english: "warm" },
      { kanji: "暖冬", kana: "だんとう", romaji: "dantou", english: "warm winter" },
      { kanji: "暖房", kana: "だんぼう", romaji: "danbou", english: "heating" },
      { kanji: "温暖化", kana: "おんだんか", romaji: "ondanka", english: "global warming" }
    ]
  },

  {
    japanese: "涼",
    hiragana: "すずしい",
    romaji: "suzushii",
    english: "cool",
    icon: "🍃",
    onyomiJa: "リョウ",
    onyomiRomaji: "ryou",
    kunyomiJa: "すずしい",
    kunyomiRomaji: "suzushii",
    examples: [
      { kanji: "涼しい", kana: "すずしい", romaji: "suzushii", english: "cool" },
      { kanji: "涼風", kana: "りょうふう", romaji: "ryoufuu", english: "cool breeze" }
    ]
  }
],
  "9": [
  {
    japanese: "体",
    hiragana: "からだ",
    romaji: "karada",
    english: "body",
    icon: "🧍",
    onyomiJa: "タイ",
    onyomiRomaji: "tai",
    kunyomiJa: "からだ",
    kunyomiRomaji: "karada",
    examples: [
      { kanji: "体", kana: "からだ", romaji: "karada", english: "body" },
      { kanji: "体力", kana: "たいりょく", romaji: "tairyoku", english: "physical strength" },
      { kanji: "体重", kana: "たいじゅう", romaji: "taijuu", english: "body weight" }
    ]
  },

  {
    japanese: "頭",
    hiragana: "あたま",
    romaji: "atama",
    english: "head",
    icon: "🧠",
    onyomiJa: "ズ",
    onyomiRomaji: "zu",
    kunyomiJa: "あたま",
    kunyomiRomaji: "atama",
    examples: [
      { kanji: "頭", kana: "あたま", romaji: "atama", english: "head" },
      { kanji: "頭がいい", kana: "あたまがいい", romaji: "atama ga ii", english: "smart" },
      { kanji: "頭痛", kana: "ずつう", romaji: "zutsuu", english: "headache" }
    ]
  },

  {
    japanese: "顔",
    hiragana: "かお",
    romaji: "kao",
    english: "face",
    icon: "😊",
    onyomiJa: null,
    onyomiRomaji: null,
    kunyomiJa: "かお",
    kunyomiRomaji: "kao",
    examples: [
      { kanji: "顔", kana: "かお", romaji: "kao", english: "face" },
      { kanji: "顔色", kana: "かおいろ", romaji: "kaoiro", english: "complexion" }
    ]
  },

  {
    japanese: "首",
    hiragana: "くび",
    romaji: "kubi",
    english: "neck",
    icon: "🦒",
    onyomiJa: "シュ",
    onyomiRomaji: "shu",
    kunyomiJa: "くび",
    kunyomiRomaji: "kubi",
    examples: [
      { kanji: "首", kana: "くび", romaji: "kubi", english: "neck" },
      { kanji: "首都", kana: "しゅと", romaji: "shuto", english: "capital city" },
      { kanji: "手首", kana: "てくび", romaji: "tekubi", english: "wrist" },
      { kanji: "首相", kana: "しゅしょう", romaji: "shushou", english: "prime minister" }
    ]
  },

  {
    japanese: "心",
    hiragana: "こころ",
    romaji: "kokoro",
    english: "heart, mind",
    icon: "❤️",
    onyomiJa: "シン",
    onyomiRomaji: "shin",
    kunyomiJa: "こころ",
    kunyomiRomaji: "kokoro",
    examples: [
      { kanji: "安心する", kana: "あんしんする", romaji: "anshin suru", english: "to be relieved" },
      { kanji: "心配する", kana: "しんぱいする", romaji: "shinpai suru", english: "to worry" },
      { kanji: "中心", kana: "ちゅうしん", romaji: "chuushin", english: "center" }
    ]
  },

  {
    japanese: "声",
    hiragana: "こえ",
    romaji: "koe",
    english: "voice",
    icon: "🗣️",
    onyomiJa: "セイ",
    onyomiRomaji: "sei",
    kunyomiJa: "こえ",
    kunyomiRomaji: "koe",
    examples: [
      { kanji: "声", kana: "こえ", romaji: "koe", english: "voice" },
      { kanji: "大声", kana: "おおごえ", romaji: "oogoe", english: "loud voice" }
    ]
  },

  {
    japanese: "病",
    hiragana: "やまい",
    romaji: "yamai",
    english: "illness, disease",
    icon: "🤒",
    onyomiJa: "ビョウ",
    onyomiRomaji: "byou",
    kunyomiJa: "やまい",
    kunyomiRomaji: "yamai",
    examples: [
      { kanji: "病気", kana: "びょうき", romaji: "byouki", english: "illness" },
      { kanji: "病院", kana: "びょういん", romaji: "byouin", english: "hospital" },
      { kanji: "病人", kana: "びょうにん", romaji: "byounin", english: "sick person" },
      { kanji: "急病", kana: "きゅうびょう", romaji: "kyuubyou", english: "sudden illness" }
    ]
  },

  {
    japanese: "薬",
    hiragana: "くすり",
    romaji: "kusuri",
    english: "medicine",
    icon: "💊",
    onyomiJa: "ヤク・ヤー",
    onyomiRomaji: "yaku・yaa",
    kunyomiJa: "くすり",
    kunyomiRomaji: "kusuri",
    examples: [
      { kanji: "薬", kana: "くすり", romaji: "kusuri", english: "medicine" },
      { kanji: "目薬", kana: "めぐすり", romaji: "megusuri", english: "eye drops" },
      { kanji: "薬品", kana: "やくひん", romaji: "yakuhin", english: "medicine, chemical" }
    ]
  },

  {
    japanese: "科",
    hiragana: "わけたもの",
    romaji: "waketamono",
    english: "category, department",
    icon: "📚",
    onyomiJa: "カ",
    onyomiRomaji: "ka",
    kunyomiJa: "わけたもの",
    kunyomiRomaji: "waketamono",
    examples: [
      { kanji: "科学", kana: "かがく", romaji: "kagaku", english: "science" },
      { kanji: "教科書", kana: "きょうかしょ", romaji: "kyoukasho", english: "textbook" },
      { kanji: "外科", kana: "げか", romaji: "geka", english: "surgery" }
    ]
  },

  {
    japanese: "内",
    hiragana: "うち",
    romaji: "uchi",
    english: "inside",
    icon: "🏠",
    onyomiJa: "ナイ",
    onyomiRomaji: "nai",
    kunyomiJa: "うち",
    kunyomiRomaji: "uchi",
    examples: [
      { kanji: "内側", kana: "うちがわ", romaji: "uchigawa", english: "inside" },
      { kanji: "内科", kana: "ないか", romaji: "naika", english: "internal medicine" },
      { kanji: "車内", kana: "しゃない", romaji: "shanai", english: "inside a car" },
      { kanji: "案内する", kana: "あんないする", romaji: "annai suru", english: "to guide" }
    ]
  }
],
  "10": [
  {
    japanese: "朝",
    hiragana: "あさ",
    romaji: "asa",
    english: "morning",
    icon: "🌅",
    onyomiJa: "チョウ",
    onyomiRomaji: "chou",
    kunyomiJa: "あさ",
    kunyomiRomaji: "asa",
    examples: [
      { kanji: "今朝", kana: "けさ", romaji: "kesa", english: "this morning" },
      { kanji: "朝日", kana: "あさひ", romaji: "asahi", english: "morning sun" },
      { kanji: "朝食", kana: "ちょうしょく", romaji: "choushoku", english: "breakfast" }
    ]
  },

  {
    japanese: "昼",
    hiragana: "ひる",
    romaji: "hiru",
    english: "noon, daytime",
    icon: "☀️",
    onyomiJa: "チュウ",
    onyomiRomaji: "chuu",
    kunyomiJa: "ひる",
    kunyomiRomaji: "hiru",
    examples: [
      { kanji: "昼", kana: "ひる", romaji: "hiru", english: "noon" },
      { kanji: "昼休み", kana: "ひるやすみ", romaji: "hiruyasumi", english: "lunch break" },
      { kanji: "昼ご飯", kana: "ひるごはん", romaji: "hirugohan", english: "lunch" },
      { kanji: "昼食", kana: "ちゅうしょく", romaji: "chuushoku", english: "lunch" }
    ]
  },

  {
    japanese: "夜",
    hiragana: "よる",
    romaji: "yoru",
    english: "night",
    icon: "🌙",
    onyomiJa: "ヤ",
    onyomiRomaji: "ya",
    kunyomiJa: "よる",
    kunyomiRomaji: "yoru",
    examples: [
      { kanji: "今夜", kana: "こんや", romaji: "konya", english: "tonight" },
      { kanji: "夜店", kana: "よみせ", romaji: "yomise", english: "night stall" },
      { kanji: "夜食", kana: "やしょく", romaji: "yashoku", english: "bedtime snack" }
    ]
  },

  {
    japanese: "夕",
    hiragana: "ゆう",
    romaji: "yuu",
    english: "evening",
    icon: "🌇",
    onyomiJa: null,
    onyomiRomaji: null,
    kunyomiJa: "ゆう",
    kunyomiRomaji: "yuu",
    examples: [
      { kanji: "夕日", kana: "ゆうひ", romaji: "yuuhi", english: "sunset" },
      { kanji: "夕食", kana: "ゆうしょく", romaji: "yuushoku", english: "dinner" },
      { kanji: "七夕", kana: "たなばた", romaji: "Tanabata", english: "Star Festival" }
    ]
  },

  {
    japanese: "方",
    hiragana: "かた",
    romaji: "kata",
    english: "direction, way",
    icon: "🧭",
    onyomiJa: "ホウ",
    onyomiRomaji: "hou",
    kunyomiJa: "かた・がた",
    kunyomiRomaji: "kata・gata",
    examples: [
      { kanji: "読み方", kana: "よみかた", romaji: "yomikata", english: "way of reading" },
      { kanji: "夕方", kana: "ゆうがた", romaji: "yuugata", english: "evening" },
      { kanji: "あの方", kana: "あのかた", romaji: "ano kata", english: "that person (polite)" },
      { kanji: "方法", kana: "ほうほう", romaji: "houhou", english: "method" }
    ]
  },

  {
    japanese: "晩",
    hiragana: "よる",
    romaji: "yoru",
    english: "night, evening",
    icon: "🌃",
    onyomiJa: "バン",
    onyomiRomaji: "ban",
    kunyomiJa: "よる",
    kunyomiRomaji: "yoru",
    examples: [
      { kanji: "今晩", kana: "こんばん", romaji: "konban", english: "tonight" },
      { kanji: "毎晩", kana: "まいばん", romaji: "maiban", english: "every night" },
      { kanji: "晩ご飯", kana: "ばんごはん", romaji: "bangohan", english: "dinner" }
    ]
  },

  {
    japanese: "計",
    hiragana: "はかる",
    romaji: "hakaru",
    english: "measure",
    icon: "📏",
    onyomiJa: "ケイ",
    onyomiRomaji: "kei",
    kunyomiJa: "はかる",
    kunyomiRomaji: "hakaru",
    examples: [
      { kanji: "時計", kana: "とけい", romaji: "tokei", english: "watch, clock" },
      { kanji: "計画", kana: "けいかく", romaji: "keikaku", english: "plan" },
      { kanji: "計る", kana: "はかる", romaji: "hakaru", english: "to measure" },
      { kanji: "合計", kana: "ごうけい", romaji: "goukei", english: "total" }
    ]
  },

  {
    japanese: "曜",
    hiragana: "よう",
    romaji: "you",
    english: "day of the week",
    icon: "📅",
    onyomiJa: "ヨウ",
    onyomiRomaji: "you",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "日曜日", kana: "にちようび", romaji: "nichiyoubi", english: "Sunday" },
      { kanji: "水曜日", kana: "すいようび", romaji: "suiyoubi", english: "Wednesday" },
      { kanji: "何曜日", kana: "なんようび", romaji: "nanyoubi", english: "what day of the week" }
    ]
  },

  {
    japanese: "以",
    hiragana: "い",
    romaji: "i",
    english: "starting from, by means of",
    icon: "➡️",
    onyomiJa: "イ",
    onyomiRomaji: "i",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "以上", kana: "いじょう", romaji: "ijou", english: "more than" },
      { kanji: "以下", kana: "いか", romaji: "ika", english: "less than" },
      { kanji: "以外", kana: "いがい", romaji: "igai", english: "except" },
      { kanji: "以前", kana: "いぜん", romaji: "izen", english: "previously" }
    ]
  },

  {
    japanese: "度",
    hiragana: "たび",
    romaji: "tabi",
    english: "degree, time, frequency",
    icon: "🌡️",
    onyomiJa: "ド",
    onyomiRomaji: "do",
    kunyomiJa: "たび",
    kunyomiRomaji: "tabi",
    examples: [
      { kanji: "一度", kana: "いちど", romaji: "ichido", english: "once" },
      { kanji: "今度", kana: "こんど", romaji: "kondo", english: "next time / this time" },
      { kanji: "25度", kana: "にじゅうごど", romaji: "nijuu go do", english: "25 degrees" },
      { kanji: "温度", kana: "おんど", romaji: "ondo", english: "temperature" }
    ]
  }
],
"11":[
  {
    japanese: "止",
    hiragana: "とまる",
    romaji: "tomaru",
    english: "stop",
    icon: "🛑",
    onyomiJa: "シ",
    onyomiRomaji: "shi",
    kunyomiJa: "とまる",
    kunyomiRomaji: "tomaru",
    examples: [
      { kanji: "止まる", kana: "とまる", romaji: "tomaru", english: "to stop" },
      { kanji: "中止する", kana: "ちゅうしする", romaji: "chuushi suru", english: "to cancel" },
      { kanji: "一時停止", kana: "いちじていし", romaji: "ichijiteishi", english: "stop sign / temporary stop" }
    ]
  },

  {
    japanese: "歩",
    hiragana: "あるく",
    romaji: "aruku",
    english: "walk",
    icon: "🚶",
    onyomiJa: "ホ・ブ",
    onyomiRomaji: "ho・bu",
    kunyomiJa: "あるく",
    kunyomiRomaji: "aruku",
    examples: [
      { kanji: "歩く", kana: "あるく", romaji: "aruku", english: "to walk" },
      { kanji: "散歩する", kana: "さんぽする", romaji: "sanpo suru", english: "to take a walk" },
      { kanji: "進歩する", kana: "しんぽする", romaji: "shinpo suru", english: "to make progress" },
      { kanji: "横断歩道", kana: "おうだんほどう", romaji: "oudan hodou", english: "crosswalk" }
    ]
  },

  {
    japanese: "走",
    hiragana: "はしる",
    romaji: "hashiru",
    english: "run",
    icon: "🏃",
    onyomiJa: "ソウ",
    onyomiRomaji: "sou",
    kunyomiJa: "はしる",
    kunyomiRomaji: "hashiru",
    examples: [
      { kanji: "走る", kana: "はしる", romaji: "hashiru", english: "to run" },
      { kanji: "力走する", kana: "りきそうする", romaji: "rikisou suru", english: "to run as fast as possible" }
    ]
  },

  {
    japanese: "起",
    hiragana: "おきる",
    romaji: "okiru",
    english: "get up, rise",
    icon: "🛏️",
    onyomiJa: "キ",
    onyomiRomaji: "ki",
    kunyomiJa: "おきる・おこす",
    kunyomiRomaji: "okiru・okosu",
    examples: [
      { kanji: "起きる", kana: "おきる", romaji: "okiru", english: "to get up" },
      { kanji: "早起き", kana: "はやおき", romaji: "hayaoki", english: "early riser" },
      { kanji: "起業家", kana: "きぎょうか", romaji: "kigyouka", english: "entrepreneur" }
    ]
  },

  {
    japanese: "持",
    hiragana: "もつ",
    romaji: "motsu",
    english: "hold, have",
    icon: "✋",
    onyomiJa: "ジ",
    onyomiRomaji: "ji",
    kunyomiJa: "もつ",
    kunyomiRomaji: "motsu",
    examples: [
      { kanji: "持つ", kana: "もつ", romaji: "motsu", english: "to hold" },
      { kanji: "気持ち", kana: "きもち", romaji: "kimochi", english: "feeling" },
      { kanji: "持ち物", kana: "もちもの", romaji: "mochimono", english: "belongings" },
      { kanji: "支持する", kana: "しじする", romaji: "shiji suru", english: "to support" }
    ]
  },

  {
    japanese: "待",
    hiragana: "まつ",
    romaji: "matsu",
    english: "wait",
    icon: "⏳",
    onyomiJa: "タイ",
    onyomiRomaji: "tai",
    kunyomiJa: "まつ",
    kunyomiRomaji: "matsu",
    examples: [
      { kanji: "待つ", kana: "まつ", romaji: "matsu", english: "to wait" },
      { kanji: "待ち合わせ", kana: "まちあわせ", romaji: "machiawase", english: "meeting / rendezvous" },
      { kanji: "招待する", kana: "しょうたいする", romaji: "shoutai suru", english: "to invite" },
      { kanji: "期待する", kana: "きたいする", romaji: "kitai suru", english: "to expect" }
    ]
  },

  {
    japanese: "借",
    hiragana: "かりる",
    romaji: "kariru",
    english: "borrow",
    icon: "📚",
    onyomiJa: "シャク・シャー",
    onyomiRomaji: "shaku・shaa",
    kunyomiJa: "かりる",
    kunyomiRomaji: "kariru",
    examples: [
      { kanji: "借りる", kana: "かりる", romaji: "kariru", english: "to borrow" },
      { kanji: "借金", kana: "しゃっきん", romaji: "shakkin", english: "debt" }
    ]
  },

  {
    japanese: "貸",
    hiragana: "かす",
    romaji: "kasu",
    english: "lend",
    icon: "🤝",
    onyomiJa: "タイ",
    onyomiRomaji: "tai",
    kunyomiJa: "かす",
    kunyomiRomaji: "kasu",
    examples: [
      { kanji: "貸す", kana: "かす", romaji: "kasu", english: "to lend" },
      { kanji: "貸家", kana: "かしや", romaji: "kashiya", english: "house for rent" },
      { kanji: "貸しマンション", kana: "かしマンション", romaji: "kashi manshon", english: "rented apartment" }
    ]
  },

  {
    japanese: "始",
    hiragana: "はじまる",
    romaji: "hajimaru",
    english: "begin",
    icon: "▶️",
    onyomiJa: "シ",
    onyomiRomaji: "shi",
    kunyomiJa: "はじまる・はじめる",
    kunyomiRomaji: "hajimaru・hajimeru",
    examples: [
      { kanji: "始める", kana: "はじめる", romaji: "hajimeru", english: "to begin" },
      { kanji: "開始する", kana: "かいしする", romaji: "kaishi suru", english: "to start" },
      { kanji: "始発", kana: "しはつ", romaji: "shihatsu", english: "first train" }
    ]
  },

  {
    japanese: "終",
    hiragana: "おわる",
    romaji: "owaru",
    english: "end, finish",
    icon: "🏁",
    onyomiJa: "シュウ",
    onyomiRomaji: "shuu",
    kunyomiJa: "おわる",
    kunyomiRomaji: "owaru",
    examples: [
      { kanji: "終わる", kana: "おわる", romaji: "owaru", english: "to end" },
      { kanji: "終電", kana: "しゅうでん", romaji: "shuuden", english: "last train" },
      { kanji: "最終回", kana: "さいしゅうかい", romaji: "saishuukai", english: "final episode" }
    ]
  }
],
"12":[
  {
    japanese: "家",
    hiragana: "いえ",
    romaji: "ie",
    english: "house, home",
    icon: "🏠",
    onyomiJa: "カ・ケ",
    onyomiRomaji: "ka・ke",
    kunyomiJa: "いえ・や",
    kunyomiRomaji: "ie・ya",
    examples: [
      { kanji: "家", kana: "いえ", romaji: "ie", english: "house" },
      { kanji: "画家", kana: "がか", romaji: "gaka", english: "painter" },
      { kanji: "家内", kana: "かない", romaji: "kanai", english: "wife" },
      { kanji: "家庭", kana: "かてい", romaji: "katei", english: "family, home" }
    ]
  },

  {
    japanese: "族",
    hiragana: "いちぞく",
    romaji: "ichizoku",
    english: "tribe, family",
    icon: "👨‍👩‍👧‍👦",
    onyomiJa: "ゾク",
    onyomiRomaji: "zoku",
    kunyomiJa: "いちぞく",
    kunyomiRomaji: "ichizoku",
    examples: [
      { kanji: "家族", kana: "かぞく", romaji: "kazoku", english: "family" },
      { kanji: "民族", kana: "みんぞく", romaji: "minzoku", english: "race, ethnic group" },
      { kanji: "水族館", kana: "すいぞくかん", romaji: "suizokukan", english: "aquarium" }
    ]
  },

  {
    japanese: "私",
    hiragana: "わたし",
    romaji: "watashi",
    english: "I, private",
    icon: "🙋",
    onyomiJa: "シ",
    onyomiRomaji: "shi",
    kunyomiJa: "わたし・わたくし",
    kunyomiRomaji: "watashi・watakushi",
    examples: [
      { kanji: "私", kana: "わたし", romaji: "watashi", english: "I" },
      { kanji: "私立大学", kana: "しりつだいがく", romaji: "shiritsu daigaku", english: "private university" },
      { kanji: "私生活", kana: "しせいかつ", romaji: "shiseikatsu", english: "private life" }
    ]
  },

  {
    japanese: "自",
    hiragana: "みずから",
    romaji: "mizukara",
    english: "oneself",
    icon: "👤",
    onyomiJa: "ジ・シ",
    onyomiRomaji: "ji・shi",
    kunyomiJa: "みずから",
    kunyomiRomaji: "mizukara",
    examples: [
      { kanji: "自分", kana: "じぶん", romaji: "jibun", english: "oneself" },
      { kanji: "自動車", kana: "じどうしゃ", romaji: "jidousha", english: "automobile" },
      { kanji: "自由", kana: "じゆう", romaji: "jiyuu", english: "freedom" },
      { kanji: "自然", kana: "しぜん", romaji: "shizen", english: "nature" }
    ]
  },

  {
    japanese: "親",
    hiragana: "おや",
    romaji: "oya",
    english: "parent, close",
    icon: "👨‍👩‍👧",
    onyomiJa: "シン",
    onyomiRomaji: "shin",
    kunyomiJa: "おや・したしい",
    kunyomiRomaji: "oya・shitashii",
    examples: [
      { kanji: "親", kana: "おや", romaji: "oya", english: "parent" },
      { kanji: "母親", kana: "ははおや", romaji: "hahaoya", english: "mother" },
      { kanji: "親切な", kana: "しんせつな", romaji: "shinsetsu na", english: "kind" },
      { kanji: "親しい", kana: "したしい", romaji: "shitashii", english: "close" }
    ]
  },

  {
    japanese: "両",
    hiragana: "りょうほう",
    romaji: "ryouhou",
    english: "both",
    icon: "⚖️",
    onyomiJa: "リョウ",
    onyomiRomaji: "ryou",
    kunyomiJa: "りょうほう",
    kunyomiRomaji: "ryouhou",
    examples: [
      { kanji: "両親", kana: "りょうしん", romaji: "ryoushin", english: "parents" },
      { kanji: "両方", kana: "りょうほう", romaji: "ryouhou", english: "both" },
      { kanji: "両手", kana: "りょうて", romaji: "ryoute", english: "both hands" },
      { kanji: "両替え", kana: "りょうがえ", romaji: "ryougae", english: "money exchange" }
    ]
  },

  {
    japanese: "兄",
    hiragana: "あに",
    romaji: "ani",
    english: "elder brother",
    icon: "👦",
    onyomiJa: "ケイ・キョウ",
    onyomiRomaji: "kei・kyou",
    kunyomiJa: "あに",
    kunyomiRomaji: "ani",
    examples: [
      { kanji: "兄", kana: "あに", romaji: "ani", english: "one's elder brother" },
      { kanji: "お兄さん", kana: "おにいさん", romaji: "oniisan", english: "elder brother" }
    ]
  },

  {
    japanese: "弟",
    hiragana: "おとうと",
    romaji: "otouto",
    english: "younger brother",
    icon: "👦",
    onyomiJa: "ダイ",
    onyomiRomaji: "dai",
    kunyomiJa: "おとうと",
    kunyomiRomaji: "otouto",
    examples: [
      { kanji: "弟", kana: "おとうと", romaji: "otouto", english: "one's younger brother" },
      { kanji: "兄弟", kana: "きょうだい", romaji: "kyoudai", english: "brothers / siblings" }
    ]
  },

  {
    japanese: "姉",
    hiragana: "あね",
    romaji: "ane",
    english: "elder sister",
    icon: "👧",
    onyomiJa: "シ",
    onyomiRomaji: "shi",
    kunyomiJa: "あね",
    kunyomiRomaji: "ane",
    examples: [
      { kanji: "姉", kana: "あね", romaji: "ane", english: "one's elder sister" },
      { kanji: "お姉さん", kana: "おねえさん", romaji: "oneesan", english: "elder sister" }
    ]
  },

  {
    japanese: "妹",
    hiragana: "いもうと",
    romaji: "imouto",
    english: "younger sister",
    icon: "👧",
    onyomiJa: "マイ",
    onyomiRomaji: "mai",
    kunyomiJa: "いもうと",
    kunyomiRomaji: "imouto",
    examples: [
      { kanji: "妹", kana: "いもうと", romaji: "imouto", english: "one's younger sister" },
      { kanji: "姉妹", kana: "しまい", romaji: "shimai", english: "sisters" },
      { kanji: "姉妹都市", kana: "しまいとし", romaji: "shimaitoshi", english: "sister city" }
    ]
  }
],
"13":[
  {
    japanese: "活",
    hiragana: "いきいき",
    romaji: "ikiiki",
    english: "lively, active",
    icon: "🌱",
    onyomiJa: "カツ",
    onyomiRomaji: "katsu",
    kunyomiJa: "いきいき",
    kunyomiRomaji: "ikiiki",
    examples: [
      { kanji: "生活", kana: "せいかつ", romaji: "seikatsu", english: "daily life" },
      { kanji: "活動", kana: "かつどう", romaji: "katsudou", english: "activity" },
      { kanji: "活発な", kana: "かっぱつな", romaji: "kappatsu na", english: "active, energetic" }
    ]
  },

  {
    japanese: "回",
    hiragana: "まわる",
    romaji: "mawaru",
    english: "turn, revolve",
    icon: "🔄",
    onyomiJa: "カイ",
    onyomiRomaji: "kai",
    kunyomiJa: "まわす・まわる",
    kunyomiRomaji: "mawasu・mawaru",
    examples: [
      { kanji: "回す", kana: "まわす", romaji: "mawasu", english: "to turn" },
      { kanji: "一回", kana: "いっかい", romaji: "ikkai", english: "once" },
      { kanji: "前回", kana: "ぜんかい", romaji: "zenkai", english: "last time" },
      { kanji: "回転ずし", kana: "かいてんずし", romaji: "kaitenzushi", english: "conveyor-belt sushi" }
    ]
  },

  {
    japanese: "主",
    hiragana: "おも",
    romaji: "omo",
    english: "main, master",
    icon: "👑",
    onyomiJa: "シュ",
    onyomiRomaji: "shu",
    kunyomiJa: "おも・ぬし",
    kunyomiRomaji: "omo・nushi",
    examples: [
      { kanji: "主人", kana: "しゅじん", romaji: "shujin", english: "husband" },
      { kanji: "主食", kana: "しゅしょく", romaji: "shushoku", english: "staple food" },
      { kanji: "主な", kana: "おもな", romaji: "omona", english: "main" },
      { kanji: "持ち主", kana: "もちぬし", romaji: "mochinushi", english: "owner" }
    ]
  },

  {
    japanese: "色",
    hiragana: "いろ",
    romaji: "iro",
    english: "color",
    icon: "🎨",
    onyomiJa: "ショク・シキ",
    onyomiRomaji: "shoku・shiki",
    kunyomiJa: "いろ",
    kunyomiRomaji: "iro",
    examples: [
      { kanji: "色", kana: "いろ", romaji: "iro", english: "color" },
      { kanji: "茶色", kana: "ちゃいろ", romaji: "chairo", english: "brown" },
      { kanji: "特色", kana: "とくしょく", romaji: "tokushoku", english: "characteristic" },
      { kanji: "景色", kana: "けしき", romaji: "keshiki", english: "scenery" }
    ]
  },

  {
    japanese: "形",
    hiragana: "かたち",
    romaji: "katachi",
    english: "shape, form",
    icon: "🔺",
    onyomiJa: "ケイ・ギョウ",
    onyomiRomaji: "kei・gyou",
    kunyomiJa: "かたち",
    kunyomiRomaji: "katachi",
    examples: [
      { kanji: "形", kana: "かたち", romaji: "katachi", english: "shape" },
      { kanji: "人形", kana: "にんぎょう", romaji: "ningyou", english: "doll" },
      { kanji: "正方形", kana: "せいほうけい", romaji: "seihoukei", english: "square" },
      { kanji: "図形", kana: "ずけい", romaji: "zukei", english: "figure, diagram" }
    ]
  },

  {
    japanese: "品",
    hiragana: "しな",
    romaji: "shina",
    english: "goods, item",
    icon: "📦",
    onyomiJa: "ヒン",
    onyomiRomaji: "hin",
    kunyomiJa: "しな",
    kunyomiRomaji: "shina",
    examples: [
      { kanji: "品物", kana: "しなもの", romaji: "shinamono", english: "goods" },
      { kanji: "食料品", kana: "しょくりょうひん", romaji: "shokuryouhin", english: "food" },
      { kanji: "電気製品", kana: "でんきせいひん", romaji: "denkiseihin", english: "electrical appliance" },
      { kanji: "作品", kana: "さくひん", romaji: "sakuhin", english: "piece of work" }
    ]
  },

  {
    japanese: "民",
    hiragana: "ひとびと",
    romaji: "hitobito",
    english: "people",
    icon: "👥",
    onyomiJa: "ミン",
    onyomiRomaji: "min",
    kunyomiJa: "ひとびと",
    kunyomiRomaji: "hitobito",
    examples: [
      { kanji: "国民", kana: "こくみん", romaji: "kokumin", english: "citizens of the state" },
      { kanji: "市民", kana: "しみん", romaji: "shimin", english: "citizen" },
      { kanji: "民族", kana: "みんぞく", romaji: "minzoku", english: "tribe, ethnic group" },
      { kanji: "民主主義", kana: "みんしゅしゅぎ", romaji: "minshushugi", english: "democracy" }
    ]
  },

  {
    japanese: "服",
    hiragana: "ふく",
    romaji: "fuku",
    english: "clothes, obey",
    icon: "👕",
    onyomiJa: "フク",
    onyomiRomaji: "fuku",
    kunyomiJa: "したがう",
    kunyomiRomaji: "shitagau",
    examples: [
      { kanji: "服", kana: "ふく", romaji: "fuku", english: "clothes" },
      { kanji: "洋服", kana: "ようふく", romaji: "youfuku", english: "Western clothing" },
      { kanji: "和服", kana: "わふく", romaji: "wafuku", english: "Japanese clothing" },
      { kanji: "制服", kana: "せいふく", romaji: "seifuku", english: "uniform" }
    ]
  },

  {
    japanese: "犬",
    hiragana: "いぬ",
    romaji: "inu",
    english: "dog",
    icon: "🐕",
    onyomiJa: "ケン",
    onyomiRomaji: "ken",
    kunyomiJa: "いぬ",
    kunyomiRomaji: "inu",
    examples: [
      { kanji: "犬", kana: "いぬ", romaji: "inu", english: "dog" },
      { kanji: "子犬", kana: "こいぬ", romaji: "koinu", english: "puppy" },
      { kanji: "日本犬", kana: "にほんけん", romaji: "nihonken", english: "Japanese dog" }
    ]
  },

  {
    japanese: "同",
    hiragana: "おなじ",
    romaji: "onaji",
    english: "same",
    icon: "🟰",
    onyomiJa: "ドウ",
    onyomiRomaji: "dou",
    kunyomiJa: "おなじ",
    kunyomiRomaji: "onaji",
    examples: [
      { kanji: "同じ", kana: "おなじ", romaji: "onaji", english: "same" },
      { kanji: "同時に", kana: "どうじに", romaji: "douji ni", english: "at the same time" },
      { kanji: "同級生", kana: "どうきゅうせい", romaji: "doukyuusei", english: "classmate" }
    ]
  }
],
"14":[
  {
    japanese: "米",
    hiragana: "こめ",
    romaji: "kome",
    english: "rice",
    icon: "🌾",
    onyomiJa: "マイ・ベイ",
    onyomiRomaji: "mai・bei",
    kunyomiJa: "こめ",
    kunyomiRomaji: "kome",
    examples: [
      { kanji: "米", kana: "こめ", romaji: "kome", english: "rice" },
      { kanji: "米国", kana: "べいこく", romaji: "beikoku", english: "U.S.A." },
      { kanji: "白米", kana: "はくまい", romaji: "hakumai", english: "polished rice" }
    ]
  },

  {
    japanese: "料",
    hiragana: "はかる",
    romaji: "hakaru",
    english: "materials, ingredient, fee",
    icon: "🧂",
    onyomiJa: "リョウ",
    onyomiRomaji: "ryou",
    kunyomiJa: "はかる",
    kunyomiRomaji: "hakaru",
    examples: [
      { kanji: "料金", kana: "りょうきん", romaji: "ryoukin", english: "fee, charge" },
      { kanji: "食料品", kana: "しょくりょうひん", romaji: "shokuryouhin", english: "foods" },
      { kanji: "資料", kana: "しりょう", romaji: "shiryou", english: "documents, data" },
      { kanji: "材料", kana: "ざいりょう", romaji: "zairyou", english: "materials, ingredients" }
    ]
  },

  {
    japanese: "理",
    hiragana: "りゆう",
    romaji: "riyuu",
    english: "reason",
    icon: "🧠",
    onyomiJa: "リ",
    onyomiRomaji: "ri",
    kunyomiJa: "りゆう",
    kunyomiRomaji: "riyuu",
    examples: [
      { kanji: "料理", kana: "りょうり", romaji: "ryouri", english: "cooking" },
      { kanji: "地理", kana: "ちり", romaji: "chiri", english: "geography" },
      { kanji: "無理な", kana: "むりな", romaji: "muri na", english: "impossible" },
      { kanji: "理由", kana: "りゆう", romaji: "riyuu", english: "reason" }
    ]
  },

  {
    japanese: "肉",
    hiragana: "にく",
    romaji: "niku",
    english: "meat",
    icon: "🥩",
    onyomiJa: "ニク",
    onyomiRomaji: "niku",
    kunyomiJa: "にく",
    kunyomiRomaji: "niku",
    examples: [
      { kanji: "肉", kana: "にく", romaji: "niku", english: "meat" },
      { kanji: "牛肉", kana: "ぎゅうにく", romaji: "gyuuniku", english: "beef" },
      { kanji: "肉屋", kana: "にくや", romaji: "nikuya", english: "butcher" },
      { kanji: "筋肉", kana: "きんにく", romaji: "kinniku", english: "muscle" }
    ]
  },

  {
    japanese: "鳥",
    hiragana: "とり",
    romaji: "tori",
    english: "bird",
    icon: "🐦",
    onyomiJa: "チョウ",
    onyomiRomaji: "chou",
    kunyomiJa: "とり",
    kunyomiRomaji: "tori",
    examples: [
      { kanji: "鳥", kana: "とり", romaji: "tori", english: "bird" },
      { kanji: "小鳥", kana: "ことり", romaji: "kotori", english: "little bird" },
      { kanji: "白鳥", kana: "はくちょう", romaji: "hakuchou", english: "swan" }
    ]
  },

  {
    japanese: "野",
    hiragana: "の",
    romaji: "no",
    english: "field",
    icon: "🌾",
    onyomiJa: "ヤ",
    onyomiRomaji: "ya",
    kunyomiJa: "の",
    kunyomiRomaji: "no",
    examples: [
      { kanji: "野原", kana: "のはら", romaji: "nohara", english: "field" },
      { kanji: "野鳥", kana: "やちょう", romaji: "yachou", english: "wild bird" },
      { kanji: "分野", kana: "ぶんや", romaji: "bunya", english: "genre, field" }
    ]
  },

  {
    japanese: "菜",
    hiragana: "な",
    romaji: "na",
    english: "vegetable",
    icon: "🥬",
    onyomiJa: "サイ",
    onyomiRomaji: "sai",
    kunyomiJa: "な",
    kunyomiRomaji: "na",
    examples: [
      { kanji: "野菜", kana: "やさい", romaji: "yasai", english: "vegetable" },
      { kanji: "菜食", kana: "さいしょく", romaji: "saishoku", english: "vegetarian diet" },
      { kanji: "青菜", kana: "あおな", romaji: "aona", english: "leafy green vegetable" }
    ]
  },

  {
    japanese: "茶",
    hiragana: "ちゃ",
    romaji: "cha",
    english: "tea",
    icon: "🍵",
    onyomiJa: "チャ・サ",
    onyomiRomaji: "cha・sa",
    kunyomiJa: "ちゃ",
    kunyomiRomaji: "cha",
    examples: [
      { kanji: "お茶", kana: "おちゃ", romaji: "ocha", english: "tea" },
      { kanji: "茶色", kana: "ちゃいろ", romaji: "chairo", english: "brown" },
      { kanji: "喫茶店", kana: "きっさてん", romaji: "kissaten", english: "coffee shop" },
      { kanji: "紅茶", kana: "こうちゃ", romaji: "koucha", english: "black tea" }
    ]
  },

  {
    japanese: "飯",
    hiragana: "ごはん",
    romaji: "gohan",
    english: "cooked rice, meal",
    icon: "🍚",
    onyomiJa: "ハン",
    onyomiRomaji: "han",
    kunyomiJa: "めし・ごはん",
    kunyomiRomaji: "meshi・gohan",
    examples: [
      { kanji: "ご飯", kana: "ごはん", romaji: "gohan", english: "cooked rice, meal" },
      { kanji: "夕飯", kana: "ゆうはん", romaji: "yuuhan", english: "supper" },
      { kanji: "晩ご飯", kana: "ばんごはん", romaji: "bangohan", english: "dinner" },
      { kanji: "昼飯", kana: "ひるめし", romaji: "hirumeshi", english: "lunch" }
    ]
  },

  {
    japanese: "味",
    hiragana: "あじ",
    romaji: "aji",
    english: "taste, flavor",
    icon: "😋",
    onyomiJa: "ミ",
    onyomiRomaji: "mi",
    kunyomiJa: "あじ",
    kunyomiRomaji: "aji",
    examples: [
      { kanji: "味", kana: "あじ", romaji: "aji", english: "taste" },
      { kanji: "意味", kana: "いみ", romaji: "imi", english: "meaning" },
      { kanji: "趣味", kana: "しゅみ", romaji: "shumi", english: "hobby" },
      { kanji: "興味", kana: "きょうみ", romaji: "kyoumi", english: "interest" }
    ]
  }
],
"15":[
  {
    japanese: "代",
    hiragana: "かわる",
    romaji: "kawaru",
    english: "replace, generation",
    icon: "🔄",
    onyomiJa: "ダイ・タイ",
    onyomiRomaji: "dai・tai",
    kunyomiJa: "かわる・かえる",
    kunyomiRomaji: "kawaru・kaeru",
    examples: [
      { kanji: "代わる", kana: "かわる", romaji: "kawaru", english: "to take somebody's place" },
      { kanji: "代わりに", kana: "かわりに", romaji: "kawari ni", english: "instead" },
      { kanji: "時代", kana: "じだい", romaji: "jidai", english: "age, era" },
      { kanji: "ガス代", kana: "ガスだい", romaji: "gasu dai", english: "gas charge" }
    ]
  },

  {
    japanese: "使",
    hiragana: "つかう",
    romaji: "tsukau",
    english: "use",
    icon: "🛠️",
    onyomiJa: "シ",
    onyomiRomaji: "shi",
    kunyomiJa: "つかう",
    kunyomiRomaji: "tsukau",
    examples: [
      { kanji: "使う", kana: "つかう", romaji: "tsukau", english: "to use" },
      { kanji: "大使館", kana: "たいしかん", romaji: "taishikan", english: "embassy" },
      { kanji: "使用中", kana: "しようちゅう", romaji: "shiyouchuu", english: "be engaged / in use" }
    ]
  },

  {
    japanese: "作",
    hiragana: "つくる",
    romaji: "tsukuru",
    english: "make",
    icon: "🛠️",
    onyomiJa: "サク・サッ",
    onyomiRomaji: "saku・satsu",
    kunyomiJa: "つくる",
    kunyomiRomaji: "tsukuru",
    examples: [
      { kanji: "作る", kana: "つくる", romaji: "tsukuru", english: "to make" },
      { kanji: "作文", kana: "さくぶん", romaji: "sakubun", english: "essay" },
      { kanji: "作家", kana: "さっか", romaji: "sakka", english: "writer" },
      { kanji: "作業", kana: "さぎょう", romaji: "sagyou", english: "operation, work" }
    ]
  },

  {
    japanese: "化",
    hiragana: "ばける",
    romaji: "bakeru",
    english: "change, turn into",
    icon: "🦋",
    onyomiJa: "カ・ケ",
    onyomiRomaji: "ka・ke",
    kunyomiJa: "ばける",
    kunyomiRomaji: "bakeru",
    examples: [
      { kanji: "変化する", kana: "へんかする", romaji: "henka suru", english: "to change" },
      { kanji: "文化", kana: "ぶんか", romaji: "bunka", english: "culture" },
      { kanji: "化学", kana: "かがく", romaji: "kagaku", english: "chemistry" },
      { kanji: "映画化", kana: "えいがか", romaji: "eigaka", english: "making into a movie" }
    ]
  },

  {
    japanese: "信",
    hiragana: "しんじる",
    romaji: "shinjiru",
    english: "believe",
    icon: "🤝",
    onyomiJa: "シン",
    onyomiRomaji: "shin",
    kunyomiJa: "しんじる",
    kunyomiRomaji: "shinjiru",
    examples: [
      { kanji: "信じる", kana: "しんじる", romaji: "shinjiru", english: "to believe" },
      { kanji: "信号", kana: "しんごう", romaji: "shingou", english: "traffic signal" },
      { kanji: "自信", kana: "じしん", romaji: "jishin", english: "confidence" },
      { kanji: "通信", kana: "つうしん", romaji: "tsuushin", english: "correspondence, telecommunication" }
    ]
  },

  {
    japanese: "進",
    hiragana: "すすむ",
    romaji: "susumu",
    english: "advance",
    icon: "➡️",
    onyomiJa: "シン",
    onyomiRomaji: "shin",
    kunyomiJa: "すすむ・すすめる",
    kunyomiRomaji: "susumu・susumeru",
    examples: [
      { kanji: "進む", kana: "すすむ", romaji: "susumu", english: "to proceed" },
      { kanji: "進歩", kana: "しんぽ", romaji: "shinpo", english: "progress" },
      { kanji: "先進国", kana: "せんしんこく", romaji: "senshinkoku", english: "advanced nation" }
    ]
  },

  {
    japanese: "送",
    hiragana: "おくる",
    romaji: "okuru",
    english: "send",
    icon: "📤",
    onyomiJa: "ソウ",
    onyomiRomaji: "sou",
    kunyomiJa: "おくる",
    kunyomiRomaji: "okuru",
    examples: [
      { kanji: "送る", kana: "おくる", romaji: "okuru", english: "to send" },
      { kanji: "送金", kana: "そうきん", romaji: "soukin", english: "remittance" },
      { kanji: "放送", kana: "ほうそう", romaji: "housou", english: "broadcasting" },
      { kanji: "送信", kana: "そうしん", romaji: "soushin", english: "send (email)" }
    ]
  },

  {
    japanese: "返",
    hiragana: "かえす",
    romaji: "kaesu",
    english: "return",
    icon: "↩️",
    onyomiJa: "ヘン",
    onyomiRomaji: "hen",
    kunyomiJa: "かえす",
    kunyomiRomaji: "kaesu",
    examples: [
      { kanji: "返す", kana: "かえす", romaji: "kaesu", english: "to return" },
      { kanji: "返事", kana: "へんじ", romaji: "henji", english: "answer, reply" },
      { kanji: "返信", kana: "へんしん", romaji: "henshin", english: "reply (email)" },
      { kanji: "くり返す", kana: "くりかえす", romaji: "kurikaesu", english: "to repeat" }
    ]
  },

  {
    japanese: "洗",
    hiragana: "あらう",
    romaji: "arau",
    english: "wash",
    icon: "🧼",
    onyomiJa: "セン",
    onyomiRomaji: "sen",
    kunyomiJa: "あらう",
    kunyomiRomaji: "arau",
    examples: [
      { kanji: "洗う", kana: "あらう", romaji: "arau", english: "to wash" },
      { kanji: "手洗い", kana: "てあらい", romaji: "tearai", english: "hand wash" },
      { kanji: "お手洗い", kana: "おてあらい", romaji: "otearai", english: "restroom" },
      { kanji: "洗濯", kana: "せんたく", romaji: "sentaku", english: "washing, laundry" }
    ]
  },

  {
    japanese: "注",
    hiragana: "そそぐ",
    romaji: "sosogu",
    english: "pour",
    icon: "💧",
    onyomiJa: "チュウ",
    onyomiRomaji: "chuu",
    kunyomiJa: "そそぐ",
    kunyomiRomaji: "sosogu",
    examples: [
      { kanji: "注意する", kana: "ちゅういする", romaji: "chuui suru", english: "to pay attention" },
      { kanji: "注文する", kana: "ちゅうもんする", romaji: "chuumon suru", english: "to order" },
      { kanji: "注射", kana: "ちゅうしゃ", romaji: "chuusha", english: "injection" }
    ]
  }
],
"16":[
  {
    japanese: "場",
    hiragana: "ば",
    romaji: "ba",
    english: "place",
    icon: "📍",
    onyomiJa: "ジョウ",
    onyomiRomaji: "jou",
    kunyomiJa: "ば",
    kunyomiRomaji: "ba",
    examples: [
      { kanji: "場所", kana: "ばしょ", romaji: "basho", english: "place" },
      { kanji: "工場", kana: "こうじょう", romaji: "koujou", english: "factory" },
      { kanji: "広場", kana: "ひろば", romaji: "hiroba", english: "square, plaza" },
      { kanji: "運動場", kana: "うんどうじょう", romaji: "undoujou", english: "playground" }
    ]
  },

  {
    japanese: "建",
    hiragana: "たてる",
    romaji: "tateru",
    english: "build",
    icon: "🏗️",
    onyomiJa: "ケン",
    onyomiRomaji: "ken",
    kunyomiJa: "たてる",
    kunyomiRomaji: "tateru",
    examples: [
      { kanji: "建てる", kana: "たてる", romaji: "tateru", english: "to build" },
      { kanji: "建物", kana: "たてもの", romaji: "tatemono", english: "building" },
      { kanji: "建設", kana: "けんせつ", romaji: "kensetsu", english: "construction" },
      { kanji: "建築", kana: "けんちく", romaji: "kenchiku", english: "architecture" }
    ]
  },

  {
    japanese: "物",
    hiragana: "もの",
    romaji: "mono",
    english: "thing",
    icon: "📦",
    onyomiJa: "ブツ・モツ",
    onyomiRomaji: "butsu・motsu",
    kunyomiJa: "もの",
    kunyomiRomaji: "mono",
    examples: [
      { kanji: "物", kana: "もの", romaji: "mono", english: "thing" },
      { kanji: "買い物", kana: "かいもの", romaji: "kaimono", english: "shopping" },
      { kanji: "動物", kana: "どうぶつ", romaji: "doubutsu", english: "animal" },
      { kanji: "荷物", kana: "にもつ", romaji: "nimotsu", english: "baggage" }
    ]
  },

  {
    japanese: "院",
    hiragana: "いん",
    romaji: "in",
    english: "institution",
    icon: "🏥",
    onyomiJa: "イン",
    onyomiRomaji: "in",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "病院", kana: "びょういん", romaji: "byouin", english: "hospital" },
      { kanji: "入院する", kana: "にゅういんする", romaji: "nyuuin suru", english: "to be hospitalized" },
      { kanji: "大学院", kana: "だいがくいん", romaji: "daigakuin", english: "graduate school" }
    ]
  },

  {
    japanese: "館",
    hiragana: "かん",
    romaji: "kan",
    english: "large building, hall",
    icon: "🏛️",
    onyomiJa: "カン",
    onyomiRomaji: "kan",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "映画館", kana: "えいがかん", romaji: "eigakan", english: "movie theater" },
      { kanji: "大使館", kana: "たいしかん", romaji: "taishikan", english: "embassy" },
      { kanji: "旅館", kana: "りょかん", romaji: "ryokan", english: "Japanese inn" },
      { kanji: "美術館", kana: "びじゅつかん", romaji: "bijutsukan", english: "art museum" }
    ]
  },

  {
    japanese: "堂",
    hiragana: "どう",
    romaji: "dou",
    english: "hall",
    icon: "🏛️",
    onyomiJa: "ドウ",
    onyomiRomaji: "dou",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "食堂", kana: "しょくどう", romaji: "shokudou", english: "dining room, cafeteria" },
      { kanji: "講堂", kana: "こうどう", romaji: "koudou", english: "auditorium" }
    ]
  },

  {
    japanese: "室",
    hiragana: "しつ",
    romaji: "shitsu",
    english: "room",
    icon: "🚪",
    onyomiJa: "シツ",
    onyomiRomaji: "shitsu",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "教室", kana: "きょうしつ", romaji: "kyoushitsu", english: "classroom" },
      { kanji: "地下室", kana: "ちかしつ", romaji: "chikashitsu", english: "basement" },
      { kanji: "待合室", kana: "まちあいしつ", romaji: "machiaishitsu", english: "waiting room" },
      { kanji: "事務室", kana: "じむしつ", romaji: "jimushitsu", english: "office" }
    ]
  },

  {
    japanese: "工",
    hiragana: "こう",
    romaji: "kou",
    english: "craft, manufacture",
    icon: "⚒️",
    onyomiJa: "コウ",
    onyomiRomaji: "kou",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "工場", kana: "こうじょう", romaji: "koujou", english: "factory" },
      { kanji: "工事", kana: "こうじ", romaji: "kouji", english: "construction work" },
      { kanji: "工業", kana: "こうぎょう", romaji: "kougyou", english: "manufacturing industry" },
      { kanji: "工作", kana: "こうさく", romaji: "kousaku", english: "handicraft" }
    ]
  },

  {
    japanese: "図",
    hiragana: "ず",
    romaji: "zu",
    english: "drawing, figure",
    icon: "🗺️",
    onyomiJa: "ズ・ト",
    onyomiRomaji: "zu・to",
    kunyomiJa: "ず",
    kunyomiRomaji: "zu",
    examples: [
      { kanji: "図", kana: "ず", romaji: "zu", english: "figure" },
      { kanji: "地図", kana: "ちず", romaji: "chizu", english: "map" },
      { kanji: "図書館", kana: "としょかん", romaji: "toshokan", english: "library" },
      { kanji: "合図", kana: "あいず", romaji: "aizu", english: "signal" }
    ]
  },

  {
    japanese: "号",
    hiragana: "どなる",
    romaji: "donaru",
    english: "number, signal",
    icon: "🔢",
    onyomiJa: "ゴウ",
    onyomiRomaji: "gou",
    kunyomiJa: "どなる",
    kunyomiRomaji: "donaru",
    examples: [
      { kanji: "信号", kana: "しんごう", romaji: "shingou", english: "traffic signal" },
      { kanji: "電話番号", kana: "でんわばんごう", romaji: "denwa bangou", english: "telephone number" },
      { kanji: "３号室", kana: "さんごうしつ", romaji: "san-goushitsu", english: "Room No. 3" },
      { kanji: "号令", kana: "ごうれい", romaji: "gourei", english: "command" }
    ]
  }
],
"17":[
  {
    japanese: "交",
    hiragana: "まじわる",
    romaji: "majiwaru",
    english: "cross, intersect",
    icon: "➕",
    onyomiJa: "コウ",
    onyomiRomaji: "kou",
    kunyomiJa: "まじわる",
    kunyomiRomaji: "majiwaru",
    examples: [
      { kanji: "交通", kana: "こうつう", romaji: "koutsuu", english: "traffic, transportation" },
      { kanji: "交差点", kana: "こうさてん", romaji: "kousaten", english: "intersection" },
      { kanji: "交番", kana: "こうばん", romaji: "kouban", english: "police box" },
      { kanji: "交代", kana: "こうたい", romaji: "koutai", english: "change, shift" }
    ]
  },

  {
    japanese: "通",
    hiragana: "とおる",
    romaji: "tooru",
    english: "go through, commute",
    icon: "🚶",
    onyomiJa: "ツウ",
    onyomiRomaji: "tsuu",
    kunyomiJa: "とおる・かよう",
    kunyomiRomaji: "tooru・kayou",
    examples: [
      { kanji: "通る", kana: "とおる", romaji: "tooru", english: "to go through" },
      { kanji: "通う", kana: "かよう", romaji: "kayou", english: "to commute" },
      { kanji: "通学", kana: "つうがく", romaji: "tsuugaku", english: "commuting to school" },
      { kanji: "大通り", kana: "おおどおり", romaji: "oodoori", english: "main street" }
    ]
  },

  {
    japanese: "動",
    hiragana: "うごく",
    romaji: "ugoku",
    english: "move",
    icon: "🏃",
    onyomiJa: "ドウ",
    onyomiRomaji: "dou",
    kunyomiJa: "うごく",
    kunyomiRomaji: "ugoku",
    examples: [
      { kanji: "動く", kana: "うごく", romaji: "ugoku", english: "to move" },
      { kanji: "運動", kana: "うんどう", romaji: "undou", english: "exercise" },
      { kanji: "自動車", kana: "じどうしゃ", romaji: "jidousha", english: "automobile" },
      { kanji: "動物", kana: "どうぶつ", romaji: "doubutsu", english: "animal" }
    ]
  },

  {
    japanese: "乗",
    hiragana: "のる",
    romaji: "noru",
    english: "get on, ride",
    icon: "🚆",
    onyomiJa: "ジョウ",
    onyomiRomaji: "jou",
    kunyomiJa: "のる",
    kunyomiRomaji: "noru",
    examples: [
      { kanji: "乗る", kana: "のる", romaji: "noru", english: "to get on" },
      { kanji: "タクシー乗り場", kana: "タクシーのりば", romaji: "takushii noriba", english: "taxi stand" },
      { kanji: "乗車券", kana: "じょうしゃけん", romaji: "joushaken", english: "ticket to ride" }
    ]
  },

  {
    japanese: "降",
    hiragana: "おりる",
    romaji: "oriru",
    english: "get off, fall",
    icon: "⬇️",
    onyomiJa: "コウ",
    onyomiRomaji: "kou",
    kunyomiJa: "おりる・ふる",
    kunyomiRomaji: "oriru・furu",
    examples: [
      { kanji: "降りる", kana: "おりる", romaji: "oriru", english: "to get off" },
      { kanji: "雨が降る", kana: "あめがふる", romaji: "ame ga furu", english: "to rain" },
      { kanji: "乗り降り", kana: "のりおり", romaji: "noriori", english: "getting on and off" },
      { kanji: "降雨量", kana: "こううりょう", romaji: "kouuryou", english: "rainfall" }
    ]
  },

  {
    japanese: "運",
    hiragana: "はこぶ",
    romaji: "hakobu",
    english: "transport, luck",
    icon: "🚚",
    onyomiJa: "ウン",
    onyomiRomaji: "un",
    kunyomiJa: "はこぶ",
    kunyomiRomaji: "hakobu",
    examples: [
      { kanji: "運転", kana: "うんてん", romaji: "unten", english: "to drive" },
      { kanji: "運動", kana: "うんどう", romaji: "undou", english: "exercise" },
      { kanji: "運がいい", kana: "うんがいい", romaji: "un ga ii", english: "lucky" },
      { kanji: "運賃", kana: "うんちん", romaji: "unchin", english: "fare" }
    ]
  },

  {
    japanese: "転",
    hiragana: "ころがる",
    romaji: "korogaru",
    english: "roll, turn",
    icon: "🛞",
    onyomiJa: "テン",
    onyomiRomaji: "ten",
    kunyomiJa: "ころがる",
    kunyomiRomaji: "korogaru",
    examples: [
      { kanji: "運転する", kana: "うんてんする", romaji: "unten suru", english: "to drive" },
      { kanji: "自転車", kana: "じてんしゃ", romaji: "jitensha", english: "bicycle" },
      { kanji: "回転", kana: "かいてん", romaji: "kaiten", english: "rotation" },
      { kanji: "転勤", kana: "てんきん", romaji: "tenkin", english: "job transfer" }
    ]
  },

  {
    japanese: "帰",
    hiragana: "かえる",
    romaji: "kaeru",
    english: "return, go home",
    icon: "🏠",
    onyomiJa: "キ",
    onyomiRomaji: "ki",
    kunyomiJa: "かえる",
    kunyomiRomaji: "kaeru",
    examples: [
      { kanji: "帰る", kana: "かえる", romaji: "kaeru", english: "to return home" },
      { kanji: "帰国する", kana: "きこくする", romaji: "kikoku suru", english: "to return to one's country" },
      { kanji: "お帰りなさい", kana: "おかえりなさい", romaji: "okaerinasai", english: "welcome home" }
    ]
  },

  {
    japanese: "発",
    hiragana: "はつ",
    romaji: "hatsu",
    english: "departure, emit",
    icon: "🚀",
    onyomiJa: "ハツ・ホツ",
    onyomiRomaji: "hatsu・hotsu",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "出発する", kana: "しゅっぱつする", romaji: "shuppatsu suru", english: "to depart" },
      { kanji: "発見", kana: "はっけん", romaji: "hakken", english: "discovery" },
      { kanji: "発明", kana: "はつめい", romaji: "hatsumei", english: "invention" },
      { kanji: "発車", kana: "はっしゃ", romaji: "hassha", english: "departure (of a vehicle)" }
    ]
  },

  {
    japanese: "着",
    hiragana: "きる",
    romaji: "kiru",
    english: "wear, arrive",
    icon: "👕",
    onyomiJa: "チャク",
    onyomiRomaji: "chaku",
    kunyomiJa: "きる・つく",
    kunyomiRomaji: "kiru・tsuku",
    examples: [
      { kanji: "着る", kana: "きる", romaji: "kiru", english: "to wear" },
      { kanji: "着く", kana: "つく", romaji: "tsuku", english: "to arrive" },
      { kanji: "着物", kana: "きもの", romaji: "kimono", english: "kimono" },
      { kanji: "着信", kana: "ちゃくしん", romaji: "chakushin", english: "incoming e-mail / incoming message" }
    ]
  }
],
"18":[
  {
    japanese: "漢",
    hiragana: "かん",
    romaji: "kan",
    english: "Han China, Chinese",
    icon: "🏯",
    onyomiJa: "カン",
    onyomiRomaji: "kan",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "漢字", kana: "かんじ", romaji: "kanji", english: "Chinese character" },
      { kanji: "漢方薬", kana: "かんぽうやく", romaji: "kanpouyaku", english: "Chinese herbal medicine" }
    ]
  },

  {
    japanese: "字",
    hiragana: "じ",
    romaji: "ji",
    english: "character, letter",
    icon: "🔤",
    onyomiJa: "ジ",
    onyomiRomaji: "ji",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "字", kana: "じ", romaji: "ji", english: "letter, character" },
      { kanji: "漢字", kana: "かんじ", romaji: "kanji", english: "Chinese character" },
      { kanji: "活字", kana: "かつじ", romaji: "katsuji", english: "printed type" },
      { kanji: "習字", kana: "しゅうじ", romaji: "shuuji", english: "calligraphy" }
    ]
  },

  {
    japanese: "文",
    hiragana: "ふみ",
    romaji: "fumi",
    english: "sentence, writing",
    icon: "📝",
    onyomiJa: "ブン・モン",
    onyomiRomaji: "bun・mon",
    kunyomiJa: "ふみ",
    kunyomiRomaji: "fumi",
    examples: [
      { kanji: "文", kana: "ぶん", romaji: "bun", english: "sentence" },
      { kanji: "文学", kana: "ぶんがく", romaji: "bungaku", english: "literature" },
      { kanji: "文字", kana: "もじ", romaji: "moji", english: "character, letter" },
      { kanji: "注文する", kana: "ちゅうもんする", romaji: "chuumon suru", english: "to order" }
    ]
  },

  {
    japanese: "教",
    hiragana: "おしえる",
    romaji: "oshieru",
    english: "teach",
    icon: "👨‍🏫",
    onyomiJa: "キョウ",
    onyomiRomaji: "kyou",
    kunyomiJa: "おしえる",
    kunyomiRomaji: "oshieru",
    examples: [
      { kanji: "教える", kana: "おしえる", romaji: "oshieru", english: "to teach" },
      { kanji: "教室", kana: "きょうしつ", romaji: "kyoushitsu", english: "classroom" },
      { kanji: "教科書", kana: "きょうかしょ", romaji: "kyoukasho", english: "textbook" },
      { kanji: "教会", kana: "きょうかい", romaji: "kyoukai", english: "church" }
    ]
  },

  {
    japanese: "勉",
    hiragana: "がんばる",
    romaji: "ganbaru",
    english: "strive, make an effort",
    icon: "💪",
    onyomiJa: "ベン",
    onyomiRomaji: "ben",
    kunyomiJa: "がんばる",
    kunyomiRomaji: "ganbaru",
    examples: [
      { kanji: "勉強する", kana: "べんきょうする", romaji: "benkyou suru", english: "to study" }
    ]
  },

  {
    japanese: "習",
    hiragana: "ならう",
    romaji: "narau",
    english: "learn",
    icon: "📖",
    onyomiJa: "シュウ",
    onyomiRomaji: "shuu",
    kunyomiJa: "ならう",
    kunyomiRomaji: "narau",
    examples: [
      { kanji: "習う", kana: "ならう", romaji: "narau", english: "to learn" },
      { kanji: "練習", kana: "れんしゅう", romaji: "renshuu", english: "practice" },
      { kanji: "復習する", kana: "ふくしゅうする", romaji: "fukushuu suru", english: "to review" },
      { kanji: "習慣", kana: "しゅうかん", romaji: "shuukan", english: "custom, habit" }
    ]
  },

  {
    japanese: "英",
    hiragana: "ひで",
    romaji: "hide",
    english: "excellent, England, English",
    icon: "🇬🇧",
    onyomiJa: "エイ",
    onyomiRomaji: "ei",
    kunyomiJa: "ひで",
    kunyomiRomaji: "hide",
    examples: [
      { kanji: "英語", kana: "えいご", romaji: "eigo", english: "English language" },
      { kanji: "英国", kana: "えいこく", romaji: "eikoku", english: "United Kingdom" },
      { kanji: "英雄", kana: "えいゆう", romaji: "eiyuu", english: "hero" }
    ]
  },

  {
    japanese: "考",
    hiragana: "かんがえる",
    romaji: "kangaeru",
    english: "think",
    icon: "🤔",
    onyomiJa: "コウ",
    onyomiRomaji: "kou",
    kunyomiJa: "かんがえる",
    kunyomiRomaji: "kangaeru",
    examples: [
      { kanji: "考える", kana: "かんがえる", romaji: "kangaeru", english: "to think" },
      { kanji: "考古学", kana: "こうこがく", romaji: "koukogaku", english: "archaeology" },
      { kanji: "参考書", kana: "さんこうしょ", romaji: "sankousho", english: "reference book" }
    ]
  },

  {
    japanese: "研",
    hiragana: "とぐ",
    romaji: "togu",
    english: "polish",
    icon: "🪨",
    onyomiJa: "ケン",
    onyomiRomaji: "ken",
    kunyomiJa: "とぐ",
    kunyomiRomaji: "togu",
    examples: [
      { kanji: "研究する", kana: "けんきゅうする", romaji: "kenkyuu suru", english: "to do research" }
    ]
  },

  {
    japanese: "究",
    hiragana: "ふかくしらべる",
    romaji: "fukaku shiraberu",
    english: "investigate, research deeply",
    icon: "🔬",
    onyomiJa: "キュウ",
    onyomiRomaji: "kyuu",
    kunyomiJa: "ふかくしらべる",
    kunyomiRomaji: "fukaku shiraberu",
    examples: [
      { kanji: "研究者", kana: "けんきゅうしゃ", romaji: "kenkyuusha", english: "researcher" },
      { kanji: "研究室", kana: "けんきゅうしつ", romaji: "kenkyuushitsu", english: "laboratory" }
    ]
  }
],
"19":[
  {
    japanese: "問",
    hiragana: "とう",
    romaji: "tou",
    english: "question, ask",
    icon: "❓",
    onyomiJa: "モン",
    onyomiRomaji: "mon",
    kunyomiJa: "とう・とい",
    kunyomiRomaji: "tou・toi",
    examples: [
      { kanji: "問", kana: "とい", romaji: "toi", english: "question" },
      { kanji: "問題", kana: "もんだい", romaji: "mondai", english: "problem, question" },
      { kanji: "質問する", kana: "しつもんする", romaji: "shitsumon suru", english: "to ask a question" }
    ]
  },

  {
    japanese: "題",
    hiragana: "だい",
    romaji: "dai",
    english: "title, topic",
    icon: "📖",
    onyomiJa: "ダイ",
    onyomiRomaji: "dai",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "題名", kana: "だいめい", romaji: "daimei", english: "title" },
      { kanji: "問題", kana: "もんだい", romaji: "mondai", english: "problem" },
      { kanji: "宿題", kana: "しゅくだい", romaji: "shukudai", english: "homework" },
      { kanji: "話題", kana: "わだい", romaji: "wadai", english: "topic" }
    ]
  },

  {
    japanese: "試",
    hiragana: "ためす",
    romaji: "tamesu",
    english: "try, test",
    icon: "🧪",
    onyomiJa: "シ",
    onyomiRomaji: "shi",
    kunyomiJa: "ためす",
    kunyomiRomaji: "tamesu",
    examples: [
      { kanji: "試合", kana: "しあい", romaji: "shiai", english: "match, game" },
      { kanji: "試験", kana: "しけん", romaji: "shiken", english: "examination" },
      { kanji: "入試", kana: "にゅうし", romaji: "nyuushi", english: "entrance examination" },
      { kanji: "試す", kana: "ためす", romaji: "tamesu", english: "to try" }
    ]
  },

  {
    japanese: "験",
    hiragana: "けん",
    romaji: "ken",
    english: "examine, experience",
    icon: "📝",
    onyomiJa: "ケン",
    onyomiRomaji: "ken",
    kunyomiJa: null,
    kunyomiRomaji: null,
    examples: [
      { kanji: "試験", kana: "しけん", romaji: "shiken", english: "examination" },
      { kanji: "実験", kana: "じっけん", romaji: "jikken", english: "experiment" },
      { kanji: "経験", kana: "けいけん", romaji: "keiken", english: "experience" },
      { kanji: "受験する", kana: "じゅけんする", romaji: "juken suru", english: "to take an examination" }
    ]
  },

  {
    japanese: "質",
    hiragana: "しつ",
    romaji: "shitsu",
    english: "quality",
    icon: "⭐",
    onyomiJa: "シツ",
    onyomiRomaji: "shitsu",
    kunyomiJa: "しつ",
    kunyomiRomaji: "shitsu",
    examples: [
      { kanji: "質問する", kana: "しつもんする", romaji: "shitsumon suru", english: "to ask a question" },
      { kanji: "品質", kana: "ひんしつ", romaji: "hinshitsu", english: "quality" }
    ]
  },

  {
    japanese: "合",
    hiragana: "あう",
    romaji: "au",
    english: "fit, combine",
    icon: "🤝",
    onyomiJa: "ゴウ・ガッ",
    onyomiRomaji: "gou・gatsu",
    kunyomiJa: "あう",
    kunyomiRomaji: "au",
    examples: [
      { kanji: "間に合う", kana: "まにあう", romaji: "maniau", english: "to be in time" },
      { kanji: "試合", kana: "しあい", romaji: "shiai", english: "match, game" },
      { kanji: "場合", kana: "ばあい", romaji: "baai", english: "case" },
      { kanji: "都合がいい", kana: "つごうがいい", romaji: "tsugou ga ii", english: "convenient" }
    ]
  },

  {
    japanese: "答",
    hiragana: "こたえる",
    romaji: "kotaeru",
    english: "answer",
    icon: "💬",
    onyomiJa: "トウ",
    onyomiRomaji: "tou",
    kunyomiJa: "こたえる",
    kunyomiRomaji: "kotaeru",
    examples: [
      { kanji: "答える", kana: "こたえる", romaji: "kotaeru", english: "to answer" },
      { kanji: "答え", kana: "こたえ", romaji: "kotae", english: "answer" },
      { kanji: "解答", kana: "かいとう", romaji: "kaitou", english: "answer, solution" }
    ]
  },

  {
    japanese: "用",
    hiragana: "もちいる",
    romaji: "mochiiru",
    english: "use, business",
    icon: "🛠️",
    onyomiJa: "ヨウ",
    onyomiRomaji: "you",
    kunyomiJa: "もちいる",
    kunyomiRomaji: "mochiiru",
    examples: [
      { kanji: "用事", kana: "ようじ", romaji: "youji", english: "business, errand" },
      { kanji: "利用する", kana: "りようする", romaji: "riyou suru", english: "to use" },
      { kanji: "子ども用", kana: "こどもよう", romaji: "kodomoyou", english: "for children" },
      { kanji: "使用禁止", kana: "しようきんし", romaji: "shiyou kinshi", english: "do not use" }
    ]
  },

  {
    japanese: "紙",
    hiragana: "かみ",
    romaji: "kami",
    english: "paper",
    icon: "📄",
    onyomiJa: "シ",
    onyomiRomaji: "shi",
    kunyomiJa: "かみ",
    kunyomiRomaji: "kami",
    examples: [
      { kanji: "紙", kana: "かみ", romaji: "kami", english: "paper" },
      { kanji: "手紙", kana: "てがみ", romaji: "tegami", english: "letter" },
      { kanji: "コピー用紙", kana: "コピーようし", romaji: "kopii youshi", english: "copy paper" },
      { kanji: "新聞紙", kana: "しんぶんし", romaji: "shinbunshi", english: "newspaper" }
    ]
  },

  {
    japanese: "意",
    hiragana: "かんがえ",
    romaji: "kangae",
    english: "thought, intention",
    icon: "💭",
    onyomiJa: "イ",
    onyomiRomaji: "i",
    kunyomiJa: "かんがえ",
    kunyomiRomaji: "kangae",
    examples: [
      { kanji: "意味", kana: "いみ", romaji: "imi", english: "meaning" },
      { kanji: "注意する", kana: "ちゅういする", romaji: "chuui suru", english: "to pay attention" },
      { kanji: "用意する", kana: "よういする", romaji: "youi suru", english: "to prepare" },
      { kanji: "意見", kana: "いけん", romaji: "iken", english: "opinion" }
    ]
  }
],
"20":[
  {
    japanese: "引",
    hiragana: "ひく",
    romaji: "hiku",
    english: "pull",
    icon: "↩️",
    onyomiJa: "イン",
    onyomiRomaji: "in",
    kunyomiJa: "ひく",
    kunyomiRomaji: "hiku",
    examples: [
      { kanji: "引く", kana: "ひく", romaji: "hiku", english: "to pull" },
      { kanji: "引き出し", kana: "ひきだし", romaji: "hikidashi", english: "drawer / withdrawal" },
      { kanji: "引力", kana: "いんりょく", romaji: "inryoku", english: "gravity" }
    ]
  },

  {
    japanese: "開",
    hiragana: "あける",
    romaji: "akeru",
    english: "open",
    icon: "🚪",
    onyomiJa: "カイ",
    onyomiRomaji: "kai",
    kunyomiJa: "あける・ひらく",
    kunyomiRomaji: "akeru・hiraku",
    examples: [
      { kanji: "開ける", kana: "あける", romaji: "akeru", english: "to open" },
      { kanji: "開く", kana: "ひらく", romaji: "hiraku", english: "to open" },
      { kanji: "開店", kana: "かいてん", romaji: "kaiten", english: "opening of a shop" },
      { kanji: "開始する", kana: "かいしする", romaji: "kaishi suru", english: "to start" }
    ]
  },

  {
    japanese: "閉",
    hiragana: "しめる",
    romaji: "shimeru",
    english: "close",
    icon: "🔒",
    onyomiJa: "ヘイ",
    onyomiRomaji: "hei",
    kunyomiJa: "しめる・とじる",
    kunyomiRomaji: "shimeru・tojiru",
    examples: [
      { kanji: "閉める", kana: "しめる", romaji: "shimeru", english: "to close" },
      { kanji: "閉じる", kana: "とじる", romaji: "tojiru", english: "to close" },
      { kanji: "閉館する", kana: "へいかんする", romaji: "heikan suru", english: "to close facilities" },
      { kanji: "閉会式", kana: "へいかいしき", romaji: "heikaishiki", english: "closing ceremony" }
    ]
  },

  {
    japanese: "去",
    hiragana: "さる",
    romaji: "saru",
    english: "leave, go away",
    icon: "🚶",
    onyomiJa: "キョ・コ",
    onyomiRomaji: "kyo・ko",
    kunyomiJa: "さる",
    kunyomiRomaji: "saru",
    examples: [
      { kanji: "去年", kana: "きょねん", romaji: "kyonen", english: "last year" },
      { kanji: "過去", kana: "かこ", romaji: "kako", english: "the past" },
      { kanji: "消去", kana: "しょうきょ", romaji: "shoukyo", english: "erasing" }
    ]
  },

  {
    japanese: "死",
    hiragana: "しぬ",
    romaji: "shinu",
    english: "die",
    icon: "💀",
    onyomiJa: "シ",
    onyomiRomaji: "shi",
    kunyomiJa: "しぬ",
    kunyomiRomaji: "shinu",
    examples: [
      { kanji: "死ぬ", kana: "しぬ", romaji: "shinu", english: "to die" },
      { kanji: "死者", kana: "ししゃ", romaji: "shisha", english: "the dead" },
      { kanji: "急死", kana: "きゅうし", romaji: "kyuushi", english: "sudden death" },
      { kanji: "病死", kana: "びょうし", romaji: "byoushi", english: "death from disease" }
    ]
  },

  {
    japanese: "集",
    hiragana: "あつめる",
    romaji: "atsumeru",
    english: "collect, gather",
    icon: "📚",
    onyomiJa: "シュウ",
    onyomiRomaji: "shuu",
    kunyomiJa: "あつめる・あつまる",
    kunyomiRomaji: "atsumeru・atsumaru",
    examples: [
      { kanji: "集める", kana: "あつめる", romaji: "atsumeru", english: "to collect" },
      { kanji: "集まる", kana: "あつまる", romaji: "atsumaru", english: "to gather" },
      { kanji: "文集", kana: "ぶんしゅう", romaji: "bunshuu", english: "miscellany" },
      { kanji: "集合する", kana: "しゅうごうする", romaji: "shuugou suru", english: "to get together" }
    ]
  },

  {
    japanese: "知",
    hiragana: "しる",
    romaji: "shiru",
    english: "know",
    icon: "🧠",
    onyomiJa: "チ",
    onyomiRomaji: "chi",
    kunyomiJa: "しる",
    kunyomiRomaji: "shiru",
    examples: [
      { kanji: "知る", kana: "しる", romaji: "shiru", english: "to know" },
      { kanji: "知り合い", kana: "しりあい", romaji: "shiriai", english: "acquaintance" },
      { kanji: "通知", kana: "つうち", romaji: "tsuuchi", english: "notice" },
      { kanji: "知識", kana: "ちしき", romaji: "chishiki", english: "knowledge" }
    ]
  },

  {
    japanese: "売",
    hiragana: "うる",
    romaji: "uru",
    english: "sell",
    icon: "🛒",
    onyomiJa: "バイ",
    onyomiRomaji: "bai",
    kunyomiJa: "うる",
    kunyomiRomaji: "uru",
    examples: [
      { kanji: "売る", kana: "うる", romaji: "uru", english: "to sell" },
      { kanji: "売店", kana: "ばいてん", romaji: "baiten", english: "stand, kiosk" },
      { kanji: "売り場", kana: "うりば", romaji: "uriba", english: "sales floor" },
      { kanji: "自動販売機", kana: "じどうはんばいき", romaji: "jidouhanbaiki", english: "vending machine" }
    ]
  },

  {
    japanese: "説",
    hiragana: "とく",
    romaji: "toku",
    english: "explain",
    icon: "🗣️",
    onyomiJa: "セツ",
    onyomiRomaji: "setsu",
    kunyomiJa: "とく",
    kunyomiRomaji: "toku",
    examples: [
      { kanji: "説明する", kana: "せつめいする", romaji: "setsumei suru", english: "to explain" },
      { kanji: "小説", kana: "しょうせつ", romaji: "shousetsu", english: "novel" }
    ]
  },

  {
    japanese: "思",
    hiragana: "おもう",
    romaji: "omou",
    english: "think",
    icon: "💭",
    onyomiJa: "シ",
    onyomiRomaji: "shi",
    kunyomiJa: "おもう",
    kunyomiRomaji: "omou",
    examples: [
      { kanji: "思う", kana: "おもう", romaji: "omou", english: "to think" },
      { kanji: "思い出す", kana: "おもいだす", romaji: "omoidasu", english: "to remember" },
      { kanji: "思い出", kana: "おもいで", romaji: "omoide", english: "memory" },
      { kanji: "思想", kana: "しそう", romaji: "shisou", english: "thought, idea" }
    ]
  }
]
};

export default kanjiData;
