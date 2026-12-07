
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
            q: "Which symbol is used for single-line comments in JavaScript?",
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
        },
        {
            q: "Which HTML element creates a hyperlink?",
            options: ["<link>", "<a>", "<href>", "<url>"],
            answer: 1
        },
        {
            q: "What does CSS stand for?",
            options: [
                "Creative Style System",
                "Computer Style Sheets",
                "Cascading Style Sheets",
                "Colorful Styling System"
            ],
            answer: 2
        },
        {
            q: "Which JavaScript value represents true or false?",
            options: ["String", "Boolean", "Array", "Object"],
            answer: 1
        },
        {
            q: "What does DOM stand for?",
            options: [
                "Document Object Model",
                "Data Operating Method",
                "Digital Order Management",
                "Document Oriented Module"
            ],
            answer: 0
        },
        {
            q: "Which JavaScript method selects an element by its ID?",
            options: [
                "getElementById()",
                "getElementsByClass()",
                "selectById()",
                "findElement()"
            ],
            answer: 0
        }
    ],

    science: [
        {
            q: "Which planet is known as the Red Planet?",
            options: ["Venus", "Jupiter", "Mars", "Saturn"],
            answer: 2
        },
        {
            q: "What is the chemical formula for water?",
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
            q: "What is the approximate speed of light in a vacuum?",
            options: [
                "300,000 km/s",
                "150,000 km/s",
                "30,000 km/s",
                "3,000 km/s"
            ],
            answer: 0
        },
        {
            q: "Which is the largest planet in our Solar System?",
            options: ["Earth", "Saturn", "Jupiter", "Neptune"],
            answer: 2
        },
        {
            q: "What is the SI unit of force?",
            options: ["Joule", "Newton", "Watt", "Pascal"],
            answer: 1
        },
        {
            q: "Which cell organelle is known as the powerhouse of the cell?",
            options: [
                "Nucleus",
                "Ribosome",
                "Mitochondria",
                "Cell membrane"
            ],
            answer: 2
        },
        {
            q: "Approximately how long does Earth take to orbit the Sun?",
            options: ["24 hours", "30 days", "365 days", "730 days"],
            answer: 2
        },
        {
            q: "At what temperature does pure water boil at sea level?",
            options: ["50°C", "75°C", "100°C", "150°C"],
            answer: 2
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
            q: "What is the hardest naturally occurring mineral?",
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
        },
        {
            q: "Which is the largest animal on Earth?",
            options: [
                "African Elephant",
                "Blue Whale",
                "Giraffe",
                "Great White Shark"
            ],
            answer: 1
        },
        {
            q: "What is the currency of Japan?",
            options: ["Won", "Yuan", "Yen", "Dollar"],
            answer: 2
        },
        {
            q: "What is the capital city of Australia?",
            options: ["Sydney", "Melbourne", "Canberra", "Perth"],
            answer: 2
        },
        {
            q: "The Eiffel Tower is located in which country?",
            options: ["Italy", "France", "Germany", "Spain"],
            answer: 1
        },
        {
            q: "Which is the largest continent by land area?",
            options: ["Africa", "Europe", "Asia", "North America"],
            answer: 2
        }
    ]
};


/* ==========================================
   2. QUIZ CONFIGURATION
========================================== */

const QUIZ_TIME = 15;

const TOTAL_QUESTIONS = 10;

const STORAGE_PREFIX = "brainsprint_best_";


/* ==========================================
   3. DOM ELEMENTS
========================================== */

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


/* ==========================================
   4. GAME STATE
========================================== */

let currentQuestions = [];

let currentCategory = "";

let currentIndex = 0;
let currentCorrectIndex = -1;

let score = 0;
let timeLeft = QUIZ_TIME;

let timerInterval = null;
let nextQuestionTimeout = null;

let questionLocked = false;
let gameActive = false;

let bestScore = 0;


/* ==========================================
   5. STORAGE FUNCTIONS
========================================== */

function getBestScore(category) {

    try {

        return Number(
            localStorage.getItem(STORAGE_PREFIX + category)
        ) || 0;

    } catch (error) {

        console.warn("Local storage is unavailable.");
        return 0;

    }
}


function saveBestScore(category, newScore) {

    try {

        localStorage.setItem(
            STORAGE_PREFIX + category,
            String(newScore)
        );

    } catch (error) {

        console.warn("Could not save best score.");

    }
}


function updateBestScoreBadge() {

    bestScore = getBestScore(currentCategory);

    highScoreBadge.textContent = `Best: ${bestScore}`;

}


/* ==========================================
   6. SHUFFLE UTILITY
========================================== */

function shuffleArray(array) {

    const shuffled = [...array];

    // Fisher-Yates shuffle algorithm

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];

    }

    return shuffled;

}


/* ==========================================
   7. EVENT LISTENERS
========================================== */

startBtn.addEventListener("click", startQuiz);

restartBtn.addEventListener("click", restartQuiz);

categorySelect.addEventListener("change", () => {

    currentCategory = categorySelect.value;

    updateBestScoreBadge();

});


/* ==========================================
   8. START QUIZ
========================================== */

function startQuiz() {

    clearInterval(timerInterval);
    clearTimeout(nextQuestionTimeout);

    const chosenCategory = categorySelect.value;

    if (!quizData[chosenCategory]) {

        alert("Please select a valid category.");
        return;

    }

    if (quizData[chosenCategory].length < TOTAL_QUESTIONS) {

        alert("Not enough questions available.");
        return;

    }

    currentCategory = chosenCategory;

    // Shuffle question order for every new game

    currentQuestions = shuffleArray(
        quizData[currentCategory]
    ).slice(0, TOTAL_QUESTIONS);

    currentIndex = 0;
    score = 0;

    gameActive = true;
    questionLocked = false;

    scoreEl.textContent = "Score: 0";

    updateBestScoreBadge();

    startScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");

    loadQuestion();

}


/* ==========================================
   9. LOAD QUESTION
========================================== */

function loadQuestion() {

    clearInterval(timerInterval);
    clearTimeout(nextQuestionTimeout);

    if (!gameActive) return;

    questionLocked = false;

    timeLeft = QUIZ_TIME;

    currentCorrectIndex = -1;

    feedbackText.textContent = "";

    timerEl.textContent = `⏱️ ${timeLeft}s`;

    const qObj = currentQuestions[currentIndex];

    questionCount.textContent =
        `Q ${currentIndex + 1}/${currentQuestions.length}`;

    progressBar.style.width =
        `${(currentIndex / currentQuestions.length) * 100}%`;

    questionText.textContent = qObj.q;

    optionsContainer.innerHTML = "";


    // Attach correctness to each option before shuffling

    const shuffledOptions = shuffleArray(

        qObj.options.map((text, index) => ({

            text: text,
            isCorrect: index === qObj.answer

        }))

    );


    // Find the correct answer's new position

    currentCorrectIndex = shuffledOptions.findIndex(
        option => option.isCorrect
    );


    // Render shuffled answer buttons

    shuffledOptions.forEach((option, index) => {

        const btn = document.createElement("button");

        btn.className = "option-btn";

        btn.textContent = option.text;

        btn.addEventListener("click", () => {

            checkAnswer(index, btn);

        });

        optionsContainer.appendChild(btn);

    });


    startTimer();

}


/* ==========================================
   10. TIMER
========================================== */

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


/* ==========================================
   11. CHECK ANSWER
========================================== */

function checkAnswer(selectedIndex, selectedBtn) {

    if (!gameActive || questionLocked) return;

    questionLocked = true;

    clearInterval(timerInterval);

    const allBtns =
        optionsContainer.querySelectorAll(".option-btn");

    allBtns.forEach(btn => {

        btn.disabled = true;

    });


    if (selectedIndex === currentCorrectIndex) {

        selectedBtn.classList.add("correct");

        score++;

        scoreEl.textContent = `Score: ${score}`;

        feedbackText.textContent =
            "✓ Correct! Great work.";

        feedbackText.style.color = "#15803d";

    } else {

        selectedBtn.classList.add("wrong");

        allBtns[currentCorrectIndex].classList.add("correct");

        feedbackText.textContent =
            "✕ Incorrect. Keep going!";

        feedbackText.style.color = "#dc2626";

    }


    nextQuestionTimeout = setTimeout(nextStep, 1200);

}


/* ==========================================
   12. TIMEOUT HANDLING
========================================== */

function handleTimeout() {

    if (!gameActive || questionLocked) return;

    questionLocked = true;

    const allBtns =
        optionsContainer.querySelectorAll(".option-btn");

    allBtns.forEach(btn => {

        btn.disabled = true;

    });


    // Highlight the correct answer in its shuffled position

    if (currentCorrectIndex !== -1) {

        allBtns[currentCorrectIndex].classList.add("correct");

    }

    feedbackText.textContent =
        "Time's up! Try the next one.";

    feedbackText.style.color = "#b45309";


    nextQuestionTimeout = setTimeout(nextStep, 1200);

}


/* ==========================================
   13. NEXT QUESTION
========================================== */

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


/* ==========================================
   14. END QUIZ
========================================== */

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


    // Performance messages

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


    // Save category-specific best score

    if (score > bestScore) {

        bestScore = score;

        saveBestScore(currentCategory, bestScore);

    }

    updateBestScoreBadge();

}


/* ==========================================
   15. RESTART QUIZ
========================================== */

function restartQuiz() {

    clearInterval(timerInterval);
    clearTimeout(nextQuestionTimeout);

    gameActive = false;
    questionLocked = false;

    currentQuestions = [];

    currentIndex = 0;
    currentCorrectIndex = -1;

    score = 0;
    timeLeft = QUIZ_TIME;

    resultScreen.classList.add("hide");
    quizScreen.classList.add("hide");
    startScreen.classList.remove("hide");

    scoreEl.textContent = "Score: 0";

    questionCount.textContent = "Q 1/10";

    progressBar.style.width = "0%";

    feedbackText.textContent = "";

    timerEl.textContent = `⏱️ ${QUIZ_TIME}s`;

    updateBestScoreBadge();

}


/* ==========================================
   16. INITIALIZE GAME
========================================== */

currentCategory = categorySelect.value;

updateBestScoreBadge();

console.log("BrainSprint Quiz Engine initialized successfully.");
console.log("Available categories:", Object.keys(quizData));
console.log("Questions per category:", TOTAL_QUESTIONS);
                
