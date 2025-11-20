let insertionGameState = {
    boxes: [],
    waitingCats: [],
    currentPosition: 'start',
    customPosition: 0,
    insertionCount: 0,
    isGameStarted: false
};

document.addEventListener('DOMContentLoaded', function() {
    console.log('📥 Insertion игра загружена! Готовим котиков для расселения!');
    initializeInsertionGame();
});

function initializeInsertionGame() {
    updateInsertPosition();
    resetGameStats();
    
    document.getElementById('insert-position').value = insertionGameState.currentPosition;
    document.getElementById('custom-position').value = insertionGameState.customPosition;
}

function startInsertionGame() {
    console.log('🎮 Начало игры в расселение котиков!');
    insertionGameState.isGameStarted = true;
    
    // Создаем начальные коробки с котиками
    insertionGameState.boxes = ['🐱', '😸', '😺'];
    
    // Создаем котиков для вставки
    insertionGameState.waitingCats = ['😻', '🙀', '😾', '🐈'];
    
    updateGameDisplay();
    updateGameStats();
    
    const feedback = document.getElementById('insertion-feedback');
    if (feedback) {
        feedback.textContent = 'Отлично! Теперь выбери куда вставить котика и нажми "Вставить котика!"';
        feedback.style.background = 'rgba(234, 179, 8, 0.1)';
        feedback.style.color = '#eab308';
    }
    
    addLog('🎮 Игра началась! Расселяем котиков по коробкам.');
}

function updateInsertPosition() {
    insertionGameState.currentPosition = document.getElementById('insert-position').value;
    
    const customGroup = document.getElementById('custom-position-group');
    if (customGroup) {
        if (insertionGameState.currentPosition === 'custom') {
            customGroup.style.display = 'flex';
        } else {
            customGroup.style.display = 'none';
        }
    }
    
    console.log('🎯 Выбрана позиция вставки:', insertionGameState.currentPosition);
}

function updateCustomPosition() {
    insertionGameState.customPosition = parseInt(document.getElementById('custom-position').value) || 0;
    console.log('📍 Установлена кастомная позиция:', insertionGameState.customPosition);
}

function insertCat() {
    if (!insertionGameState.isGameStarted) {
        showFeedback('❌ Сначала начни игру! Нажми "Начать расселение"', 'error');
        return;
    }
    
    if (insertionGameState.waitingCats.length === 0) {
        showFeedback('🎉 Все котики расселены! Молодец!', 'success');
        return;
    }
    
    const catToInsert = insertionGameState.waitingCats.shift();
    let insertIndex = 0;
    
    // Определяем позицию для вставки
    switch (insertionGameState.currentPosition) {
        case 'start':
            insertIndex = 0;
            break;
        case 'middle':
            insertIndex = Math.floor(insertionGameState.boxes.length / 2);
            break;
        case 'end':
            insertIndex = insertionGameState.boxes.length;
            break;
        case 'custom':
            insertIndex = Math.min(Math.max(0, insertionGameState.customPosition), insertionGameState.boxes.length);
            break;
    }
    
    // Вставляем котика
    insertionGameState.boxes.splice(insertIndex, 0, catToInsert);
    insertionGameState.insertionCount++;
    
    addLog(`📥 Вставлен ${catToInsert} на позицию ${insertIndex} (${getPositionName(insertionGameState.currentPosition)})`);
    
    // Визуализируем вставку
    visualizeInsertion(insertIndex, catToInsert);
    
    updateGameStats();
    
    if (insertionGameState.waitingCats.length === 0) {
        showFeedback('🎉 Поздравляю! Все котики успешно расселены! Ты освоил вставку в массивы!', 'success');
    } else {
        showFeedback(`✅ Котик вставлен! Осталось расселить: ${insertionGameState.waitingCats.length}`, 'info');
    }
}

function visualizeInsertion(index, cat) {
    const boxesContainer = document.getElementById('boxes-container');
    if (!boxesContainer) return;
    
    // Подсвечиваем позицию вставки
    const boxes = boxesContainer.querySelectorAll('.box-element');
    boxes.forEach((box, i) => {
        box.classList.remove('highlight');
        if (i === index && boxes.length > index) {
            box.classList.add('highlight');
        }
    });
    
    // Обновляем отображение коробок
    updateBoxesDisplay();
    
    // Анимация нового элемента
    setTimeout(() => {
        const newBoxes = boxesContainer.querySelectorAll('.box-element');
        if (newBoxes[index]) {
            newBoxes[index].classList.add('new-element');
            setTimeout(() => {
                newBoxes[index].classList.remove('new-element');
            }, 1000);
        }
    }, 500);
}

function updateGameDisplay() {
    updateWaitingCatsDisplay();
    updateBoxesDisplay();
}

function updateWaitingCatsDisplay() {
    const waitingCatsContainer = document.getElementById('cats-to-insert');
    if (!waitingCatsContainer) return;
    
    waitingCatsContainer.innerHTML = '';
    
    insertionGameState.waitingCats.forEach(cat => {
        const catElement = document.createElement('div');
        catElement.className = 'cat-to-insert';
        catElement.textContent = cat;
        catElement.title = 'Котик ждет расселения';
        waitingCatsContainer.appendChild(catElement);
    });
}

function updateBoxesDisplay() {
    const boxesContainer = document.getElementById('boxes-container');
    if (!boxesContainer) return;
    
    boxesContainer.innerHTML = '';
    
    insertionGameState.boxes.forEach((cat, index) => {
        const boxElement = document.createElement('div');
        boxElement.className = 'box-element';
        boxElement.textContent = cat;
        boxElement.title = `Позиция ${index}`;
        
        const indexLabel = document.createElement('div');
        indexLabel.className = 'box-index';
        indexLabel.textContent = index;
        indexLabel.style.fontSize = '0.8rem';
        indexLabel.style.color = 'var(--text-secondary)';
        indexLabel.style.marginTop = '0.5rem';
        
        boxElement.appendChild(indexLabel);
        boxesContainer.appendChild(boxElement);
    });
    
    // Добавляем пустую коробку в конец для визуализации вставки в конец
    if (insertionGameState.currentPosition === 'end') {
        const emptyBox = document.createElement('div');
        emptyBox.className = 'box-element empty';
        emptyBox.textContent = '📦';
        emptyBox.title = 'Пустая коробка для нового котика';
        
        const indexLabel = document.createElement('div');
        indexLabel.className = 'box-index';
        indexLabel.textContent = insertionGameState.boxes.length;
        indexLabel.style.fontSize = '0.8rem';
        indexLabel.style.color = 'var(--text-secondary)';
        indexLabel.style.marginTop = '0.5rem';
        
        emptyBox.appendChild(indexLabel);
        boxesContainer.appendChild(emptyBox);
    }
}

function updateGameStats() {
    document.getElementById('cats-in-boxes').textContent = insertionGameState.boxes.length;
    document.getElementById('cats-waiting').textContent = insertionGameState.waitingCats.length;
    document.getElementById('insertion-count').textContent = insertionGameState.insertionCount;
}

function addLog(message) {
    const logElement = document.getElementById('insertion-log');
    if (logElement) {
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        logEntry.textContent = message;
        logElement.appendChild(logEntry);
        logElement.scrollTop = logElement.scrollHeight;
    }
}

function showFeedback(message, type) {
    const feedback = document.getElementById('insertion-feedback');
    if (feedback) {
        feedback.textContent = message;
        
        switch (type) {
            case 'success':
                feedback.style.background = 'rgba(34, 197, 94, 0.1)';
                feedback.style.color = '#22c55e';
                break;
            case 'error':
                feedback.style.background = 'rgba(239, 68, 68, 0.1)';
                feedback.style.color = '#ef4444';
                break;
            case 'info':
                feedback.style.background = 'rgba(59, 130, 246, 0.1)';
                feedback.style.color = '#3b82f6';
                break;
            default:
                feedback.style.background = 'var(--bg-card)';
                feedback.style.color = 'var(--text-primary)';
        }
    }
}

function getPositionName(position) {
    const names = {
        'start': 'начало',
        'middle': 'середина', 
        'end': 'конец',
        'custom': 'выбранная позиция'
    };
    return names[position] || position;
}

function resetGameStats() {
    insertionGameState.boxes = [];
    insertionGameState.waitingCats = [];
    insertionGameState.insertionCount = 0;
    insertionGameState.isGameStarted = false;
    
    updateGameStats();
    
    const logElement = document.getElementById('insertion-log');
    if (logElement) {
        logElement.innerHTML = '';
    }
}

// Глобальные функции для HTML
window.startInsertionGame = startInsertionGame;
window.updateInsertPosition = updateInsertPosition;
window.updateCustomPosition = updateCustomPosition;
window.insertCat = insertCat;