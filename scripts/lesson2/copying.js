let copyingGameState = {
    originalCats: [],
    copyCats: null,
    copyMethod: 'reference',
    originalChanges: 0,
    copyChanges: 0,
    copiesCreated: 0,
    isGameStarted: false,
    lastChangedIndex: -1,
    lastChangeType: null // 'original' или 'copy'
};

function startCopyingGame() {
    console.log('🎮 Начало игры в фотостудию!');
    copyingGameState.isGameStarted = true;
    
    // Создаем начальное семейство котиков
    copyingGameState.originalCats = ['🐱', '😸', '😺'];
    copyingGameState.copyCats = null;
    copyingGameState.originalChanges = 0;
    copyingGameState.copyChanges = 0;
    copyingGameState.copiesCreated = 0;
    copyingGameState.lastChangedIndex = -1;
    copyingGameState.lastChangeType = null;
    
    updateCopyingDisplay();
    updateCopyingStats();
    
    updateComparisonResult('Выбери метод копирования и нажми "Создать копию"!', 'info');
}

function selectCopyMethod(method) {
    if (!copyingGameState.isGameStarted) return;
    
    copyingGameState.copyMethod = method;
    console.log('🎯 Выбран метод копирования:', method);
}

function createCopy() {
    copyingGameState.copiesCreated++;
    copyingGameState.copyChanges = 0;
    copyingGameState.lastChangedIndex = -1;
    copyingGameState.lastChangeType = null;
    
    switch(copyingGameState.copyMethod) {
        case 'reference':
            // Ссылочное присваивание - обе переменные указывают на один массив
            copyingGameState.copyCats = copyingGameState.originalCats;
            updateComparisonResult('⚠️ Это ссылка! Изменения в оригинале ВИДНЫ в копии, и наоборот!', 'warning');
            break;
            
        case 'shallow':
            // Поверхностная копия - новый массив с теми же элементами
            copyingGameState.copyCats = [...copyingGameState.originalCats];
            updateComparisonResult('✅ Создана поверхностная копия! Изменения в копии НЕ влияют на оригинал.', 'success');
            break;
            
        case 'deep':
            // Глубокая копия
            copyingGameState.copyCats = JSON.parse(JSON.stringify(copyingGameState.originalCats));
            updateComparisonResult('✅ Создана глубокая копия! Полностью независимая копия массива.', 'success');
            break;
    }
    
    updateCopyingDisplay();
    updateCopyingStats();
}

function addCatToOriginal() {
    if (!copyingGameState.isGameStarted) {
        return;
    }
    
    const newCats = ['😻', '😽', '🙀', '😿', '😾'];
    const randomCat = newCats[Math.floor(Math.random() * newCats.length)];
    
    copyingGameState.originalCats.push(randomCat);
    copyingGameState.originalChanges++;
    copyingGameState.lastChangedIndex = copyingGameState.originalCats.length - 1;
    copyingGameState.lastChangeType = 'original';
    
    updateCopyingDisplay();
    updateCopyingStats();
    updateComparisonAfterChange();
    
}

function changeOriginalCat() {
    if (!copyingGameState.isGameStarted || copyingGameState.originalCats.length === 0) {
        return;
    }
    
    const randomIndex = Math.floor(Math.random() * copyingGameState.originalCats.length);
    const newCats = ['🐱', '😸', '😺', '😻', '😽'];
    const oldCat = copyingGameState.originalCats[randomIndex];
    let newCat;
    
    // Убедимся, что новый котик отличается от старого
    do {
        newCat = newCats[Math.floor(Math.random() * newCats.length)];
    } while (newCat === oldCat && newCats.length > 1);
    
    copyingGameState.originalCats[randomIndex] = newCat;
    copyingGameState.originalChanges++;
    copyingGameState.lastChangedIndex = randomIndex;
    copyingGameState.lastChangeType = 'original';
    
    updateCopyingDisplay();
    updateCopyingStats();
    updateComparisonAfterChange();
    
}

function addCatToCopy() {
    if (!copyingGameState.isGameStarted || !copyingGameState.copyCats) {
        return;
    }
    
    // Для ссылки изменения в "копии" фактически меняют оригинал
    if (copyingGameState.copyMethod === 'reference') {
        // Но визуально это будет выглядеть как изменение копии
        const newCats = ['😻', '😽', '🙀', '😿', '😾'];
        const randomCat = newCats[Math.floor(Math.random() * newCats.length)];
        
        copyingGameState.copyCats.push(randomCat);
        copyingGameState.copyChanges++;
        copyingGameState.lastChangedIndex = copyingGameState.copyCats.length - 1;
        copyingGameState.lastChangeType = 'copy';
        
    } else {
        // Для настоящих копий работаем независимо
        const newCats = ['😻', '😽', '🙀', '😿', '😾'];
        const randomCat = newCats[Math.floor(Math.random() * newCats.length)];
        
        copyingGameState.copyCats.push(randomCat);
        copyingGameState.copyChanges++;
        copyingGameState.lastChangedIndex = copyingGameState.copyCats.length - 1;
        copyingGameState.lastChangeType = 'copy';
        
    }
    
    updateCopyingDisplay();
    updateCopyingStats();
    updateComparisonAfterChange();
}

function changeCopyCat() {
    if (!copyingGameState.isGameStarted || !copyingGameState.copyCats || copyingGameState.copyCats.length === 0) {
        return;
    }
    
    const randomIndex = Math.floor(Math.random() * copyingGameState.copyCats.length);
    const newCats = ['🐱', '😸', '😺', '😻', '😽'];
    const oldCat = copyingGameState.copyCats[randomIndex];
    let newCat;
    
    // Убедимся, что новый котик отличается от старого
    do {
        newCat = newCats[Math.floor(Math.random() * newCats.length)];
    } while (newCat === oldCat && newCats.length > 1);
    
    if (copyingGameState.copyMethod === 'reference') {
        // Для ссылки изменение "копии" меняет оригинал
        copyingGameState.copyCats[randomIndex] = newCat;
        copyingGameState.copyChanges++;
        copyingGameState.lastChangedIndex = randomIndex;
        copyingGameState.lastChangeType = 'copy';
        
    } else {
        // Для настоящих копий работаем независимо
        copyingGameState.copyCats[randomIndex] = newCat;
        copyingGameState.copyChanges++;
        copyingGameState.lastChangedIndex = randomIndex;
        copyingGameState.lastChangeType = 'copy';
        
    }
    
    updateCopyingDisplay();
    updateCopyingStats();
    updateComparisonAfterChange();
}

function updateCopyingDisplay() {
    updateOriginalDisplay();
    updateCopyDisplay();
}

function updateOriginalDisplay() {
    const originalContainer = document.getElementById('original-cats');
    if (!originalContainer) return;
    
    originalContainer.innerHTML = '';
    
    copyingGameState.originalCats.forEach((cat, index) => {
        const catElement = document.createElement('div');
        catElement.className = 'cat-item';
        catElement.textContent = cat;
        
        // Подсвечиваем если это последний измененный элемент в оригинале
        if (copyingGameState.lastChangeType === 'original' && index === copyingGameState.lastChangedIndex) {
            catElement.classList.add('changed');
        }
        
        const indexLabel = document.createElement('div');
        indexLabel.className = 'cat-index';
        indexLabel.textContent = index;
        
        catElement.appendChild(indexLabel);
        originalContainer.appendChild(catElement);
    });
}

function updateCopyDisplay() {
    const copyContainer = document.getElementById('copy-cats');
    const copyLabel = document.getElementById('copy-label');
    
    if (!copyContainer || !copyLabel) return;
    
    copyContainer.innerHTML = '';
    
    if (!copyingGameState.copyCats) {
        copyLabel.textContent = 'Копия котиков: (еще не создана)';
        return;
    }
    
    copyLabel.textContent = `Копия котиков (${getMethodName(copyingGameState.copyMethod)}):`;
    
    // Всегда показываем актуальные данные
    const displayCats = copyingGameState.copyCats;
    
    displayCats.forEach((cat, index) => {
        const catElement = document.createElement('div');
        catElement.className = 'cat-item';
        catElement.textContent = cat;
        
        // Подсвечиваем если это последний измененный элемент в копии
        // ИЛИ если это ссылка и изменение было в оригинале на этом индексе
        if ((copyingGameState.lastChangeType === 'copy' && index === copyingGameState.lastChangedIndex) ||
            (copyingGameState.copyMethod === 'reference' && 
             copyingGameState.lastChangeType === 'original' && 
             index === copyingGameState.lastChangedIndex)) {
            catElement.classList.add('changed');
        }
        
        const indexLabel = document.createElement('div');
        indexLabel.className = 'cat-index';
        indexLabel.textContent = index;
        
        catElement.appendChild(indexLabel);
        copyContainer.appendChild(catElement);
    });
}

function updateComparisonAfterChange() {
    if (!copyingGameState.copyCats) return;
    
    const arraysAreEqual = JSON.stringify(copyingGameState.originalCats) === JSON.stringify(copyingGameState.copyCats);
    
    if (copyingGameState.copyMethod === 'reference') {
        updateComparisonResult('🔗 Это ссылка! Оба массива всегда одинаковы. Изменения видны в обоих местах.', 'warning');
    } else if (arraysAreEqual) {
        updateComparisonResult('✅ Массивы одинаковы!', 'success');
    } else {
        const originalLength = copyingGameState.originalCats.length;
        const copyLength = copyingGameState.copyCats.length;
        updateComparisonResult(`⚠️ Массивы разные! Оригинал: ${originalLength}, Копия: ${copyLength}`, 'info');
    }
}

function updateComparisonResult(message, type) {
    const resultElement = document.getElementById('comparison-result');
    if (!resultElement) return;
    
    resultElement.textContent = message;
    resultElement.className = 'result-details';
    
    // Убираем все классы типов
    resultElement.classList.remove('success', 'warning', 'error');
    
    // Добавляем нужный класс
    if (type === 'success') resultElement.classList.add('success');
    else if (type === 'warning') resultElement.classList.add('warning');
    else if (type === 'error') resultElement.classList.add('error');
}

function updateCopyingStats() {
    const originalChangesEl = document.getElementById('original-changes');
    const copyChangesEl = document.getElementById('copy-changes');
    const copiesCreatedEl = document.getElementById('copies-created');
    
    if (originalChangesEl) originalChangesEl.textContent = copyingGameState.originalChanges;
    if (copyChangesEl) copyChangesEl.textContent = copyingGameState.copyChanges;
    if (copiesCreatedEl) copiesCreatedEl.textContent = copyingGameState.copiesCreated;
}

function getMethodName(method) {
    const names = {
        'reference': 'Ссылка',
        'shallow': 'Поверхностная копия', 
        'deep': 'Глубокая копия'
    };
    return names[method] || method;
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    console.log('📸 Copying game loaded!');
    
    // Вешаем обработчики на кнопки
    const startBtn = document.querySelector('button[onclick="startCopyingGame()"]');
    const createCopyBtn = document.getElementById('create-copy-btn');
    const addOriginalBtn = document.querySelector('button[onclick="addCatToOriginal()"]');
    const changeOriginalBtn = document.querySelector('button[onclick="changeOriginalCat()"]');
    const addCopyBtn = document.querySelector('button[onclick="addCatToCopy()"]');
    const changeCopyBtn = document.querySelector('button[onclick="changeCopyCat()"]');
    
    if (startBtn) {
        startBtn.onclick = startCopyingGame;
    }
    if (createCopyBtn) {
        createCopyBtn.onclick = createCopy;
    }
    if (addOriginalBtn) {
        addOriginalBtn.onclick = addCatToOriginal;
    }
    if (changeOriginalBtn) {
        changeOriginalBtn.onclick = changeOriginalCat;
    }
    if (addCopyBtn) {
        addCopyBtn.onclick = addCatToCopy;
    }
    if (changeCopyBtn) {
        changeCopyBtn.onclick = changeCopyCat;
    }
    
    // Вешаем обработчики на радио-кнопки
    const radioButtons = document.querySelectorAll('input[name="copy-method"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            selectCopyMethod(this.value);
        });
    });
});

// Глобальные функции для HTML
window.startCopyingGame = startCopyingGame;
window.selectCopyMethod = selectCopyMethod;
window.createCopy = createCopy;
window.addCatToOriginal = addCatToOriginal;
window.changeOriginalCat = changeOriginalCat;
window.addCatToCopy = addCatToCopy;
window.changeCopyCat = changeCopyCat;