// DOM elements
const startscreen = document.getElementById('start-screen');
const questionscreen = document.getElementById('question-screen');
const resultscreen = document.getElementById('result-screen');
const startbutton = document.getElementById('start-button');
const answercontainer = document.getElementById('question-text');
const currrentquestionspan = document.getElementById('current-question');
const totalquestionspan = document.getElementById('total-question');
const scorespan = document.getElementById('score-span');
const finalscorespan = document.getElementById('final-score');
const maxscorespan = document.getElementById('max-score');
const resultmessage = document.getElementById('result-message');
const restartbutton = document.getElementById('restart-button');
const progressbar = document.getElementById('progress-bar');
const questiontitle = document.getElementById('question-title');

const questions = [
    {
        question: "What is the capital city of France?",
        answers: [
            { text: "Berlin", correct: false },
            { text: "Madrid", correct: false },
            { text: "Paris", correct: true },
            { text: "Rome", correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Venus", correct: false }
        ]
    },
    {
        question: "Who wrote the play 'Romeo and Juliet'?",
        answers: [
            { text: "William Shakespeare", correct: true },
            { text: "Albert Einstein", correct: false },
            { text: "Abraham Lincoln", correct: false },
            { text: "All", correct: false }
        ]
    },
    {
        question: "What is the answer of 1+1?",
        answers: [
            { text: "two", correct: true },
            { text: "three", correct: false },
            { text: "four", correct: false },
            { text: "five", correct: false }
        ]
    },
    {
        question: "Who is the father of physics?",
        answers: [
            { text: "Isaac Newton", correct: false },
            { text: "Herodotus", correct: false },
            { text: "Albert Einstein", correct: true },
            { text: "Charlie Chaplin", correct: false }
        ]
    }
];

let currentquestionindex = 0;
let score = 0;
let answereddisabled = false;

totalquestionspan.textContent = questions.length;
maxscorespan.textContent = questions.length;

// Initial state: show only start screen
startscreen.style.display = "block";
questionscreen.style.display = "none";
resultscreen.style.display = "none";

startbutton.addEventListener('click', startquestion);
restartbutton.addEventListener('click', restartquestion);

function startquestion() {
    currentquestionindex = 0;
    score = 0;
    startscreen.style.display = "none";
    questionscreen.style.display = "block";
    resultscreen.style.display = "none";
    scorespan.textContent = score;
    showquestion();
}

function showquestion() {
    answereddisabled = false;
    const currentquestion = questions[currentquestionindex];
    answercontainer.innerHTML = '';
    currrentquestionspan.textContent = currentquestionindex + 1;
    questiontitle.textContent = currentquestion.question;
    const progresspercent = ((currentquestionindex) / questions.length) * 100;
    progressbar.style.width = progresspercent + '%';

    currentquestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer.text;
        button.classList.add('answer-button');
        button.dataset.correct = answer.correct;
        button.addEventListener('click', selectanswer);
        answercontainer.appendChild(button);
    });
}

function selectanswer(event) {
    if (answereddisabled) return;
    answereddisabled = true;
    const selectedbutton = event.target;
    const isCorrect = selectedbutton.dataset.correct === "true";
    Array.from(answercontainer.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add('correct');
        } else {
            button.classList.add('wrong'); // <-- fixed here
        }
    });
    if (isCorrect) {
        score++;
        scorespan.textContent = score;
    }
    setTimeout(() => {
        currentquestionindex++;
        if (currentquestionindex < questions.length) {
            showquestion();
        } else {
            showresults();
        }
    }, 1000);
}

function showresults() {
    questionscreen.style.display = "none";
    resultscreen.style.display = "block";
    finalscorespan.textContent = score;
    const percentage = (score / questions.length) * 100;
    if (percentage === 100) {
        resultmessage.textContent = "Perfect! You're a genius!";
    } else if (percentage >= 80) {
        resultmessage.textContent = "Great job! You know your stuff.";
    } else if (percentage >= 60) {
        resultmessage.textContent = "Good effort, keep learning!";
    } else if (percentage >= 40) {
        resultmessage.textContent = "Not bad! Try again to improve.";
    } else {
        resultmessage.textContent = "Keep learning! You will get better.";
    }
}

function restartquestion() {
    resultscreen.style.display = "none";
    startscreen.style.display = "block";
    questionscreen.style.display = "none";
}