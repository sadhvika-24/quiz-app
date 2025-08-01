# React Quiz App 🎯

A responsive quiz application built using React.js as part of the SDE Intern 2025 assignment.

## 🚀 Features

- 📨 Email input page before quiz starts  
- ❓ 15 Questions fetched from Open Trivia DB API  
- ⏳ 30-minute countdown timer (auto-submits when time ends)  
- 🔢 Navigation panel with visited/attempted indicators  
- ✅ "Save & Next" button to move forward  
- 🎯 Final score display and answer comparison report  

## 🧱 Component Overview

- `StartPage.js`: Email input and start button  
- `QuizPage.js`: Main quiz logic, timer, and layout  
- `QuestionCard.js`: Displays current question and options  
- `NavigationPanel.js`: Shows question numbers with visited/attempted status  
- `ResultPage.js`: Displays each question, selected answer, correct answer, and final score  

## 📦 Setup Instructions

```bash
# 1. Clone the repository
git clone https://github.com/sadhvika-24/quiz-app.git
cd quiz-app

# 2. Install dependencies
npm install

# 3. Run the app locally
npm start
# Opens at http://localhost:3000

# 4. Build the app for production
npm run build
