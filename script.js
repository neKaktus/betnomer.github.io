// DOM элементы
const numbersGrid = document.getElementById('numbersGrid');
const viewAllBtn = document.getElementById('viewAllBtn');
const tariffsSlider = document.getElementById('tariffsSlider');
const prevTariffBtn = document.getElementById('prevTariff');
const nextTariffBtn = document.getElementById('nextTariff');
const searchBtn = document.getElementById('searchBtn');
const phoneInput = document.getElementById('phoneInput');
const pickTariffBtn = document.getElementById('pickTariffBtn');
const orderBtn = document.getElementById('orderBtn');
const callbackBtn = document.getElementById('callbackBtn');

// Состояние приложения
let currentNumbersDisplayed = 4;
let currentTariffIndex = 0;
let tariffsPerView = 3;

// Telegram аккаунт
const TELEGRAM_URL = "https://t.me/bestnomer_bot";

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    initNumbers();
    initTariffs();
    initSearch();
    initButtons();
    updateTariffsPerView();
    
    // Адаптация при изменении размера окна
    window.addEventListener('resize', function() {
        updateTariffsPerView();
        updateTariffsSlider();
        updateNavButtons();
    });
    
    // Плавная прокрутка для навигационных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Инициализация номеров
function initNumbers() {
    renderNumbers();
    
    // Кнопка "Смотреть все номера"
    viewAllBtn.addEventListener('click', function() {
        currentNumbersDisplayed += 4;
        renderNumbers();
        
        // Если показаны все номера, скрываем кнопку
        if (currentNumbersDisplayed >= numbersData.length) {
            this.style.display = 'none';
        }
        
        // Прокрутка к новым элементам
        setTimeout(() => {
            const newCards = document.querySelectorAll('.number-card');
            if (newCards.length > 4) {
                newCards[newCards.length - 1].scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest'
                });
            }
        }, 100);
    });
}

// Рендеринг номеров
function renderNumbers() {
    numbersGrid.innerHTML = '';
    
    // Показываем только первые currentNumbersDisplayed номеров
    const numbersToShow = numbersData.slice(0, currentNumbersDisplayed);
    
    // Группируем по категориям
    const categories = {};
    numbersToShow.forEach(number => {
        if (!categories[number.category]) {
            categories[number.category] = [];
        }
        categories[number.category].push(number);
    });
    
    // Сортируем категории в нужном порядке
    const categoryOrder = ['Абсолютные', 'Повторяющиеся', 'Красивые', 'Зеркальные', 'Серебраные'];
    
    categoryOrder.forEach(category => {
        if (categories[category] && categories[category].length > 0) {
            // Добавляем карточки для этой категории
            categories[category].forEach((number, index) => {
                const card = document.createElement('div');
                card.className = 'number-card fade-in';
                card.style.animationDelay = `${index * 0.1}s`;
                
                let badgeHtml = '';
                if (number.badge) {
                    badgeHtml = `<span class="number-badge">${number.badge}</span>`;
                }
                
                card.innerHTML = `
                    <div class="category-label">${number.category}</div>
                    ${badgeHtml}
                    <div class="phone-number">${number.number}</div>
                    <button class="select-number-btn" data-number="${number.number}">
                        Выбрать номер
                    </button>
                `;
                
                numbersGrid.appendChild(card);
            });
        }
    });
    
    // Добавляем обработчики для кнопок выбора номера
    document.querySelectorAll('.select-number-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const phoneNumber = this.getAttribute('data-number');
            sendToTelegram(`Запрос на номер: ${phoneNumber}`);
            
            // Анимация подтверждения
            const originalText = this.textContent;
            this.textContent = '✓ Отправлено';
            this.style.background = '#4CAF50';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = '';
            }, 2000);
        });
    });
}

// Инициализация тарифов
function initTariffs() {
    renderTariffs();
    updateNavButtons();
    
    // Кнопки навигации тарифов
    prevTariffBtn.addEventListener('click', function() {
        if (currentTariffIndex > 0) {
            currentTariffIndex--;
            updateTariffsSlider();
            updateNavButtons();
        }
    });
    
    nextTariffBtn.addEventListener('click', function() {
        const maxIndex = tariffsData.length - tariffsPerView;
        if (currentTariffIndex < maxIndex) {
            currentTariffIndex++;
            updateTariffsSlider();
            updateNavButtons();
        }
    });
    
    // Кнопка "Подобрать тариф"
    pickTariffBtn.addEventListener('click', function() {
        sendToTelegram('Запрос на подбор тарифа');
        
        const originalText = this.textContent;
        this.textContent = '✓ Запрос отправлен';
        this.style.background = '#4CAF50';
        
        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = '';
        }, 2000);
    });
}

// Рендеринг тарифов
function renderTariffs() {
    tariffsSlider.innerHTML = '';
    
    tariffsData.forEach(tariff => {
        const card = document.createElement('div');
        card.className = 'tariff-card';
        
        card.innerHTML = `
            <div class="operator-name">${tariff.operator}</div>
            <div class="tariff-info">${tariff.data} · ${tariff.minutes}</div>
            <div class="tariff-price">${tariff.price}</div>
            <button class="connect-tariff-btn" data-operator="${tariff.operator}">
                Подключить
            </button>
        `;
        
        tariffsSlider.appendChild(card);
    });
    
    updateTariffsSlider();
    
    // Добавляем обработчики для кнопок подключения тарифов
    document.querySelectorAll('.connect-tariff-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const operator = this.getAttribute('data-operator');
            const tariff = tariffsData.find(t => t.operator === operator);
            sendToTelegram(`Запрос на тариф: ${operator} - ${tariff.data}, ${tariff.minutes}, ${tariff.price}`);
            
            const originalText = this.textContent;
            this.textContent = '✓ Отправлено';
            this.style.background = '#4CAF50';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = '';
            }, 2000);
        });
    });
}

// Обновление позиции слайдера тарифов
function updateTariffsSlider() {
    const cardWidth = 100 / tariffsPerView;
    const offset = -currentTariffIndex * cardWidth;
    tariffsSlider.style.transform = `translateX(${offset}%)`;
}

// Обновление кнопок навигации
function updateNavButtons() {
    const maxIndex = tariffsData.length - tariffsPerView;
    
    if (currentTariffIndex <= 0) {
        prevTariffBtn.disabled = true;
        prevTariffBtn.style.opacity = '0.3';
        prevTariffBtn.style.cursor = 'not-allowed';
    } else {
        prevTariffBtn.disabled = false;
        prevTariffBtn.style.opacity = '1';
        prevTariffBtn.style.cursor = 'pointer';
    }
    
    if (currentTariffIndex >= maxIndex) {
        nextTariffBtn.disabled = true;
        nextTariffBtn.style.opacity = '0.3';
        nextTariffBtn.style.cursor = 'not-allowed';
    } else {
        nextTariffBtn.disabled = false;
        nextTariffBtn.style.opacity = '1';
        nextTariffBtn.style.cursor = 'pointer';
    }
}

// Обновление количества отображаемых тарифов
function updateTariffsPerView() {
    const width = window.innerWidth;
    if (width < 768) {
        tariffsPerView = 1;
    } else if (width < 992) {
        tariffsPerView = 2;
    } else {
        tariffsPerView = 3;
    }
    
    // Корректируем индекс, если нужно
    const maxIndex = tariffsData.length - tariffsPerView;
    if (currentTariffIndex > maxIndex) {
        currentTariffIndex = Math.max(0, maxIndex);
    }
}

// Инициализация поиска
function initSearch() {
    searchBtn.addEventListener('click', handleSearch);
    
    phoneInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSearch();
        }
    });
    
    // Маска для номера телефона
    phoneInput.addEventListener('input', function(e) {
        let value = this.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            value = '+7 (' + value;
        }
        if (value.length > 7) {
            value = value.slice(0, 7) + ') ' + value.slice(7);
        }
        if (value.length > 12) {
            value = value.slice(0, 12) + '-' + value.slice(12);
        }
        if (value.length > 15) {
            value = value.slice(0, 15) + '-' + value.slice(15, 17);
        }
        
        this.value = value;
    });
}

// Обработка поиска
function handleSearch() {
    const phoneNumber = phoneInput.value.trim();
    
    if (!phoneNumber || phoneNumber === '+7 (') {
        showError(phoneInput, 'Введите номер телефона');
        return;
    }
    
    // Проверяем минимальную длину номера
    const cleanNumber = phoneNumber.replace(/\D/g, '');
    if (cleanNumber.length < 11) {
        showError(phoneInput, 'Номер слишком короткий');
        return;
    }
    
    // Отправляем запрос в Telegram
    sendToTelegram(`Поиск номера: ${phoneNumber}`);
    
    // Анимация подтверждения
    const originalText = searchBtn.querySelector('.btn-text').textContent;
    searchBtn.querySelector('.btn-text').textContent = '✓ Отправлено';
    searchBtn.style.background = '#4CAF50';
    
    // Очищаем поле ввода
    phoneInput.value = '';
    
    setTimeout(() => {
        searchBtn.querySelector('.btn-text').textContent = originalText;
        searchBtn.style.background = '';
    }, 2000);
}

// Инициализация кнопок
function initButtons() {
    // Кнопка "Заказать"
    orderBtn.addEventListener('click', function() {
        sendToTelegram('Заказ услуги через кнопку "Заказать"');
        
        const originalText = this.textContent;
        this.textContent = '✓ Заявка отправлена';
        this.style.background = '#4CAF50';
        
        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = '';
        }, 2000);
    });
    
    // Кнопка "Заказать обратный звонок"
    callbackBtn.addEventListener('click', function() {
        sendToTelegram('Заказ обратного звонка');
        
        const originalText = this.textContent;
        this.textContent = '✓ Заявка принята';
        this.style.background = '#4CAF50';
        
        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = '';
        }, 2000);
    });
}

// Показать ошибку
function showError(element, message) {
    element.style.borderColor = '#ff4757';
    element.style.boxShadow = '0 0 0 2px rgba(255, 71, 87, 0.2)';
    
    // Удаляем старую ошибку, если есть
    const oldError = element.parentNode.querySelector('.error-message');
    if (oldError) oldError.remove();
    
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.color = '#ff4757';
    errorElement.style.fontSize = '12px';
    errorElement.style.marginTop = '5px';
    
    element.parentNode.appendChild(errorElement);
    
    setTimeout(() => {
        element.style.borderColor = '';
        element.style.boxShadow = '';
        if (errorElement.parentNode) {
            errorElement.parentNode.removeChild(errorElement);
        }
    }, 3000);
}

// Отправка сообщения в Telegram
function sendToTelegram(message) {
    const encodedMessage = encodeURIComponent(message);
    const url = `${TELEGRAM_URL}?text=${encodedMessage}`;
    
    // Открываем Telegram в новой вкладке
    window.open(url, '_blank');
    
    // В реальном проекте здесь можно добавить отправку через API Telegram бота
    // Пример:
    // fetch(`https://api.telegram.org/botYOUR_BOT_TOKEN/sendMessage`, {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json'
    //     },
    //     body: JSON.stringify({
    //         chat_id: 'YOUR_CHAT_ID',
    //         text: message
    //     })
    // });
    
    console.log('Отправлено в Telegram:', message);
}