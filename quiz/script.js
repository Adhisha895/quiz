// -------------------------
// Quiz Questions
// -------------------------
const questions = [
{
    question: "What is the capital of France?",
    answers: ["Paris", "London", "Rome", "Berlin"],
    correct: 0
},
{
    question: "Which is the closest planet to sun?",
    answers: ["Earth", "Venus", "Saturn", "Mercury"],
    correct: 3
},
{
    question: "Which planet is known as the Red Planet?",
    answers: ["Earth", "Mars", "Jupiter", "Venus"],
    correct: 1
},
{
    question: "Which language runs in the browser?",
    answers: ["Java", "Python", "JavaScript", "C++"],
    correct: 2
},
{
    question: "How many days are in a leap year?",
    answers: ["365", "366", "364", "360"],
    correct: 1
},
{
    question: "Which animal is called the King of the Jungle?",
    answers: ["Tiger", "Lion", "Elephant", "Bear"],
    correct: 1
},
{
    question: "What color is the sky on a clear day?",
    answers: ["Red", "Blue", "Green", "Yellow"],
    correct: 1
},
{
    question: "HTML stands for?",
    answers: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Home Tool Markup Language",
        "Hyperlinks Text Markup Language"
    ],
    correct: 0
},
{
    question: "CSS is used for?",
    answers: ["Programming", "Styling", "Database", "Networking"],
    correct: 1
},
{
    question: "JavaScript is mainly used for?",
    answers: [
        "Styling",
        "Adding Interactivity",
        "Creating Images",
        "Editing Videos"
    ],
    correct: 1
},
{
    question: "Which ocean is the largest?",
    answers: ["Atlantic", "Indian", "Pacific", "Arctic"],
    correct: 2
},
{
    question: "How many continents are there?",
    answers: ["5", "6", "7", "8"],
    correct: 2
},
{
    question: "Which is the fastest land animal?",
    answers: ["Tiger", "Cheetah", "Horse", "Lion"],
    correct: 1
},
{
    question: "Which gas do plants absorb?",
    answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    correct: 2
},
{
    question: "What is the largest mammal?",
    answers: ["Elephant", "Blue Whale", "Shark", "Giraffe"],
    correct: 1
},
{
    question: "Which country invented pizza?",
    answers: ["France", "Italy", "Spain", "USA"],
    correct: 1
},
{
    question: "How many hours are there in a day?",
    answers: ["12", "18", "24", "48"],
    correct: 2
},
{
    question: "Which bird cannot fly?",
    answers: ["Crow", "Parrot", "Penguin", "Sparrow"],
    correct: 2
},
{
    question: "What is the boiling point of water?",
    answers: ["50°C", "75°C", "100°C", "120°C"],
    correct: 2
},
{
    question: "Which is the smallest prime number?",
    answers: ["0", "1", "2", "3"],
    correct: 2
}
];

// -------------------------
// Shuffle Function
// -------------------------
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Shuffle questions
shuffle(questions);

// -------------------------
// Variables
// -------------------------
let currentQuestion = 0;
let score = 0;

const welcome = document.getElementById("welcome");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");

const nextBtn = document.getElementById("nextBtn");
const startBtn = document.getElementById("startBtn");

// -------------------------
// Start Quiz
// -------------------------
startBtn.addEventListener("click", () => {
    welcome.classList.add("hidden");
    quiz.classList.remove("hidden");
    loadQuestion();
});

// -------------------------
// Load Question
// -------------------------
function loadQuestion() {

    answersEl.innerHTML = "";
    nextBtn.style.display = "none";

    const q = questions[currentQuestion];

    questionEl.innerHTML = `
        Question ${currentQuestion + 1} of ${questions.length}
        <br><br>
        ${q.question}
    `;

    // Shuffle answers
    let options = q.answers.map((answer, index) => ({
        text: answer,
        correct: index === q.correct
    }));

    shuffle(options);

    options.forEach(option => {

        const btn = document.createElement("button");

        btn.innerText = option.text;

        btn.classList.add("answer-btn");

        btn.addEventListener("click", () => {

            // Disable all buttons
            document.querySelectorAll(".answer-btn").forEach(button => {
                button.disabled = true;
            });

            if (option.correct) {

                btn.classList.add("correct");
                score++;

            } else {

                btn.classList.add("wrong");

                // Highlight correct answer
                document.querySelectorAll(".answer-btn").forEach(button => {

                    if (button.innerText === options.find(o => o.correct).text) {

                        button.classList.add("correct");

                    }

                });

            }

            nextBtn.style.display = "block";

        });

        answersEl.appendChild(btn);

    });

}

// -------------------------
// Next Question
// -------------------------
nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();

    }

});

// -------------------------
// Show Result
// -------------------------
function showResult() {

    quiz.classList.add("hidden");

    result.classList.remove("hidden");

    let message = "";

    if (score === 20) {
        message = "🌟 Perfect Score!";
    } else if (score >= 15) {
        message = "🎉 Excellent!";
    } else if (score >= 10) {
        message = "👏 Good Job!";
    } else {
        message = "😊 Keep Practicing!";
    }

    document.getElementById("score").innerHTML = `
        ${message}
        <br><br>
        <span style="font-size:60px;color:#ff1493;">
            ${score} / ${questions.length}
        </span>
        <br><br>
        Thanks for playing!
    `;

}
