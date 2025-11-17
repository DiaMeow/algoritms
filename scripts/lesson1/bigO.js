document.addEventListener('DOMContentLoaded', function() {
    console.log('🐱 Big O игры загружены! Готов учиться с котиками!');
});

function checkBox(boxIndex) {
    const feedback = document.getElementById('o1-feedback');
    const boxes = document.querySelectorAll('.game-box');
    
    boxes.forEach(box => {
        box.style.background = 'var(--bg-card)';
        box.style.transform = 'scale(1)';
    });
    
    if (boxIndex === 2) {
        boxes[2].style.background = 'rgba(34, 197, 94, 0.3)';
        boxes[2].style.transform = 'scale(1.2)';
        feedback.textContent = '🎉 Ура! Ты нашел мячик! Это O(1) - ты сразу знал где искать!';
        feedback.style.background = 'rgba(34, 197, 94, 0.1)';
        feedback.style.color = '#22c55e';
    } else {
        boxes[boxIndex].style.background = 'rgba(239, 68, 68, 0.3)';
        boxes[boxIndex].style.transform = 'scale(0.9)';
        feedback.textContent = '🤔 Попробуй еще! Помни: мячик всегда в СРЕДНЕЙ коробке!';
        feedback.style.background = 'rgba(239, 68, 68, 0.1)';
        feedback.style.color = '#ef4444';
    }
}

let searchInterval;
let currentSearchIndex = 0;
let searchStartTime;

function startLinearSearch() {
    const boxes = document.querySelectorAll('#linear-game .game-box');
    const feedback = document.getElementById('on-feedback');
    const checkedCount = document.getElementById('checkedCount');
    const searchTime = document.getElementById('searchTime');
    
    boxes.forEach(box => {
        box.textContent = '📦';
        box.style.background = 'var(--bg-card)';
    });
    
    const hiddenIndex = Math.floor(Math.random() * boxes.length);
    boxes[hiddenIndex].dataset.hasCat = 'true';
    
    currentSearchIndex = 0;
    searchStartTime = Date.now();
    checkedCount.textContent = '0';
    searchTime.textContent = '0';
    
    feedback.textContent = '🔍 Начинаем поиск... Проверяем коробки по порядку!';
    feedback.style.background = 'rgba(234, 179, 8, 0.1)';
    feedback.style.color = '#eab308';
    
    searchInterval = setInterval(() => {
        if (currentSearchIndex < boxes.length) {
            boxes.forEach(box => box.style.background = 'var(--bg-card)');
            boxes[currentSearchIndex].style.background = 'rgba(234, 179, 8, 0.3)';
            
            if (boxes[currentSearchIndex].dataset.hasCat) {
                boxes[currentSearchIndex].textContent = '🐱';
                boxes[currentSearchIndex].style.background = 'rgba(34, 197, 94, 0.3)';
                
                const timeTaken = ((Date.now() - searchStartTime) / 1000).toFixed(1);
                searchTime.textContent = timeTaken;
                
                feedback.innerHTML = `🎉 Нашли котика!<br>
                                    Проверено коробок: ${currentSearchIndex + 1}<br>
                                    Время: ${timeTaken} сек<br>
                                    Это O(n) - мы проверяли каждую коробку по порядку!`;
                feedback.style.background = 'rgba(34, 197, 94, 0.1)';
                feedback.style.color = '#22c55e';
                
                clearInterval(searchInterval);
            }
            
            checkedCount.textContent = currentSearchIndex + 1;
            currentSearchIndex++;
        } else {
            feedback.textContent = '😿 Котик не найден! Попробуй еще раз!';
            feedback.style.background = 'rgba(239, 68, 68, 0.1)';
            feedback.style.color = '#ef4444';
            clearInterval(searchInterval);
        }
    }, 800);
}

function startIntroductionGame() {
    const cats = ['😺', '😸', '😹'];
    const log = document.getElementById('introductions-log');
    const feedback = document.getElementById('on2-feedback');
    
    log.innerHTML = '';
    feedback.textContent = '🐱 Начинаем знакомства...';
    feedback.style.background = 'rgba(239, 68, 68, 0.1)';
    feedback.style.color = '#ef4444';
    
    let introductionCount = 0;
    let delay = 0;
    
    for (let i = 0; i < cats.length; i++) {
        for (let j = 0; j < cats.length; j++) {
            setTimeout(() => {
                introductionCount++;
                const intro = document.createElement('div');
                intro.textContent = `${cats[i]} 👋 ${cats[j]}`;
                intro.style.padding = '0.5rem';
                intro.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                intro.style.animation = 'fadeIn 0.5s';
                
                log.appendChild(intro);
                log.scrollTop = log.scrollHeight;
                
                if (introductionCount === cats.length * cats.length) {
                    feedback.innerHTML = `🎉 Все познакомились!<br>
                                        Котиков: ${cats.length}<br>
                                        Знакомств: ${introductionCount}<br>
                                        Это O(n²) - каждый кот познакомился с каждым!`;
                    feedback.style.background = 'rgba(34, 197, 94, 0.1)';
                    feedback.style.color = '#22c55e';
                }
            }, delay * 500);
            delay++;
        }
    }
}

let quizScore = 0;

function checkQuiz(questionNumber, answer) {
    const correctAnswers = {
        1: 'o1',
        2: 'on', 
        3: 'on2'
    };
    
    const result = document.getElementById('quiz-result');
    const options = document.querySelectorAll(`.quiz-question:nth-child(${questionNumber}) .quiz-option`);
    
    options.forEach(opt => {
        opt.style.background = 'var(--bg-accent)';
        opt.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        opt.style.transform = 'translateY(0)';
    });
    
    if (answer === correctAnswers[questionNumber]) {
        quizScore++;
        options.forEach(opt => {
            if (opt.getAttribute('data-answer') === correctAnswers[questionNumber]) {
                opt.style.background = 'rgba(34, 197, 94, 0.3)';
                opt.style.borderColor = '#22c55e';
                opt.style.transform = 'scale(1.05)';
            }
        });
    } else {
        options.forEach(opt => {
            if (opt.getAttribute('data-answer') === answer) {
                opt.style.background = 'rgba(239, 68, 68, 0.3)';
                opt.style.borderColor = '#ef4444';
                opt.style.transform = 'scale(0.95)';
            }
            if (opt.getAttribute('data-answer') === correctAnswers[questionNumber]) {
                opt.style.background = 'rgba(34, 197, 94, 0.3)';
                opt.style.borderColor = '#22c55e';
                opt.style.transform = 'scale(1.05)';
            }
        });
    }
    
    if (questionNumber === 3) {
        setTimeout(() => {
            if (quizScore === 3) {
                result.innerHTML = '🎉 Отлично! Ты отлично понял Big O! Ты настоящий эксперт по скорости! 🚀';
                result.style.background = 'rgba(34, 197, 94, 0.2)';
                result.style.color = '#22c55e';
                result.style.border = '2px solid rgba(34, 197, 94, 0.5)';
            } else if (quizScore >= 1) {
                result.innerHTML = `👍 Хорошо! Ты правильно ответил на ${quizScore} из 3 вопросов! Продолжай учиться! 📚`;
                result.style.background = 'rgba(234, 179, 8, 0.2)';
                result.style.color = '#eab308';
                result.style.border = '2px solid rgba(234, 179, 8, 0.5)';
            } else {
                result.innerHTML = '💪 Не сдавайся! Попробуй пройти урок еще раз. Ты обязательно разберешься! 😺';
                result.style.background = 'rgba(239, 68, 68, 0.2)';
                result.style.color = '#ef4444';
                result.style.border = '2px solid rgba(239, 68, 68, 0.5)';
            }
            quizScore = 0; 
        }, 500);
    }
}