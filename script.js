let currentUser = null;
let acertos = 0;
let usedQuestions = [];
let currentQuestionIndex = null;
let respondido = false;

let termoAceito = false;

// --- FUNÇÕES DO TERMO ---
function aceitarTermo() {
  termoAceito = true;
  document.getElementById("username").disabled = false;
  document.getElementById("entrar-btn").disabled = false;
  alert("Você aceitou o termo. Agora pode prosseguir.");
}

function recusarTermo() {
  termoAceito = false;
  document.getElementById("username").disabled = true;
  document.getElementById("entrar-btn").disabled = true;
  alert("Você não aceitou o termo. Não poderá participar do quiz.");
}

// --- TELAS ---
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function showHowToPlay() { showScreen('howto-screen'); }
function backToLogin() { showScreen('login-screen'); }
function backToMenu() { showScreen('menu-screen'); }

function showAcertos() {
  document.getElementById('acertos-count').textContent =
    `${currentUser}, você acertou ${acertos} perguntas! 🎉`;
  showScreen('acertos-screen');
}

// --- LOGIN ---
function login() {
  if (!termoAceito) return alert("Você precisa aceitar o termo antes de continuar.");

  const name = document.getElementById('username').value.trim();
  if (!name) return alert("Digite seu nome!");
  
  currentUser = name;
  acertos = 0;
  usedQuestions = [];
  document.getElementById('playerName').textContent = currentUser;
  showScreen('menu-screen');
}

function logout() {
  currentUser = null;
  acertos = 0;
  usedQuestions = [];
  showScreen('login-screen');
}

// --- QUIZ ---
const questions = [
  { 
    q: "Quem foi a pessoa que ajudou a decodificar o DNA?",
    a: ["Rosalind Franklin","Marie Curie","Ada Lovelace","James Watson","Francis Crick"],
    c: 0,
    e: "Rosalind Franklin foi essencial ao produzir a famosa Fotografia 51."
  },
  { 
    q: "Em que ano o casamento homoafetivo foi regulamentado no Brasil?", 
    a: ["2008","2011","2013","2017"], 
    c: 2,
    e: "O casamento homoafetivo foi reconhecido oficialmente em 2013."
  },
];

function drawQuestion() {
  respondido = false;
  document.getElementById("explicacao").style.display = "none";
  document.getElementById("next-btn").style.display = "none";

  if (usedQuestions.length === questions.length) {
    alert("Acabaram as perguntas!");
    return;
  }

  let index;
  do {
    index = Math.floor(Math.random() * questions.length);
  } while (usedQuestions.includes(index));

  usedQuestions.push(index);
  currentQuestionIndex = index;

  const q = questions[index];
  document.getElementById('question-area').textContent = q.q;

  const answersDiv = document.getElementById('answers');
  answersDiv.innerHTML = '';

  q.a.forEach((ans, i) => {
    const btn = document.createElement('button');
    btn.textContent = ans;
    btn.onclick = () => verifyAnswer(i);
    answersDiv.appendChild(btn);
  });
}

function verifyAnswer(i) {
  if (respondido) return;
  respondido = true;

  const q = questions[currentQuestionIndex];
  const explicacao = document.getElementById("explicacao");

  if (i === q.c) {
    acertos++;
    explicacao.innerHTML = `<b>✔️ Resposta correta!</b><br>${q.e}`;
    explicacao.style.background = "#d5ffd5";
  } else {
    explicacao.innerHTML = `<b>❌ Resposta errada!</b><br>${q.e}`;
    explicacao.style.background = "#ffd5d5";
  }

  explicacao.style.display = "block";
  document.getElementById("next-btn").style.display = "inline-block";
}

function nextQuestion() { drawQuestion(); }

function startGame() {
  showScreen('game-screen');
  drawQuestion();
}
