let deletionGameState = {
    items: [],
    trash: [],
    deletionType: 'byIndex',
    deletionCount: 0,
    isGameStarted: false
};

function startDeletionGame() {
    console.log('🎮 Начало игры в уборку!');
    deletionGameState.isGameStarted = true;
    
    // Создаем начальные предметы в коробках
    deletionGameState.items = ['🐱', '😸', '🧦', '😺', '📏', '😻', '🔑', '😽', '💎'];
    deletionGameState.trash = [];
    deletionGameState.deletionCount = 0;
    
    updateDeletionDisplay();
    updateDeletionStats();
    
    const feedback = document.getElementById('deletion-feedback');
    if (feedback) {
        feedback.textContent = 'Отлично! Теперь выбери что удалить и нажми "Удалить выбранное!"';
        feedback.style.background = 'rgba(234, 179, 8, 0.1)';
        feedback.style.color = '#eab308';
    }
    
    addDeletionLog('🎮 Игра началась! Наводим порядок в кошачьем доме.');
}

function updateDeletionType() {
    deletionGameState.deletionType = document.getElementById('deletion-type').value;
    
    // Показываем/скрываем соответствующие контролы
    const indexControl = document.getElementById('index-control');
    const valueControl = document.getElementById('value-control');
    const countControl = document.getElementById('count-control');
    
    indexControl.style.display = 'none';
    valueControl.style.display = 'none';
    countControl.style.display = 'none';
    
    switch(deletionGameState.deletionType) {
        case 'byIndex':
            indexControl.style.display = 'flex';
            break;
        case 'byValue':
            valueControl.style.display = 'flex';
            break;
        case 'multiple':
            indexControl.style.display = 'flex';
            countControl.style.display = 'flex';
            break;
    }
    
    console.log('🎯 Выбран тип удаления:', deletionGameState.deletionType);
}

function updateDeletionParams() {
    // Обновляем визуализацию на основе выбранных параметров
    highlightItemsToDelete();
}

function highlightItemsToDelete() {
    if (!deletionGameState.isGameStarted) return;
    
    const container = document.getElementById('deletion-container');
    if (!container) return;
    
    const items = container.querySelectorAll('.box-element');
    items.forEach(item => item.classList.remove('item-to-delete'));
    
    switch(deletionGameState.deletionType) {
        case 'byIndex':
            const index = parseInt(document.getElementById('delete-index').value) || 0;
            if (items[index]) {
                items[index].classList.add('item-to-delete');
            }
            break;
            
        case 'byValue':
            const value = document.getElementById('delete-value').value;
            items.forEach(item => {
                if (item.textContent.includes(value)) {
                    item.classList.add('item-to-delete');
                }
            });
            break;
            
        case 'multiple':
            const startIndex = parseInt(document.getElementById('delete-index').value) || 0;
            const count = parseInt(document.getElementById('delete-count').value) || 1;
            for (let i = startIndex; i < startIndex + count && i < items.length; i++) {
                if (items[i]) {
                    items[i].classList.add('item-to-delete');
                }
            }
            break;
    }
}

function deleteItem() {
    if (!deletionGameState.isGameStarted) {
        showDeletionFeedback('❌ Сначала начни игру! Нажми "Начать уборку"', 'error');
        return;
    }
    
    if (deletionGameState.items.length === 0) {
        showDeletionFeedback('🎉 Все предметы убраны! Идеальный порядок!', 'success');
        return;
    }
    
    let deletedItems = [];
    
    try {
        switch(deletionGameState.deletionType) {
            case 'byIndex':
                const index = parseInt(document.getElementById('delete-index').value) || 0;
                if (index < 0 || index >= deletionGameState.items.length) {
                    showDeletionFeedback('❌ Неверный индекс!', 'error');
                    return;
                }
                deletedItems = deletionGameState.items.splice(index, 1);
                addDeletionLog(`🗑️ Удален предмет ${deletedItems[0]} с индекса ${index}`);
                break;
                
            case 'byValue':
                const value = document.getElementById('delete-value').value;
                const initialLength = deletionGameState.items.length;
                deletionGameState.items = deletionGameState.items.filter(item => item !== value);
                const removedCount = initialLength - deletionGameState.items.length;
                deletedItems = Array(removedCount).fill(value);
                addDeletionLog(`🗑️ Удалено ${removedCount} предметов "${value}"`);
                break;
                
            case 'multiple':
                const startIndex = parseInt(document.getElementById('delete-index').value) || 0;
                const count = parseInt(document.getElementById('delete-count').value) || 1;
                if (startIndex < 0 || startIndex >= deletionGameState.items.length) {
                    showDeletionFeedback('❌ Неверный начальный индекс!', 'error');
                    return;
                }
                deletedItems = deletionGameState.items.splice(startIndex, count);
                addDeletionLog(`🗑️ Удалено ${deletedItems.length} предметов начиная с индекса ${startIndex}`);
                break;
        }
        
        // Добавляем удаленные предметы в корзину
        deletionGameState.trash.push(...deletedItems);
        deletionGameState.deletionCount++;
        
        // Визуализируем удаление
        visualizeDeletion(deletedItems);
        
        updateDeletionStats();
        
        if (deletionGameState.items.length === 0) {
            showDeletionFeedback('🎉 Поздравляю! Все предметы убраны! Ты освоил удаление из массивов!', 'success');
        } else {
            showDeletionFeedback(`✅ Предметы удалены! Осталось убрать: ${deletionGameState.items.length}`, 'info');
        }
        
    } catch (error) {
        showDeletionFeedback('❌ Ошибка при удалении: ' + error.message, 'error');
    }
}

function visualizeDeletion(deletedItems) {
    // Анимация перемещения в корзину
    deletedItems.forEach((item, i) => {
        setTimeout(() => {
            const trashContainer = document.getElementById('trash-container');
            if (trashContainer) {
                const trashItem = document.createElement('div');
                trashItem.className = 'trash-item';
                trashItem.textContent = item;
                trashItem.style.animation = 'fadeIn 0.5s';
                trashContainer.appendChild(trashItem);
            }
        }, i * 200);
    });
    
    // Обновляем отображение коробок
    updateDeletionDisplay();
    
    // Обновляем подсветку
    setTimeout(highlightItemsToDelete, 500);
}

function updateDeletionDisplay() {
    const container = document.getElementById('deletion-container');
    const trashContainer = document.getElementById('trash-container');
    
    if (!container || !trashContainer) return;
    
    // Обновляем коробки
    container.innerHTML = '';
    deletionGameState.items.forEach((item, index) => {
        const boxElement = document.createElement('div');
        boxElement.className = 'box-element';
        boxElement.textContent = item;
        boxElement.title = `Предмет ${item} на позиции ${index}`;
        
        const indexLabel = document.createElement('div');
        indexLabel.className = 'box-index';
        indexLabel.textContent = index;
        indexLabel.style.fontSize = '0.8rem';
        indexLabel.style.color = 'var(--text-secondary)';
        indexLabel.style.marginTop = '0.5rem';
        
        boxElement.appendChild(indexLabel);
        container.appendChild(boxElement);
    });
    
    // Обновляем корзину (ограничиваем количество видимых элементов)
    trashContainer.innerHTML = '';
    const recentTrash = deletionGameState.trash.slice(-10); // Показываем последние 10 элементов
    recentTrash.forEach(item => {
        const trashItem = document.createElement('div');
        trashItem.className = 'trash-item';
        trashItem.textContent = item;
        trashContainer.appendChild(trashItem);
    });
    
    // Обновляем подсветку
    highlightItemsToDelete();
}

function updateDeletionStats() {
    document.getElementById('items-remaining').textContent = deletionGameState.items.length;
    document.getElementById('items-in-trash').textContent = deletionGameState.trash.length;
    document.getElementById('deletion-count').textContent = deletionGameState.deletionCount;
}

function addDeletionLog(message) {
    const logElement = document.getElementById('deletion-log');
    if (logElement) {
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        logEntry.textContent = message;
        logElement.appendChild(logEntry);
        logElement.scrollTop = logElement.scrollHeight;
    }
}

function showDeletionFeedback(message, type) {
    const feedback = document.getElementById('deletion-feedback');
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
        }
    }
}

// Глобальные функции
window.startDeletionGame = startDeletionGame;
window.updateDeletionType = updateDeletionType;
window.updateDeletionParams = updateDeletionParams;
window.deleteItem = deleteItem;