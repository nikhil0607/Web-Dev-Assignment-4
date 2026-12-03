/*
 * Section      : B.Tech AIML - Sec F
 * Project Name : JavaScript Console Quiz Game
 * File Name    : quiz.js
 *
 * How to run:
 *   1. Open any browser (Chrome / Edge / Firefox).
 *   2. Press F12 and open the "Console" tab.
 *   3. Paste this entire code and press Enter.
 *   4. Answer each prompt; feedback appears as alerts.
 */

// Array of question objects (each has a question and its correct answer)
const quizQuestions = [
    { question: "Which language runs in the web browser and makes pages interactive?", answer: "javascript" },
    { question: "Which keyword is used to declare a constant variable in JavaScript?", answer: "const" },
    { question: "Which array method adds an element to the end of an array?", answer: "push" },
    { question: "What does HTML stand for? (Hint: HyperText ... Language)", answer: "hypertext markup language" },
    { question: "Which built-in function shows a popup message to the user?", answer: "alert" },
    { question: "What is the result of 5 + 3 * 2 ?", answer: "11" }
];

// Function that runs the whole quiz
function runQuiz() {
    let score = 0;                       // tracks number of correct answers
    const total = quizQuestions.length;

    alert("Welcome to the JavaScript Quiz!\nThere are " + total + " questions. Good luck!");

    // Loop through every question
    for (let i = 0; i < total; i++) {
        // Ask the question
        let userInput = prompt("Question " + (i + 1) + " of " + total + ":\n" + quizQuestions[i].question);

        // If the user pressed Cancel, prompt() returns null
        if (userInput === null) {
            alert("Quiz cancelled.");
            break;
        }

        // Normalize input and correct answer for fair comparison
        const userAnswer = userInput.toLowerCase().trim();
        const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

        // Check the answer and give immediate feedback
        if (userAnswer === correctAnswer) {
            score++;
            alert("Correct! Your score is now " + score + ".");
        } else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    // Display the final score
    alert("Quiz finished!\nYour final score: " + score + " out of " + total);
    console.log("Final Score: " + score + "/" + total);
}

// Start the quiz
runQuiz();
