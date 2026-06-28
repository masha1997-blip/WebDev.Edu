let currentLessonId = 1;
let localTestAnswers = {};
let finalExamAnswers = {};

document.addEventListener("DOMContentLoaded", function() {
    buildSidebar();
    loadLesson(1);
    buildFinalExam();
    initTheme();
});

window.switchView = function(view) {
    if (view === 'lesson') {
        document.getElementById('lessonView').style.display = 'block';
        document.getElementById('examView').style.display = 'none';
        if(document.getElementById('lessonSidebar')) document.getElementById('lessonSidebar').style.display = 'block';
        document.querySelector('.main-content-with-sidebar').style.marginLeft = '280px';
    } else if (view === 'exam') {
        document.getElementById('lessonView').style.display = 'none';
        document.getElementById('examView').style.display = 'block';
        if(document.getElementById('lessonSidebar')) document.getElementById('lessonSidebar').style.display = 'none';
        document.querySelector('.main-content-with-sidebar').style.marginLeft = '0';
    }
};

function buildSidebar() {
    const container = document.getElementById('sidebarLinksContainer');
    if (!container) return;
    let html = '';
    for (let id in COURSE_DATA.lessons) {
        const les = COURSE_DATA.lessons[id];
        html += `
            <a class="nav-link border-start border-3 border-transparent" href="#" id="side-link-${id}" onclick="loadLesson(${id})">
                <span class="d-block small text-muted">${les.category}</span>
                <span class="fw-semibold">${les.title.split('.')[1] || les.title}</span>
            </a>
        `;
    }
    container.innerHTML = html;
}

window.loadLesson = function(id) {
    currentLessonId = parseInt(id);
    switchView('lesson');
    
    document.querySelectorAll('#sidebarLinksContainer .nav-link').forEach(el => el.classList.remove('active'));
    const activeLink = document.getElementById(`side-link-${id}`);
    if (activeLink) activeLink.classList.add('active');

    const data = COURSE_DATA.lessons[id];
    if (!data) return;
    
    document.getElementById('lessonTitle').innerText = data.title;
    document.getElementById('lessonBadge').innerText = data.category;
    document.getElementById('lessonBadge').className = `badge px-3 py-2 rounded-pill ${data.badgeClass}`;
    document.getElementById('theoryContent').innerHTML = data.theory;
    document.getElementById('codeContent').innerText = data.code;
    document.getElementById('factContent').innerText = data.fact;
    document.getElementById('adviceContent').innerText = data.advice;
    document.getElementById('videoFrame').src = data.youtube;

    document.getElementById('pracTitle').innerText = data.practice.title;
    document.getElementById('pracGoal').innerText = data.practice.goal;
    document.getElementById('pracSteps').innerHTML = data.practice.steps.map(s => `<li>${s}</li>`).join('');
    document.getElementById('pracHomework').innerText = data.practice.homework;
    document.getElementById('pracQuestions').innerHTML = data.practice.questions.map(q => `<li>${q}</li>`).join('');

    localTestAnswers = {};
    buildMiniTest(data.test);

    document.getElementById('prevLessonBtn').disabled = (currentLessonId === 1);
    document.getElementById('nextLessonBtn').disabled = (currentLessonId === Object.keys(COURSE_DATA.lessons).length);
    
    const triggerEl = document.querySelector('#lessonTab button[data-bs-target="#theory-panel"]');
    if (triggerEl && typeof bootstrap !== 'undefined') {
        (bootstrap.Tab.getInstance(triggerEl) || new bootstrap.Tab(triggerEl)).show();
    }
};

window.navigateLesson = function(direction) {
    let target = currentLessonId + direction;
    if (COURSE_DATA.lessons[target]) {
        loadLesson(target);
    }
};

function buildMiniTest(questions) {
    const container = document.getElementById('miniTestContainer');
    if (!container) return;
    let html = '<h5 class="fw-bold mb-3 text-dark">Быстрая проверка усвоения темы</h5>';
    
    questions.forEach((q, qIndex) => {
        html += `
            <div class="mb-4 p-3 border rounded bg-white shadow-sm" id="mq-box-${qIndex}">
                <p class="fw-bold mb-2">Вопрос ${qIndex + 1}: ${q.question}</p>
                <div>
                    ${q.options.map((opt, oIndex) => `
                        <div class="test-option p-2 border rounded mb-2" style="cursor:pointer;" onclick="selectMiniAnswer(${qIndex}, ${oIndex})" id="m-opt-${qIndex}-${oIndex}">
                            ${opt}
                        </div>
                    `).join('')}
                </div>
                <div class="alert alert-info d-none mt-2 small p-2" id="m-comment-${qIndex}"></div>
            </div>
        `;
    });
    html += `<button class="btn btn-success" onclick="checkMiniTest()">Проверить тест</button>`;
    container.innerHTML = html;
}

window.selectMiniAnswer = function(qIndex, oIndex) {
    localTestAnswers[qIndex] = oIndex;
    const boxes = document.querySelectorAll(`#mq-box-${qIndex} .test-option`);
    boxes.forEach(b => b.style.backgroundColor = 'transparent');
    document.getElementById(`m-opt-${qIndex}-${oIndex}`).style.backgroundColor = 'var(--brand-light)';
};

window.checkMiniTest = function() {
    const questions = COURSE_DATA.lessons[currentLessonId].test;
    questions.forEach((q, qIndex) => {
        const userAns = localTestAnswers[qIndex];
        const commentBox = document.getElementById(`m-comment-${qIndex}`);
        if(commentBox) {
            commentBox.innerText = q.comment;
            commentBox.classList.remove('d-none');
        }

        q.options.forEach((_, oIndex) => {
            const el = document.getElementById(`m-opt-${qIndex}-${oIndex}`);
            if (el) {
                if (oIndex === q.correct) el.style.backgroundColor = 'rgba(16, 185, 129, 0.2)';
                if (userAns === oIndex && userAns !== q.correct) el.style.backgroundColor = 'rgba(239, 68, 68, 0.2)';
            }
        });
    });
};

function buildFinalExam() {
    const container = document.getElementById('examQuestionsContainer');
    if (!container) return;
    let html = '';
    COURSE_DATA.finalExam.forEach((q, qIndex) => {
        html += `
            <div class="card p-3 mb-3 border shadow-sm bg-white" id="eq-box-${qIndex}">
                <h6><strong>Вопрос ${qIndex + 1}:</strong> ${q.question}</h6>
                <div class="mt-2">
                    ${q.options.map((o, oIndex) => `
                        <div class="test-option p-2 border rounded mb-2 text-option-exam" style="cursor:pointer;" id="e-opt-${qIndex}-${oIndex}" onclick="selectFinalAnswer(${qIndex}, ${oIndex})">
                            ${o}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

window.selectFinalAnswer = function(qIndex, oIndex) {
    if (finalExamAnswers[qIndex] !== undefined) return;

    const question = COURSE_DATA.finalExam[qIndex];
    finalExamAnswers[qIndex] = oIndex;

    const targetOpt = document.getElementById(`e-opt-${qIndex}-${oIndex}`);
    const correctOpt = document.getElementById(`e-opt-${qIndex}-${question.correct}`);

    const allOptions = document.querySelectorAll(`#eq-box-${qIndex} .text-option-exam`);
    allOptions.forEach(opt => {
        opt.style.opacity = "0.7";
        opt.style.cursor = "default";
    });

    if (oIndex === question.correct) {
        if(targetOpt) {
            targetOpt.classList.add('bg-success', 'text-white', 'border-success');
            targetOpt.style.opacity = "1";
        }
    } else {
        if(targetOpt) {
            targetOpt.classList.add('bg-danger', 'text-white', 'border-danger');
            targetOpt.style.opacity = "1";
        }
        if (correctOpt) {
            correctOpt.classList.add('bg-success', 'text-white', 'border-success');
            correctOpt.style.opacity = "1";
        }
    }
};

window.gradeFinalExam = function() {
    const sName = document.getElementById('studentName').value.trim();
    if (!sName) { alert("Введите ФИО студента для формирования ведомости и сертификата."); return; }

    let correctCount = 0;
    const questions = COURSE_DATA.finalExam;
    
    questions.forEach((q, qIndex) => {
        if (finalExamAnswers[qIndex] === q.correct) correctCount++;
    });

    let percent = Math.round((correctCount / questions.length) * 100);
    let grade = '';
    if (percent >= 90) grade = 'Отлично';
    else if (percent >= 75) grade = 'Хорошо';
    else if (percent >= 60) grade = 'Удовлетворительно';
    else grade = 'Неудовлетворительно (Материал требует повторения)';

    document.getElementById('certStudentName').innerText = sName;
    document.getElementById('certPercent').innerText = percent + '%';
    document.getElementById('certGrade').innerText = grade;
    document.getElementById('certificateBox').style.display = 'block';
    
    document.getElementById('certificateBox').scrollIntoView({ behavior: 'smooth' });
};

window.downloadTranscript = function() {
    const lesson = COURSE_DATA.lessons[currentLessonId];
    if(!lesson) return;
    const element = document.createElement("a");
    const file = new Blob([lesson.title + "\n\n" + lesson.theory.replace(/<[^>]*>/g, '')], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${lesson.title}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
};

function initTheme() {
    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const cur = document.documentElement.getAttribute("data-theme");
            const next = cur === "dark" ? "light" : "light";
            document.documentElement.setAttribute("data-theme", next);
        });
    }
}