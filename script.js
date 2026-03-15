// ----- Grab Elements -----
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const msg = document.getElementById("msg");
const player = document.getElementById("player");

// Panels
const loginPage = document.getElementById("loginPage");
const menuPage = document.getElementById("menuPage");
const heroSelectPage = document.getElementById("heroSelectPage");
const quizPage = document.getElementById("quizPage");
const resultPage = document.getElementById("resultPage");
const leaderboardPage = document.getElementById("leaderboardPage");
const historyPage = document.getElementById("historyPage");

// Quiz elements
const question = document.getElementById("question");
const answers = document.getElementById("answers");
const timer = document.getElementById("timer");
const timerBar = document.getElementById("timerBar");
const xpBar = document.getElementById("xpBar");
const heroAvatar = document.getElementById("heroAvatar");
const enemyAvatar = document.getElementById("enemyAvatar");
const finalScore = document.getElementById("finalScore");
const rankText = document.getElementById("rankText");
const resultTitle = document.getElementById("resultTitle");
const heroChoices = document.getElementById("heroChoices");
const leaderList = document.getElementById("leaderList");
const historyList = document.getElementById("historyList");

// ----- Variables -----
let currentUser = "", score = 0, currentQuestion = 0, countdown, time = 10;
let playerHero = "", enemyHero = "";

// Image folder ("" = root folder, "images/" = subfolder)
const imgFolder = ""; // Change to "images/" if you want to use the subfolder

// Hero images
const heroes = [
    imgFolder + "1.jpg", imgFolder + "2.jpg", imgFolder + "3.jpg", imgFolder + "4.jpg", imgFolder + "5.jpg",
    imgFolder + "6.jpg", imgFolder + "7.jpg", imgFolder + "8.jpg", imgFolder + "9.jpg", imgFolder + "10.jpg"
];

// Enemy hero images
const enemyHeroes = [
    imgFolder + "11.jpg", imgFolder + "12.jpg", imgFolder + "13.jpg"
];

// Quiz questions
const questions = [
    { q: "Which HTML tag is used to create a hyperlink?", a: ["<link>", "<a>", "<href>", "<url>"], correct: 1 },
    { q: "Which CSS property changes text color?", a: ["text-style", "color", "font-color", "background"], correct: 1 },
    { q: "Which language adds interactivity to websites?", a: ["HTML", "CSS", "JavaScript", "SQL"], correct: 2 },
    { q: "Which HTML tag creates a paragraph?", a: ["<para>", "<p>", "<text>", "<pg>"], correct: 1 },
    { q: "Which CSS property controls font size?", a: ["text-size", "font-size", "size", "font-style"], correct: 1 },
    { q: "Which symbol starts a JavaScript comment?", a: ["<!--", "//", "#", "**"], correct: 1 },
    { q: "Which HTML tag displays an image?", a: ["<img>", "<pic>", "<src>", "<image>"], correct: 0 },
    { q: "Which JavaScript function shows alert box?", a: ["alert()", "popup()", "message()", "warn()"], correct: 0 },
    { q: "Which CSS property sets background color?", a: ["bgcolor", "background-color", "color", "background-style"], correct: 1 },
    { q: "Which keyword declares a variable?", a: ["var", "int", "dim", "define"], correct: 0 }
];

// ----- Login / Signup -----
function signup() {
    const u = usernameInput.value.trim();
    const p = passwordInput.value.trim();
    if (u === "" || p === "") { msg.innerText = "Enter username & password!"; return; }
    if (localStorage.getItem(u)) { msg.innerText = "Username already exists!"; return; }

    localStorage.setItem(u, p);
    msg.innerText = "Signup successful! Choose your hero to start!";
    usernameInput.value = ""; passwordInput.value = "";
    currentUser = u;
    player.innerText = u;
    showHeroSelection();
}

function login() {
    const u = usernameInput.value.trim();
    const p = passwordInput.value.trim();
    if (u === "" || p === "") { msg.innerText = "Enter username & password!"; return; }
    if (localStorage.getItem(u) === p) {
        currentUser = u;
        player.innerText = u;
        showHeroSelection();
    } else { msg.innerText = "Invalid username or password!"; }
}

// ----- Hero Selection -----
function showHeroSelection() {
    loginPage.classList.add("hidden");
    menuPage.classList.add("hidden");
    heroSelectPage.classList.remove("hidden");
    heroChoices.innerHTML = "";

    heroes.forEach((h) => {
        let img = document.createElement("img");
        img.src = h; img.className = "avatar selectable";
        img.onclick = () => {
            playerHero = h;
            heroSelectPage.classList.add("hidden");
            menuPage.classList.remove("hidden");
        };
        heroChoices.appendChild(img);
    });
}

// ----- Game Start -----
function newGame() {
    score = 0; currentQuestion = 0;
    quizPage.classList.remove("hidden"); resultPage.classList.add("hidden");
    menuPage.classList.add("hidden");
    loadHero(); loadEnemy(); loadQuestion();
}

// ----- Load Heroes -----
function loadHero() { heroAvatar.src = playerHero; }
function loadEnemy() { enemyHero = enemyHeroes[Math.floor(Math.random() * enemyHeroes.length)]; enemyAvatar.src = enemyHero; }

// ----- Load Question -----
function loadQuestion() {
    clearInterval(countdown); time = 10;
    timer.innerText = time; timerBar.style.width = "100%";
    countdown = setInterval(updateTimer, 1000);

    let q = questions[currentQuestion];
    question.innerText = q.q;
    answers.innerHTML = "";

    q.a.forEach((ans, i) => {
        let btn = document.createElement("button");
        btn.innerText = ans;
        btn.onclick = () => selectAnswer(i);
        answers.appendChild(btn);
    });
}

// ----- Timer -----
function updateTimer() {
    time--; timer.innerText = time; timerBar.style.width = (time * 10) + "%";
    if (time <= 0) { clearInterval(countdown); selectAnswer(-1); }
}

// ----- Answer Selection -----
function selectAnswer(i) {
    clearInterval(countdown);
    if (i === questions[currentQuestion].correct) { score++; updateXP(); showHeroSkill(); }
    currentQuestion++;
    if (currentQuestion < questions.length) loadQuestion();
    else endGame();
}

// ----- Skill Animation -----
function showHeroSkill() {
    let skill = document.createElement("div");
    skill.className = "skillEffect";
    quizPage.appendChild(skill);
    setTimeout(() => skill.remove(), 500);
}

// ----- XP / Rank -----
function updateXP() { xpBar.style.width = (score / 10 * 100) + "%"; }
function getRank(score) { if (score >= 9) return "Mythic"; if (score >= 7) return "Legend"; if (score >= 5) return "Epic"; if (score >= 3) return "Elite"; return "Warrior"; }

// ----- End Game -----
function endGame() {
    quizPage.classList.add("hidden"); resultPage.classList.remove("hidden");
    finalScore.innerText = "Score: " + score + "/10";
    let rank = getRank(score); rankText.innerText = "Rank: " + rank;
    if (score >= 6) { resultTitle.innerText = "VICTORY"; resultTitle.className = "victory"; }
    else { resultTitle.innerText = "DEFEAT"; resultTitle.className = "defeat"; }
    saveScore();
}

// ----- Score Storage -----
function saveScore() {
    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    scores.push({ user: currentUser, score: score });
    localStorage.setItem("scores", JSON.stringify(scores));
}

// ----- Leaderboard / History -----
function showLeaderboard() {
    menuPage.classList.add("hidden"); leaderboardPage.classList.remove("hidden");
    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    leaderList.innerHTML = "";
    scores.sort((a, b) => b.score - a.score);
    scores.forEach(s => { let li = document.createElement("li"); li.innerText = s.user + " - " + s.score; leaderList.appendChild(li); });
}

function showHistory() {
    menuPage.classList.add("hidden"); historyPage.classList.remove("hidden");
    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    historyList.innerHTML = "";
    scores.forEach(s => { if (s.user === currentUser) { let li = document.createElement("li"); li.innerText = "Score: " + s.score; historyList.appendChild(li); } });
}

// ----- Menu Actions -----
function restartGame() { newGame(); }
function goHome() {
    quizPage.classList.add("hidden"); leaderboardPage.classList.add("hidden");
    historyPage.classList.add("hidden"); resultPage.classList.add("hidden");
    menuPage.classList.remove("hidden");
}
function resumeGame() { newGame(); }
function exitGame() { location.reload(); }