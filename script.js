// State Management
let currentPhase = 1;
let totalPhases = 5;
let guidedExercisesDone = 0;
let independentScore = 0;
let independentAnswered = 0;

// Independent Practice Data
const independentProblems = [
    { question: 'Triangle angles: 50°, 70°, x. Find x.', answer: 60 },
    { question: 'Right triangle: 90°, 27°, x. Find x.', answer: 63 },
    { question: 'Triangle: 45°, 45°, x. Find x.', answer: 90 },
    { question: 'Triangle: 30°, 60°, x. Find x.', answer: 90 },
    { question: 'Triangle: 88°, 47°, x. Find x.', answer: 45 },
    { question: 'Equilateral triangle: All angles equal.', answer: 60 },
    { question: 'Isosceles: Top angle 50°, base angles equal.', answer: 65 },
    { question: 'Triangle: 115°, 35°, x. Find x.', answer: 30 },
    { question: 'Right triangle: 90°, 63°, x. Find x.', answer: 27 },
    { question: 'Isosceles: Base angles 72° each. Find top.', answer: 36 }
];

let studentAnswers = {};

// Phase Navigation
function updateProgress() {
    const progress = ((currentPhase - 1) / (totalPhases - 1)) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = Math.round(progress) + '%';

    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index + 1 < currentPhase) {
            dot.classList.add('completed');
        } else if (index + 1 === currentPhase) {
            dot.classList.add('active');
        }
    });
}

function showPhase(phase) {
    document.querySelectorAll('.content-card').forEach(card => {
        card.classList.remove('active');
    });
    document.getElementById('phase' + phase).classList.add('active');
    currentPhase = phase;
    updateProgress();
}

function nextPhase() {
    if (currentPhase < totalPhases) {
        showPhase(currentPhase + 1);
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        showPhase(currentPhase - 1);
    }
}

// Exercise 1: Basic Triangle Sum (65° + 75° + x = 180°)
function checkStep1Ex1() {
    const input = document.getElementById('ex1-sum');
    const result = document.getElementById('ex1-result1');

    if (parseInt(input.value) === 180) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex1-step1').classList.add('completed');
        document.getElementById('ex1-step2').classList.remove('hidden');
        document.getElementById('ex1-step2').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again!';
    }
}

function checkStep2Ex1() {
    const input = document.getElementById('ex1-known');
    const result = document.getElementById('ex1-result2');

    if (parseInt(input.value) === 140) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex1-step2').classList.remove('active');
        document.getElementById('ex1-step2').classList.add('completed');
        document.getElementById('ex1-step3').classList.remove('hidden');
        document.getElementById('ex1-step3').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (65 + 75 = ?)';
    }
}

function checkStep3Ex1() {
    const input = document.getElementById('ex1-answer');
    const result = document.getElementById('ex1-result3');

    if (parseInt(input.value) === 40) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex1-step3').classList.remove('active');
        document.getElementById('ex1-step3').classList.add('completed');
        document.getElementById('ex1-step4').classList.remove('hidden');
        document.getElementById('ex1-step4').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (180 - 140 = ?)';
    }
}

// Exercise 2: Right Triangle (90° + 52° + x = 180°)
function checkStep1Ex2() {
    const input = document.getElementById('ex2-known');
    const result = document.getElementById('ex2-result1');

    if (parseInt(input.value) === 142) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex2-step1').classList.add('completed');
        document.getElementById('ex2-step2').classList.remove('hidden');
        document.getElementById('ex2-step2').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (90 + 52 = ?)';
    }
}

function checkStep2Ex2() {
    const input = document.getElementById('ex2-answer');
    const result = document.getElementById('ex2-result2');

    if (parseInt(input.value) === 38) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex2-step2').classList.remove('active');
        document.getElementById('ex2-step2').classList.add('completed');
        document.getElementById('ex2-step3').classList.remove('hidden');
        document.getElementById('ex2-step3').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (180 - 142 = ?)';
    }
}

// Exercise 3: Isosceles Triangle (40° + x + x = 180°)
function checkStep1Ex3() {
    const input = document.getElementById('ex3-remaining');
    const result = document.getElementById('ex3-result1');

    if (parseInt(input.value) === 140) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex3-step1').classList.add('completed');
        document.getElementById('ex3-step2').classList.remove('hidden');
        document.getElementById('ex3-step2').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (180 - 40 = ?)';
    }
}

function checkStep2Ex3() {
    const input = document.getElementById('ex3-answer');
    const result = document.getElementById('ex3-result2');

    if (parseInt(input.value) === 70) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex3-step2').classList.remove('active');
        document.getElementById('ex3-step2').classList.add('completed');
        document.getElementById('ex3-step3').classList.remove('hidden');
        document.getElementById('ex3-step3').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (140 ÷ 2 = ?)';
    }
}

// Exercise 4: Algebraic Problem (x + 2x + (x+10) = 180)
function checkStep1Ex4() {
    const input = document.getElementById('ex4-coef');
    const result = document.getElementById('ex4-result1');

    if (parseInt(input.value) === 4) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex4-step1').classList.add('completed');
        document.getElementById('ex4-step2').classList.remove('hidden');
        document.getElementById('ex4-step2').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (1x + 2x + 1x = ?x)';
    }
}

function checkStep2Ex4() {
    const input = document.getElementById('ex4-simplified');
    const result = document.getElementById('ex4-result2');

    if (parseInt(input.value) === 170) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex4-step2').classList.remove('active');
        document.getElementById('ex4-step2').classList.add('completed');
        document.getElementById('ex4-step3').classList.remove('hidden');
        document.getElementById('ex4-step3').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (180 - 10 = ?)';
    }
}

function checkStep3Ex4() {
    const input = document.getElementById('ex4-answer');
    const result = document.getElementById('ex4-result3');

    if (parseFloat(input.value) === 42.5) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex4-step3').classList.remove('active');
        document.getElementById('ex4-step3').classList.add('completed');
        document.getElementById('ex4-step4').classList.remove('hidden');
        document.getElementById('ex4-step4').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (170 ÷ 4 = ?)';
    }
}

// Complete Exercise
function completeExercise(exerciseNum) {
    guidedExercisesDone++;

    if (exerciseNum < 4) {
        document.getElementById('exercise' + exerciseNum).style.display = 'none';
        document.getElementById('exercise' + (exerciseNum + 1)).style.display = 'block';
    }

    if (guidedExercisesDone >= 4) {
        document.getElementById('phase3Next').disabled = false;
    }
}

// Independent Practice
function checkIndependent(problem) {
    const input = document.getElementById(`ind${problem}-input`);
    const resultEl = document.getElementById(`ind${problem}-result`);
    const submitBtn = input.parentElement.querySelector('.submit-btn');

    if (resultEl.textContent !== '') return;

    const userAnswer = parseFloat(input.value);
    const correctAnswer = independentProblems[problem - 1].answer;
    const isCorrect = userAnswer === correctAnswer;

    studentAnswers[problem] = {
        userAnswer: userAnswer,
        correctAnswer: correctAnswer,
        isCorrect: isCorrect,
        question: independentProblems[problem - 1].question
    };

    input.disabled = true;
    submitBtn.disabled = true;

    if (isCorrect) {
        resultEl.textContent = '✅';
        input.style.borderColor = '#10b981';
        input.style.backgroundColor = '#d1fae5';
        independentScore++;
    } else {
        resultEl.textContent = '❌';
        input.style.borderColor = '#ef4444';
        input.style.backgroundColor = '#fee2e2';
        // Show correct answer
        const correctSpan = document.createElement('span');
        correctSpan.style.color = '#10b981';
        correctSpan.style.marginLeft = '10px';
        correctSpan.style.fontWeight = '600';
        correctSpan.textContent = `(Answer: ${correctAnswer}°)`;
        resultEl.parentElement.appendChild(correctSpan);
    }

    independentAnswered++;
    document.getElementById('independentScore').textContent = independentScore;

    if (independentAnswered >= 10) {
        document.getElementById('finalScore').style.display = 'block';
        document.getElementById('finalScoreNumber').textContent = independentScore + '/10';
        document.getElementById('phase4Next').disabled = false;
        document.getElementById('finalIndScore').textContent = independentScore + '/10';
        document.getElementById('overallScore').textContent = (4 + independentScore) + '/14';
    }
}

// Print Results
function printResults() {
    const resultsContainer = document.getElementById('printIndependentResults');
    let resultsHTML = '';

    for (let i = 1; i <= 10; i++) {
        const problem = independentProblems[i - 1];
        const answer = studentAnswers[i];
        const isCorrect = answer ? answer.isCorrect : false;
        const userAns = answer ? answer.userAnswer : 'N/A';
        const correctAns = problem.answer;

        resultsHTML += `
            <div class="result-item ${isCorrect ? 'correct' : 'incorrect'}">
                <span>${i}. ${problem.question}</span>
                <span>${userAns}° ${isCorrect ? '✓' : '✗ (Answer: ' + correctAns + '°)'}</span>
            </div>
        `;
    }

    resultsContainer.innerHTML = resultsHTML;

    const totalCorrect = 4 + independentScore;
    const percentage = Math.round((totalCorrect / 14) * 100);
    document.getElementById('printFinalScore').textContent = totalCorrect + '/14';
    document.getElementById('printPercentage').textContent = percentage + '%';

    document.body.classList.remove('printing-worksheet');
    window.print();
}

// Print Worksheet
function printWorksheet() {
    document.body.classList.add('printing-worksheet');
    window.print();
    setTimeout(() => {
        document.body.classList.remove('printing-worksheet');
    }, 100);
}

// Restart Lesson
function restartLesson() {
    currentPhase = 1;
    guidedExercisesDone = 0;
    independentScore = 0;
    independentAnswered = 0;
    studentAnswers = {};

    // Reset Exercise displays
    document.getElementById('exercise1').style.display = 'block';
    document.getElementById('exercise2').style.display = 'none';
    document.getElementById('exercise3').style.display = 'none';
    document.getElementById('exercise4').style.display = 'none';

    // Reset all steps for all exercises
    const exerciseSteps = {
        1: 4,
        2: 3,
        3: 3,
        4: 4
    };

    for (let ex = 1; ex <= 4; ex++) {
        for (let step = 1; step <= exerciseSteps[ex]; step++) {
            const stepEl = document.getElementById(`ex${ex}-step${step}`);
            if (stepEl) {
                stepEl.classList.remove('completed', 'visible', 'active', 'hidden');
                if (step === 1) {
                    stepEl.classList.add('visible', 'active');
                } else {
                    stepEl.classList.add('hidden');
                }
            }
        }
    }

    // Reset inputs
    const inputs = [
        'ex1-sum', 'ex1-known', 'ex1-answer',
        'ex2-known', 'ex2-answer',
        'ex3-remaining', 'ex3-answer',
        'ex4-coef', 'ex4-simplified', 'ex4-answer'
    ];
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    // Reset result badges
    const resultBadges = [
        'ex1-result1', 'ex1-result2', 'ex1-result3',
        'ex2-result1', 'ex2-result2',
        'ex3-result1', 'ex3-result2',
        'ex4-result1', 'ex4-result2', 'ex4-result3'
    ];
    resultBadges.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.className = 'result-badge';
            el.textContent = '';
        }
    });

    // Reset independent practice
    for (let i = 1; i <= 10; i++) {
        const input = document.getElementById(`ind${i}-input`);
        const resultEl = document.getElementById(`ind${i}-result`);
        const submitBtn = input.parentElement.querySelector('.submit-btn');

        input.disabled = false;
        input.value = '';
        input.style.borderColor = '#e2e8f0';
        input.style.backgroundColor = '#fff';
        submitBtn.disabled = false;
        resultEl.textContent = '';

        // Remove any added "correct answer" spans
        const container = resultEl.parentElement;
        const addedSpans = container.querySelectorAll('span[style*="color: rgb(16, 185, 129)"]');
        addedSpans.forEach(span => span.remove());
    }

    document.getElementById('independentScore').textContent = '0';
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase3Next').disabled = true;
    document.getElementById('phase4Next').disabled = true;

    showPhase(1);
}

// Allow Enter key to submit in exercises
function setupEnterKeyListeners() {
    // Independent practice
    for (let i = 1; i <= 10; i++) {
        const input = document.getElementById(`ind${i}-input`);
        if (input) {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    checkIndependent(i);
                }
            });
        }
    }

    // Guided practice inputs
    const guidedInputs = [
        { id: 'ex1-sum', fn: checkStep1Ex1 },
        { id: 'ex1-known', fn: checkStep2Ex1 },
        { id: 'ex1-answer', fn: checkStep3Ex1 },
        { id: 'ex2-known', fn: checkStep1Ex2 },
        { id: 'ex2-answer', fn: checkStep2Ex2 },
        { id: 'ex3-remaining', fn: checkStep1Ex3 },
        { id: 'ex3-answer', fn: checkStep2Ex3 },
        { id: 'ex4-coef', fn: checkStep1Ex4 },
        { id: 'ex4-simplified', fn: checkStep2Ex4 },
        { id: 'ex4-answer', fn: checkStep3Ex4 }
    ];

    guidedInputs.forEach(item => {
        const input = document.getElementById(item.id);
        if (input) {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    item.fn();
                }
            });
        }
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    setupEnterKeyListeners();

    // Phase dot click navigation
    document.querySelectorAll('.phase-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const phase = parseInt(dot.dataset.phase);
            if (phase <= currentPhase || dot.classList.contains('completed')) {
                showPhase(phase);
            }
        });
    });
});
