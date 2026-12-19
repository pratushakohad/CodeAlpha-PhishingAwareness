const questions = [
    {
        question: "What is phishing?",
        options: [
            "A computer programming language",
            "An attempt to steal sensitive information",
            "A type of antivirus software",
            "A computer hardware component"
        ],
        answer: 1
    },
    {
        question: "Which is a warning sign of a phishing email?",
        options: [
            "A familiar sender",
            "A normal greeting",
            "An unexpected request for your password",
            "A regular newsletter"
        ],
        answer: 2
    },
    {
        question: "What should you do if you receive a suspicious link?",
        options: [
            "Click it immediately",
            "Share it with friends",
            "Enter your password",
            "Avoid clicking and verify the sender"
        ],
        answer: 3
    },
    {
        question: "What does MFA stand for?",
        options: [
            "Multiple File Access",
            "Multi-Factor Authentication",
            "Main Firewall Application",
            "Manual File Approval"
        ],
        answer: 1
    },
    {
        question: "What is smishing?",
        options: [
            "Phishing through SMS messages",
            "Phishing through phone calls",
            "A computer virus",
            "A password manager"
        ],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz").innerHTML = `
        <h2>Phishing Awareness Quiz</h2>
        <div id="question-container"></div>
        <p id="feedback"></p>
        <button id="next-btn" onclick="nextQuestion()" disabled>
            Next Question
        </button>
    `;

    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestion];

    let progress = ((currentQuestion + 1) / questions.length) * 100;

    let html = `
        <h3>Question ${currentQuestion + 1} of ${questions.length}</h3>

        <div class="progress-container">
            <div class="progress-bar" style="width: ${progress}%"></div>
        </div>

        <h3>${q.question}</h3>
    `;

    q.options.forEach((option, index) => {
        html += `
            <button class="quiz-option"
                onclick="checkAnswer(${index})">
                ${option}
            </button>
        `;
    });

    document.getElementById("question-container").innerHTML = html;
    document.getElementById("feedback").textContent = "";
    document.getElementById("next-btn").disabled = true;
}

function checkAnswer(selected) {
    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll(".quiz-option");

    buttons.forEach(button => button.disabled = true);

    if (selected === q.answer) {
        score++;
        document.getElementById("feedback").textContent =
            "Correct! Well done.";
    } else {
        document.getElementById("feedback").textContent =
            "Incorrect. " + q.options[q.answer] + " is the correct answer.";
    }

    document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {

    const percentage = (score / questions.length) * 100;

    document.getElementById("quiz").innerHTML = `
        <h2>Quiz Completed!</h2>

        <h3>Your Score: ${score} / ${questions.length}</h3>

        <h3>Percentage: ${percentage}%</h3>

        <div class="progress-container">
            <div class="progress-bar" style="width: ${percentage}%"></div>
        </div>

        <p>${getResultMessage()}</p>

        <button onclick="startQuiz()">Try Again</button>
    `;
}

function getResultMessage() {
    if (score === 5) {
        return "Excellent! You understand phishing awareness.";
    } else if (score >= 3) {
        return "Good effort! Keep learning about cybersecurity.";
    } else {
        return "You need more practice. Review the awareness sections.";
    }
}
function checkChallenge(answer) {

    const feedback = document.getElementById("challenge-feedback");

    if (answer === "phishing") {

        feedback.textContent =
            "Correct! This is a phishing attempt. Notice the urgency, suspicious sender and request for your password.";

        feedback.style.color = "green";

    } else {

        feedback.textContent =
            "Incorrect! This message contains several phishing warning signs. Never share your password through an email link.";

        feedback.style.color = "red";

    }
}