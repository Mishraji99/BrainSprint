
# ⚡ BrainSprint — Speed Quiz

This is an interactive quiz game developed using HTML, CSS and JavaScript. The quiz contains multiple questions across different categories and challenges players to answer within a limited time.

## 🎮 Features

- 3 quiz categories to choose from:
  - Technology and Coding
  - Science and Space
  - General Knowledge
- 10 questions per category (30 questions in total)
- 15-second timer for answering each question
- Random question order in every round
- Shuffled answer options for every question
- Correct and Incorrect Answer Messages
- Points Tracker
- Countdown Timer
- Progress Bar
- Category-wise Highest Score saved using localStorage
- Play Again Option
- Minimalistic and Responsive User Interface

## 🛠️ Technologies Used

- HTML5 - Markup Language
- CSS3 - Styling and Responsive Design
- JavaScript - Quiz Logic Implementation
- localStorage Browser API - Saving Scores Locally

## 📚 Questions Sources

All quiz questions are manually written and stored in the JavaScript code (`script.js`). Each category contains 10 questions related to Technology, Coding, Science, Space and General Knowledge.

Questions and answer options are shuffled automatically during each quiz session.

## 🚀 How To Run

1. Clone/download this repository.
2. Go to the cloned repository.
3. Double-click `index.html`.
4. Choose a Category.
5. Start the sprint!

No other dependencies or installations are needed.

## 🏆 Best Score

The highest score of the player is saved separately for each category using the browser's localStorage API.

The storage keys are:

- `brainsprint_best_tech`
- `brainsprint_best_science`
- `brainsprint_best_general`

The scores will persist as long as the browser's Site Data is not cleared.

## 📂 Repository Structure

BrainSprint/
│
├── index.html
├── style.css
├── script.js
└── README.md

## 🌐 Live Version

[Play BrainSprint](https://mishraji99.github.io/BrainSprint/)

## 💻 Code

[Source Code on GitHub](https://github.com/Mishraji99/BrainSprint)

---

Made using HTML, CSS and JavaScript.
