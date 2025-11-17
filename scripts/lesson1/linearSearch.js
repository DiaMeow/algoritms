let searchGameState = {
    isSearching: false,
    totalBoxes: 5,
    mousePosition: -1,
    currentCheck: 0,
    searchStartTime: 0,
    searchInterval: null
};

document.addEventListener('DOMContentLoaded', function() {
    createSearchBoxes();
    console.log('🐱🔍 Linear Search игра загружена! Ищем мышек с котиками!');
});

function createSearchBoxes() {
    const gameContainer = document.getElementById('mouse-search-game');
    const boxCount = parseInt(document.getElementById('boxCount').value);
    
    searchGameState.totalBoxes = boxCount;
    gameContainer.innerHTML = '';
    
    for (let i = 0; i < boxCount; i++) {
        const box = document.createElement('div');
        box.className = 'game-box';
        box.textContent = '📦';
        box.dataset.index = i;
        gameContainer.appendChild(box);
    }
    
    document.getElementById('total-boxes').textContent = boxCount;
    document.getElementById('checked-boxes').textContent = '0';
    document.getElementById('search-progress').style.width = '0%';
    
    resetSearchGame();
}

function startMouseSearch() {
    if (searchGameState.isSearching) return;
    
    const boxes = document.querySelectorAll('#mouse-search-game .game-box');
    const feedback = document.getElementById('search-feedback');
    
    resetSearchGame();
    
    searchGameState.mousePosition = Math.floor(Math.random() * boxes.length);
    searchGameState.isSearching = true;
    searchGameState.searchStartTime = Date.now();
    searchGameState.currentCheck = 0;
    
    feedback.textContent = '🔍 Котенок начал поиск! Проверяем коробки по порядку...';
    feedback.style.background = 'rgba(234, 179, 8, 0.1)';
    feedback.style.color = '#eab308';
    
    searchGameState.searchInterval = setInterval(performSearchStep, 600);
}

function performSearchStep() {
    if (!searchGameState.isSearching) return;
    
    const boxes = document.querySelectorAll('#mouse-search-game .game-box');
    const feedback = document.getElementById('search-feedback');
    const checkedCount = document.getElementById('checked-boxes');
    const searchCount = document.getElementById('search-count');
    const searchTime = document.getElementById('search-time');
    const searchResult = document.getElementById('search-result');
    const progressBar = document.getElementById('search-progress');
    
    if (searchGameState.currentCheck > 0) {
        boxes[searchGameState.currentCheck - 1].style.background = 'var(--bg-card)';
    }
    
    if (searchGameState.currentCheck >= boxes.length) {
        clearInterval(searchGameState.searchInterval);
        searchGameState.isSearching = false;
        
        const timeTaken = ((Date.now() - searchGameState.searchStartTime) / 1000).toFixed(1);
        searchTime.textContent = timeTaken;
        searchResult.textContent = 'Не найдено 😿';
        searchResult.style.color = '#ef4444';
        
        feedback.innerHTML = `😿 Мышка не найдена!<br>
                            Проверено всех ${boxes.length} коробок<br>
                            Время: ${timeTaken} сек<br>
                            Иногда так бывает в линейном поиске!`;
        feedback.style.background = 'rgba(239, 68, 68, 0.1)';
        feedback.style.color = '#ef4444';
        return;
    }
    
    boxes[searchGameState.currentCheck].style.background = 'rgba(234, 179, 8, 0.3)';
    
    if (searchGameState.currentCheck === searchGameState.mousePosition) {
        boxes[searchGameState.currentCheck].textContent = '🐭';
        boxes[searchGameState.currentCheck].style.background = 'rgba(34, 197, 94, 0.3)';
        
        clearInterval(searchGameState.searchInterval);
        searchGameState.isSearching = false;
        
        const timeTaken = ((Date.now() - searchGameState.searchStartTime) / 1000).toFixed(1);
        const checks = searchGameState.currentCheck + 1;
        
        searchCount.textContent = checks;
        searchTime.textContent = timeTaken;
        searchResult.textContent = `Найдена в коробке ${checks} 🎉`;
        searchResult.style.color = '#22c55e';
        
        feedback.innerHTML = `🎉 Ура! Нашли мышку!<br>
                            Проверено коробок: ${checks} из ${boxes.length}<br>
                            Время: ${timeTaken} сек<br>
                            Это линейный поиск в действии!`;
        feedback.style.background = 'rgba(34, 197, 94, 0.1)';
        feedback.style.color = '#22c55e';
    }
    
    checkedCount.textContent = searchGameState.currentCheck + 1;
    searchCount.textContent = searchGameState.currentCheck + 1;
    const progress = ((searchGameState.currentCheck + 1) / boxes.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    const currentTime = ((Date.now() - searchGameState.searchStartTime) / 1000).toFixed(1);
    searchTime.textContent = currentTime;
    searchGameState.currentCheck++;
}

function resetSearchGame() {
    const boxes = document.querySelectorAll('#mouse-search-game .game-box');
    const feedback = document.getElementById('search-feedback');
    
    searchGameState.isSearching = false;
    searchGameState.mousePosition = -1;
    searchGameState.currentCheck = 0;
    
    if (searchGameState.searchInterval) {
        clearInterval(searchGameState.searchInterval);
    }
    
    boxes.forEach(box => {
        box.textContent = '📦';
        box.style.background = 'var(--bg-card)';
    });
    
    document.getElementById('checked-boxes').textContent = '0';
    document.getElementById('search-count').textContent = '0';
    document.getElementById('search-time').textContent = '0';
    document.getElementById('search-result').textContent = '-';
    document.getElementById('search-result').style.color = 'var(--text-primary)';
    document.getElementById('search-progress').style.width = '0%';
    
    feedback.textContent = 'Нажми "Начать поиск" чтобы помочь котенку найти мышку!';
    feedback.style.background = 'var(--bg-accent)';
    feedback.style.color = 'var(--text-secondary)';
}

function checkBoxManually(index) {
    if (searchGameState.isSearching) return;
    
    const boxes = document.querySelectorAll('#mouse-search-game .game-box');
    const feedback = document.getElementById('search-feedback');
    
    boxes.forEach(box => {
        box.style.background = 'var(--bg-card)';
        box.style.transform = 'scale(1)';
    });
    
    if (index === searchGameState.mousePosition) {
        boxes[index].textContent = '🐭';
        boxes[index].style.background = 'rgba(34, 197, 94, 0.3)';
        boxes[index].style.transform = 'scale(1.1)';
        
        feedback.textContent = '🎉 Ура! Ты нашел мышку с первой попытки! Это как O(1)!';
        feedback.style.background = 'rgba(34, 197, 94, 0.1)';
        feedback.style.color = '#22c55e';
    } else {
        boxes[index].style.background = 'rgba(239, 68, 68, 0.3)';
        boxes[index].style.transform = 'scale(0.95)';
        
        feedback.textContent = '🤔 Здесь нет мышки... Попробуй другую коробку!';
        feedback.style.background = 'rgba(239, 68, 68, 0.1)';
        feedback.style.color = '#ef4444';
    }
}


