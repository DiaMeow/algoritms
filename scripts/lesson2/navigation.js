function showSection(sectionId) {
    // Скрываем все секции
    const sections = document.querySelectorAll('.lesson-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Показываем выбранную секцию
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Прокручиваем к началу секции
        targetSection.scrollIntoView({ behavior: 'smooth' });
        
        console.log(`📖 Переключились на секцию: ${sectionId}`);
    }
}

// Инициализация навигации
document.addEventListener('DOMContentLoaded', function() {
    console.log('🧭 Навигация урока 2 загружена!');
    
    // Показываем первую секцию по умолчанию
    const firstSection = document.querySelector('.lesson-section');
    if (firstSection) {
        firstSection.classList.add('active');
    }
});