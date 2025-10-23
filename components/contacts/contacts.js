// components/contacts/contacts.js
class Contacts {
    constructor() {
        this.contacts = document.querySelector('.contacts');
        if (!this.contacts) return;
        
        this.form = this.contacts.querySelector('.contact-form');
        this.init();
    }
    
    init() {
        this.setupFormValidation();
        this.setupScrollAnimation();
    }
    
    setupFormValidation() {
        if (!this.form) return;
        
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });
        
        // Добавляем маску для телефона
        const phoneInput = this.form.querySelector('#phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                this.formatPhoneNumber(e.target);
            });
        }
    }
    
    setupScrollAnimation() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElements();
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });
        
        observer.observe(this.contacts);
    }
    
    animateElements() {
        // Анимируем заголовок
        const header = this.contacts.querySelector('.contacts-header');
        header.classList.add('animate-in');
        
        // Анимируем контактные элементы с задержкой
        const contactItems = this.contacts.querySelectorAll('.contact-item');
        contactItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('animate-in');
            }, index * 100 + 300);
        });
        
        // Анимируем форму
        const form = this.contacts.querySelector('.contacts-form');
        setTimeout(() => {
            form.classList.add('animate-in');
        }, 700);
    }
    
    formatPhoneNumber(input) {
        // Удаляем все нецифровые символы
        let value = input.value.replace(/\D/g, '');
        
        // Форматируем номер
        if (value.length > 0) {
            value = value.match(/.{1,3}/g).join(' ');
        }
        
        input.value = value;
    }
    
    handleFormSubmit() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        // Валидация
        if (!this.validateForm(data)) {
            return;
        }
        
        // Показываем состояние загрузки
        const submitBtn = this.form.querySelector('.submit-btn');
        const originalText = submitBtn.querySelector('span').textContent;
        
        submitBtn.querySelector('span').textContent = 'Отправка...';
        submitBtn.disabled = true;
        
        // Имитация отправки (в реальном проекте здесь будет fetch)
        setTimeout(() => {
            this.showSuccessMessage();
            this.form.reset();
            
            submitBtn.querySelector('span').textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }
    
    validateForm(data) {
        const required = ['name', 'phone', 'message'];
        
        for (let field of required) {
            if (!data[field] || data[field].trim() === '') {
                this.showError(`Поле ${this.getFieldName(field)} обязательно для заполнения`);
                return false;
            }
        }
        
        // Валидация email если заполнен
        if (data.email && !this.isValidEmail(data.email)) {
            this.showError('Введите корректный email адрес');
            return false;
        }
        
        return true;
    }
    
    getFieldName(field) {
        const names = {
            'name': 'Имя',
            'phone': 'Телефон',
            'message': 'Сообщение'
        };
        return names[field] || field;
    }
    
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    showError(message) {
        // Можно добавить красивый toast или уведомление
        alert(message);
    }
    
    showSuccessMessage() {
        // Можно добавить красивый toast
        alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.');
    }
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    new Contacts();
});