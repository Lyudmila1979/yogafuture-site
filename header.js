

// 2. ОБНОВЛЕННЫЕ СТИЛИ (Капсульное кнопочное меню)
if (!document.getElementById("header-styles")) {
    const style = document.createElement("style");
    style.id = "header-styles";
    style.innerHTML = `
        #global-header { 
            display: flex !important; 
            justify-content: center !important; 
            align-items: center !important; 
            padding: 25px 40px !important; 
            background: linear-gradient(to bottom, rgba(10, 14, 11, 0.65) 0%, rgba(10, 14, 11, 0) 100%) !important; 
            border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important; 
            font-family: 'Cinzel', serif !important; 
            position: fixed !important; 
            top: 0 !important; 
            left: 0 !important;
            width: 100% !important;
            box-sizing: border-box !important; 
            z-index: 9999 !important; 
            transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1) !important;
        }

        /* Матовое стекло при скролле */
        #global-header.scrolled {
            padding: 14px 40px !important; 
            background: rgba(14, 20, 15, 0.6) !important; 
/* ИСПРАВЛЕНО: Оптимальное размытие, которое не тормозит скролл */
backdrop-filter: blur(6px) saturate(1.1) !important; 
-webkit-backdrop-filter: blur(6px) saturate(1.1) !important;

            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.15) !important;
        }

        /* НАВИГАЦИЯ */
        .nav-menu {
            width: 100% !important;
        }
        .nav-menu ul { 
            display: flex !important; 
            list-style: none !important; 
            justify-content: space-between !important; 
            align-items: center !important;
            margin: 0 !important; 
            padding: 0 !important; 
            gap: 12px !important; /* Уютный зазор между капсулами */
        }
        .nav-menu li { position: relative !important; }
        
        /* ВСЕ КНОПКИ МЕНЮ В СТИЛЕ КАПСУЛ */
        .nav-menu a { 
            display: inline-flex !important;
            align-items: center !important;
            text-decoration: none !important; 
            color: rgba(255, 255, 255, 0.9) !important; 
            font-family: 'Cinzel', serif !important;
            font-size: 0.72rem !important; /* Слегка уменьшили для идеальной посадки в ряд */
            font-weight: 400 !important;
            letter-spacing: 1.5px !important; 
            text-transform: uppercase !important; 
            padding: 8px 16px !important; /* Внутренние отступы кнопки */
            border-radius: 30px !important; /* Скругление капсулы */
            border: 1px solid rgba(255, 255, 255, 0.15) !important; /* Едва заметный изящный контур */
            background: rgba(255, 255, 255, 0.03) !important; /* Полупрозрачный фон */
            transition: all 0.3s ease !important; 
            cursor: pointer !important;
        }
        
        /* Защита текста внутри капсул */
        .nav-menu a * {
            color: rgba(255, 255, 255, 0.9);
            transition: all 0.3s ease !important;
        }

        /* ЭФФЕКТ НАВЕДЕНИЯ НА ОБЫЧНЫЕ КНОПКИ */
        .nav-menu a:hover { 
            background: #ffffff !important; 
            color: #0e140f !important; 
            border-color: #ffffff !important;
            transform: translateY(-1px) !important;
        }
        .nav-menu a:hover * {
            color: #0e140f !important;
        }

        /* СТИЛЬ ДЛЯ АКТИВНОЙ СТРАНИЦЫ (Выделена плотным белым фоном) */
        .nav-menu a.active {
            background: rgba(255, 255, 255, 0.15) !important;
            border-color: rgba(255, 255, 255, 0.4) !important;
            color: #ffffff !important;
            font-weight: 500 !important;
        }
        
        /* ОСОБЫЙ АКЦЕНТ ДЛЯ КНОПКИ "УГОСТИТЬ КОФЕ" */
        .nav-menu .coffee-header-btn {
            background: rgba(212, 175, 55, 0.08) !important; /* Благородный легкий золотистый оттенок */
            border: 1px solid rgba(212, 175, 55, 0.4) !important; /* Золотистый контур выделяет её среди других */
        }
        .nav-menu .coffee-header-btn:hover {
            background: #d4af37 !important; /* При наведении заливается золотом */
            border-color: #d4af37 !important;
            color: #0e140f !important;
        }

        /* АДАПТИВНОСТЬ ПОД ТЕЛЕФОНЫ */
        .menu-toggle { display: none !important; flex-direction: column !important; gap: 6px !important; cursor: pointer !important; margin-left: auto !important; }
        .menu-toggle span { width: 22px !important; height: 1px !important; background-color: #ffffff !important; transition: 0.3s !important; }
        
        @media screen and (max-width: 1200px) {
            #global-header, #global-header.scrolled { padding: 15px 25px !important; }
            .menu-toggle { display: flex !important; z-index: 1001 !important; }
            .nav-menu { 
                display: none !important; 
                position: absolute !important; 
                top: 100% !important; 
                left: 0 !important; 
                width: 100% !important; 
                background: rgba(14, 20, 15, 0.98) !important; 
                backdrop-filter: blur(20px) !important;
            }
            .nav-menu ul { flex-direction: column !important; gap: 12px !important; padding: 25px 0 !important; justify-content: center !important;}
            .nav-menu li { text-align: center !important; width: auto !important; }
            .nav-menu a { display: inline-flex !important; padding: 10px 24px !important; }
            .coffee-header-wrapper { padding: 5px 0 !important; text-align: center !important; }
            
            #menu-checkbox:checked ~ .nav-menu { display: block !important; }
            #menu-checkbox:checked ~ .menu-toggle span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px) !important; }
            #menu-checkbox:checked ~ .menu-toggle span:nth-child(2) { opacity: 0 !important; }
            #menu-checkbox:checked ~ .menu-toggle span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px) !important; }
        }
    `;
    document.head.appendChild(style);
}

// 3. СТРУКТУРА МЕНЮ
const headerContainer = document.getElementById("global-header");

if (headerContainer) {
    headerContainer.innerHTML = `
        <input type="checkbox" id="menu-checkbox" style="display: none;">
        <label for="menu-checkbox" class="menu-toggle" aria-label="Открыть меню">
            <span></span><span></span><span></span>
        </label>
        <nav class="nav-menu">
            <ul>
                <li><a href="/">Главная</a></li>
                <li><a href="/types">Виды йоги</a></li>
                <li><a href="/asanas">Асаны</a></li>
                <li><a href="/videolibrary">Видеотека йоги</a></li>
                <li><a href="/quotes">Цитаты</a></li>
                <li><a href="/nutrition">Йога диета</a></li>
                <li><a href="/blog">Блог</a></li>
                <li><a href="/reviews">Отзывы и контакты</a></li>
                <li class="coffee-header-wrapper">
                    <a href="https://yoomoney.ru/quickpay/shop-widget?writer=seller&targets=%D0%9D%D0%B0%20%D0%BA%D0%BE%D1%84%D0%B5&targets64=%D0%9D%D0%B0%20%D0%BA%D0%BE%D1%84%D0%B5&button-text=11&hint=&successURL=&quickpay=shop&account=4100116002453363"
                       target="_blank" 
                       rel="noopener noreferrer"
                       class="coffee-header-btn" 
                       title="Вы можете угостить автора чашечкой кофе. Совершая добровольное пожертвование, вы соглашаетесь с Политикой конфиденциальности.">
                        <span class="coffee-emoji" style="margin-right: 5px;">☕</span> 
                        <span>Угостить кофе</span>
                    </a>
                </li>
            </ul>
        </nav>
    `;

    const currentPath = window.location.pathname.split("/").pop().replace(".html", "") || "index";
    const searchPath = currentPath === "index" ? "/" : `/${currentPath}`;
    const activeLink = headerContainer.querySelector(`a[href="/${searchPath}"]`);
    
    if (activeLink) {
        activeLink.classList.add("active");
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            headerContainer.classList.add('scrolled');
        } else {
            headerContainer.classList.remove('scrolled');
        }
    });
}
