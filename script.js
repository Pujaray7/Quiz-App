let options = document.querySelectorAll(".option")
let question = document.querySelector(".question");
let nextBtn = document.querySelector(".next-btn")
let questionCount = document.querySelector(".question-count span")
let timer = document.querySelector(".timer");
let i = 0;
let j = 0;
let choosenAns = [];
let score = 0;
let questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Markup Language",
            "High Text Machine Language"
        ],
        answer: "Hyper Text Markup Language"
    },

    {
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Creative Style System",
            "Color Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "What is the formula of water?",
        options: [
            "H2O",
            "CO2",
            "HNO3",
            "CH4"
        ],
        answer: "H2O"
    },
    {
        question: "What is the capital of USA?",
        options: [
            "New York",
            "London",
            "Los Angelas",
            "Washington D.C."
        ],
        answer: "Washington D.C."
    },
    {
        question: "What is currency of Thailand?",
        options: [
            "Yen",
            "Baht",
            "Yang",
            "Dollar"
        ],
        answer: "Baht"
    }
];
let size = questions.length;
console.log(size);
let timerId;
function showQuestion() {
    clearInterval(timerId);

    let span = document.querySelector(".timer-val");

    let timeLeft = 10;

    span.textContent = timeLeft;

    timerId = setInterval(() => {
        timeLeft--;
        span.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerId);
            if (choosenAns[i] === undefined) {
                choosenAns[i] = null;
            }

            // Automatically move to the next question
            nextQuestion();
        }
    }, 1000);



    options.forEach((option) => {
        option.style.backgroundColor = "";
    });

    j = 0
    question.textContent = questions[i].question;
    options.forEach(function (elem) {

        elem.textContent = questions[i].options[j];
        // console.log(elem.textContent)
        j++;
    })

}
function nextQuestion() {

    i++;

    if (i < size) {
        questionCount.textContent = i + 1;
        showQuestion();
    } else {
        calculateScore();
        scoreCardDisplay();
    }

}
nextBtn.addEventListener("click", function () {
    clearInterval(timerId);

    if (choosenAns[i] === undefined) {
        choosenAns[i] = null;
    }
    nextQuestion();
})


options.forEach(option => {
    option.addEventListener("click", () => {

        options.forEach(opt => {
            opt.style.backgroundColor = "";
        });

        option.style.backgroundColor = "green";

        choosenAns[i] = option.textContent;
    });
});
function calculateScore() {
    for (let i = 0; i < size; i++) {

        if (questions[i].answer === choosenAns[i]) {
            score++;

        }
        console.log(questions[i].answer)
        console.log(choosenAns[i])
    }
    // console.log(score)
}
// function submit(){
//     document.querySelector(".quiz-box").removeChild(nextBtn);
//     let submitBtn= document.createElement("div")
//     submitBtn.classList = "submit-btn";
//     submitBtn.textContent="Submit";
//     document.querySelector(".quiz-box").appendChild(submitBtn)


// }
function scoreCardDisplay() {
    document.querySelector(".quiz-box").style.display = "none";

    let container = document.createElement("div");
    container.classList = "score-container";

    let h1 = document.createElement("h1");
    h1.textContent = "Quiz Completed 🎉";

    let scoreCard = document.createElement("div");
    container.classList.add("score-container");
    let h2 = document.createElement("h2");
    h2.textContent = "Your Score"
    let p1 = document.createElement("p");
    p1.classList = "score";
    p1.textContent = `${score}/${size}`;
    let p2 = document.createElement("p");

    p2.classList = "message";

    let btn = document.createElement("button");
    btn.classList.add("restart-btn");
    btn.textContent = "Restart Quiz";
    btn.addEventListener("click", function () {
        location.reload();
    });
    scoreCard.appendChild(h2);
    scoreCard.appendChild(p1)
    scoreCard.appendChild(p2)
    scoreCard.appendChild(btn)
    container.appendChild(h1);
    container.appendChild(scoreCard);
    document.querySelector(".container").appendChild(container);

}

showQuestion();


// setInterval(() => {
//   console.log(e);
//   e++;
// }, 1000);