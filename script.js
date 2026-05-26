const questions = [
  {
    text: "日本の国旗に描かれている丸い赤い部分は何を象徴しているでしょうか？",
    choices: ["太陽", "月", "桜", "富士山"],
    answer: 0,
  },
  {
    text: "春分の日と秋分の日に共通しているのはどれでしょうか？",
    choices: ["海に感謝する", "祖先を祀る", "昼と夜の長さがほぼ同じ", "新年を祝う"],
    answer: 2,
  },
  {
    text: "次のうち、日本の通貨単位として正しいものはどれですか？",
    choices: ["ウォン", "ドル", "ユーロ", "円"],
    answer: 3,
  },
  {
    text: "日本で最も高い山の名前は何でしょうか？",
    choices: ["富士山", "槍ヶ岳", "北岳", "御嶽山"],
    answer: 0,
  },
  {
    text: "1年を365日とする暦を何と言いますか？",
    choices: ["太陰暦", "太陽暦", "旧暦", "月齢暦"],
    answer: 1,
  },
  {
    text: "地球が太陽の周りを一周するのにかかる約日数は何日でしょうか？",
    choices: ["365日", "24時間", "7日", "100日"],
    answer: 0,
  },
  {
    text: "日本の首都はどこですか？",
    choices: ["大阪", "京都", "東京", "名古屋"],
    answer: 2,
  },
  {
    text: "水の沸点は海面上で何度ですか？",
    choices: ["90℃", "100℃", "110℃", "120℃"],
    answer: 1,
  },
  {
    text: "1週間は何日間ありますか？",
    choices: ["5日", "6日", "7日", "8日"],
    answer: 2,
  },
  {
    text: "日本の祝日で、こどもの成長を祝う日は何月何日ですか？",
    choices: ["5月5日", "4月29日", "7月7日", "11月3日"],
    answer: 0,
  },
];

const questionNumberEl = document.getElementById('question-number');
const questionTextEl = document.getElementById('question-text');
const choicesEl = document.getElementById('choices');
const feedbackEl = document.getElementById('feedback');
const nextButton = document.getElementById('next-button');
const resultCard = document.getElementById('result-card');
const quizCard = document.getElementById('quiz-card');
const resultText = document.getElementById('result-text');
const restartButton = document.getElementById('restart-button');

let currentIndex = 0;
let score = 0;
let answered = false;

function loadQuestion() {
  const current = questions[currentIndex];
  questionNumberEl.textContent = `第${currentIndex + 1}問`;
  questionTextEl.textContent = current.text;
  feedbackEl.textContent = '選択肢から答えを選んでください。';
  feedbackEl.className = 'feedback';
  choicesEl.innerHTML = '';
  nextButton.disabled = true;
  answered = false;

  current.choices.forEach((choice, index) => {
    const button = document.createElement('button');
    button.textContent = choice;
    button.className = 'choice-button';
    button.type = 'button';
    button.addEventListener('click', () => selectAnswer(index, button));
    choicesEl.appendChild(button);
  });
}

function selectAnswer(index, button) {
  if (answered) return;
  answered = true;

  const current = questions[currentIndex];
  const buttons = choicesEl.querySelectorAll('.choice-button');

  buttons.forEach((btn, btnIndex) => {
    btn.disabled = true;
    if (btnIndex === current.answer) {
      btn.classList.add('correct');
    }
    if (btnIndex === index && btnIndex !== current.answer) {
      btn.classList.add('incorrect');
    }
  });

  if (index === current.answer) {
    score += 1;
    feedbackEl.textContent = '正解です！よくできました。';
    feedbackEl.classList.add('correct');
  } else {
    feedbackEl.textContent = `不正解です。正解は「${current.choices[current.answer]}」です。`;
    feedbackEl.classList.add('incorrect');
  }

  nextButton.disabled = false;
}

function showResult() {
  quizCard.classList.add('hidden');
  resultCard.classList.remove('hidden');
  resultText.textContent = `${questions.length}問中${score}問正解でした。`;
}

function handleNext() {
  currentIndex += 1;
  if (currentIndex >= questions.length) {
    showResult();
  } else {
    loadQuestion();
  }
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  quizCard.classList.remove('hidden');
  resultCard.classList.add('hidden');
  loadQuestion();
}

nextButton.addEventListener('click', handleNext);
restartButton.addEventListener('click', restartQuiz);

loadQuestion();
