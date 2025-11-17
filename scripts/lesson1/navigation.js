class LessonNavigation {
    constructor() {
        this.currentSection = 'big-o';
        this.sections = ['big-o', 'linear-search', 'array-traversal'];
        this.init();
    }

    init() {
        this.showSection('big-o');
        
        window.addEventListener('popstate', (event) => {
            if (event.state && event.state.section) {
                this.showSection(event.state.section, false);
            }
        });

        this.updateNavLinks();
        
        console.log('🧭 Навигация урока загружена!');
    }

    showSection(sectionId, pushState = true) {
        this.sections.forEach(section => {
            const element = document.getElementById(section);
            if (element) {
                element.classList.remove('active');
            }
        });

        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            
            setTimeout(() => {
                targetSection.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
            }, 100);

            this.currentSection = sectionId;
            
            if (pushState) {
                history.pushState({ section: sectionId }, '', `#${sectionId}`);
            }

            this.updateNavLinks();
            
            this.resetSectionGames(sectionId);
        }
    }

    updateNavLinks() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${this.currentSection}`) {
                link.classList.add('active');
            }
        });

        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        mobileNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${this.currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    resetSectionGames(sectionId) {
        switch(sectionId) {
            case 'big-o':
                break;
            case 'linear-search':
                if (typeof resetSearchGame === 'function') {
                    resetSearchGame();
                }
                break;
            case 'array-traversal':
                break;
        }
    }

    nextSection() {
        const currentIndex = this.sections.indexOf(this.currentSection);
        if (currentIndex < this.sections.length - 1) {
            this.showSection(this.sections[currentIndex + 1]);
        }
    }

    prevSection() {
        const currentIndex = this.sections.indexOf(this.currentSection);
        if (currentIndex > 0) {
            this.showSection(this.sections[currentIndex - 1]);
        }
    }
}

let lessonNav;

document.addEventListener('DOMContentLoaded', function() {
    lessonNav = new LessonNavigation();
    
    document.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowRight') {
            lessonNav.nextSection();
        } else if (event.key === 'ArrowLeft') {
            lessonNav.prevSection();
        }
    });
});

function showSection(sectionId) {
    if (lessonNav) {
        lessonNav.showSection(sectionId);
    }
}