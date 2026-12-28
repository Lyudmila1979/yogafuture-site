document.addEventListener("DOMContentLoaded", () => {
    // 1. Находим именно контейнер подвала
    const footerContainer = document.getElementById("global-footer");
    
    if (!footerContainer) return;

    const currentYear = new Date().getFullYear();

    // Задаем контейнеру премиальные стили, созвучные с шапкой
    footerContainer.style.background = "rgba(14, 20, 15, 0.95)"; // Глубокий лесной тон
    footerContainer.style.color = "rgba(255, 255, 255, 0.85)";
    footerContainer.style.padding = "70px 40px 40px"; /* Просторные отступы */
    footerContainer.style.borderTop = "1px solid rgba(255, 255, 255, 0.05)"; // Тонкая, едва заметная линия вместо грубой полосы
    footerContainer.style.fontFamily = "'Cinzel', serif"; // Базовый шрифт для заголовков
    footerContainer.style.boxSizing = "border-box";

    // 2. Вставляем структуру и внутренние CSS-стили
    footerContainer.innerHTML = `
        <style>
            /* СЕТКА ПОДВАЛА */
            .footer-content { 
                display: flex; 
                flex-wrap: wrap; 
                gap: 40px; 
                max-width: 1200px; 
                margin: 0 auto; 
                justify-content: space-between; 
            }
            .footer-section { 
                flex: 1; 
                min-width: 220px; 
            }
            
            /* ЛОГОТИП В ПОДВАЛЕ */
            .footer-logo { 
                font-family: 'Cinzel', serif !important;
                color: #ffffff !important; 
                font-size: 1.5rem; 
                font-weight: 500; 
                letter-spacing: 4px; 
                text-transform: uppercase;
                margin-bottom: 20px;
            }
            
            /* ТЕКСТЫ (Описания и Дисклеймер переводим на читаемый, но тонкий Montserrat) */
            .footer-section p, .footer-disclaimer, .footer-bottom {
                font-family: 'Montserrat', sans-serif !important;
                font-weight: 300;
            }

            .footer-section p { 
                color: rgba(255, 255, 255, 0.6) !important; 
                line-height: 1.7; 
                font-size: 0.88rem; 
            }
            
            /* ЗАГОЛОВКИ БЛОКОВ */
            .footer-section h3 { 
                color: #ffffff !important; 
                font-family: 'Cinzel', serif !important;
                font-size: 0.95rem; 
                text-transform: uppercase; 
                letter-spacing: 2px; 
                margin-bottom: 25px; 
                font-weight: 500; 
            }
            
            /* ССЫЛКИ НАВИГАЦИИ */
            .footer-section ul { list-style: none; padding: 0; margin: 0; }
            .footer-section ul li { margin-bottom: 14px; }
            .footer-section ul li a { 
                color: rgba(255, 255, 255, 0.7) !important; 
                text-decoration: none; 
                font-size: 0.88rem; 
                letter-spacing: 1px;
                transition: all 0.3s ease; 
            }
            .footer-section ul li a:hover { 
                color: #ffffff !important; 
                padding-left: 5px; /* Элегантный сдвиг при наведении */
            }
            
            /* СТИЛЬНАЯ КНОПКА ДОНАТА В ФУТЕРЕ (Вторичный премиум-акцент) */
            .donate-wrapper { 
                margin-bottom: 40px; 
                text-align: center; 
            }
            .modern-donate-btn {
                display: inline-flex;
                flex-direction: column;
                align-items: center;
                text-decoration: none;
                padding: 15px 35px;
                border-radius: 50px;
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255, 255, 255, 0.15);
                transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
                cursor: pointer;
            }
            .btn-main-content {
                display: flex;
                align-items: center;
                gap: 8px;
                font-family: 'Cinzel', serif;
                font-size: 0.85rem;
                letter-spacing: 2px;
                text-transform: uppercase;
                color: #ffffff;
            }
            .btn-description {
                font-family: 'Montserrat', sans-serif;
                font-size: 0.7rem;
                font-weight: 300;
                color: rgba(255, 255, 255, 0.4);
                margin-top: 4px;
                letter-spacing: 0.5px;
                transition: color 0.3s ease;
            }
            .modern-donate-btn:hover {
                background: #ffffff;
                border-color: #ffffff;
                transform: translateY(-2px);
                box-shadow: 0 10px 30px rgba(255, 255, 255, 0.1);
            }
            .modern-donate-btn:hover .btn-main-content {
                color: #0e140f;
            }
            .modern-donate-btn:hover .btn-description {
                color: rgba(14, 20, 15, 0.6);
            }
            
            /* ДИСКЛЕЙМЕР И КОПИРАЙТ */
            .footer-disclaimer { 
                max-width: 1200px; 
                margin: 40px auto 0; 
                padding-top: 25px; 
                border-top: 1px solid rgba(255, 255, 255, 0.05); 
                font-size: 0.75rem; 
                color: rgba(255, 255, 255, 0.4) !important; 
                text-align: justify; 
                line-height: 1.6; 
                text-align-last: center; 
            }
            .footer-disclaimer strong { 
                color: rgba(255, 255, 255, 0.7) !important; 
                font-weight: 500;
            }
            
            .footer-bottom { 
                max-width: 1200px; 
                margin: 30px auto 0; 
                padding-top: 20px; 
                border-top: 1px solid rgba(255, 255, 255, 0.03); 
                text-align: center; 
                font-size: 0.8rem; 
                letter-spacing: 1px;
                color: rgba(255, 255, 255, 0.3) !important; 
            }

            /* АДАПТИВНОСТЬ */
            @media screen and (max-width: 768px) {
                .footer-content { flex-direction: column; gap: 30px; text-align: center; }
                .footer-section ul li a:hover { padding-left: 0; }
                .footer-disclaimer { text-align: center; text-align-last: center; }
            }
        </style>

<!-- Кнопка доната по центру подвала -->
<div class="donate-wrapper" style="text-align: center;">
    
    <!-- Сама кнопка (чистая, без вложенных ссылок) -->
        <a href="https://yoomoney.ru/quickpay/shop-widget?writer=seller&targets=%D0%9D%D0%B0%20%D0%BA%D0%BE%D1%84%D0%B5&targets64=%D0%9D%D0%B0%20%D0%BA%D0%BE%D1%84%D0%B5&button-text=11&hint=&successURL=&quickpay=shop&account=4100116002453363"
        target="_blank" 
       rel="noopener noreferrer" 
       class="modern-donate-btn"
       style="display: inline-block; text-decoration: none;">
        <span class="btn-main-content">
            <span class="btn-emoji">☕</span>
            <span>Угостить кофе</span>
        </span>
        <span class="btn-description" style="display: block;">
            Добровольная поддержка помогает проекту развиваться
        </span>
    </a>

        <!-- Юридический текст согласия (вынесен под кнопку) -->
    <p style="font-size: 11px; color: #ccc; margin-top: 10px; margin-bottom: 0; line-height: 1.3;">
        Совершая добровольное пожертвование, вы принимаете условия 
        <a href="/oferta" target="_blank" style="color: #fff; text-decoration: underline;">публичной оферты</a> 
        и соглашаетесь с <a href="/privacy" target="_blank" style="color: #fff; text-decoration: underline;">политикой конфиденциальности</a>.
    </p>

</div>

        <div class="footer-content">
            <!-- Блок 1: О проекте -->
            <div class="footer-section about">
                <div class="footer-logo">YogaFuture</div>
                <p>Ваш персональный путеводитель в мир гармонии, здоровья и осознанности. Изучайте асаны, практикуйте дыхание и меняйте жизнь к лучшему.</p>
            </div>

            <!-- Блок 2: Навигация -->
            <div class="footer-section links">
                <h3>Навигация</h3>
                <ul>
                    <li><a href="/">Главная</a></li>
                    <li><a href="/types">Виды йоги</a></li>
                    <li><a href="/asanas">Асаны</a></li>
                    <li><a href="/videolibrary">Видеотека йоги</a></li>
                    <li><a href="/quotes">Цитаты</a></li>
                </ul>
            </div>

            <!-- Блок 3: Полезное -->
            <div class="footer-section links">
                <h3>Полезное</h3>
                <ul>
                    <li><a href="/nutrition">Йога диета</a></li>
                    <li><a href="/blog">Блог</a></li>
                    <li><a href="/reviews">Отзывы и контакты</a></li>
                    <li><a href="/privacy" target="_blank">Политика конфиденциальности</a></li>
                    <li><a href="/oferta" target="_blank">Публичная оферта</a></li>
                </ul>
            </div>
        </div>

        <!-- Дисклеймер -->
        <div class="footer-disclaimer">
            <strong>Важная информация:</strong> Материалы, опубликованные на портале YogaFuture, носят исключительно информационный, ознакомительный и просветительский характер. Описания асан, дыхательных техник, комплексов упражнений и рекомендации по питанию не являются заменой профессиональной медицинской консультации, диагностики, лечения или назначений врача. Перед началом любой физической практики, особенно при наличии хронических заболеваний, травм или недомоганий, настоятельно рекомендуем проконсультироваться со специалистом. Не игнорируйте сигналы своего тела и практикуйте осознанно.
        </div>

        <!-- Копирайт -->
        <div class="footer-bottom">
            &copy; ${currentYear} YogaFuture — Энциклопедия домашней практики. Самозанятая Носкова Людмила Николаевна ИНН 760902828030 Все права защищены.
        </div>
    `;
});
