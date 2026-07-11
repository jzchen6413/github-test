const STORAGE_KEY = "vocab-coach-known-words";
const QUIZ_STATS_KEY = "vocab-coach-quiz-stats";

let currentIndex = 0;
let knownWords = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
let quizStats = JSON.parse(localStorage.getItem(QUIZ_STATS_KEY) || "null") || { answered: 0, correct: 0 };

const cardEl = document.getElementById("card");
const cardEmoji = document.getElementById("card-emoji");
const cardWord = document.getElementById("card-word");
const cardIpa = document.getElementById("card-ipa");
const cardPos = document.getElementById("card-pos");
const backWord = document.getElementById("back-word");
const meaningZh = document.getElementById("meaning-zh");
const meaningEn = document.getElementById("meaning-en");
const exampleEmoji = document.getElementById("example-emoji");
const exampleText = document.getElementById("example-text");
const storyText = document.getElementById("story-text");
const progressLabel = document.getElementById("progress-label");
const statKnown = document.getElementById("stat-known");
const statQuiz = document.getElementById("stat-quiz");
const knownBtn = document.getElementById("known-btn");

function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("這個瀏覽器不支援語音合成 (Web Speech API)。");
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

function saveKnown() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...knownWords]));
}

function saveQuizStats() {
  localStorage.setItem(QUIZ_STATS_KEY, JSON.stringify(quizStats));
}

function renderStats() {
  statKnown.textContent = `👁️ 已學會 ${knownWords.size} / ${WORDS.length}`;
  if (quizStats.answered === 0) {
    statQuiz.textContent = "🎯 累計正確率 —（尚未作答）";
  } else {
    const pct = Math.round((quizStats.correct / quizStats.answered) * 100);
    statQuiz.textContent = `🎯 累計正確率 ${pct}%（共作答 ${quizStats.answered} 題）`;
  }
}

function renderCard() {
  const w = WORDS[currentIndex];
  cardEl.classList.remove("flipped");

  cardEmoji.textContent = w.emoji;
  cardWord.textContent = w.word;
  cardIpa.textContent = w.ipa;
  cardPos.textContent = w.pos;

  backWord.textContent = `${w.word} ${w.pos}`;
  meaningZh.textContent = w.meaningZh;
  meaningEn.textContent = w.meaningEn;
  exampleEmoji.textContent = w.emoji;
  exampleText.textContent = w.example;
  storyText.textContent = w.story;

  progressLabel.textContent = `${currentIndex + 1} / ${WORDS.length}`;
  knownBtn.classList.toggle("is-known", knownWords.has(w.word));
  knownBtn.textContent = knownWords.has(w.word) ? "✓ 已學會" : "標記已學會";
  renderStats();
}

function flipCard() {
  cardEl.classList.toggle("flipped");
}

function goTo(delta) {
  currentIndex = (currentIndex + delta + WORDS.length) % WORDS.length;
  renderCard();
}

function toggleKnown() {
  const w = WORDS[currentIndex];
  if (knownWords.has(w.word)) {
    knownWords.delete(w.word);
  } else {
    knownWords.add(w.word);
  }
  saveKnown();
  renderCard();
}

cardEl.addEventListener("click", flipCard);
document.getElementById("prev-btn").addEventListener("click", (e) => { e.stopPropagation(); goTo(-1); });
document.getElementById("next-btn-card").addEventListener("click", (e) => { e.stopPropagation(); goTo(1); });
document.getElementById("speak-front").addEventListener("click", (e) => {
  e.stopPropagation();
  speak(WORDS[currentIndex].word);
});
document.getElementById("speak-back").addEventListener("click", (e) => {
  e.stopPropagation();
  speak(WORDS[currentIndex].example);
});
knownBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleKnown(); });

// ---- Quiz mode ----
let quizIndex = 0;
let quizOrder = [];
let score = 0;
let answered = 0;

const quizWordEl = document.getElementById("quiz-word");
const quizOptionsEl = document.getElementById("quiz-options");
const quizProgressEl = document.getElementById("quiz-progress");
const quizScoreEl = document.getElementById("quiz-score");
const nextBtn = document.getElementById("next-quiz-btn");

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startQuiz() {
  quizOrder = shuffle(WORDS.map((_, i) => i));
  quizIndex = 0;
  score = 0;
  answered = 0;
  renderQuiz();
}

function renderQuiz() {
  nextBtn.classList.remove("show");
  const idx = quizOrder[quizIndex];
  const correct = WORDS[idx];
  quizWordEl.textContent = correct.word;
  quizProgressEl.textContent = `第 ${quizIndex + 1} / ${WORDS.length} 題 · ${correct.pos}`;

  const distractors = shuffle(
    WORDS.filter((w) => w.word !== correct.word)
  ).slice(0, 3).map((w) => w.meaningZh);
  const options = shuffle([correct.meaningZh, ...distractors]);

  quizOptionsEl.innerHTML = "";
  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(btn, opt, correct.meaningZh));
    quizOptionsEl.appendChild(btn);
  });

  quizScoreEl.textContent = `本輪分數：${score} / ${answered}`;
}

function selectAnswer(btn, chosen, correctAnswer) {
  const allBtns = quizOptionsEl.querySelectorAll(".quiz-option");
  allBtns.forEach((b) => (b.disabled = true));

  answered++;
  quizStats.answered++;
  if (chosen === correctAnswer) {
    score++;
    quizStats.correct++;
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
    allBtns.forEach((b) => {
      if (b.textContent === correctAnswer) b.classList.add("correct");
    });
  }
  saveQuizStats();
  quizScoreEl.textContent = `本輪分數：${score} / ${answered}`;
  renderStats();
  nextBtn.classList.add("show");
}

nextBtn.addEventListener("click", () => {
  quizIndex = (quizIndex + 1) % quizOrder.length;
  if (quizIndex === 0) {
    quizOrder = shuffle(quizOrder);
  }
  renderQuiz();
});

// ---- Tabs ----
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("active");
    if (btn.dataset.target === "quiz-panel") {
      startQuiz();
    }
  });
});

renderCard();
