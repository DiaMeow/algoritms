// Converging Two Pointers демонстрация
let convergingDemoState = {
    currentStep: 0,
    totalSteps: 0,
    leftPointer: 0,
    rightPointer: 0,
    array: [],
    isPlaying: false,
    problemType: 'twoSum'
};

// Демонстрация базового алгоритма
function nextConvergingStep() {
    const array = [1, 3, 5, 7, 9];
    const elements = document.querySelectorAll('#converging-demo-array .element');
    
    if (convergingDemoState.currentStep === 0) {
        // Инициализация
        convergingDemoState.leftPointer = 0;
        convergingDemoState.rightPointer = array.length - 1;
        convergingDemoState.array = array;
        convergingDemoState.totalSteps = Math.ceil(array.length / 2);
        
        // Подсветка начальных позиций
        elements[0].classList.add('active');
        elements[array.length - 1].classList.add('active');
        
        updatePointerPositions();
        
    } else if (convergingDemoState.leftPointer < convergingDemoState.rightPointer) {
        // Двигаем указатели
        elements[convergingDemoState.leftPointer].classList.remove('active');
        elements[convergingDemoState.rightPointer].classList.remove('active');
        
        convergingDemoState.leftPointer++;
        convergingDemoState.rightPointer--;
        
        if (convergingDemoState.leftPointer < convergingDemoState.rightPointer) {
            elements[convergingDemoState.leftPointer].classList.add('active');
            elements[convergingDemoState.rightPointer].classList.add('active');
        } else if (convergingDemoState.leftPointer === convergingDemoState.rightPointer) {
            // Встреча в середине
            elements[convergingDemoState.leftPointer].classList.add('active');
        }
        
        updatePointerPositions();
    }
    
    convergingDemoState.currentStep++;
}

function resetConvergingDemo() {
    const elements = document.querySelectorAll('#converging-demo-array .element');
    elements.forEach(el => el.classList.remove('active'));
    convergingDemoState.currentStep = 0;
    convergingDemoState.leftPointer = 0;
    convergingDemoState.rightPointer = 0;
}

function updatePointerPositions() {
    const leftPointer = document.getElementById('left-pointer');
    const rightPointer = document.getElementById('right-pointer');
    
    if (leftPointer && rightPointer) {
        const arrayLength = convergingDemoState.array.length;
        const leftPos = (convergingDemoState.leftPointer / (arrayLength - 1)) * 80;
        const rightPos = (convergingDemoState.rightPointer / (arrayLength - 1)) * 80;
        
        leftPointer.style.transform = `translateX(${leftPos}%)`;
        rightPointer.style.transform = `translateX(${rightPos}%)`;
    }
}

// Игра с Converging Pointers
let convergingGameState = {
    isGameStarted: false,
    currentProblem: null,
    leftPointer: 0,
    rightPointer: 0,
    steps: 0,
    array: [],
    target: 0,
    isAutoPlaying: false,
    autoPlayInterval: null,
    maxArea: 0, // Для задачи с контейнером
    found: false // Для отслеживания найденного решения
};

function startConvergingGame() {
    convergingGameState.isGameStarted = true;
    convergingGameState.steps = 0;
    convergingGameState.isAutoPlaying = false;
    convergingGameState.found = false;
    convergingGameState.maxArea = 0;
    
    // Очищаем лог
    const log = document.getElementById('converging-log');
    if (log) log.innerHTML = '';
    
    // Создаем массив в зависимости от выбранной задачи
    const problemType = document.getElementById('problem-type').value;
    convergingGameState.problemType = problemType;
    
    switch(problemType) {
        case 'twoSum':
            convergingGameState.array = [1, 2, 3, 4, 5, 6, 7];
            convergingGameState.target = 9;
            convergingGameState.leftPointer = 0;
            convergingGameState.rightPointer = convergingGameState.array.length - 1;
            break;
            
        case 'palindrome':
            convergingGameState.array = ['r', 'a', 'c', 'e', 'c', 'a', 'r'];
            convergingGameState.leftPointer = 0;
            convergingGameState.rightPointer = convergingGameState.array.length - 1;
            break;
            
        case 'container':
            convergingGameState.array = [1, 8, 6, 2, 5, 4, 8, 3, 7];
            convergingGameState.leftPointer = 0;
            convergingGameState.rightPointer = convergingGameState.array.length - 1;
            convergingGameState.maxArea = 0;
            break;
    }
    
    updateConvergingGameDisplay();
    updateConvergingStats();
    addToLog('🎮 Игра началась! Выбранная задача: ' + getProblemName(problemType));
    addToLog('📊 Массив: [' + convergingGameState.array.join(', ') + ']');
    if (problemType === 'twoSum') {
        addToLog('🎯 Цель: ' + convergingGameState.target);
    }
}

function nextStep() {
    if (!convergingGameState.isGameStarted) {
        addToLog('❌ Сначала начни игру!');
        return;
    }
    
    if (convergingGameState.leftPointer >= convergingGameState.rightPointer) {
        addToLog('✅ Задача завершена!');
        return;
    }
    
    convergingGameState.steps++;
    
    switch(convergingGameState.problemType) {
        case 'twoSum':
            twoSumStep();
            break;
            
        case 'palindrome':
            palindromeStep();
            break;
            
        case 'container':
            containerStep();
            break;
    }
    
    updateConvergingGameDisplay();
    updateConvergingStats();
    
    // Проверяем завершение
    if (convergingGameState.leftPointer >= convergingGameState.rightPointer && !convergingGameState.found) {
        if (convergingGameState.problemType === 'palindrome') {
            addToLog('🎉 Палиндром подтвержден!');
        } else if (convergingGameState.problemType === 'container') {
            addToLog('📦 Максимальная площадь: ' + convergingGameState.maxArea);
        } else {
            addToLog('❌ Решение не найдено');
        }
        
        if (convergingGameState.isAutoPlaying) {
            stopAutoPlay();
        }
    }
}

function twoSumStep() {
    const sum = convergingGameState.array[convergingGameState.leftPointer] + 
                convergingGameState.array[convergingGameState.rightPointer];
    
    addToLog(`Шаг ${convergingGameState.steps}: array[${convergingGameState.leftPointer}] = ${convergingGameState.array[convergingGameState.leftPointer]}, array[${convergingGameState.rightPointer}] = ${convergingGameState.array[convergingGameState.rightPointer]}, Sum = ${sum}`);
    
    if (sum === convergingGameState.target) {
        addToLog('🎉 Найдена пара! ' + convergingGameState.array[convergingGameState.leftPointer] + 
                ' + ' + convergingGameState.array[convergingGameState.rightPointer] + ' = ' + convergingGameState.target);
        convergingGameState.found = true;
        convergingGameState.leftPointer = convergingGameState.rightPointer; // Завершаем
    } else if (sum < convergingGameState.target) {
        addToLog('📈 Сумма меньше цели, двигаем левый указатель →');
        convergingGameState.leftPointer++;
    } else {
        addToLog('📉 Сумма больше цели, двигаем правый указатель ←');
        convergingGameState.rightPointer--;
    }
}

function palindromeStep() {
    const leftChar = convergingGameState.array[convergingGameState.leftPointer];
    const rightChar = convergingGameState.array[convergingGameState.rightPointer];
    
    addToLog(`Шаг ${convergingGameState.steps}: array[${convergingGameState.leftPointer}] = '${leftChar}', array[${convergingGameState.rightPointer}] = '${rightChar}'`);
    
    if (leftChar !== rightChar) {
        addToLog('❌ Символы не совпадают - не палиндром!');
        convergingGameState.found = false;
        convergingGameState.leftPointer = convergingGameState.rightPointer; // Завершаем
    } else {
        addToLog('✅ Символы совпадают, продолжаем...');
        convergingGameState.leftPointer++;
        convergingGameState.rightPointer--;
        
        // Если указатели встретились или пересеклись - это палиндром
        if (convergingGameState.leftPointer >= convergingGameState.rightPointer) {
            convergingGameState.found = true;
        }
    }
}

function containerStep() {
    const leftHeight = convergingGameState.array[convergingGameState.leftPointer];
    const rightHeight = convergingGameState.array[convergingGameState.rightPointer];
    const width = convergingGameState.rightPointer - convergingGameState.leftPointer;
    const area = Math.min(leftHeight, rightHeight) * width;
    
    // Обновляем максимальную площадь
    convergingGameState.maxArea = Math.max(convergingGameState.maxArea, area);
    
    addToLog(`Шаг ${convergingGameState.steps}: height[${convergingGameState.leftPointer}] = ${leftHeight}, height[${convergingGameState.rightPointer}] = ${rightHeight}, Area = ${area}, MaxArea = ${convergingGameState.maxArea}`);
    
    if (leftHeight < rightHeight) {
        addToLog('⬅️ Левый столбец ниже, двигаем левый указатель →');
        convergingGameState.leftPointer++;
    } else {
        addToLog('➡️ Правый столбец ниже или равен, двигаем правый указатель ←');
        convergingGameState.rightPointer--;
    }
}

function autoPlay() {
    if (!convergingGameState.isGameStarted) {
        startConvergingGame();
    }
    
    if (convergingGameState.leftPointer >= convergingGameState.rightPointer) {
        addToLog('🔄 Перезапускаем игру...');
        startConvergingGame();
    }
    
    convergingGameState.isAutoPlaying = true;
    addToLog('🔁 Автопроигрывание запущено');
    
    convergingGameState.autoPlayInterval = setInterval(() => {
        if (convergingGameState.leftPointer < convergingGameState.rightPointer && !convergingGameState.found) {
            nextStep();
        } else {
            stopAutoPlay();
            addToLog('⏹️ Автопроигрывание завершено');
        }
    }, 1000);
}

function stopAutoPlay() {
    if (convergingGameState.autoPlayInterval) {
        clearInterval(convergingGameState.autoPlayInterval);
        convergingGameState.autoPlayInterval = null;
    }
    convergingGameState.isAutoPlaying = false;
}

function changeProblemType() {
    const problemType = document.getElementById('problem-type').value;
    addToLog('🔄 Выбрана задача: ' + getProblemName(problemType));
    
    if (convergingGameState.isGameStarted) {
        addToLog('⚠️ Для применения изменений перезапустите игру');
    }
}

function updateConvergingGameDisplay() {
    updatePathVisualization();
    updateCatsPosition();
}

function updatePathVisualization() {
    const pathContainer = document.getElementById('converging-path');
    if (!pathContainer) return;
    
    pathContainer.innerHTML = '';
    
    const array = convergingGameState.array;
    for (let i = 0; i < array.length; i++) {
        const segment = document.createElement('div');
        segment.className = 'path-segment';
        
        // Добавляем значение в сегмент
        const value = document.createElement('div');
        value.className = 'segment-value';
        value.textContent = array[i];
        value.style.fontSize = '0.8rem';
        value.style.color = 'var(--text-secondary)';
        segment.appendChild(value);
        
        if (i === convergingGameState.leftPointer || i === convergingGameState.rightPointer) {
            segment.classList.add('active');
        } else if (i < convergingGameState.leftPointer || i > convergingGameState.rightPointer) {
            segment.classList.add('visited');
        }
        
        pathContainer.appendChild(segment);
    }
}

function updateCatsPosition() {
    const leftCat = document.getElementById('left-cat');
    const rightCat = document.getElementById('right-cat');
    const pathContainer = document.getElementById('converging-path');
    
    if (!leftCat || !rightCat || !pathContainer) return;
    
    const array = convergingGameState.array;
    const totalSegments = array.length;
    
    // Рассчитываем позиции относительно ширины контейнера
    const containerWidth = pathContainer.offsetWidth;
    const segmentWidth = containerWidth / totalSegments;
    
    // Левый котик - позиция от левого края
    leftCat.style.left = `${convergingGameState.leftPointer * segmentWidth+100}px`;
    leftCat.style.transform = 'translateX(0)';
    
    // Правый котик - позиция от левого края (но вычитаем его ширину)
    rightCat.style.left = `${convergingGameState.rightPointer * segmentWidth+160}px`;
    rightCat.style.transform = 'translateX(-65%)';
    
    // Добавляем анимацию движения
    leftCat.style.transition = 'left 0.5s ease';
    rightCat.style.transition = 'left 0.5s ease';
    
    console.log('🐱 Левый котик позиция:', convergingGameState.leftPointer * segmentWidth);
    console.log('😺 Правый котик позиция:', convergingGameState.rightPointer * segmentWidth);
}

function updateConvergingStats() {
    const stepsCount = document.getElementById('steps-count');
    const leftPointerPos = document.getElementById('left-pointer-pos');
    const rightPointerPos = document.getElementById('right-pointer-pos');
    
    if (stepsCount) stepsCount.textContent = convergingGameState.steps;
    if (leftPointerPos) leftPointerPos.textContent = convergingGameState.leftPointer;
    if (rightPointerPos) rightPointerPos.textContent = convergingGameState.rightPointer;
    
    // Обновляем feedback
    const feedback = document.getElementById('converging-feedback');
    if (feedback) {
        if (!convergingGameState.isGameStarted) {
            feedback.textContent = 'Нажми "Начать игру" чтобы начать!';
        } else if (convergingGameState.found) {
            feedback.textContent = '🎉 Решение найдено!';
        } else if (convergingGameState.leftPointer >= convergingGameState.rightPointer) {
            feedback.textContent = '✅ Задача завершена!';
        } else {
            feedback.textContent = `Идет решение... Шаг ${convergingGameState.steps}`;
        }
    }
}

function addToLog(message) {
    const log = document.getElementById('converging-log');
    if (!log) return;
    
    const logEntry = document.createElement('div');
    logEntry.className = 'log-entry';
    logEntry.textContent = message;
    
    log.appendChild(logEntry);
    log.scrollTop = log.scrollHeight;
}

function getProblemName(problemType) {
    const names = {
        'twoSum': 'Two Sum в отсортированном массиве',
        'palindrome': 'Проверка палиндрома', 
        'container': 'Container With Most Water'
    };
    return names[problemType] || problemType;
}

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎯 Converging Pointers lesson loaded!');
    
    // Инициализируем демо-массив
    const demoArray = document.getElementById('converging-demo-array');
    if (demoArray) {
        demoArray.innerHTML = '';
        [1, 3, 5, 7, 9].forEach(num => {
            const element = document.createElement('div');
            element.className = 'element';
            element.textContent = num;
            demoArray.appendChild(element);
        });
    }
    
    // Вешаем обработчики на кнопки
    const startBtn = document.querySelector('button[onclick="startConvergingGame()"]');
    const nextStepBtn = document.getElementById('next-step-btn');
    const autoPlayBtn = document.getElementById('auto-play-btn');
    
    if (startBtn) startBtn.onclick = startConvergingGame;
    if (nextStepBtn) nextStepBtn.onclick = nextStep;
    if (autoPlayBtn) autoPlayBtn.onclick = autoPlay;
    
    // Инициализируем игру
    startConvergingGame();
});

// Глобальные функции для HTML
window.nextConvergingStep = nextConvergingStep;
window.resetConvergingDemo = resetConvergingDemo;
window.startConvergingGame = startConvergingGame;
window.nextStep = nextStep;
window.autoPlay = autoPlay;
window.changeProblemType = changeProblemType;