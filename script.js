const quizData = {
      tech: [
          { q: "What does HTML stand for?", options: ["HyperText Markup Language", "HighTech Machine Learning", "Hyperlink Text Management", "Home Tool Markup Language"], answer: 0 },
              { q: "Which language runs natively in the web browser?", options: ["Python", "C++", "JavaScript", "Java"], answer: 2 },
                  { q: "What does CSS control on a webpage?", options: ["Database logic", "Styling and layout", "Server routing", "File compression"], answer: 1 },
                      { q: "Which symbol is used for comments in JavaScript?", options: ["<!-- -->", "# comment", "// comment", "** comment"], answer: 2 },
                          { q: "What does CPU stand for?", options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Core Processing Utility"], answer: 1 }
                            ],
                              science: [
                                  { q: "Which planet is known as the Red Planet?", options: ["Venus", "Jupiter", "Mars", "Saturn"], answer: 2 },
                                      { q: "What is the chemical symbol for water?", options: ["O2", "H2O", "CO2", "NaCl"], answer: 1 },
                                          { q: "How many bones are in the adult human body?", options: ["186", "206", "226", "256"], answer: 1 },
                                              { q: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"], answer: 2 },
                                                  { q: "What is the speed of light approximately?", options: ["300,000 km/s", "150,000 km/s", "30,000 km/s", "3,000 km/s"], answer: 0 }
                                                    ],
                                                      general: [
                                                          { q: "Which is the largest ocean on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], answer: 3 },
                                                              { q: "How many continents are there on Earth?", options: ["5", "6", "7", "8"], answer: 2 },
                                                                  { q: "Which country is home to Mount Fuji?", options: ["China", "South Korea", "Japan", "Thailand"], answer: 2 },
                                                                      { q: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Quartz"], answer: 2 },
                                                                          { q: "Which instrument measures atmospheric pressure?", options: ["Thermometer", "Barometer", "Speedometer", "Altimeter"], answer: 1 }
                                                                            ]
                                                                            };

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

                                                                            let currentQuestions = [];
                                                                            let currentIndex = 0;
                                                                            let score = 0;
                                                                            let timeLeft = 15;
                                                                            let timerInterval = null;
                                                                            let bestScore = Number(localStorage.getItem("brainsprint_best")) || 0;

                                                                            highScoreBadge.textContent = `Best: ${bestScore}`;

                                                                            startBtn.addEventListener("click", startQuiz);
                                                                            restartBtn.addEventListener("click", () => {
                                                                              resultScreen.classList.add("hide");
                                                                                startScreen.classList.remove("hide");
                                                                                });

                                                                                function startQuiz() {
                                                                                  const chosenCategory = categorySelect.value;
                                                                                    currentQuestions = [...quizData[chosenCategory]];
                                                                                      currentIndex = 0;
                                                                                        score = 0;
                                                                                          scoreEl.textContent = `Score: ${score}`;

                                                                                            startScreen.classList.add("hide");
                                                                                              resultScreen.classList.add("hide");
                                                                                                quizScreen.classList.remove("hide");

                                                                                                  loadQuestion();
                                                                                                  }

                                                                                                  function loadQuestion() {
                                                                                                    clearInterval(timerInterval);
                                                                                                      feedbackText.textContent = "";
                                                                                                        timeLeft = 15;
                                                                                                          timerEl.textContent = `⏱️ ${timeLeft}s`;

                                                                                                            const qObj = currentQuestions[currentIndex];
                                                                                                              questionCount.textContent = `Q ${currentIndex + 1}/${currentQuestions.length}`;
                                                                                                                progressBar.style.width = `${((currentIndex) / currentQuestions.length) * 100}%`;
                                                                                                                  questionText.textContent = qObj.q;

                                                                                                                    optionsContainer.innerHTML = "";
                                                                                                                      qObj.options.forEach((optText, idx) => {
                                                                                                                          const btn = document.createElement("button");
                                                                                                                              btn.className = "option-btn";
                                                                                                                                  btn.textContent = optText;
                                                                                                                                      btn.addEventListener("click", () => checkAnswer(idx, btn));
                                                                                                                                          optionsContainer.appendChild(btn);
                                                                                                                                            });

                                                                                                                                              timerInterval = setInterval(() => {
                                                                                                                                                  timeLeft--;
                                                                                                                                                      timerEl.textContent = `⏱️ ${timeLeft}s`;
                                                                                                                                                          if (timeLeft <= 0) {
                                                                                                                                                                clearInterval(timerInterval);
                                                                                                                                                                      handleTimeout();
                                                                                                                                                                          }
                                                                                                                                                                            }, 1000);
                                                                                                                                                                            }

                                                                                                                                                                            function checkAnswer(selectedIndex, selectedBtn) {
                                                                                                                                                                              clearInterval(timerInterval);
                                                                                                                                                                                const correctIndex = currentQuestions[currentIndex].answer;
                                                                                                                                                                                  const allBtns = optionsContainer.querySelectorAll(".option-btn");
                                                                                                                                                                                    allBtns.forEach((b) => (b.disabled = true));

                                                                                                                                                                                      if (selectedIndex === correctIndex) {
                                                                                                                                                                                          selectedBtn.classList.add("correct");
                                                                                                                                                                                              score++;
                                                                                                                                                                                                  scoreEl.textContent = `Score: ${score}`;
                                                                                                                                                                                                      feedbackText.textContent = "✅ Correct! Great speed!";
                                                                                                                                                                                                          feedbackText.style.color = "#4ade80";
                                                                                                                                                                                                            } else {
                                                                                                                                                                                                                selectedBtn.classList.add("wrong");
                                                                                                                                                                                                                    allBtns[correctIndex].classList.add("correct");
                                                                                                                                                                                                                        feedbackText.textContent = "❌ Oops! Wrong answer.";
                                                                                                                                                                                                                            feedbackText.style.color = "#f87171";
                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                setTimeout(nextStep, 1200);
                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                function handleTimeout() {
                                                                                                                                                                                                                                  const correctIndex = currentQuestions[currentIndex].answer;
                                                                                                                                                                                                                                    const allBtns = optionsContainer.querySelectorAll(".option-btn");
                                                                                                                                                                                                                                      allBtns.forEach((b) => (b.disabled = true));
                                                                                                                                                                                                                                        allBtns[correctIndex].classList.add("correct");
                                                                                                                                                                                                                                          feedbackText.textContent = "⌛ Time's up!";
                                                                                                                                                                                                                                            feedbackText.style.color = "#fbbf24";

                                                                                                                                                                                                                                              setTimeout(nextStep, 1200);
                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                              function nextStep() {
                                                                                                                                                                                                                                                currentIndex++;
                                                                                                                                                                                                                                                  if (currentIndex < currentQuestions.length) {
                                                                                                                                                                                                                                                      loadQuestion();
                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                            showResults();
                                                                                                                                                                                                                                                              }
                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                              function showResults() {
                                                                                                                                                                                                                                                                quizScreen.classList.add("hide");
                                                                                                                                                                                                                                                                  resultScreen.classList.remove("hide");
                                                                                                                                                                                                                                                                    progressBar.style.width = "100%";
                                                                                                                                                                                                                                                                      finalScore.textContent = `You scored ${score} / ${currentQuestions.length}`;

                                                                                                                                                                                                                                                                        if (score > bestScore) {
                                                                                                                                                                                                                                                                            bestScore = score;
                                                                                                                                                                                                                                                                                localStorage.setItem("brainsprint_best", bestScore);
                                                                                                                                                                                                                                                                                    highScoreBadge.textContent = `Best: ${bestScore}`;
                                                                                                                                                                                                                                                                                        performanceMsg.textContent = "🎉 New Personal Best! Incredible sprint!";
                                                                                                                                                                                                                                                                                          } else if (score >= 4) {
                                                                                                                                                                                                                                                                                              performanceMsg.textContent = "🔥 Awesome job! You really know your stuff.";
                                                                                                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                                                                                                    performanceMsg.textContent = "💪 Good try! Sprint again to beat your score.";
                                                                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                                                                                      
}