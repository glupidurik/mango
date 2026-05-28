const questions = [
    {q: "Что ты хочешь создавать?", a:[
        {text: "Тексты", value: "text"},
        {text: "Картинки", value: "image"},
        {text: "Код", value: "code"},
        {text: "Презентации", value: "slides"}
    ]},
    {q: "В какой сфере хочешь использовать?", a:[
        {text: "Учёба", value: "study"},
        {text: "Работа", value: "work"},
        {text: "Развлечение", value: "fun"}
    ]},
    {q: "Твой уровень?", a:[
        {text: "Новичок", value: "beginner"},
        {text: "Продвинутый", value: "pro"}
    ]},
    {q: "Важен ли бесплатный доступ?", a:[
        {text: "Да", value: "free"},
        {text: "Нет", value: "paid"}
    ]},
    {q: "Важна ли простота использования?", a:[
        {text: "Да, максимально просто", value: "easy"},
        {text: "Не важна", value: "any"}
    ]}
];

let step = 0;
let answers = {};

function showQuestion() {
    const q = questions[step];
    document.getElementById("question").innerText = q.q;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.a.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option.text;
        btn.onclick = () => next(option.value);
        answersDiv.appendChild(btn);
    });

    if (step > 0) {
        const backBtn = document.createElement("button");
        backBtn.innerText = "← Назад";
        backBtn.onclick = prev;
        answersDiv.appendChild(backBtn);
    }

    updateProgress();
}

function next(value) {
    answers["q" + step] = value;
    step++;

    if(step < questions.length){
        showQuestion();
    } else {
        showResult();
    }
}

function prev() {
    if (step > 0) {
        step--;
        showQuestion();
    }
}

function updateProgress() {
    const progress = document.getElementById("progress");
    progress.style.width = ((step + 1) / questions.length * 100) + "%";
}

function showResult() {
    const app = document.getElementById("app");

    let tools = {
        ChatGPT: 0,
        Claude: 0,
        Midjourney: 0,
        "DALL·E": 0,
        "GitHub Copilot": 0,
        Gamma: 0
    };

    if (answers.q0 === "text") {
        tools.ChatGPT += 2;
        tools.Claude += 2;
    }

    if (answers.q1 === "study") tools.ChatGPT += 2;
    if (answers.q1 === "work") tools["GitHub Copilot"] += 2;

    if (answers.q2 === "beginner") tools.ChatGPT += 2;
    if (answers.q2 === "pro") tools.Claude += 2;

    if (answers.q0 === "image") {
        tools.Midjourney += 2;
        tools["DALL·E"] += 2;
    }

    if (answers.q0 === "code") tools["GitHub Copilot"] += 3;
    if (answers.q0 === "slides") tools.Gamma += 3;

    if (answers.q3 === "free") tools.ChatGPT += 1;

    const sorted = Object.entries(tools)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);

    let html = "<h2>Рекомендации:</h2>";

    sorted.forEach(([tool, score]) => {
        html += `<div class="result-card"><b>${tool}</b><br>Рейтинг: ${score}</div>`;
    });

    html += `<button onclick="location.reload()">Начать заново</button>`;

    app.innerHTML = html;
}

showQuestion();