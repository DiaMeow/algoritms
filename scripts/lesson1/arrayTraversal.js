let circusGameState = {
    cats: [],
    currentAction: 'feed',
    currentMethod: 'for',
    isProcessing: false,
    processedCount: 0,
    happyCats: 0,
    executionLog: [],
    processingInterval: null
};

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎪 Array Traversal игра загружена! Готовим цирковых котиков!');
    initializeCircusGame();
});

function initializeCircusGame() {
    createCatsLine();
    updateStats();
    
    document.getElementById('cat-action').value = circusGameState.currentAction;
    document.getElementById('traversal-method').value = circusGameState.currentMethod;
}

function createCatsLine() {
    const catsLine = document.getElementById('cats-line');
    if (!catsLine) {
        console.error('❌ Элемент cats-line не найден!');
        return;
    }
    
    catsLine.innerHTML = '';
    
    const catEmojis = ['🐱', '😸', '😹', '😺', '😻', '🙀'];
    circusGameState.cats = [];
    
    catEmojis.forEach((emoji, index) => {
        const cat = {
            id: index,
            emoji: emoji,
            name: `Котик ${index + 1}`,
            isHappy: Math.random() > 0.5,
            isProcessed: false
        };
        
        circusGameState.cats.push(cat);
        
        const catElement = document.createElement('div');
        catElement.className = 'cat-in-line';
        catElement.id = `cat-${index}`;
        catElement.textContent = emoji;
        catElement.title = cat.name;
        
        const label = document.createElement('div');
        label.className = 'cat-label';
        label.textContent = `${index + 1}`;
        label.style.fontSize = '0.8rem';
        label.style.color = 'var(--text-secondary)';
        label.style.marginTop = '0.5rem';
        
        catElement.appendChild(label);
        catsLine.appendChild(catElement);
    });
    
    console.log('🐱 Создано котиков:', circusGameState.cats.length);
}

function updateAction() {
    circusGameState.currentAction = document.getElementById('cat-action').value;
    console.log('🎯 Выбрано действие:', circusGameState.currentAction);
}

function updateMethod() {
    circusGameState.currentMethod = document.getElementById('traversal-method').value;
    console.log('🔄 Выбран метод:', circusGameState.currentMethod);
}

function startCircusGame() {
    console.log('🎪 Начало игры в цирк!');
    resetCircusGame();
    const feedback = document.getElementById('circus-feedback');
    if (feedback) {
        feedback.textContent = 'Отлично! Теперь выбери действие и способ обхода, затем нажми "Выполнить обход"!';
        feedback.style.background = 'rgba(234, 179, 8, 0.1)';
        feedback.style.color = '#eab308';
    }
}

function executeTraversal() {
    if (circusGameState.isProcessing) {
        console.log('⚠️ Обход уже выполняется!');
        return;
    }
    
    console.log('🚀 Начинаем выполнение обхода...');
    circusGameState.isProcessing = true;
    circusGameState.processedCount = 0;
    circusGameState.happyCats = 0;
    circusGameState.executionLog = [];
    
    const logElement = document.getElementById('execution-log');
    if (logElement) {
        logElement.innerHTML = '';
    }
    
    const startTime = Date.now();
    
    switch (circusGameState.currentMethod) {
        case 'for':
            executeForLoop();
            break;
        case 'forEach':
            executeForEach();
            break;
        case 'while':
            executeWhileLoop();
            break;
        default:
            executeForLoop();
    }
    
    const totalProcessingTime = circusGameState.cats.length * 800 + 1000;
    setTimeout(() => {
        const endTime = Date.now();
        const executionTime = ((endTime - startTime) / 1000).toFixed(1);
        
        document.getElementById('execution-time').textContent = `${executionTime}с`;
        circusGameState.isProcessing = false;
        
        showFinalResult();
    }, totalProcessingTime);
}

function executeForLoop() {
    addLog('🚀 Начинаем обход с помощью цикла for...');
    addLog('for (let i = 0; i < cats.length; i++) {');
    
    for (let i = 0; i < circusGameState.cats.length; i++) {
        setTimeout(() => {
            processCat(i, 'for');
        }, i * 800);
    }
}

function executeForEach() {
    addLog('🔄 Начинаем обход с помощью forEach...');
    addLog('cats.forEach((cat, index) => {');
    
    circusGameState.cats.forEach((cat, index) => {
        setTimeout(() => {
            processCat(index, 'forEach');
        }, index * 800);
    });
}

function executeWhileLoop() {
    addLog('⏱️ Начинаем обход с помощью цикла while...');
    addLog('let i = 0;');
    addLog('while (i < cats.length) {');
    
    let i = 0;
    function processNext() {
        if (i < circusGameState.cats.length) {
            processCat(i, 'while');
            i++;
            setTimeout(processNext, 800);
        }
    }
    processNext();
}

function processCat(index, method) {
    const cat = circusGameState.cats[index];
    const catElement = document.getElementById(`cat-${index}`);
    
    if (!catElement) {
        console.error(`❌ Элемент cat-${index} не найден!`);
        return;
    }
    
    catElement.classList.add('current');
    
    let actionText = '';
    let actionEmoji = '';
    
    switch (circusGameState.currentAction) {
        case 'feed':
            actionText = `${cat.name} получает вкусняшку!`;
            actionEmoji = '🍗';
            break;
        case 'pet':
            actionText = `${cat.name} гладят по спинке!`;
            actionEmoji = '🐾';
            break;
        case 'play':
            actionText = `${cat.name} играет с мячиком!`;
            actionEmoji = '🎮';
            break;
        case 'train':
            actionText = `${cat.name} учит новый трюк!`;
            actionEmoji = '🎪';
            break;
    }
    
    if (!cat.isHappy && Math.random() > 0.3) {
        cat.isHappy = true;
        circusGameState.happyCats++;
    }
    
    cat.isProcessed = true;
    circusGameState.processedCount++;
    
    addLog(`${actionEmoji} ${actionText} (${method}, индекс: ${index})`);
    
    setTimeout(() => {
        catElement.classList.remove('current');
        catElement.classList.add('processed');
        
        const actionSpan = document.createElement('span');
        actionSpan.className = 'cat-action';
        actionSpan.textContent = actionEmoji;
        actionSpan.style.position = 'absolute';
        actionSpan.style.top = '-10px';
        actionSpan.style.right = '-5px';
        actionSpan.style.fontSize = '1.2rem';
        actionSpan.style.animation = 'bounce 0.5s';
        
        catElement.style.position = 'relative';
        catElement.appendChild(actionSpan);
        
        setTimeout(() => {
            if (actionSpan.parentNode) {
                actionSpan.parentNode.removeChild(actionSpan);
            }
        }, 1000);
        
        updateStats();
    }, 400);
}

function addLog(message) {
    circusGameState.executionLog.push(message);
    const logElement = document.getElementById('execution-log');
    if (logElement) {
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        logEntry.textContent = message;
        logElement.appendChild(logEntry);
        logElement.scrollTop = logElement.scrollHeight;
    }
}

function updateStats() {
    const processedEl = document.getElementById('processed-cats');
    const happyEl = document.getElementById('happy-cats');
    
    if (processedEl) {
        processedEl.textContent = `${circusGameState.processedCount}/${circusGameState.cats.length}`;
    }
    if (happyEl) {
        happyEl.textContent = circusGameState.happyCats;
    }
}

function showFinalResult() {
    const feedback = document.getElementById('circus-feedback');
    if (!feedback) return;
    
    const allProcessed = circusGameState.processedCount === circusGameState.cats.length;
    
    if (allProcessed) {
        feedback.innerHTML = `🎉 Отлично! Все котики обработаны!<br>
                            Обработано: ${circusGameState.processedCount} котиков<br>
                            Счастливых: ${circusGameState.happyCats}<br>
                            Это и есть сила обхода массивов!`;
        feedback.style.background = 'rgba(34, 197, 94, 0.1)';
        feedback.style.color = '#22c55e';
    } else {
        feedback.innerHTML = `🤔 Что-то пошло не так...<br>
                            Обработано: ${circusGameState.processedCount} из ${circusGameState.cats.length} котиков<br>
                            Попробуй еще раз!`;
        feedback.style.background = 'rgba(239, 68, 68, 0.1)';
        feedback.style.color = '#ef4444';
    }
    
    addLog('✅ Обход завершен!');
}

function resetCircusGame() {
    console.log('🔄 Сброс игры...');
    
    if (circusGameState.processingInterval) {
        clearInterval(circusGameState.processingInterval);
        circusGameState.processingInterval = null;
    }
    
    circusGameState.cats.forEach(cat => {
        cat.isHappy = false;
        cat.isProcessed = false;
    });
    
    circusGameState.processedCount = 0;
    circusGameState.happyCats = 0;
    circusGameState.executionLog = [];
    circusGameState.isProcessing = false;
    
    circusGameState.cats.forEach((cat, index) => {
        const catElement = document.getElementById(`cat-${index}`);
        if (catElement) {
            catElement.classList.remove('processed', 'current');
            catElement.style.transform = 'scale(1)';
            
            const actions = catElement.querySelectorAll('.cat-action');
            actions.forEach(action => action.remove());
        }
    });
    
    const logElement = document.getElementById('execution-log');
    if (logElement) {
        logElement.innerHTML = '';
    }
    
    const timeElement = document.getElementById('execution-time');
    if (timeElement) {
        timeElement.textContent = '0с';
    }
    
    updateStats();
    
    const feedback = document.getElementById('circus-feedback');
    if (feedback) {
        feedback.textContent = 'Игра сброшена! Выбери действие и способ обхода, затем нажми "Выполнить обход".';
        feedback.style.background = 'var(--bg-accent)';
        feedback.style.color = 'var(--text-secondary)';
    }
}

window.startCircusGame = startCircusGame;
window.updateAction = updateAction;
window.updateMethod = updateMethod;
window.executeTraversal = executeTraversal;