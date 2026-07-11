// 示範用單字資料（10-20 個），模擬影片中「AI 把單字表轉成記憶教練」的產出格式。
// 真實情境下這些欄位（記憶故事、例句、圖片描述）可以請 Gemini / NotebookLM 幫你批次生成。
const WORDS = [
  {
    word: "Ephemeral",
    ipa: "/ɪˈfem.ər.əl/",
    pos: "adj.",
    meaningZh: "短暫的、稍縱即逝的",
    meaningEn: "lasting for a very short time",
    example: "The cherry blossoms were ephemeral, blooming brilliantly for barely a week before the petals fell.",
    emoji: "🌸",
    story: "櫻花每年只盛開短短一週就凋謝，那份稍縱即逝的美麗，就是 ephemeral。"
  },
  {
    word: "Resilient",
    ipa: "/rɪˈzɪl.i.ənt/",
    pos: "adj.",
    meaningZh: "有韌性的、能快速恢復的",
    meaningEn: "able to recover quickly from difficulties",
    example: "Bamboo bends in the storm but never breaks — a symbol of being resilient.",
    emoji: "🎋",
    story: "想像竹子在颱風中被吹彎，風停後又彈回站直，這種「彈回來」的力量就是 resilient。"
  },
  {
    word: "Ubiquitous",
    ipa: "/juːˈbɪk.wɪ.təs/",
    pos: "adj.",
    meaningZh: "無所不在的",
    meaningEn: "present or found everywhere",
    example: "Smartphones have become ubiquitous — almost everyone owns one.",
    emoji: "📱",
    story: "You-bik-witus → 諧音「你逼我都是」，想像手機無論走到哪都「逼逼」響，無所不在。"
  },
  {
    word: "Meticulous",
    ipa: "/mɪˈtɪk.jə.ləs/",
    pos: "adj.",
    meaningZh: "一絲不苟的、極度細心的",
    meaningEn: "showing great attention to detail",
    example: "The watchmaker was meticulous, checking every tiny gear twice.",
    emoji: "🔍",
    story: "想像鐘錶師傅拿著放大鏡，一顆一顆螺絲仔細檢查，絕不放過任何細節。"
  },
  {
    word: "Eloquent",
    ipa: "/ˈel.ə.kwənt/",
    pos: "adj.",
    meaningZh: "雄辯的、口才流利的",
    meaningEn: "fluent and persuasive in speaking",
    example: "Her eloquent speech moved the entire audience to tears.",
    emoji: "🎤",
    story: "El-o-quent 諧音「愛裸秦」→ 想像演講者站在台上侃侃而談，字字動人，全場鼓掌。"
  },
  {
    word: "Ambiguous",
    ipa: "/æmˈbɪɡ.ju.əs/",
    pos: "adj.",
    meaningZh: "模稜兩可的、含糊不清的",
    meaningEn: "open to more than one interpretation",
    example: "His answer was as ambiguous as a foggy crossroads — nobody could tell which direction he really meant.",
    emoji: "🌫️",
    story: "想像一團濃霧籠罩十字路口，看不清該往左還是往右 —— 意義不明，就是 ambiguous。"
  },
  {
    word: "Procrastinate",
    ipa: "/proʊˈkræs.tɪ.neɪt/",
    pos: "v.",
    meaningZh: "拖延",
    meaningEn: "to delay doing something that should be done",
    example: "I always procrastinate until the deadline is one hour away.",
    emoji: "⏰",
    story: "Pro-crastinate 諧音「拖累使呆」→ 想像鬧鐘響了又按掉貪睡鍵，事情一拖再拖。"
  },
  {
    word: "Serendipity",
    ipa: "/ˌser.ənˈdɪp.ə.ti/",
    pos: "n.",
    meaningZh: "意外的驚喜、機緣巧合",
    meaningEn: "finding something good without looking for it",
    example: "She wasn't searching for anything, but spotting a four-leaf clover on her walk felt like pure serendipity.",
    emoji: "🍀",
    story: "想像走在路上不小心踢到一枚四葉幸運草，沒有刻意尋找，卻幸運地遇見它。"
  },
  {
    word: "Tenacious",
    ipa: "/təˈneɪ.ʃəs/",
    pos: "adj.",
    meaningZh: "頑強的、不屈不撓的",
    meaningEn: "holding firmly to something, persistent",
    example: "The tenacious puppy clamped its jaw on the rope and refused to let go, no matter how hard we pulled.",
    emoji: "🐾",
    story: "想像一隻小狗咬住繩子的一端，無論怎麼拉都死死不放 —— 那股堅持就是 tenacious。"
  },
  {
    word: "Candid",
    ipa: "/ˈkæn.dɪd/",
    pos: "adj.",
    meaningZh: "坦率的、直言不諱的",
    meaningEn: "truthful and straightforward",
    example: "I appreciate your candid feedback, even if it's hard to hear.",
    emoji: "💬",
    story: "想像朋友沒有濾鏡、素顏直說真心話的樣子（candid photo 也是「不擺拍」的意思）。"
  },
  {
    word: "Meager",
    ipa: "/ˈmiː.ɡɚ/",
    pos: "adj.",
    meaningZh: "微薄的、貧乏的",
    meaningEn: "very small in amount, insufficient",
    example: "They survived on a meager diet of rice and water during the trip.",
    emoji: "🥣",
    story: "想像一個空盪盪的碗裡只剩幾粒米，少得可憐 —— 這種「少」就是 meager。"
  },
  {
    word: "Vivid",
    ipa: "/ˈvɪv.ɪd/",
    pos: "adj.",
    meaningZh: "生動的、鮮明的",
    meaningEn: "producing powerful feelings or clear images in the mind",
    example: "The double rainbow after the storm was so vivid that everyone stopped to take photos.",
    emoji: "🌈",
    story: "想像一道色彩飽和到炸裂的彩虹畫面，鮮明到讓人過目不忘，那就是 vivid。"
  }
];
