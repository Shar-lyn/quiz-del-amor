const questions = [
  {
    question: "¿Dónde fue nuestra primera cita? 💕",
    answers: ["En un restaurante", "En el parque", "En la discoteca", "En mi casa"],
    correct: 0
  },
  {
    question: "¿Qué día celebramos nuestro aniversario? 🎉",
    answers: ["14 de febrero", "8 de diciembre", "23 de julio", "1 de enero"],
    correct: 1
  },
  {
    question: "¿Cuál es mi comida favorita? 🍝",
    answers: ["Pizza", "Sushi", "Papas fritas", "Pasta"],
    correct: 2
  },
  {
    question: "¿Qué frase digo más seguido? 😄",
    answers: ["Te amo", "Tengo hambre", "Tengo sueño", "Vamos a dormir"],
    correct: 2
  },
  {
    question: "¿Cuál es mi apodo para ti? 💖",
    answers: ["Cariño", "Amor", "Rata", "Mi vida"],
    correct: 2
  },
  {
    question: "¿Qué me gusta de ti? 💖",
    answers: ["Tu sonrisa", "Tu paciencia", "Tu forma de pensar", "Todo"],
    correct: 3
  },
  {
    question: "¿Qué comí la primera vez que salimos? 💖",
    answers: ["Pizza", "Chaufa salvaje", "Hamburguesa", "Ensalada"],
    correct: 1
  },
  {
    question: "¿Qué me gusta tomar? 💖",
    answers: ["Agua", "Refresco", "Tragos", "Café"],
    correct: 3
  }
];

// Elementos del DOM
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const startBtn = document.getElementById("start-btn");
const questionElement = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultContainer = document.getElementById("result");
const scoreElement = document.getElementById("score");
const messageElement = document.querySelector(".message");
const restartBtn = document.getElementById("restart-btn");

// Variables del juego
let currentQuestionIndex = 0;
let score = 0;

// Crear corazones flotantes
function createHearts() {
  const container = document.querySelector('body');
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDelay = Math.random() * 5 + 's';
    heart.style.width = Math.random() * 30 + 10 + 'px';
    heart.style.height = heart.style.width;
    container.appendChild(heart);
  }
}

// Crear confeti
function createConfetti() {
  const container = document.querySelector('body');
  const colors = ['#ff6b8b', '#ffa726', '#66bb6a', '#42a5f5', '#ab47bc'];
  
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.animationDelay = Math.random() * 2 + 's';
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.width = Math.random() * 10 + 5 + 'px';
    confetti.style.height = confetti.style.width;
    container.appendChild(confetti);
    
    setTimeout(() => {
      confetti.remove();
    }, 5000);
  }
}

// Iniciar el quiz
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultContainer.classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  showQuestion();
}

// Mostrar pregunta actual
function showQuestion() {
  const question = questions[currentQuestionIndex];
  questionElement.textContent = question.question;
  answersContainer.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.addEventListener("click", () => selectAnswer(index));
    answersContainer.appendChild(button);
  });

  nextBtn.classList.add("hidden");
}

// Seleccionar respuesta
function selectAnswer(selectedIndex) {
  const question = questions[currentQuestionIndex];
  const buttons = answersContainer.querySelectorAll("button");

  buttons.forEach((button, index) => {
    if (index === question.correct) {
      button.classList.add("correct");
    } else if (index === selectedIndex && index !== question.correct) {
      button.classList.add("wrong");
    }
    button.disabled = true;
  });

  if (selectedIndex === question.correct) {
    score++;
  }

  nextBtn.classList.remove("hidden");
}

// Evento para comenzar el juego
startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  createHearts();
  startQuiz();
});

// Siguiente pregunta
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// Mostrar resultados
function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  resultContainer.classList.remove("hidden");
  
  createConfetti();

  scoreElement.textContent = `Tu puntuación: ${score} / ${questions.length}`;
  
  if (score === questions.length) {
    messageElement.textContent = "¡PERFECTO! 💘 Eres el amor de mi vida y me conoces mejor que nadie. Te amo con todo mi corazón. 💕";
    createConfetti();
  } else if (score >= 6) {
    messageElement.textContent = "¡Increíble! 💕 Casi perfecto, demuestras que me prestas atención. Te amo mucho, mi vida. 😘";
  } else if (score >= 4) {
    messageElement.textContent = "Buen trabajo 💖, pero parece que necesitas repasar algunos detalles de nuestra historia. ¡Te amo igual! 😊";
  } else {
    messageElement.textContent = "Mmm... creo que necesitamos más citas para que me conozcas mejor 😜 ¡Pero te amo igual, mi rata! 💕";
  }
}

// Reiniciar juego
restartBtn.addEventListener("click", () => {
  quizScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});

// Iniciar corazones en la pantalla de inicio
document.addEventListener('DOMContentLoaded', createHearts);