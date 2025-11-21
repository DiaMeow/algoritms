let parallelDemoState = {
    currentStep: 0,
    pointer1: 0,
    pointer2: 0,
    array1: [1, 3, 5],
    array2: [2, 4, 6]
};

function nextParallelDemoStep() {
    const elements1 = document.querySelectorAll('#parallel-demo-array1 .element');
    const elements2 = document.querySelectorAll('#parallel-demo-array2 .element');
    const pointer1 = document.getElementById('parallel-pointer1');
    const pointer2 = document.getElementById('parallel-pointer2');
    
    // Сбрасываем подсветку
    elements1.forEach(el => el.classList.remove('active'));
    elements2.forEach(el => el.classList.remove('active'));
    
    if (parallelDemoState.currentStep === 0) {
        // Шаг 1: Оба указателя в начале
        parallelDemoState.pointer1 = 0;
        parallelDemoState.pointer2 = 0;
        elements1[0].classList.add('active');
        elements2[0].classList.add('active');
        
    } else if (parallelDemoState.currentStep === 1) {
        // Шаг 2: Сравниваем и двигаем pointer1
        parallelDemoState.pointer1 = 1;
        elements1[1].classList.add('active');
        elements2[0].classList.add('active');
        
    } else if (parallelDemoState.currentStep === 2) {
        // Шаг 3: Сравниваем и двигаем pointer2
        parallelDemoState.pointer1 = 1;
        parallelDemoState.pointer2 = 1;
        elements1[1].classList.add('active');
        elements2[1].classList.add('active');
        
    } else if (parallelDemoState.currentStep === 3) {
        // Шаг 4: Завершаем обход
        parallelDemoState.pointer1 = 2;
        parallelDemoState.pointer2 = 1;
        elements1[2].classList.add('active');
        elements2[1].classList.add('active');
        
    } else {
        // Завершение
        resetParallelDemo();
        return;
    }
    
    updateParallelDemoPointers();
    parallelDemoState.currentStep++;
}

function resetParallelDemo() {
    const elements1 = document.querySelectorAll('#parallel-demo-array1 .element');
    const elements2 = document.querySelectorAll('#parallel-demo-array2 .element');
    
    elements1.forEach(el => el.classList.remove('active'));
    elements2.forEach(el => el.classList.remove('active'));
    
    parallelDemoState.currentStep = 0;
    parallelDemoState.pointer1 = 0;
    parallelDemoState.pointer2 = 0;
    
    updateParallelDemoPointers();
}

function updateParallelDemoPointers() {
    const pointer1 = document.getElementById('parallel-pointer1');
    const pointer2 = document.getElementById('parallel-pointer2');
    
    if (pointer1 && pointer2) {
        const array1 = parallelDemoState.array1;
        const array2 = parallelDemoState.array2;
        
        const pos1 = (parallelDemoState.pointer1 / (array1.length - 1)) * 80;
        const pos2 = (parallelDemoState.pointer2 / (array2.length - 1)) * 80;
        
        pointer1.style.transform = `translateX(${pos1}%)`;
        pointer2.style.transform = `translateX(${pos2}%)`;
    }
}

// Игра с Parallel Pointers
let parallelGameState = {
    isGameStarted: false,
    problemType: 'merge',
    pointer1: 0,
    pointer2: 0,
    steps: 0,
    array1: [],
    array2: [],
    result: [],
    windowSize: 3,
    isAutoPlaying: false,
    autoPlayInterval: null
};

function startParallelGame() {
    parallelGameState.isGameStarted = true;
    parallelGameState.steps = 0;
    parallelGameState.isAutoPlaying = false;
    parallelGameState.result = [];
    
    // Очищаем лог
    const log = document.getElementById('parallel-log');
    if (log) log.innerHTML = '';
    
    // Создаем массивы в зависимости от выбранной задачи
    const problemType = document.getElementById('parallel-problem-type').value;
    parallelGameState.problemType = problemType;
    
    // Устанавливаем классы layout
    const arraysContainer = document.querySelector('.arrays-container');
    if (arraysContainer) {
        arraysContainer.className = 'arrays-container';
        if (problemType === 'merge') {
            arraysContainer.classList.add('merge-layout');
        } else {
            arraysContainer.classList.add('single-array-layout');
        }
    }
    
    switch(problemType) {
        case 'merge':
            parallelGameState.array1 = [1, 3, 5, 7];
            parallelGameState.array2 = [2, 4, 6, 8];
            parallelGameState.pointer1 = 0;
            parallelGameState.pointer2 = 0;
            break;
            
        case 'window':
            parallelGameState.array1 = [1, 3, -1, -3, 5, 3, 6, 7];
            parallelGameState.array2 = [];
            parallelGameState.pointer1 = 0;
            parallelGameState.pointer2 = 0;
            parallelGameState.windowSize = 3;
            break;
            
        case 'remove':
            parallelGameState.array1 = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
            parallelGameState.array2 = [];
            parallelGameState.pointer1 = 0;
            parallelGameState.pointer2 = 0;
            break;
    }
    
    updateParallelHint();
    updateParallelGameDisplay();
    updateParallelStats();
    addToParallelLog('🎮 Игра началась! Выбранная задача: ' + getParallelProblemName(problemType));
    addToParallelLog('📊 Массив 1: [' + parallelGameState.array1.join(', ') + ']');
    if (problemType === 'merge') {
        addToParallelLog('📊 Массив 2: [' + parallelGameState.array2.join(', ') + ']');
    }
}

function nextParallelStep() {
    if (!parallelGameState.isGameStarted) {
        addToParallelLog('❌ Сначала начни игру!');
        return;
    }
    
    if (isParallelGameComplete()) {
        addToParallelLog('✅ Задача уже завершена!');
        return;
    }
    
    parallelGameState.steps++;
    
    switch(parallelGameState.problemType) {
        case 'merge':
            mergeStep();
            break;
            
        case 'window':
            slidingWindowStep();
            break;
            
        case 'remove':
            removeDuplicatesStep();
            break;
    }
    
    updateParallelGameDisplay();
    updateParallelStats();
    
    // Проверяем завершение
    if (isParallelGameComplete()) {
        addToParallelLog('✅ Задача завершена!');
        if (parallelGameState.problemType === 'merge') {
            addToParallelLog('📦 Результат: [' + parallelGameState.result.join(', ') + ']');
        } else if (parallelGameState.problemType === 'window') {
            addToParallelLog('📦 Максимумы окон: [' + parallelGameState.result.join(', ') + ']');
        } else if (parallelGameState.problemType === 'remove') {
            const uniqueCount = parallelGameState.pointer2;
            addToParallelLog(`📦 Уникальных элементов: ${uniqueCount}`);
            addToParallelLog(`📊 Массив после удаления: [${parallelGameState.array1.slice(0, uniqueCount).join(', ')}]`);
        }
        
        if (parallelGameState.isAutoPlaying) {
            stopParallelAutoPlay();
        }
    }
}

function mergeStep() {
    const val1 = parallelGameState.array1[parallelGameState.pointer1];
    const val2 = parallelGameState.array2[parallelGameState.pointer2];
    
    addToParallelLog(`Шаг ${parallelGameState.steps}: P1=${parallelGameState.pointer1} (${val1}), P2=${parallelGameState.pointer2} (${val2})`);
    
    if (parallelGameState.pointer1 < parallelGameState.array1.length && 
        parallelGameState.pointer2 < parallelGameState.array2.length) {
        
        if (val1 < val2) {
            parallelGameState.result.push(val1);
            addToParallelLog(`✅ Добавляем ${val1} из массива 1`);
            parallelGameState.pointer1++;
        } else {
            parallelGameState.result.push(val2);
            addToParallelLog(`✅ Добавляем ${val2} из массива 2`);
            parallelGameState.pointer2++;
        }
    } else if (parallelGameState.pointer1 < parallelGameState.array1.length) {
        // Добавляем остаток из массива 1
        parallelGameState.result.push(val1);
        addToParallelLog(`📥 Добавляем остаток: ${val1} из массива 1`);
        parallelGameState.pointer1++;
    } else {
        // Добавляем остаток из массива 2
        parallelGameState.result.push(val2);
        addToParallelLog(`📥 Добавляем остаток: ${val2} из массива 2`);
        parallelGameState.pointer2++;
    }
}

function slidingWindowStep() {
    const windowStart = parallelGameState.pointer1;
    const windowEnd = parallelGameState.pointer2;
    const array = parallelGameState.array1;
    
    addToParallelLog(`Шаг ${parallelGameState.steps}: Окно [${windowStart}, ${windowEnd}]`);
    
    if (windowEnd < array.length) {
        if (windowEnd - windowStart < parallelGameState.windowSize - 1) {
            // Расширяем окно
            parallelGameState.pointer2++;
            addToParallelLog('📈 Расширяем окно →');
        } else {
            // Вычисляем максимум и двигаем окно
            const window = array.slice(windowStart, windowEnd + 1);
            const max = Math.max(...window);
            parallelGameState.result.push(max);
            addToParallelLog(`🎯 Максимум в окне [${windowStart}, ${windowEnd}]: ${max} (значения: [${window.join(', ')}])`);
            
            parallelGameState.pointer1++;
            parallelGameState.pointer2++;
            addToParallelLog('🔄 Двигаем окно →');
        }
    }
}

function removeDuplicatesStep() {
    const read = parallelGameState.pointer1;  // читающий указатель
    const write = parallelGameState.pointer2; // пишущий указатель
    const array = parallelGameState.array1;
    
    addToParallelLog(`Шаг ${parallelGameState.steps}: Read=${read}, Write=${write}`);
    
    if (read >= array.length) {
        addToParallelLog('✅ Обход завершен!');
        return;
    }
    
    const currentVal = array[read];
    
    if (read === 0 || currentVal !== array[write - 1]) {
        // Новый уникальный элемент - записываем на позицию write
        array[write] = currentVal;
        addToParallelLog(`✅ Записываем уникальный элемент: ${currentVal} на позицию ${write}`);
        parallelGameState.pointer2++; // двигаем пишущий указатель
    } else {
        addToParallelLog(`❌ Пропускаем дубликат: ${currentVal}`);
    }
    
    parallelGameState.pointer1++; // всегда двигаем читающий указатель
    
    // Показываем текущее состояние массива
    const currentArray = [...array];
    if (write < array.length) {
        addToParallelLog(`📊 Текущий массив: [${currentArray.slice(0, write + 1).join(', ')}]${write + 1 < array.length ? ', ...' : ''}`);
    }
}

function isParallelGameComplete() {
    switch(parallelGameState.problemType) {
        case 'merge':
            return parallelGameState.pointer1 >= parallelGameState.array1.length && 
                   parallelGameState.pointer2 >= parallelGameState.array2.length;
        case 'window':
            return parallelGameState.pointer1 >= parallelGameState.array1.length - parallelGameState.windowSize + 1;
        case 'remove':
            return parallelGameState.pointer1 >= parallelGameState.array1.length;
        default:
            return true;
    }
}

function parallelAutoPlay() {
    if (!parallelGameState.isGameStarted) {
        startParallelGame();
    }
    
    if (isParallelGameComplete()) {
        addToParallelLog('🔄 Перезапускаем игру...');
        startParallelGame();
    }
    
    parallelGameState.isAutoPlaying = true;
    addToParallelLog('🔁 Автопроигрывание запущено');
    
    parallelGameState.autoPlayInterval = setInterval(() => {
        if (!isParallelGameComplete()) {
            nextParallelStep();
        } else {
            stopParallelAutoPlay();
            addToParallelLog('⏹️ Автопроигрывание завершено');
        }
    }, 1500);
}

function stopParallelAutoPlay() {
    if (parallelGameState.autoPlayInterval) {
        clearInterval(parallelGameState.autoPlayInterval);
        parallelGameState.autoPlayInterval = null;
    }
    parallelGameState.isAutoPlaying = false;
}

function changeParallelProblemType() {
    const problemType = document.getElementById('parallel-problem-type').value;
    updateParallelHint();
    addToParallelLog('🔄 Выбрана задача: ' + getParallelProblemName(problemType));
    
    if (parallelGameState.isGameStarted) {
        addToParallelLog('⚠️ Для применения изменений перезапустите игру');
    }
}

function updateParallelHint() {
    const hintContent = document.getElementById('hint-content');
    if (!hintContent) return;
    
    switch(parallelGameState.problemType) {
        case 'merge':
            hintContent.innerHTML = `
                <strong>Merge Sorted Arrays:</strong><br>
                • Сравнивай элементы двух массивов<br>
                • Добавляй меньший элемент в результат<br>
                • Обработай остатки в конце
            `;
            break;
            
        case 'window':
            hintContent.innerHTML = `
                <strong>Sliding Window:</strong><br>
                • Расширяй окно правым указателем<br>
                • Когда окно достигло размера - вычисляй максимум<br>
                • Двигай окно обоими указателями
            `;
            break;
            
        case 'remove':
            hintContent.innerHTML = `
                <strong>Remove Duplicates:</strong><br>
                • <span style="color: #22c55e">Зеленый кот</span> - читает элементы<br>
                • <span style="color: #eab308">Желтый кот</span> - записывает уникальные<br>
                • Записывай только когда текущий элемент ≠ предыдущему
            `;
            break;
    }
}

function updateParallelGameDisplay() {
    updateParallelTracks();
    updateCatsPosition();
}

function updateParallelTracks() {
    const track1 = document.getElementById('parallel-track1');
    const track2 = document.getElementById('parallel-track2');
    
    if (!track1 || !track2) return;
    
    // Очищаем треки
    track1.innerHTML = '';
    track2.innerHTML = '';
    
    // Заполняем трек 1
    parallelGameState.array1.forEach((val, index) => {
        const segment = document.createElement('div');
        segment.className = 'track-segment';
        
        // Подсвечиваем активные указатели в зависимости от типа задачи
        if (parallelGameState.problemType === 'window') {
            // Для sliding window подсвечиваем окно
            const inWindow = index >= parallelGameState.pointer1 && 
                            index <= parallelGameState.pointer2 &&
                            parallelGameState.pointer2 - parallelGameState.pointer1 < parallelGameState.windowSize;
            if (inWindow) {
                segment.classList.add('active');
            }
        } else if (parallelGameState.problemType === 'remove') {
            // Для remove duplicates подсвечиваем read и write указатели
            if (index === parallelGameState.pointer1) {
                segment.classList.add('read-pointer');
            }
            if (index === parallelGameState.pointer2) {
                segment.classList.add('write-pointer');
            }
        } else {
            // Для merge подсвечиваем текущие позиции
            if (index === parallelGameState.pointer1) {
                segment.classList.add('active');
            }
        }
        
        segment.textContent = val;
        track1.appendChild(segment);
    });
    
    // Заполняем трек 2 (если есть второй массив)
    if (parallelGameState.array2.length > 0) {
        parallelGameState.array2.forEach((val, index) => {
            const segment = document.createElement('div');
            segment.className = 'track-segment';
            
            if (parallelGameState.problemType === 'merge' && index === parallelGameState.pointer2) {
                segment.classList.add('active');
            }
            
            segment.textContent = val;
            track2.appendChild(segment);
        });
    } else {
        // Для задач с одним массивом показываем информацию о указателях
        const infoContainer = document.createElement('div');
        infoContainer.className = 'pointer-info';
        
        if (parallelGameState.problemType === 'window') {
            infoContainer.innerHTML = `
                <div>Окно: [${parallelGameState.pointer1}, ${parallelGameState.pointer2}]</div>
                <div>Размер: ${parallelGameState.windowSize}</div>
            `;
        } else if (parallelGameState.problemType === 'remove') {
            infoContainer.innerHTML = `
                <div>Read: ${parallelGameState.pointer1}</div>
                <div>Write: ${parallelGameState.pointer2}</div>
            `;
        }
        
        track2.appendChild(infoContainer);
    }
}

function updateCatsPosition() {
    const fastCat = document.getElementById('fast-cat');
    const slowCat = document.getElementById('slow-cat');
    const track1 = document.getElementById('parallel-track1');
    const track2 = document.getElementById('parallel-track2');
    
    if (!fastCat || !slowCat || !track1) return;
    
    const segments1 = track1.querySelectorAll('.track-segment');
    const segments2 = track2.querySelectorAll('.track-segment');
    
    // Позиционируем быстрого кота (указатель 1)
    if (segments1.length > 0 && parallelGameState.pointer1 < segments1.length) {
        const segment1 = segments1[parallelGameState.pointer1];
        positionCatOnSegment(fastCat, segment1, track1, -40);
        fastCat.style.display = 'block';
    } else {
        fastCat.style.display = 'none';
    }
    
    // Позиционируем медленного кота
    if (parallelGameState.problemType === 'merge') {
        // Для merge - на втором треке
        if (segments2.length > 0 && parallelGameState.pointer2 < segments2.length) {
            const segment2 = segments2[parallelGameState.pointer2];
            positionCatOnSegment(slowCat, segment2, track2, -40);
            slowCat.style.display = 'block';
        }
    } else {
        // Для window и remove - на первом треке, но ниже
        if (segments1.length > 0 && parallelGameState.pointer2 < segments1.length) {
            const segment1 = segments1[parallelGameState.pointer2];
            positionCatOnSegment(slowCat, segment1, track1, -10);
            slowCat.style.display = 'block';
        }
    }
    
    // Анимация
    animateCats();
}

// Вспомогательная функция для позиционирования кота
function positionCatOnSegment(cat, segment, track, verticalOffset) {
    const rect = segment.getBoundingClientRect();
    const trackRect = track.getBoundingClientRect();
    
    cat.style.left = `${rect.left - trackRect.left + rect.width / 2}px`;
    cat.style.top = `${verticalOffset}px`;
}

// Вспомогательная функция для анимации
function animateCats() {
    const fastCat = document.getElementById('fast-cat');
    const slowCat = document.getElementById('slow-cat');
    
    fastCat.classList.add('moving');
    slowCat.classList.add('moving');
    
    setTimeout(() => {
        fastCat.classList.remove('moving');
        slowCat.classList.remove('moving');
    }, 600);
}

function updateParallelStats() {
    const stepsEl = document.getElementById('parallel-steps');
    const pointer1El = document.getElementById('pointer1-pos');
    const pointer2El = document.getElementById('pointer2-pos');
    
    if (stepsEl) stepsEl.textContent = parallelGameState.steps;
    if (pointer1El) pointer1El.textContent = parallelGameState.pointer1;
    if (pointer2El) pointer2El.textContent = parallelGameState.pointer2;
    
    // Обновляем feedback
    const feedback = document.getElementById('parallel-feedback');
    if (feedback) {
        if (!parallelGameState.isGameStarted) {
            feedback.textContent = 'Нажми "Начать игру" чтобы начать!';
        } else if (isParallelGameComplete()) {
            feedback.textContent = '✅ Задача завершена!';
        } else {
            feedback.textContent = `Идет решение... Шаг ${parallelGameState.steps}`;
        }
    }
}

function addToParallelLog(message) {
    const log = document.getElementById('parallel-log');
    if (!log) return;
    
    const logEntry = document.createElement('div');
    logEntry.className = 'log-entry';
    logEntry.textContent = message;
    
    log.appendChild(logEntry);
    log.scrollTop = log.scrollHeight;
}

function getParallelProblemName(problemType) {
    const names = {
        'merge': 'Объединение отсортированных массивов',
        'window': 'Sliding Window Maximum', 
        'remove': 'Удаление дубликатов'
    };
    return names[problemType] || problemType;
}

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚶‍♂️ Parallel Pointers lesson loaded!');
    
    // Инициализируем демо-массивы
    initParallelDemo();
    
    // Вешаем обработчики на кнопки
    const startBtn = document.querySelector('button[onclick="startParallelGame()"]');
    const nextStepBtn = document.getElementById('parallel-next-btn');
    const autoPlayBtn = document.getElementById('parallel-auto-btn');
    
    if (startBtn) startBtn.onclick = startParallelGame;
    if (nextStepBtn) nextStepBtn.onclick = nextParallelStep;
    if (autoPlayBtn) autoPlayBtn.onclick = parallelAutoPlay;
    
    // Инициализируем игру
    startParallelGame();
});

function initParallelDemo() {
    const array1 = document.getElementById('parallel-demo-array1');
    const array2 = document.getElementById('parallel-demo-array2');
    
    if (array1 && array2) {
        array1.innerHTML = '';
        array2.innerHTML = '';
        
        [1, 3, 5].forEach(num => {
            const element = document.createElement('div');
            element.className = 'element';
            element.textContent = num;
            array1.appendChild(element);
        });
        
        [2, 4, 6].forEach(num => {
            const element = document.createElement('div');
            element.className = 'element';
            element.textContent = num;
            array2.appendChild(element);
        });
    }
}

// Глобальные функции для HTML
window.nextParallelDemoStep = nextParallelDemoStep;
window.resetParallelDemo = resetParallelDemo;
window.startParallelGame = startParallelGame;
window.nextParallelStep = nextParallelStep;
window.parallelAutoPlay = parallelAutoPlay;
window.changeParallelProblemType = changeParallelProblemType;