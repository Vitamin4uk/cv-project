document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Анімація появи (Fade-In) ---
    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));

    // --- 2. Логіка перемикання теми ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // --- 3. Логіка перемикання мови (Словник) ---
    const translations = {
        en: {
            profession: "Full Stack Developer",
            name: "Viktor Mostovyi",
            downloadCV: "Download CV (PDF)",
            contacts: "Contacts",
            techSkills: "Tech Skills",
            languages: "Languages",
            langUa: "Ukrainian — [Native]",
            langEn: "English — [Intermediate]",
            personalInfo: "DoB: 24-06-1983 | Ternopil | Ukraine",
            summary: "I am a fullstack developer with strong knowledge of HTML/CSS/SASS, JavaScript and React JS, also I have experience in Node JS. I am looking for a job in a company where I can improve my skills, teach and apply new technologies.",
            projects: "Projects",
            descBf: "Personal finance and client management application with integrated CRM.",
            descKurochka: "Website for a poultry farm business.",
            descPython: "A unified hub containing 20 custom Python applications.",
            workExp: "Work Experience",
            exp1Title: "Full Stack Developer",
            exp1Date: "Sept 2020 – Present | Ternopil",
            exp2Title: "Private Entrepreneur",
            exp2Date: "Mar 2016 - Aug 2022 | Ternopil",
            education: "Education",
            edu1Desc: "Full Stack Developer Course",
            edu2Title: "Ternopil National University of Economics",
            edu2Desc: "Business Economics [Master of Accounting]"
        },
        ua: {
            profession: "Full Stack Розробник",
            name: "Віктор Мостовий",
            downloadCV: "Завантажити CV (PDF)",
            contacts: "Контакти",
            techSkills: "Технічні навички",
            languages: "Мови",
            langUa: "Українська — [Рідна]",
            langEn: "Англійська — [Intermediate]",
            personalInfo: "ДН: 24-06-1983 | Тернопіль | Україна",
            summary: "Я Full Stack розробник з міцними знаннями HTML/CSS/SASS, JavaScript та React JS, також маю досвід роботи з Node JS. Шукаю роботу в компанії, де зможу вдосконалювати свої навички та застосовувати нові технології.",
            projects: "Проєкти",
            descBf: "Додаток для управління особистими фінансами та клієнтами з інтегрованою CRM.",
            descKurochka: "Сайт для бізнесу птахоферми.",
            descPython: "Єдиний хаб, що містить 20 авторських Python-додатків.",
            workExp: "Досвід роботи",
            exp1Title: "Full Stack Розробник",
            exp1Date: "Вересень 2020 – Дотепер | Тернопіль",
            exp2Title: "Приватний підприємець",
            exp2Date: "Березень 2016 - Серпень 2022 | Тернопіль",
            education: "Освіта",
            edu1Desc: "Курс Full Stack Developer",
            edu2Title: "Тернопільський національний економічний університет",
            edu2Desc: "Економіка підприємства [Магістр з обліку та аудиту]"
        }
    };

    const langToggle = document.getElementById('lang-toggle');
    const langLabel = document.getElementById('lang-label');

    // ВИПРАВЛЕННЯ: Перевіряємо, чи немає в пам'яті старих значень з попереднього коду
    let currentLang = localStorage.getItem('lang');
    if (currentLang !== 'en' && currentLang !== 'ua') {
        currentLang = 'en'; // Ставимо англійську за замовчуванням, якщо кеш зламаний
    }

    const applyTranslations = (lang) => {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            // Запобіжник від відсутності ключа
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
        // Змінюємо текст на кнопці на протилежну мову
        langLabel.textContent = lang === 'en' ? '🇺🇦 UA' : '🇬🇧 EN';
        document.documentElement.lang = lang;
    };

    // Застосовуємо мову при завантаженні сторінки
    applyTranslations(currentLang);

    // Обробник кліку
    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ua' : 'en';
        applyTranslations(currentLang);
        localStorage.setItem('lang', currentLang);
    });
});