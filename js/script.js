document.addEventListener('DOMContentLoaded', () => {
    // Бургер меню
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    
    if(burger && nav) {
        burger.addEventListener('click', () => nav.classList.toggle('open'));
        nav.querySelectorAll('a').forEach(a =>
            a.addEventListener('click', () => nav.classList.remove('open'))
        );
    }

    // Кнопки заказа
    document.querySelectorAll('.order').forEach(btn => btn.addEventListener('click', () => {
        const commentField = document.getElementById('comment');
        if(commentField) {
            commentField.value = 'Интересует: ' + btn.dataset.product;
        }
        const contacts = document.getElementById('contacts');
        if(contacts) {
            contacts.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                const nameInput = document.querySelector('#form input[name="name"]');
                if(nameInput) nameInput.focus();
            }, 700);
        }
    }));

    // Форма
    const form = document.getElementById('form');
    if(form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const okMsg = document.getElementById('formOk');
            if(okMsg) {
                okMsg.classList.add('visible');
                okMsg.hidden = false;
            }
            e.target.reset();
            // Скрыть сообщение через 5 секунд
            setTimeout(() => {
                if(okMsg) okMsg.classList.remove('visible');
            }, 5000);
        });
    }

    // Год
    const yearSpan = document.getElementById('year');
    if(yearSpan) yearSpan.textContent = new Date().getFullYear();

    // --- НОВОГОДНИЙ СНЕГ ---
    const snowContainer = document.getElementById('snow-container');
    if (snowContainer) {
        const createSnowflake = () => {
            const snowflake = document.createElement('div');
            snowflake.classList.add('snowflake');
            
            // Случайный размер
            const size = Math.random() * 5 + 2 + 'px';
            snowflake.style.width = size;
            snowflake.style.height = size;
            
            // Случайная позиция старта
            snowflake.style.left = Math.random() * 100 + 'vw';
            
            // Случайная длительность падения
            const duration = Math.random() * 3 + 2 + 's';
            snowflake.style.animationDuration = duration;
            
            // Случайная задержка
            snowflake.style.animationDelay = Math.random() * 2 + 's';

            snowContainer.appendChild(snowflake);

            // Удаляем снежинку после падения, чтобы не засорять память
            setTimeout(() => {
                snowflake.remove();
            }, 5000);
        };

        // Создаем снежинки периодически
        setInterval(createSnowflake, 200);
        
        // Создадим сразу несколько
        for(let i=0; i<20; i++) createSnowflake();
    }
});