// Навигация между страницами
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

// Функция для переключения страниц
function navigateTo(pageName) {
    // Убираем активный класс со всех ссылок и страниц
    navLinks.forEach(link => link.classList.remove('active'));
    pages.forEach(page => page.classList.remove('active'));
    
    // Добавляем активный класс нужной странице
    const targetPage = document.getElementById(pageName);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Добавляем активный класс нужной ссылке
    const targetLink = document.querySelector(`[data-page="${pageName}"]`);
    if (targetLink) {
        targetLink.classList.add('active');
    }
    
    // Прокручиваем страницу наверх
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Обработчики кликов на навигационные ссылки
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageName = link.getAttribute('data-page');
        navigateTo(pageName);
    });
});

// ИИ-ассистент
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');

// База знаний ИИ-ассистента
const aiResponses = {
    'похудеть': {
        plan: 'снижение веса',
        response: `Отличная цель! 💪 Для эффективного похудения я рекомендую следующую программу:

<strong>🏃 Кардио-тренировки (4-5 раз в неделю):</strong>
• Бег на беговой дорожке - 30-40 минут
• Интервальные тренировки высокой интенсивности (HIIT)
• Велотренажер или эллипс - 30-45 минут

<strong>💪 Функциональные тренировки (3 раза в неделю):</strong>
• Упражнения с собственным весом
• TRX-тренировки для всего тела
• Круговые тренировки для жиросжигания

<strong>🥗 Питание:</strong>
• Дефицит калорий на 300-500 ккал в день
• Увеличить потребление белка
• Пить 2-3 литра воды в день
• Исключить быстрые углеводы

<strong>📊 Ожидаемый результат:</strong>
При правильном подходе вы можете терять 0.5-1 кг в неделю безопасно для здоровья.

Хотите узнать больше о конкретных упражнениях или питании?`
    },
    'набор массы': {
        plan: 'набор мышечной массы',
        response: `Превосходно! 🏋️ Для набора качественной мышечной массы вам подойдет такая программа:

<strong>💪 Силовые тренировки (4-5 раз в неделю):</strong>
• Понедельник: Грудь + Трицепс
• Вторник: Спина + Бицепс
• Среда: Отдых
• Четверг: Ноги + Плечи
• Пятница: Руки + Пресс

<strong>🎯 Базовые упражнения:</strong>
• Жим штанги лежа
• Становая тяга
• Приседания со штангой
• Подтягивания
• Жим гантелей на плечи

<strong>⚡ Принципы тренировок:</strong>
• 8-12 повторений в подходе
• 3-4 подхода на упражнение
• Прогрессия нагрузки каждую неделю
• Отдых между подходами 2-3 минуты

<strong>🍗 Питание:</strong>
• Профицит калорий на 300-500 ккал в день
• Белок: 2-2.5г на кг веса тела
• Углеводы для энергии
• Здоровые жиры

<strong>📊 Ожидаемый результат:</strong>
При правильном питании и тренировках можно набирать 0.5-1 кг качественной массы в месяц.

Нужна помощь с составлением программы тренировок?`
    },
    'поддержка формы': {
        plan: 'поддержание формы',
        response: `Отличный выбор! ⚡ Для поддержания формы и общего тонуса рекомендую сбалансированную программу:

<strong>🏃 Кардио (2-3 раза в неделю):</strong>
• Легкий бег или быстрая ходьба - 30 минут
• Плавание или велосипед
• Танцевальные классы или зумба

<strong>💪 Силовые тренировки (2-3 раза в неделю):</strong>
• Работа на все группы мышц
• Средний вес, 10-15 повторений
• Базовые и изолирующие упражнения

<strong>🧘 Функциональные и гибкость (2 раза в неделю):</strong>
• Йога или пилатес
• Растяжка
• Упражнения на баланс и координацию

<strong>🥗 Питание:</strong>
• Поддерживающая калорийность (не дефицит, не профицит)
• Сбалансированный рацион
• Достаточное количество белка
• Регулярное питание

<strong>📊 Результат:</strong>
Вы сохраните текущую форму, улучшите выносливость, гибкость и общее самочувствие. Тело будет в тонусе и вы почувствуете прилив энергии!

Интересуют конкретные упражнения или групповые занятия?`
    }
};

// Функция для добавления сообщения в чат
function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = text;
    
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    // Прокрутка вниз
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Функция для обработки ввода пользователя
function processUserInput(userText) {
    // Добавляем сообщение пользователя
    addMessage(userText, true);
    
    // Очищаем поле ввода
    userInput.value = '';
    
    // Нормализуем текст пользователя
    const normalizedText = userText.toLowerCase().trim();
    
    // Имитация "печатания" ИИ
    setTimeout(() => {
        let response = null;
        
        // Проверяем, содержит ли текст ключевые слова
        if (normalizedText.includes('похудеть') || 
            normalizedText.includes('похудение') || 
            normalizedText.includes('сбросить вес') ||
            normalizedText.includes('жир')) {
            response = aiResponses['похудеть'].response;
        } 
        else if (normalizedText.includes('набор массы') || 
                 normalizedText.includes('набрать массу') || 
                 normalizedText.includes('мышц') ||
                 normalizedText.includes('масс')) {
            response = aiResponses['набор массы'].response;
        } 
        else if (normalizedText.includes('поддержка формы') || 
                 normalizedText.includes('поддержать форму') || 
                 normalizedText.includes('тонус') ||
                 normalizedText.includes('поддержание')) {
            response = aiResponses['поддержка формы'].response;
        }
        else {
            // Ответ по умолчанию, если цель не распознана
            response = `Я понял ваш запрос: "${userText}"<br><br>
                        Чтобы я мог составить для вас оптимальную программу, уточните вашу цель:<br><br>
                        • <strong>Похудеть</strong> - снижение веса и жиросжигание<br>
                        • <strong>Набор массы</strong> - рост мышечной массы<br>
                        • <strong>Поддержка формы</strong> - общий тонус и здоровье<br><br>
                        Просто напишите одну из этих целей! 💪`;
        }
        
        addMessage(response, false);
    }, 800);
}

// Обработчик нажатия кнопки отправки
sendButton.addEventListener('click', () => {
    const text = userInput.value.trim();
    if (text) {
        processUserInput(text);
    }
});

// Обработчик нажатия Enter
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const text = userInput.value.trim();
        if (text) {
            processUserInput(text);
        }
    }
});

// Функция для быстрых кнопок
function sendQuickMessage(goal) {
    userInput.value = goal;
    processUserInput(goal);
}

// Делаем функцию доступной глобально для onclick
window.sendQuickMessage = sendQuickMessage;
window.navigateTo = navigateTo;

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    console.log('FitLife website loaded successfully!');
});