const questions = [
    { q: "O'zbekiston poytaxti?", options: ["Samarqand", "Toshkent", "Buxoro", "Navoi"], correct: 1 },
    { q: "2 + 2 = ?", options: ["3", "4", "5", "6"], correct: 1 },
    { q: "Eng katta okean?", options: ["Atlantika", "Tinch", "Hind", "Shimoliy"], correct: 1 },
    { q: "Qaysi planet eng kichik?", options: ["Yupiter", "Mars", "Merkuriy", "Venera"], correct: 2 },
    { q: "Suving kimyoviy formulasi?", options: ["H2O", "CO2", "O2", "N2"], correct: 0 },
    { q: "Kim yozgan 'Oybodul'? Abdulla Qodiriy", options: ["Chingiz Aytmatov", "Abdulla Qodiriy", "Said Ahmad", "Pir Pir"], correct: 1 },
    { q: "Necha yil bir asr?", options: ["10", "50", "100", "1000"], correct: 2 },
    { q: "Qaysi hayvon eng tez?", options: ["Sher", "Gepard", "Tulbur", "Qaldirg'och"], correct: 1 },
    { q: "Dunyodagi eng baland tog'?", options: ["K2", "Everest", "Lhotse", "Makalu"], correct: 1 },
    { q: "Necha don 1 tuzuk?", options: ["10", "100", "1000", "12"], correct: 1 }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('questionText').textContent = q.q;
    document.getElementById('questionNum').textContent = `${currentQuestion + 1}/${questions.length}`;
    document.getElementById('score').textContent = score;
    document.getElementById('progress').style.width = ((currentQuestion + 1) / questions.length * 100) + '%';
    
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = q.options.map((opt, i) => `
        <div class="option" onclick="checkAnswer(${i})">${opt}</div>
    `).join('');
    
    document.getElementById('quiz').style.display = 'block';
    document.getElementById('result').style.display = 'none';
}

function checkAnswer(index) {
    const q = questions[currentQuestion];
    const options = document.querySelectorAll('.option');
    
    if (index === q.correct) {
        options[index].classList.add('correct');
        score++;
    } else {
        options[index].classList.add('wrong');
        options[q.correct].classList.add('correct');
    }
    
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

function showResult() {
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('result').style.display = 'block';
    document.getElementById('finalScore').textContent = score;
    
    let msg = '';
    if (score >= 8) msg = "A'lo! Siz juda bilimlisiz!";
    else if (score >= 5) msg = "Yaxshi! Davom eting!";
    else msg = "Yana harakat qiling!";
    
    document.getElementById('message').textContent = msg;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    loadQuestion();
}

loadQuestion();