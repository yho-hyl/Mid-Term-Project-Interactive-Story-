let score = 0;
let currentQuestions = [];

const image = document.getElementById("questionImage");
const p1 = document.getElementById("paragraph1");
const p2 = document.getElementById("paragraph2");
const p3 = document.getElementById("paragraph3");

const btn1 = document.getElementById("option1");
const btn2 = document.getElementById("option2");

function displayText(a, b, c) {
    p1.textContent = a;
    p2.textContent = b;
    p3.textContent = c;
}

function changeImage(file) {
    image.src = file;
}

const scaleQuestions = [
    {
        image: "images/Scales/G-Major.png",
        question: "Which major scale is shown?",
        choices: ["A Major", "G Major"],
        correct: 1
    },
    {
        image: "images/Scales/C-Major.png",
        question: "Identify this scale.",
        choices: ["C Major", "B Major"],
        correct: 0
    },
    {
        image: "images/Scales/A-major.png",
        question: "Which scale is this?",
        choices: ["A Minor", "A Major"],
        correct: 1
    },
    {
        image: "images/Scales/D-Major.webp",
        question: "What scale is displayed?",
        choices: ["C Major", "D Major"],
        correct: 1
    },
    {
        image: "images/Scales/E-Major.webp",
        question: "Identify the scale.",
        choices: ["E Major", "C Major"],
        correct: 0
    },
    {
        image: "images/Scales/B-Major.png",
        question: "Which scale is this?",
        choices: ["B Major", "E Major"],
        correct: 0
    },
    {
        image: "images/Scales/B-Flat-Major.png",
        question: "B __ Major",
        choices: ["Flat", "Sharp"],
        correct: 0
    },
    {
        image: "images/Scales/F-Sharp-Major.png",
        question: "F __ Major",
        choices: ["Flat", "Sharp"],
        correct: 1
    },
    {
        image: "images/Scales/F-Minor-Scale.webp",
        question: "Which scale is shown?",
        choices: ["A Minor", "F Minor"],
        correct: 1
    }
];

const noteQuestions = [
    {
        image: "images/Note/Treble-Clef.webp",
        question: "What symbol is this?",
        choices: ["Viola clef", "Treble Clef"],
        correct: 1
    },
    {
        image: "images/Note/Semibreve.webp",
        question: "What symbol is this?",
        choices: ["16 beats", "Semibreve"],
        correct: 1
    },
    {
        image: "images/Note/Semiquaver.webp",
        question: "What symbol is this?",
        choices: ["4 beats", "Semiquaver"],
        correct: 1
    },
    {
        image: "images/Note/Sharp.png",
        question: "What symbol is this?",
        choices: ["Sharp", "Hashtag"],
        correct: 0
    },
    {
        image: "images/Note/Minor.png",
        question: "What symbol is this?",
        choices: ["Minor sign", "Major sign"],
        correct: 0
    },
    {
        image: "images/Note/Natural.png",
        question: "What symbol is this?",
        choices: ["Natural", "Neutral"],
        correct: 0
    },
    {
        image: "images/Note/Coda.png",
        question: "What symbol is this?",
        choices: ["Coda", "Bottle"],
        correct: 0
    },
    {
        image: "images/Note/Fermata.png",
        question: "What symbol is this?",
        choices: ["Staccato", "Fermata"],
        correct: 1
    },
    {
        image: "images/Note/Fortissimo.png",
        question: "What symbol is this?",
        choices: ["Pianissimo", "Fortissimo"],
        correct: 1
    }
];

function startBattle() {
    score = 0;
    displayText(
        "Welcome to the Musical Battle Royale.",
        "Choose your challenge to begin.",
    );

    changeImage("images/stage.jpg");

    btn1.style.display = "inline-block";
    btn2.style.display = "inline-block";
    
    btn1.textContent = "Scales Quiz";
    btn2.textContent = "Notes Quiz";

    btn1.onclick = function() {
        currentQuestions = scaleQuestions;
        displayQuestion(0);
    };

    btn2.onclick = function() {
        currentQuestions = noteQuestions;
        displayQuestion(0);
    };
}

function displayQuestion(index) {
    if (index >= currentQuestions.length) {
        finishQuiz();
        return;
    }

    const q = currentQuestions[index];

    changeImage(q.image);
    
    p3.textContent = "";
    p3.style.color = "black"; 

    displayText(
        "Battle Question " + (index + 1),
        q.question,
        ""
    );

    btn1.style.display = "inline-block";
    btn2.style.display = "inline-block";
    btn1.textContent = q.choices[0];
    btn2.textContent = q.choices[1];

    btn1.onclick = function() {
        answer(index, 0);
    };

    btn2.onclick = function() {
        answer(index, 1);
    };
}

function answer(index, choice) {
    const q = currentQuestions[index];

    if (choice === q.correct) {
        score++;
        p3.textContent = "Correct! Your music overwhelms your rival.";
        p3.style.color = "green";
    } else {
        p3.textContent = "Incorrect! Your rival counters.";
        p3.style.color = "red";
    }

    btn1.onclick = null;
    btn2.onclick = null;

    setTimeout(function() {
        displayQuestion(index + 1);
    }, 800);
}

function finishQuiz() {
    changeImage("images/FIN.jpg");

    displayText(
        "The Musical Battle Ends.",
        "Final Score: " + score + " / " + currentQuestions.length,
        ""
    );

    if (score >= 7) {
        p3.textContent = "You win the Musical Battle Royale!";
        p3.style.color = "green";
    } else {
        p3.textContent = "Your music fades. You are defeated.";
        p3.style.color = "red";
    }

    btn1.textContent = "Main Menu";
    btn1.style.display = "inline-block";
    btn1.onclick = function() {
        startBattle();
    };
    
    btn2.style.display = "none";
}

btn1.addEventListener("mouseover", function() {
    btn1.style.backgroundColor = "green";
});

btn1.addEventListener("mouseout", function() {
    btn1.style.backgroundColor = "";
});

btn2.addEventListener("mouseover", function() {
    btn2.style.backgroundColor = "red";
});

btn2.addEventListener("mouseout", function() {
    btn2.style.backgroundColor = "";
});

startBattle();