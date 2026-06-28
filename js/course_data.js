const COURSE_DATA = {
    lessons: {
        1: {
            title: "Урок 1. Введение в Web-разработку",
            category: "Основы",
            badgeClass: "bg-primary",
            theory: `
                <p>Любое веб-приложение базируется на клиент-серверной архитектуре. <strong>Клиент (Client)</strong> — это программа (браузер), отправляющая запросы. <strong>Сервер (Server)</strong> — удаленный компьютер, обрабатывающий их.</p>
                <div class="info-block">
                    <h5><i class="fas fa-exclamation-circle me-2"></i>Важно запомнить!</h5>
                    <p class="m-0">HTTP — протокол передачи гипертекста. HTTPS — его защищенная версия с шифрованием SSL/TLS.</p>
                </div>
                <p>Различают <strong>Frontend</strong> (клиентская часть: HTML, CSS, JS) и <strong>Backend</strong> (серверная логика, базы данных, серверные языки).</p>
            `,
            fact: "Первый в мире веб-сайт был запущен 6 августа 1991 года его создателем Тим Бернерс-Ли.",
            advice: "Всегда начинайте проектирование сайта с понимания того, как данные будут ходить от пользователя к серверу.",
            code: `// Пример заголовка HTTP-ответа сервера\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8\nServer: Apache`,
            codeLang: "http",
            youtube: "https://www.youtube.com/embed/JrspRsebEv4?si=sHOEONEkDRSPuEdt",
            practice: {
                title: "Лабораторная работа №1: Анализ сетевого трафика в DevTools",
                goal: "Научиться исследовать HTTP-запросы в браузере.",
                steps: [
                    "Откройте любую страницу в браузере и нажмите F12.",
                    "Перейдите на вкладку Network (Сеть).",
                    "Обновите страницу (F5) и зафиксируйте код ответа (например, 200 или 404)."
                ],
                homework: "Зафиксировать в тетради структуру заголовков для трех разных сайтов.",
                questions: ["Что означает статус-код 200?", "В чем разница между GET и POST методами?"]
            },
            test: [
                { type: "single", question: "Какой протокол обеспечивает шифрованную передачу данных?", options: ["HTTP", "FTP", "HTTPS"], correct: 2, comment: "HTTPS шифрует трафик с помощью SSL/TLS." },
                { type: "boolean", question: "Браузер относится к Backend-части.", options: ["Верно", "Неверно"], correct: 1, comment: "Браузер выполняет код на стороне клиента (Frontend)." }
            ]
        },
        2: {
            title: "Урок 2. Основы HTML",
            category: "HTML5",
            badgeClass: "bg-success",
            theory: `
                <p><strong>HTML</strong> — это язык теговой разметки. Каждый документ имеет строгое древовидное строение. Корневым элементом всегда является тег <code>&lt;html&gt;</code>.</p>
                <div class="info-block info-block-success">
                    <h5><i class="fas fa-check-circle me-2"></i>Семантика</h5>
                    <p class="m-0">Используйте теги <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;footer&gt;</code> вместо обычных div-контейнеров.</p>
                </div>
            `,
            fact: "Спецификация HTML5 была официально выпущена и рекомендована W3C только в 2014 году.",
            advice: "Всегда закрывайте парные теги сразу, чтобы не ломать дерево документа.",
            code: `<!DOCTYPE html>\n<html lang="ru">\n<head>\n  <title>Урок 2</title>\n</head>\n<body>\n  <h1>Заголовок</h1>\n</body>\n</html>`,
            codeLang: "html",
            youtube: "https://www.youtube.com/embed/AbELkgi4kUs?si=MPZDNkQs-nfCr25N",
            practice: {
                title: "Практическая работа №2: Создание первой семантической страницы",
                goal: "Освоить каркасную разметку документа.",
                steps: [
                    "Создайте файл index.html.",
                    "Пропишите базовую структуру декларации DOCTYPE.",
                    "Добавьте разделы header, main с текстовым наполнением и footer."
                ],
                homework: "Создать разметку для личного резюме, используя списки (ul, ol) и заголовки h1-h3.",
                questions: ["Зачем нужен тег meta charset=\"UTF-8\"?", "В чем разница между блочными и строчными тегами?"]
            },
            test: [
                { type: "single", question: "Какой тег определяет самый важный заголовок на странице?", options: ["<h6>", "<h1>", "<heading>", "<title>"], correct: 1, comment: "Тег h1 является заголовком первого (высшего) уровня." }
            ]
        },
        3: {
            title: "Урок 3. Работа с CSS",
            category: "CSS3",
            badgeClass: "bg-warning text-dark",
            theory: `<p><strong>CSS</strong> отвечает за внешний вид страницы. Основные концепции: каскадность, наследование свойств и специфичность селекторов. Блочная модель (Box Model) определяет размеры элементов (content, padding, border, margin).</p>`,
            fact: "CSS был предложен Хоконом Виумом Ли в 1994 году, работавшим в CERN вместе с Тимом Бернерсом-Ли.",
            advice: "Старайтесь избегать использования стилей прямо внутри тегов (inline-стили) и селектора !important.",
            code: `.card {\n  background-color: #fff;\n  padding: 20px;\n  margin-bottom: 15px;\n  border: 1px solid #ccc;\n}`,
            codeLang: "css",
            youtube: "https://www.youtube.com/embed/hft4XYApT44?si=YEfO34R7BtMeJQWb",
            practice: {
                title: "Практическая работа №3: Стилизация профиля пользователя",
                goal: "Научиться работать с классами, отступами и цветом.",
                steps: ["Подключите внешний файл style.css к вашей HTML-странице.", "Задайте блокам фоновые цвета и скругления углов border-radius."],
                homework: "Стилизовать таблицу данных, добавив эффект изменения цвета строки при наведении (:hover).",
                questions: ["Что входит в понятие Box Model?", "Каковы приоритеты у селектора тега, класса и идентификатора (ID)?"]
            },
            test: [
                { type: "single", question: "Какое CSS-свойство меняет цвет текста?", options: ["background-color", "color", "text-style"], correct: 1, comment: "Свойство color управляет цветом шрифта." }
            ]
        },
        4: {
            title: "Урок 4. Flexbox и Grid",
            category: "CSS3 layouts",
            badgeClass: "bg-warning text-dark",
            theory: `<p><strong>Flexbox</strong> предназначен для одномерных раскладок (строка или колонка), распределения пространства. <strong>Grid Layout</strong> — двухмерная система (строки + колонки), идеальная для макетов целых страниц.</p>`,
            fact: "До появления Flexbox и Grid верстальщикам приходилось использовать хаки на основе таблиц и свойств float.",
            advice: "Используйте Flexbox для мелких компонентов и навигационных цепочек, а Grid — для глобальной сетки сайта.",
            code: `.container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}`,
            codeLang: "css",
            youtube: "https://www.youtube.com/embed/CB4WvU5agnE?si=pq8K0m8I_Wvu-ciw",
            practice: {
                title: "Практическая работа №4: Построение сетки карточек товаров",
                goal: "Освоить автоматическое выравнивание блоков.",
                steps: ["Создать flex-контейнер.", "Использовать свойство flex-wrap для переноса карточек.", "Применить gap для отступов."],
                homework: "Переписать сетку на технологию CSS Grid Layout с использованием grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)).",
                questions: ["В чем ключевое различие между осями во Flexbox?", "Что делает свойство align-items?"]
            },
            test: [
                { type: "single", question: "Какое свойство включает режим Flexbox?", options: ["display: block", "display: flex", "flex-direction"], correct: 1, comment: "display: flex инициализирует флекс-контейнер." }
            ]
        },
        5: {
            title: "Урок 5. JavaScript",
            category: "JavaScript",
            badgeClass: "bg-danger",
            theory: `<p><strong>JavaScript</strong> — мультипарадигменный язык программирования, оживляющий интерфейс. Основные типы данных: Primitive (String, Number, Boolean, null, undefined) и Object. Переменные объявляются через <code>let</code> and <code>const</code>.</p>`,
            fact: "Брендан Эйх создал первую версию JavaScript всего за 10 дней в 1995 году.",
            advice: "Всегда используйте const по умолчанию. Объявляйте переменную через let только если планируете её перезаписывать.",
            code: `const user = "Алексей";\nlet score = 42;\nif (score > 40) {\n  console.log(\`Проходной балл набран, \${user}!\`);\n}`,
            codeLang: "javascript",
            youtube: "https://www.youtube.com/embed/fHl7UyRjOf0?si=icY1XcVHNCvAB6Ft",
            practice: {
                title: "Лабораторная работа №5: Калькулятор простых чисел",
                goal: "Освоить синтаксис условий и функций в JS.",
                steps: ["Написать функцию, принимающую два числа.", "Реализовать базовые арифметические операции.", "Вывести результат через console.log()."],
                homework: "Дописать функцию расчета процентов для калькулятора вкладов.",
                questions: ["Чем отличаются ключевые слова let и const?", "Что такое динамическая типизация?"]
            },
            test: [
                { type: "single", question: "Как правильно объявить константу в современном стандарте JS?", options: ["var", "let", "const"], correct: 2, comment: "Константы неизменяемых данных объявляются ключевым словом const." }
            ]
        },
        6: {
            title: "Урок 6. DOM",
            category: "JavaScript",
            badgeClass: "bg-danger",
            theory: `<p><strong>DOM (Document Object Model)</strong> — представление структуры HTML-страницы в виде дерева объектов, доступных для изменения из скриптов JS. Методы поиска: <code>querySelector</code>, <code>querySelectorAll</code>.</p>`,
            fact: "Через DOM-дерево можно налету перестраивать структуру документа: удалять теги, менять CSS-классы и добавлять новые блоки.",
            advice: "Для отслеживания действий пользователя используйте метод addEventListener, а не атрибуты в HTML по типу onclick.",
            code: `const button = document.querySelector('.btn');\nbutton.addEventListener('click', () => {\n  document.body.classList.toggle('dark-theme');\n});`,
            codeLang: "javascript",
            youtube: "https://www.youtube.com/embed/DuWyc76lYC4?si=RiP05093x5-8v9Bm",
            practice: {
                title: "Практическая работа №6: Создание динамического списка задач (To-Do List)",
                goal: "Научиться добавлять и удалять элементы через DOM.",
                steps: ["Создать текстовое поле ввода и кнопку.", "По клику считывать значение из инпута и генерировать тег li внутри списка ul."],
                homework: "Добавить кнопку удаления напротив каждого созданного пункта списка задач.",
                questions: ["Что такое событие в браузере?", "Зачем нужен метод querySelector?"]
            },
            test: [
                { type: "single", question: "Какой метод находит первый элемент по CSS-селектору?", options: ["getElementById", "querySelector", "querySelectorAll"], correct: 1, comment: "querySelector возвращает первый найденный элемент по указанному CSS-селектору." }
            ]
        },
        7: {
            title: "Урок 7. Адаптивная верстка",
            category: "Responsive",
            badgeClass: "bg-info text-dark",
            theory: `<p><strong>Адаптивность</strong> — свойство интерфейса корректно отображаться на любых устройствах (ПК, ноутбуки, планшеты, смартфоны). Главный инструмент — <strong>Медиазапросы (@media)</strong> и метатег viewport.</p>`,
            fact: "Термин Responsive Web Design ввел Итан Маркотт в 2010 году в своей одноименной статье.",
            advice: "Разрабатывайте дизайн по принципу Mobile First: сначала стилизуйте под экраны телефонов, а затем расширяйте макет с помощью @media.",
            code: `@media (max-width: 768px) {\n  .sidebar {\n    display: none;\n  }\n  .main-content {\n    margin-left: 0;\n  }\n}`,
            codeLang: "css",
            youtube: "https://www.youtube.com/embed/WnN6AUeI82Y?si=6gV1rEkbC1HmT8TB",
            practice: {
                title: "Практическая работа №7: Адаптация многоколоночного меню",
                goal: "Научиться использовать брейкпоинты для перестроения блоков.",
                steps: ["Создать горизонтальное меню.", "Написать медиазапрос для ширины экрана менее 576 пикселей.", "Перестроить пункты меню в вертикальный стек."],
                homework: "Адаптировать сетку изображений: 4 колонки на десктопе, 2 на планшете, 1 на мобильном телефоне.",
                questions: ["Зачем нужен метатег viewport?", "Что такое брейкпоинты (Breakpoints)?"]
            },
            test: [
                { type: "single", question: "Какое ключевое слово CSS запускает проверку параметров экрана?", options: ["@import", "@media", "@screen"], correct: 1, comment: "Инструкция @media используется для написания медиазапросов." }
            ]
        },
        8: {
            title: "Урок 8. Bootstrap",
            category: "Фреймворки",
            badgeClass: "bg-secondary",
            theory: `<p><strong>Bootstrap 5</strong> — самый популярный HTML/CSS/JS фреймворк для быстрой верстки адаптивных интерфейсов. Базируется на 12-колоночной сетке и готовых UI-компонентах (кнопки, модальные окна, карточки, аккордеоны).</p>`,
            fact: "Изначально Bootstrap был разработан внутри компании Twitter под названием Twitter Blueprint разработчиками Марком Отто и Джейкобом Торнтоном.",
            advice: "Не подключайте JS-скрипты Bootstrap, если вам нужны только стили сетки — это сэкономит трафик пользователей.",
            code: `<div class="container">\n  <div class="row">\n    <div class="col-md-6 col-lg-4">Контент</div>\n  </div>\n</div>`,
            codeLang: "html",
            youtube: "https://www.youtube.com/embed/TZSY6rDUDrE?si=dLo0FwOdxYMkEm4q",
            practice: {
                title: "Практическая работа №8: Сборка прототипа лендинга на Bootstrap компонентах",
                goal: "Освоить работу с утилитарными классами фреймворка.",
                steps: ["Подключить Bootstrap 5 через CDN.", "Разместить компонент Navbar и карусель слайдов.", "Использовать утилиты отступов (mt-5, pb-2)."],
                homework: "Собрать адаптивную контактную форму с валидацией классов Bootstrap.",
                questions: ["Из скольких колонок состоит сетка Bootstrap?", "Что значат классы col-sm-12 и col-md-6?"]
            },
            test: [
                { type: "single", question: "Сколько колонок включает стандартная сетка Bootstrap по умолчанию?", options: ["10", "12", "16", "24"], correct: 1, comment: "Сетка Bootstrap основана на 12-колоночной системе разделения экрана." }
            ]
        },
        9: {
            title: "Урок 9. UI/UX дизайн",
            category: "Проектирование",
            badgeClass: "bg-dark text-white",
            theory: `<p><strong>UI (User Interface)</strong> — визуальное оформление (цвета, шрифты, иконки). <strong>UX (User Experience)</strong> — пользовательский опыт (удобство навигации, логика переходов, архитектура информации). Главное правило — интерфейс должен решать задачи пользователя с минимальным сопротивлением.</p>`,
            fact: "Закон Якоба гласит: пользователи проводят большую часть своего времени на других сайтах. Это означает, что они предпочитают, чтобы ваш сайт работал так же, как и все остальные, к которым они привыкли.",
            advice: "Всегда сохраняйте высокий контраст между фоном и текстом. Проверить это можно по стандартам доступности WCAG.",
            code: `/* Пример дизайн-системы: CSS переменные UI гайдлайнов */\n:root {\n  --primary-color: #2563eb;\n  --font-base: 'Inter', sans-serif;\n  --line-height-readable: 1.6;\n}`,
            codeLang: "css",
            youtube: "https://www.youtube.com/embed/RLuqa3VZ0uw?si=7RIWDknJox61xRVp",
            practice: {
                title: "Практическая работа №9: Проектирование wireframe-схемы интерфейса",
                goal: "Научиться создавать черно-белые логические прототипы.",
                steps: ["На листе бумаги или в графическом редакторе нарисуйте схему личного кабинета студента.", "Разместите элементы навигации исходя из паттерна F-чтения сайтов."],
                homework: "Составить карту путей пользователя (User Flow) для процесса регистрации на онлайн-курсе.",
                questions: ["В чем разница между UI и UX дизайном?", "Что такое модульная сетка в дизайне?"]
            },
            test: [
                { type: "single", question: "Какое понятие отвечает за удобство, логику и архитектуру взаимодействия человека с сайтом?", options: ["UI-дизайн", "UX-дизайн", "Рендеринг"], correct: 1, comment: "UX (User Experience) целиком сфокусирован на опыте взаимодействия и юзабилити." }
            ]
        },
        10: {
            title: "Урок 10. Git и GitHub",
            category: "Инструменты",
            badgeClass: "bg-secondary",
            theory: `<p><strong>Git</strong> — распределенная система контроля версий. Позволяет фиксировать историю изменений файлов, откатываться к прошлым состояниям и вести параллельную командную разработку. <strong>GitHub</strong> — облачный хостинг для репозиториев Git.</p>`,
            fact: "Линус Торвальдс, создатель ядра операционной системы Linux, разработал систему Git всего за пару недель в 2005 году.",
            advice: "Делайте коммиты атомарными: один коммит — одна решенная задача или исправленный баг. Пишите понятные комментарии на английском языке.",
            code: `# Основные консольные команды Git\ngit init\ngit add .\ngit commit -m "feat: add secure auth system"\ngit push origin main`,
            codeLang: "bash",
            youtube: "https://www.youtube.com/embed/JdUzxh8miQw?si=pZKh7mz3YN0BE1kk",
            practice: {
                title: "Лабораторная работа №10: Создание локального репозитория и первый пуш",
                goal: "Освоить базовый терминальный воркфлоу Git.",
                steps: ["Инициализировать репозиторий через git init.", "Закоммитить файлы проекта.", "Привязать удаленный репозиторий GitHub и отправить ветку."],
                homework: "Создать файл .gitignore и прописать туда игнорирование папок системных конфигураций вашего редактора.",
                questions: ["Что делает команда git status?", "Для чего нужен удаленный сервер GitHub?"]
            },
            test: [
                { type: "single", question: "Какая команда используется для отправки локальных коммитов в удаленный репозиторий?", options: ["git pull", "git push", "git commit", "git clone"], correct: 1, comment: "Команда git push отправляет сделанные локально изменения на внешний сервер." }
            ]
        },
        11: {
            title: "Урок 11. Создание сайта",
            category: "Продакшн",
            badgeClass: "bg-primary",
            theory: `<p>Процесс интеграции включает объединение макета дизайна, структуры разметки, стилей оформления, скриптов логики и внешних библиотек в единую оптимизированную кодовую базу. Проводится ручное тестирование во всех популярных браузерах (Cross-browser testing).</p>`,
            fact: "Около 40% веса средней веб-страницы в интернете приходится на неоптимизированные графические изображения.",
            advice: "Всегда оптимизируйте изображения перед интеграцией в макет, конвертируйте их в современные веб-форматы WebP или AVIF.",
            code: `\n<link rel="stylesheet" href="css/bootstrap.min.css">\n<link rel="stylesheet" href="css/style.css">\n<script defer src="js/app.js"></script>`,
            codeLang: "html",
            youtube: "https://www.youtube.com/embed/JKlTjCQa_eY?si=bQ_uY2_UU0wvCEwK",
            practice: {
                title: "Практическая работа №11: Комплексная сборка многостраничного сайта",
                goal: "Научиться связывать разрозненные файлы в рабочую экосистему.",
                steps: ["Объединить наработки прошлых уроков.", "Настроить сквозную относительную навигацию по страницам сайта.", "Проверить корректность путей картинок."],
                homework: "Проверить итоговый сайт на валидность кодов с помощью сервиса W3C Validator.",
                questions: ["Что такое относительный и абсолютный путь к файлу?", "Зачем проверять сайт в разных браузерах?"]
            },
            test: [
                { type: "single", question: "Какой формат картинок является наиболее оптимизированным для веба в настоящее время?", options: ["BMP", "PNG", "WebP"], correct: 2, comment: "Формат WebP обеспечивает превосходное сжатие изображений без потери качества." }
            ]
        },
        12: {
            title: "Урок 12. Публикация сайта",
            category: "Деплой",
            badgeClass: "bg-dark text-light",
            theory: `<p><strong>Публикация (Деплой)</strong> — это размещение файлов сайта на сервере хостинг-провайдера для постоянной доступности в Интернете. Популярные бесплатные платформы для статических сайтов: <strong>GitHub Pages</strong>, Vercel, Netlify.</p>`,
            fact: "Защищенный SSL-сертификат (замочек HTTPS в адресной строке) сегодня существенно влияет на позиции вашего сайта в результатах поиска Google.",
            advice: "Никогда не выкладывайте в открытый доступ репозитории, содержащие приватные пароли и секретные ключи доступа к API баз данных.",
            code: `# Алгоритм публикации сайта на GitHub Pages из консоли\ngit checkout -b gh-pages\ngit add .\ngit commit -m "deploy: initial release"\ngit push origin gh-pages`,
            codeLang: "bash",
            youtube: "https://www.youtube.com/embed/Hee8I1Owvzg?si=XimiX_LsU7w8WnAE",
            practice: {
                title: "Лабораторная работа №12: Развертывание проекта на GitHub Pages",
                goal: "Разместить сайт в сети Интернет на бесплатном хостинге.",
                steps: ["Зайдите в настройки репозитория на GitHub (вкладка Settings).", "Перейдите в подраздел Pages.", "В блоке Build and deployment выберите ветку main и нажмите Save."],
                homework: "Проверить доступность сайта по выданной ссылке со своего мобильного телефона.",
                questions: ["Что такое доменное имя сайта?", "В чем задача хостинг-провайдера?"]
            },
            test: [
                { type: "single", question: "Какая бесплатная технология позволяет захостить статический сайт прямо из репозитория GitHub?", options: ["GitHub Actions", "GitHub Pages", "GitHub Wiki"], correct: 1, comment: "Сервис GitHub Pages создан специально для публикации сайтов и документации из веток репозитория." }
            ]
        }
    },
    finalExam: [
        { type: "single", question: "Какая кодировка является стандартом для веб-страниц?", options: ["Windows-1251", "ASCII", "UTF-8"], correct: 2 },
        { type: "single", question: "Что означает литера S в протоколе HTTPS?", options: ["Speed", "Secure", "System"], correct: 1 },
        { type: "single", question: "Какое CSS свойство устанавливает внутренние отступы?", options: ["margin", "padding", "border"], correct: 1 },
        { type: "single", question: "Какое значение свойства display включает сетку Grid Layout?", options: ["grid", "flex", "inline-block"], correct: 0 },
        { type: "single", question: "Какое ключевое слово объявляет переменную с блочной областью видимости?", options: ["var", "let", "global"], correct: 1 },
        { type: "single", question: "Какой объект в JS представляет окно браузера и содержит глобальные свойства?", options: ["document", "window", "location"], correct: 1 },
        { type: "single", question: "Для чего используется тег <nav>?", options: ["Для разметки навигации", "Для вывода изображений", "Для таблиц"], correct: 0 },
        { type: "single", question: "Какая утилита Git добавляет файлы в индекс для последующего коммита?", options: ["git init", "git commit", "git add"], correct: 2 },
        { type: "single", question: "Какое свойство Flexbox управляет направлением главных осей?", options: ["flex-direction", "justify-content", "align-items"], correct: 0 },
        { type: "single", question: "С помощью какого метода можно преобразовать JS-объект в JSON-строку?", options: ["JSON.parse()", "JSON.stringify()", "toString()"], correct: 1 },
        { type: "single", question: "Какое CSS-свойство делает шрифт жирным?", options: ["font-style", "font-weight", "text-transform"], correct: 1 },
        { type: "single", question: "Что делает оператор === в JavaScript?", options: ["Сравнивает значения без учета типов", "Присваивает значение", "Сравнивает значения и типы данных"], correct: 2 },
        { type: "single", question: "Какой тег создает ссылку в HTML?", options: ["<link>", "<a>", "<href>"], correct: 1 },
        { type: "single", question: "Какое свойство отвечает за прозрачность элемента в CSS?", options: ["visibility", "display", "opacity"], correct: 2 },
        { type: "single", question: "Как остановить отправку формы по умолчанию в JS?", options: ["e.preventDefault()", "e.stopPropagation()", "return false"], correct: 0 },
        { type: "single", question: "Какой HTML-тег предназначен для интеграции JavaScript-кода?", options: ["<js>", "<script>", "<code-box>"], correct: 1 },
        { type: "single", question: "Какая команда клонирует удаленный репозиторий?", options: ["git clone", "git fork", "git pull"], correct: 0 },
        { type: "single", question: "Какое свойство задает расстояние между колонками в CSS Grid?", options: ["gap", "margin-grid", "padding-columns"], correct: 0 },
        { type: "single", question: "Где правильно подключать тяжелые внешние JS скрипты?", options: ["Внутри тега <head>", "В самом конце тега <body>", "После тега <html>"], correct: 1 },
        { type: "single", question: "Что делает метод Array.push() в JavaScript?", options: ["Удаляет элемент", "Добавляет элемент в конец массива", "Сортирует массив"], correct: 1 },
        { type: "single", question: "Какой селектор CSS выбирает элемент с id=\"header\"?", options: [".header", "#header", "*header"], correct: 1 },
        { type: "single", question: "Что такое адаптивный дизайн?", options: ["Дизайн под конкретный монитор", "Дизайн, подстраивающийся под любые размеры экранов", "Текстовая версия сайта"], correct: 1 },
        { type: "single", question: "Какой статус-код возвращает сервер, если запрашиваемый ресурс не найден?", options: ["200", "500", "404"], correct: 2 },
        { type: "single", question: "Что делает тег <iframe>?", options: ["Отображает фрейм другой веб-страницы", "Выводит медиаплеер", "Создает векторную графику"], correct: 0 },
        { type: "single", question: "Какое CSS свойство изменяет шрифт?", options: ["font-family", "font-size", "font-variant"], correct: 0 },
        { type: "single", question: "Какой символ используется для комментариев в CSS?", options: ["// коммент", "/* коммент */", ""], correct: 1 },
        { type: "single", question: "Какая функция в JS выводит модальное окно с предупреждением?", options: ["confirm()", "prompt()", "alert()"], correct: 2 },
        { type: "single", question: "Что означает аббревиатура W3C?", options: ["World Wide Web Consortium", "Web Code Community", "Web Center"], correct: 0 },
        { type: "single", question: "Какое свойство задает тень для блоков в CSS3?", options: ["text-shadow", "box-shadow", "border-shadow"], correct: 1 },
        { type: "single", question: "Как проверить HTML код на ошибки?", options: ["Использовать W3C Валидатор", "Посмотреть в консоль браузера", "Скомпилировать файл"], correct: 0 },
        { type: "single", question: "Какое свойство Flexbox выравнивает элементы по главной оси?", options: ["align-items", "justify-content", "flex-wrap"], correct: 1 },
        { type: "single", question: "Что такое репозиторий в Git?", options: ["Папка со скриптами", "Хранилище проекта и истории его изменений", "Удаленный веб-сервер"], correct: 1 },
        { type: "single", question: "Какой тег создает нумерованный список?", options: ["<ul>", "<li>", "<ol>"], correct: 2 },
        { type: "single", question: "Что делает метод document.getElementById()?", options: ["Удаляет элемент", "Находит элемент по значению его атрибута id", "Создает новый тег"], correct: 1 },
        { type: "single", question: "Какое свойство CSS запрещает показ элемента на странице?", options: ["display: none", "visibility: visible", "opacity: 1"], correct: 0 },
        { type: "single", question: "Что такое коммит (commit) в Git?", options: ["Фиксация сохраненных изменений", "Скачивание ветки", "Удаление репозитория"], correct: 0 },
        { type: "single", question: "Какое расширение имеют файлы каскадных таблиц стилей?", options: [".html", ".js", ".css"], correct: 2 },
        { type: "single", question: "Какая функция преобразует строку в целое число в JS?", options: ["Math.round()", "parseInt()", "Number.toString()"], correct: 1 },
        { type: "single", question: "За что отвечает тег <title>?", options: ["За вывод главного заголовка на странице", "За текст во вкладке браузера", "За описание метаданных"], correct: 1 },
        { type: "single", question: "Какая ветка в Git традиционно является основной по умолчанию?", options: ["master/main", "develop", "feature"], correct: 0 }
    ]
};