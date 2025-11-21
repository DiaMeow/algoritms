let practiceState = {
    currentProblem: 0,
    selectedTechnique: null,
    score: 0,
    totalAttempts: 0,
    currentStreak: 0,
    problems: [
        {
            id: 1,
            title: "Two Sum в отсортированном массиве",
            statement: "Дан отсортированный массив чисел и целевое значение. Найди два числа, которые в сумме дают целевое значение. Верни индексы этих чисел.",
            example: "Вход: numbers = [2,7,11,15], target = 9\nВыход: [1,2]",
            difficulty: "easy",
            correctTechnique: "converging",
            explanation: "🎯 Converging Pointers - массив отсортирован, поэтому начинаем с концов и движемся к центру, сравнивая сумму с целевым значением."
        },
        {
            id: 2,
            title: "Объединение отсортированных массивов",
            statement: "Даны два отсортированных массива. Объедини их в один отсортированный массив.",
            example: "Вход: nums1 = [1,3,5], nums2 = [2,4,6]\nВыход: [1,2,3,4,5,6]",
            difficulty: "easy",
            correctTechnique: "parallel",
            explanation: "🚶‍♂️ Parallel Pointers - работаем с двумя массивами, каждый указатель движется по своему массиву, сравниваем элементы."
        },
        {
            id: 3,
            title: "Проверка палиндрома",
            statement: "Проверь, является ли строка палиндромом. Учитывай только буквенно-цифровые символы и игнорируй регистр.",
            example: "Вход: s = 'A man, a plan, a canal: Panama'\nВыход: true",
            difficulty: "easy",
            correctTechnique: "converging",
            explanation: "🎯 Converging Pointers - начинаем с концов строки, движемся к центру, сравниваем символы."
        },
        {
            id: 4,
            title: "Container With Most Water",
            statement: "Дан массив высот столбцов. Найди два столбца, которые вместе с осью X образуют контейнер с максимальной площадью.",
            example: "Вход: height = [1,8,6,2,5,4,8,3,7]\nВыход: 49",
            difficulty: "medium",
            correctTechnique: "converging",
            explanation: "🎯 Converging Pointers - ищем оптимальную пару столбцов, двигаем указатель с меньшей высоты."
        },
        {
            id: 5,
            title: "3Sum - Тройка с нулевой суммой",
            statement: "Найди все уникальные тройки в массиве, которые в сумме дают 0.",
            example: "Вход: nums = [-1,0,1,2,-1,-4]\nВыход: [[-1,-1,2],[-1,0,1]]",
            difficulty: "medium",
            correctTechnique: "both",
            explanation: "💡 Комбинация техник - внешний цикл (parallel), внутри converging pointers для поиска пар."
        },
        {
            id: 6,
            title: "Sliding Window Maximum",
            statement: "Дан массив чисел и размер окна k. Найди максимальный элемент в каждом скользящем окне.",
            example: "Вход: nums = [1,3,-1,-3,5,3,6,7], k = 3\nВыход: [3,3,5,5,6,7]",
            difficulty: "hard",
            correctTechnique: "parallel",
            explanation: "🚶‍♂️ Parallel Pointers - sliding window, один указатель отмечает начало, другой - конец окна."
        }
    ]
};

function startPracticeGame() {
    practiceState.currentProblem = 0;
    practiceState.score = 0;
    practiceState.totalAttempts = 0;
    practiceState.currentStreak = 0;
    practiceState.selectedTechnique = null;
    
    const log = document.getElementById('practice-log');
    if (log) log.innerHTML = '';
    
    updatePracticeDisplay();
    updatePracticeStats();
    addToPracticeLog('🎮 Начата практическая сессия!');
}

function selectTechnique(technique) {
    practiceState.selectedTechnique = technique;
    
    document.querySelectorAll('.technique-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    const selectedBtn = document.querySelector(`[data-technique="${technique}"]`);
    if (selectedBtn) {
        selectedBtn.classList.add('selected');
    }
    
    showExplanation();
}

function showExplanation() {
    const explanationEl = document.getElementById('solution-explanation');
    if (!explanationEl) return;
    
    if (!practiceState.selectedTechnique) {
        explanationEl.textContent = 'Выбери технику чтобы увидеть объяснение...';
        return;
    }
    
    let explanation = '';
    switch(practiceState.selectedTechnique) {
        case 'converging':
            explanation = '🎯 Converging Pointers: Два указателя с концов массива движутся к центру. Подходит для поиска пар и палиндромов.';
            break;
        case 'parallel':
            explanation = '🚶‍♂️ Parallel Pointers: Два указателя движутся параллельно. Подходит для работы с двумя массивами и sliding window.';
            break;
        case 'both':
            explanation = '💡 Комбинация техник: Внешний цикл + converging pointers внутри. Для сложных задач с тройками.';
            break;
    }
    
    explanationEl.textContent = explanation;
}

function checkSolution() {
    if (!practiceState.selectedTechnique) {
        addToPracticeLog('❌ Сначала выбери технику!');
        return;
    }
    
    const currentProblem = practiceState.problems[practiceState.currentProblem];
    practiceState.totalAttempts++;
    
    const isCorrect = practiceState.selectedTechnique === currentProblem.correctTechnique;
    
    if (isCorrect) {
        practiceState.score++;
        practiceState.currentStreak++;
        addToPracticeLog(`✅ Верно! ${currentProblem.explanation}`);
        
        const feedback = document.getElementById('practice-feedback');
        if (feedback) {
            feedback.textContent = 'Правильно!';
        }
        
    } else {
        practiceState.currentStreak = 0;
        addToPracticeLog(`❌ Неверно! ${currentProblem.explanation}`);
        
        const feedback = document.getElementById('practice-feedback');
        if (feedback) {
            feedback.textContent = 'Попробуй еще!';
        }
    }
    
    updatePracticeStats();
    
    setTimeout(() => {
        if (practiceState.currentProblem < practiceState.problems.length - 1) {
            nextProblem();
        } else {
            finishPractice();
        }
    }, 1500);
}

function nextProblem() {
    if (practiceState.currentProblem < practiceState.problems.length - 1) {
        practiceState.currentProblem++;
        practiceState.selectedTechnique = null;
        updatePracticeDisplay();
        document.querySelectorAll('.technique-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
    } else {
        finishPractice();
    }
}

function previousProblem() {
    if (practiceState.currentProblem > 0) {
        practiceState.currentProblem--;
        practiceState.selectedTechnique = null;
        updatePracticeDisplay();
        document.querySelectorAll('.technique-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
    }
}

function finishPractice() {
    const accuracy = practiceState.totalAttempts > 0 
        ? Math.round((practiceState.score / practiceState.totalAttempts) * 100) 
        : 0;
    
    addToPracticeLog('🎉 Практика завершена!');
    addToPracticeLog(`📊 Результат: ${practiceState.score}/${practiceState.problems.length} (${accuracy}%)`);
}

function showHint() {
    const currentProblem = practiceState.problems[practiceState.currentProblem];
    addToPracticeLog(`💡 Подсказка: ${getHintForProblem(currentProblem)}`);
}

function getHintForProblem(problem) {
    switch(problem.correctTechnique) {
        case 'converging':
            return 'Подумай о converging pointers если массив отсортирован.';
        case 'parallel':
            return 'Parallel pointers хороши для работы с двумя массивами.';
        case 'both':
            return 'Эта задача требует комбинации техник.';
        default:
            return 'Подумай о характеристиках массива.';
    }
}

function resetPractice() {
    practiceState.selectedTechnique = null;
    updatePracticeDisplay();
    addToPracticeLog('🔄 Начинаем заново!');
    document.querySelectorAll('.technique-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
}

function updatePracticeDisplay() {
    const currentProblem = practiceState.problems[practiceState.currentProblem];
    
    document.getElementById('problem-number').textContent = currentProblem.id;
    document.getElementById('problem-difficulty').textContent = getDifficultyText(currentProblem.difficulty);
    document.getElementById('problem-difficulty').className = `problem-difficulty ${currentProblem.difficulty}`;
    document.getElementById('problem-statement').textContent = currentProblem.statement;
    document.getElementById('problem-example').textContent = currentProblem.example;
    
    document.getElementById('solution-explanation').textContent = 'Выбери технику чтобы увидеть объяснение...';
    
    document.getElementById('prev-btn').disabled = practiceState.currentProblem === 0;
    document.getElementById('next-btn').disabled = practiceState.currentProblem === practiceState.problems.length - 1;
}

function updatePracticeStats() {
    const accuracy = practiceState.totalAttempts > 0 
        ? Math.round((practiceState.score / practiceState.totalAttempts) * 100) 
        : 0;
    
    document.getElementById('solved-count').textContent = practiceState.score;
    document.getElementById('accuracy').textContent = accuracy + '%';
    document.getElementById('streak').textContent = practiceState.currentStreak;
}

function addToPracticeLog(message) {
    const log = document.getElementById('practice-log');
    if (!log) return;
    
    const logEntry = document.createElement('div');
    logEntry.className = 'log-entry';
    logEntry.textContent = message;
    
    log.appendChild(logEntry);
    log.scrollTop = log.scrollHeight;
}

function getTechniqueName(technique) {
    const names = {
        'converging': 'Converging Pointers',
        'parallel': 'Parallel Pointers',
        'both': 'Комбинация техник'
    };
    return names[technique] || technique;
}

function getDifficultyText(difficulty) {
    const texts = {
        'easy': 'Легкая',
        'medium': 'Средняя',
        'hard': 'Сложная'
    };
    return texts[difficulty] || difficulty;
}

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    console.log('🏆 Practice section loaded!');
    
    const startBtn = document.querySelector('button[onclick="startPracticeGame()"]');
    const checkBtn = document.getElementById('check-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const hintBtn = document.getElementById('hint-btn');
    const resetBtn = document.getElementById('reset-btn');
    
    if (startBtn) startBtn.onclick = startPracticeGame;
    if (checkBtn) checkBtn.onclick = checkSolution;
    if (prevBtn) prevBtn.onclick = previousProblem;
    if (nextBtn) nextBtn.onclick = nextProblem;
    if (hintBtn) hintBtn.onclick = showHint;
    if (resetBtn) resetBtn.onclick = resetPractice;
    
    startPracticeGame();
});

// Глобальные функции
window.startPracticeGame = startPracticeGame;
window.selectTechnique = selectTechnique;
window.checkSolution = checkSolution;
window.previousProblem = previousProblem;
window.nextProblem = nextProblem;
window.showHint = showHint;
window.resetPractice = resetPractice;