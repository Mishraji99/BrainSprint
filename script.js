

const quizData = {
    tech: [
        {
            q: "What does HTML stand for?",
            options: [
                "HyperText Markup Language",
                "HighTech Machine Learning",
                "Hyperlink Text Management",
                "Home Tool Markup Language"
            ],
            answer: 0
        },
        {
            q: "Which language runs natively in the web browser?",
            options: ["Python", "C++", "JavaScript", "Java"],
            answer: 2
        },
        {
            q: "What does CSS control on a webpage?",
            options: [
                "Database logic",
                "Styling and layout",
                "Server routing",
                "File compression"
            ],
            answer: 1
        },
        {
            q: "Which symbol is used for comments in JavaScript?",
            options: [
                "<!-- -->",
                "# comment",
                "// comment",
                "** comment"
            ],
            answer: 2
        },
        {
            q: "What does CPU stand for?",
            options: [
                "Central Process Unit",
                "Central Processing Unit",
                "Computer Personal Unit",
                "Core Processing Utility"
            ],
            answer: 1
        }
    ],

    science: [
        {
            q: "Which planet is known as the Red Planet?",
            options: ["Venus", "Jupiter", "Mars", "Saturn"],
            answer: 2
        },
        {
            q: "What is the chemical symbol for water?",
            options: ["O2", "H2O", "CO2", "NaCl"],
            answer: 1
        },
        {
            q: "How many bones are in the adult human body?",
            options: ["186", "206", "226", "256"],
            answer: 1
        },
        {
            q: "What gas do plants absorb from the atmosphere?",
            options: [
                "Oxygen",
                "Nitrogen",
                "Carbon Dioxide",
                "Helium"
            ],
            answer: 2
        },
        {
            q: "What is the speed of light approximately?",
            options: [
                "300,000 km/s",
                "150,000 km/s",
                "30,000 km/s",
                "3,000 km/s"
            ],
            answer: 0
        }
    ],

    general: [
        {
            q: "Which is the largest ocean on Earth?",
            options: [
                "Atlantic Ocean",
                "Indian Ocean",
                "Arctic Ocean",
                "Pacific Ocean"
            ],
            answer: 3
        },
        {
            q: "How many continents are there on Earth?",
            options: ["5", "6", "7", "8"],
            answer: 2
        },
        {
            q: "Which country is home to Mount Fuji?",
            options: [
                "China",
                "South Korea",
                "Japan",
                "Thailand"
            ],
            answer: 2
        },
        {
            q: "What is the hardest natural substance on Earth?",
            options: ["Gold", "Iron", "Diamond", "Quartz"],
            answer: 2
        },
        {
            q: "Which instrument measures atmospheric pressure?",
            options: [
                "Thermometer",
                "Barometer",
                "Speedometer",
                "Altimeter"
            ],
            answer: 1
        }
    ]
};


/* ==============================
   DOM ELEMENTS
================================ */

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const categorySelect = document.getElementById("category-select");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const questionCount = document.getElementById("question-count");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");

const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");

const feedbackText = document.getElementById("feedback-text");
const finalScore = document.getElementById("final-score");
const performanceMsg = document.getElementById("performance-msg");
const highScoreBadge = document.getElementById("high-score-badge");


/* ==============================
   GAME VARIABLES
================================ */

let currentQuestions = [];
let currentIndex = 0;
let score = 0;

let timeLeft = 15;

let timerInterval = null;
let nextQuestionTimeout = null;

let questionLocked = false;
let gameActive = false;

let bestScore = 0;

try {
    bestScore = Number(
        localStorage.getItem("brainsprint_best")
    ) || 0;
} catch (error) {
    console.warn("Local storage is unavailable.");
}

highScoreBadge.textContent = `Best: ${bestScore}`;


/* ==============================
   EVENT LISTENERS
================================ */

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);


/* ==============================
   START QUIZ
================================ */

function startQuiz() {

    clearInterval(timerInterval);
    clearTimeout(nextQuestionTimeout);

    const chosenCategory = categorySelect.value;

    if (!quizData[chosenCategory]) {
        alert("Please select a valid category.");
        return;
    }

    currentQuestions = [...quizData[chosenCategory]];

    currentIndex = 0;
    score = 0;

    gameActive = true;
    questionLocked = false;

    scoreEl.textContent = "Score: 0";

    startScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");

    loadQuestion();
}


/* ==============================
   LOAD QUESTION
================================ */

function loadQuestion() {

    clearInterval(timerInterval);

    if (!gameActive) return;

    questionLocked = false;

    timeLeft = 15;

    feedbackText.textContent = "";
    timerEl.textContent = `⏱️ ${timeLeft}s`;

    const qObj = currentQuestions[currentIndex];

    questionCount.textContent =
        `Q ${currentIndex + 1}/${currentQuestions.length}`;

    progressBar.style.width =
        `${(currentIndex / currentQuestions.length) * 100}%`;

    questionText.textContent = qObj.q;

    optionsContainer.innerHTML = "";

    qObj.options.forEach((optText, idx) => {

        const btn = document.createElement("button");

        btn.className = "option-btn";
        btn.textContent = optText;

        btn.addEventListener("click", () => {
            checkAnswer(idx, btn);
        });

        optionsContainer.appendChild(btn);

    });

    startTimer();
}


/* ==============================
   TIMER
================================ */

function startTimer() {

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {

        if (!gameActive || questionLocked) {
            clearInterval(timerInterval);
            return;
        }

        timeLeft--;

        timerEl.textContent = `⏱️ ${timeLeft}s`;

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            handleTimeout();
        }

    }, 1000);
}


/* ==============================
   CHECK ANSWER
================================ */

function checkAnswer(selectedIndex, selectedBtn) {

    if (!gameActive || questionLocked) return;

    questionLocked = true;

    clearInterval(timerInterval);

    const correctIndex = currentQuestions[currentIndex].answer;

    const allBtns = optionsContainer.querySelectorAll(".option-btn");

    allBtns.forEach(btn => {
        btn.disabled = true;
    });

    if (selectedIndex === correctIndex) {

        selectedBtn.classList.add("correct");

        score++;

        scoreEl.textContent = `Score: ${score}`;

        feedbackText.textContent = "✓ Correct! Great work.";
        feedbackText.style.color = "#15803d";

    } else {

        selectedBtn.classList.add("wrong");

        allBtns[correctIndex].classList.add("correct");

        feedbackText.textContent = "✕ Incorrect. Keep going!";
        feedbackText.style.color = "#dc2626";

    }

    nextQuestionTimeout = setTimeout(nextStep, 1200);
}


/* ==============================
   TIMEOUT
================================ */

function handleTimeout() {

    if (!gameActive || questionLocked) return;

    questionLocked = true;

    const correctIndex = currentQuestions[currentIndex].answer;

    const allBtns = optionsContainer.querySelectorAll(".option-btn");

    allBtns.forEach(btn => {
        btn.disabled = true;
    });

    allBtns[correctIndex].classList.add("correct");

    feedbackText.textContent = "Time's up! Try the next one.";
    feedbackText.style.color = "#b45309";

    nextQuestionTimeout = setTimeout(nextStep, 1200);
}


/* ==============================
   NEXT QUESTION
================================ */

function nextStep() {

    clearTimeout(nextQuestionTimeout);

    if (!gameActive) return;

    currentIndex++;

    if (currentIndex < currentQuestions.length) {

        loadQuestion();

    } else {

        endQuiz();

    }
}


/* ==============================
   END QUIZ
================================ */

function endQuiz() {

    clearInterval(timerInterval);
    clearTimeout(nextQuestionTimeout);

    gameActive = false;
    questionLocked = true;

    progressBar.style.width = "100%";

    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    finalScore.textContent =
        `${score} / ${currentQuestions.length}`;

    const percentage =
        (score / currentQuestions.length) * 100;

    if (percentage === 100) {

        performanceMsg.textContent =
            "Perfect score! Outstanding performance.";

    } else if (percentage >= 80) {

        performanceMsg.textContent =
            "Excellent work! You've got great knowledge.";

    } else if (percentage >= 60) {

        performanceMsg.textContent =
            "Great job! Keep improving.";

    } else if (percentage >= 40) {

        performanceMsg.textContent =
            "Good effort. Practice makes progress.";

    } else {

        performanceMsg.textContent =
            "Keep learning. Every attempt makes you better.";

    }

    if (score > bestScore) {

        bestScore = score;

        try {
            localStorage.setItem(
                "brainsprint_best",
                bestScore
            );
        } catch (error) {
            console.warn("Could not save best score.");
        }

    }

    highScoreBadge.textContent = `Best: ${bestScore}`;
}


/* ==============================
   RESTART QUIZ
================================ */

function restartQuiz() {

    clearInterval(timerInterval);
    clearTimeout(nextQuestionTimeout);

    gameActive = false;
    questionLocked = false;

    currentQuestions = [];
    currentIndex = 0;
    score = 0;

    resultScreen.classList.add("hide");
    quizScreen.classList.add("hide");
    startScreen.classList.remove("hide");

    scoreEl.textContent = "Score: 0";

    progressBar.style.width = "0%";

    feedbackText.textContent = "";
    timerEl.textContent = "⏱️ 15s";
                }
            
