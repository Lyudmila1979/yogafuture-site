const API_BASE_URL = window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost'
    ? 'http://127.0.0.1:5000/api'
    : 'https://yogafuture.ru/api';

let authMode = 'login';

document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('log-date');
    if (dateInput) {
        dateInput.value = new Date().toISOString().split('T')[0];
    }

    initAuthTabs();
    initForms();

    if (localStorage.getItem('yf_token')) {
        showDashboard();
    }
});

function getHeaders(withJson = false) {
    const token = localStorage.getItem('yf_token');
    const headers = {
        'Authorization': `Bearer ${token}`
    };
    if (withJson) {
        headers['Content-Type'] = 'application/json';
    }
    return headers;
}

function initAuthTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    const nameGroup = document.getElementById('name-group');
    const submitBtn = document.getElementById('auth-submit-btn');

    tabs.forEach(btn => {
        btn.addEventListener('click', () => {
            tabs.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            authMode = btn.dataset.tab;

            if (authMode === 'register') {
                nameGroup.style.display = 'flex';
                submitBtn.textContent = 'Создать аккаунт';
            } else {
                nameGroup.style.display = 'none';
                submitBtn.textContent = 'Войти';
            }
        });
    });
}

function initForms() {
    // 1. Вход / Регистрация
    document.getElementById('auth-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const msgEl = document.getElementById('auth-message');
        msgEl.className = 'status-msg';
        msgEl.textContent = 'Подключение к серверу...';

        const email = document.getElementById('auth-email').value.trim();
        const password = document.getElementById('auth-password').value;
        const name = document.getElementById('auth-name').value.trim();

        const endpoint = authMode === 'register' ? '/auth/register' : '/auth/login';
        const payload = authMode === 'register' ? { email, password, name } : { email, password };

        try {
            const res = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Ошибка авторизации');
            }

            localStorage.setItem('yf_token', data.access_token);
            showDashboard();
        } catch (err) {
            msgEl.className = 'status-msg error';
            msgEl.textContent = err.message;
        }
    });

    // Выход
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('yf_token');
        document.getElementById('dashboard-section').style.display = 'none';
        document.getElementById('auth-section').style.display = 'block';
    });

    // 2. Сохранение профиля и расчет нормы
    document.getElementById('profile-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const msgEl = document.getElementById('profile-message');
        msgEl.className = 'status-msg';
        msgEl.textContent = 'Сохраняем и рассчитываем...';

        const selectedLimits = Array.from(document.querySelectorAll('.limit-cb:checked')).map(cb => cb.value);

        const payload = {
            gender: document.getElementById('prof-gender').value,
            age: Number(document.getElementById('prof-age').value),
            height: Number(document.getElementById('prof-height').value),
            weight: Number(document.getElementById('prof-weight').value),
            activity_level: document.getElementById('prof-activity').value,
            goal: document.getElementById('prof-goal').value,
            limitations: selectedLimits.join(',')
        };

            try {
            const res = await fetch(`${API_BASE_URL}/profile`, {
                method: 'PUT',
                headers: getHeaders(true),
                body: JSON.stringify(payload)
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Ошибка обновления профиля');

            msgEl.textContent = `Готово! Ваша норма: ${data.nutrition_plan.daily_calorie_target} ккал (Б: ${data.nutrition_plan.macros.protein}г, Ж: ${data.nutrition_plan.macros.fats}г, У: ${data.nutrition_plan.macros.carbs}г)`;
            await loadRecommendations();
            await loadHistory();
        } catch (err) {
            msgEl.className = 'status-msg error';
            msgEl.textContent = err.message;
        }
    });

    // 3. Добавление записи в дневник
    document.getElementById('log-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const msgEl = document.getElementById('log-message');
        msgEl.className = 'status-msg';

        const payload = {
            date: document.getElementById('log-date').value,
            meal_title: document.getElementById('log-meal').value.trim(),
            calories: Number(document.getElementById('log-calories').value || 0),
            asana_title: document.getElementById('log-asana').value.trim(),
            current_weight: document.getElementById('log-weight').value
        };

        try {
            const res = await fetch(`${API_BASE_URL}/tracker/log`, {
                method: 'POST',
                headers: getHeaders(true),
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Ошибка сохранения записи');

            msgEl.textContent = 'Запись добавлена в дневник!';
            document.getElementById('log-meal').value = '';
            document.getElementById('log-calories').value = '';
            document.getElementById('log-asana').value = '';

            await loadRecommendations();
            await loadHistory();
        } catch (err) {
            msgEl.className = 'status-msg error';
            msgEl.textContent = err.message;
        }
    });

    document.getElementById('meal-filter').addEventListener('change', loadRecommendations);
}

async function showDashboard() {
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('dashboard-section').style.display = 'block';

    await loadProfile();
    await loadRecommendations();
    await loadHistory();
}

async function loadProfile() {
    try {
        const res = await fetch(`${API_BASE_URL}/profile`, { headers: getHeaders() });
        if (res.status === 401) {
            localStorage.removeItem('yf_token');
            location.reload();
            return;
        }
        const user = await res.json();
        document.getElementById('welcome-user').textContent = `Практикующий: ${user.name || user.email}`;

        if (user.gender) document.getElementById('prof-gender').value = user.gender;
        if (user.age) document.getElementById('prof-age').value = user.age;
        if (user.height) document.getElementById('prof-height').value = user.height;
        if (user.weight) document.getElementById('prof-weight').value = user.weight;
        if (user.activity_level) document.getElementById('prof-activity').value = user.activity_level;
        if (user.goal) document.getElementById('prof-goal').value = user.goal;

        if (user.limitations) {
            const limits = user.limitations.split(',');
            document.querySelectorAll('.limit-cb').forEach(cb => {
                cb.checked = limits.includes(cb.value);
            });
        }

        if (user.daily_calorie_target) {
            document.getElementById('stat-target').textContent = `${user.daily_calorie_target} ккал`;
        }
    } catch (err) {
        console.error(err);
    }
}

async function loadRecommendations() {
    const mealType = document.getElementById('meal-filter').value;
    const query = mealType ? `?meal_type=${mealType}` : '';

    try {
        const res = await fetch(`${API_BASE_URL}/recommendations/daily${query}`, { headers: getHeaders() });
        const data = await res.json();
        if (!res.ok) return;

        document.getElementById('stat-target').textContent = `${data.daily_calorie_target} ккал`;
        document.getElementById('stat-consumed').textContent = `${data.calories_consumed} ккал`;
        document.getElementById('stat-remaining').textContent = `${data.remaining_calories} ккал`;

        // Отрисовка блюд
        const mealsContainer = document.getElementById('recommended-meals-list');
        if (!data.recommended_meals.length) {
            mealsContainer.innerHTML = '<p class="muted-text">На сегодня дневная норма калорий выполнена или подходящих блюд не найдено.</p>';
        } else {
            mealsContainer.innerHTML = data.recommended_meals.map(meal => `
                <div class="rec-item">
                    <div class="rec-item-header">
                        <span class="rec-title">${meal.title}</span>
                        <span class="rec-badge">${meal.calories} ккал</span>
                    </div>
                    <div class="muted-text">Б: ${meal.protein}г • Ж: ${meal.fats}г • У: ${meal.carbs}г</div>
                    <div class="rec-actions">
                        <button type="button" class="btn-quick-add" onclick="quickLogMeal('${meal.title.replace(/'/g, "\\'")}', ${meal.calories})">+ Съел это</button>
                        ${meal.site_url ? `<a href="${meal.site_url}" target="_blank" class="rec-link">Смотреть меню</a>` : ''}
                    </div>
                </div>
            `).join('');
        }

        // Отрисовка асан
        const asanasContainer = document.getElementById('recommended-asanas-list');
        if (!data.recommended_asanas.length) {
            asanasContainer.innerHTML = '<p class="muted-text">Нет подходящих асан под выбранные ограничения.</p>';
        } else {
            asanasContainer.innerHTML = data.recommended_asanas.map(asana => `
                <div class="rec-item">
                    <div class="rec-item-header">
                        <span class="rec-title">${asana.title}</span>
                        <span class="rec-badge">${asana.duration_minutes} мин</span>
                    </div>
                    <div class="muted-text">${asana.sanskrit_name || ''}</div>
                    <div class="rec-actions">
                        <button type="button" class="btn-quick-add" onclick="quickLogAsana('${asana.title.replace(/'/g, "\\'")}')">+ Выполнил</button>
                        ${asana.site_url ? `<a href="${asana.site_url}" target="_blank" class="rec-link">Техника выполнения</a>` : ''}
                    </div>
                </div>
            `).join('');
        }
    } catch (err) {
        console.error(err);
    }
}

async function loadHistory() {
    try {
        const res = await fetch(`${API_BASE_URL}/tracker/history`, { headers: getHeaders() });
        const data = await res.json();
        const container = document.getElementById('history-list');

        if (!data.history || !data.history.length) {
            container.innerHTML = '<p class="muted-text">Записей за предыдущие дни пока нет.</p>';
            return;
        }

        container.innerHTML = data.history.map(item => `
            <div class="history-item">
                <div class="rec-item-header">
                    <strong>${item.date}</strong>
                    <span class="rec-badge">${item.calories_consumed} / ${item.daily_target} ккал</span>
                </div>
                ${item.current_weight ? `<div class="muted-text">Вес: <strong>${item.current_weight} кг</strong></div>` : ''}
                ${item.completed_meals.length ? `<div class="muted-text">Питание: ${item.completed_meals.join(', ')}</div>` : ''}
                ${item.completed_asanas.length ? `<div class="muted-text">Асаны: ${item.completed_asanas.join(', ')}</div>` : ''}
            </div>
        `).join('');
    } catch (err) {
        console.error(err);
    }
}

// Быстрое добавление рекомендованного блюда в один клик
window.quickLogMeal = async (title, calories) => {
    await fetch(`${API_BASE_URL}/tracker/log`, {
        method: 'POST',
        headers: getHeaders(true),
        body: JSON.stringify({ meal_title: title, calories: calories })
    });
    await loadRecommendations();
    await loadHistory();
};

// Быстрое добавление выполненной асаны в один клик
window.quickLogAsana = async (title) => {
    await fetch(`${API_BASE_URL}/tracker/log`, {
        method: 'POST',
        headers: getHeaders(true),
        body: JSON.stringify({ asana_title: title, calories: 0 })
    });
    await loadHistory();
};
