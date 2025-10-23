// components/timeline/timeline.js
class CompactTimeline {
    constructor() {
        this.timeline = document.querySelector('.company-timeline');
        if (!this.timeline) return;
        
        this.progress = this.timeline.querySelector('.timeline-progress');
        this.items = this.timeline.querySelectorAll('.timeline-item');
        
        this.init();
    }
    
    init() {
        this.setupScrollAnimation();
        this.updateProgress();
        
        window.addEventListener('scroll', () => {
            this.updateProgress();
        });
    }
    
    setupScrollAnimation() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    this.updateProgress();
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -30px 0px'
        });
        
        this.items.forEach(item => {
            observer.observe(item);
        });
    }
    
    updateProgress() {
        if (!this.timeline) return;
        
        const timelineRect = this.timeline.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (timelineRect.top <= windowHeight && timelineRect.bottom >= 0) {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const timelineTop = this.timeline.offsetTop;
            const timelineHeight = this.timeline.offsetHeight;
            
            const progress = ((scrollTop + windowHeight - timelineTop) / 
                            (timelineHeight + windowHeight)) * 100;
            
            this.progress.style.height = Math.min(100, Math.max(0, progress)) + '%';
        }
    }
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    new CompactTimeline();
});