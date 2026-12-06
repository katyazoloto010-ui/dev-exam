/**
 * Банк заданий для автономного экзамена по HTML и CSS (Вариант 1 и Вариант 2)
 */
const EXAM_DATA = {
  variants: {
    1: {
      name: "Вариант 1",
      quiz: [
        {
          id: "v1_q1",
          question: "Для чего в начале HTML-документа указывается объявление <!DOCTYPE html>?",
          options: [
            "Сообщает браузеру, что документ написан по стандарту HTML5",
            "Подключает внешний файл стилей CSS к странице",
            "Создаёт видимый заголовок на вкладке браузера",
            "Определяет кодировку символов страницы"
          ],
          correctIndex: 0
        },
        {
          id: "v1_q2",
          question: "Какой тег и атрибут используются в <head> для подключения внешнего файла стилей style.css?",
          options: [
            '<link rel="stylesheet" href="style.css">',
            '<style src="style.css">',
            '<css href="style.css">',
            '<script rel="stylesheet" src="style.css">'
          ],
          correctIndex: 0
        },
        {
          id: "v1_q3",
          question: "Какая ссылка является якорной и ведёт к элементу с id=\"catalog\" на текущей странице?",
          options: [
            '<a href="#catalog">Каталог</a>',
            '<a href="catalog.html">Каталог</a>',
            '<a href="https://site.ru/catalog">Каталог</a>',
            '<a href=".catalog">Каталог</a>'
          ],
          correctIndex: 0
        },
        {
          id: "v1_q4",
          question: "Чем атрибут id отличается от атрибута class в HTML?",
          options: [
            "id должен быть уникальным на странице, а class можно назначать многим элементам",
            "class используется только в <body>, а id — только в <head>",
            "id нельзя стилизовать в CSS, а class можно",
            "class работает только для ссылок <a>, а id — для блоков <div>"
          ],
          correctIndex: 0
        },
        {
          id: "v1_q5",
          question: "Какой семантический тег предназначен для основного уникального содержимого страницы?",
          options: [
            "<main>",
            "<header>",
            "<footer>",
            "<nav>"
          ],
          correctIndex: 0
        },
        {
          id: "v1_q6",
          question: "Какой тег создаёт маркированный (ненумерованный) список и какие теги должны быть внутри него?",
          options: [
            "<ul> с элементами <li> внутри",
            "<ol> с элементами <li> внутри",
            "<list> с элементами <p> внутри",
            "<ul> с элементами <div> внутри"
          ],
          correctIndex: 0
        },
        {
          id: "v1_q7",
          question: "Как свойство box-sizing: border-box влияет на элемент с width: 300px, padding: 20px и border: 2px solid?",
          options: [
            "Итоговая ширина элемента вместе с padding и border останется равной 300px",
            "Итоговая ширина элемента увеличится до 344px",
            "Отступы padding и рамка border полностью отключатся",
            "Свойство margin начнёт входить внутрь ширины 300px"
          ],
          correctIndex: 0
        },
        {
          id: "v1_q8",
          question: "Какое CSS-свойство задаёт внутренний отступ между содержимым элемента и его рамкой (border)?",
          options: [
            "padding",
            "margin",
            "gap",
            "box-sizing"
          ],
          correctIndex: 0
        },
        {
          id: "v1_q9",
          question: "Какое свойство Flexbox выравнивает элементы по главной оси (например, прижимает крайние к краям с равными промежутками)?",
          options: [
            "justify-content: space-between",
            "align-items: space-between",
            "flex-direction: space-between",
            "gap: space-between"
          ],
          correctIndex: 0
        },
        {
          id: "v1_q10",
          question: "Что делает свойство gap: 20px внутри flex-контейнера?",
          options: [
            "Задаёт расстояние 20px между соседними flex-элементами",
            "Добавляет внешний отступ 20px вокруг самого контейнера",
            "Задаёт ширину границы контейнера в 20px",
            "Центрирует элементы внутри контейнера по вертикали"
          ],
          correctIndex: 0
        }
      ],
      task2: {
        title: "HTML-структура: «Компьютерный клуб»",
        description: "Создайте HTML-фрагмент без использования CSS. Элементы должны идти строго в указанном порядке и с точным содержимым:",
        requirements: [
          "1. Заголовок первого уровня <h1> с текстом: «Компьютерный клуб»",
          "2. Параграф <p> с текстом: «Приглашаем вас в современный игровой клуб.»",
          "3. Заголовок второго уровня <h2> с текстом: «Наши услуги»",
          "4. Маркированный список <ul> из 3 пунктов <li>: «Игровые компьютеры», «Турниры», «Аренда зала»",
          "5. Ссылка <a> с текстом «Подробнее» и атрибутом href=\"club.html\"",
          "6. В задании запрещено использовать CSS (<style>, <link>, атрибут style)"
        ],
        starterHtml: "<!-- Напишите HTML-фрагмент ниже -->\n",
        spec: {
          heading1: "Компьютерный клуб",
          paragraph: "Приглашаем вас в современный игровой клуб.",
          heading2: "Наши услуги",
          listTag: "ul",
          listItems: ["Игровые компьютеры", "Турниры", "Аренда зала"],
          linkText: "Подробнее",
          linkHref: "club.html"
        }
      },
      task3: {
        title: "Оформление карточки (Вариант 1)",
        description: "Задана готовая HTML-разметка карточки (редактировать HTML нельзя). Напишите CSS-код для класса .card, чтобы он точно соответствовал требованиям:",
        readonlyHtml: '<div class="card">\n  <h2>Название карточки</h2>\n  <p>Описание карточки</p>\n</div>',
        requirements: [
          "Ширина карточки (width): 300px",
          "Цвет фона (background): #dbeafe",
          "Цвет текста (color): #1e40af",
          "Граница (border): 2px solid #2563eb",
          "Внутренние отступы (padding): 20px",
          "Внешние отступы (margin): 15px",
          "Модель расчёта размеров (box-sizing): border-box"
        ],
        starterCss: ".card {\n  \n}\n",
        spec: {
          width: 300,
          background: [219, 234, 254],
          color: [30, 64, 175],
          borderWidth: 2,
          borderStyle: "solid",
          borderColor: [37, 99, 235],
          padding: 20,
          margin: 15,
          boxSizing: "border-box"
        }
      },
      task4: {
        title: "Flexbox-сетка (Вариант 1)",
        description: "Задана готовая разметка контейнера с тремя блоками. Напишите CSS-код для .container, .block и .block-1, .block-2, .block-3 согласно макету:",
        readonlyHtml: '<div class="container">\n  <div class="block block-1">1</div>\n  <div class="block block-2">2</div>\n  <div class="block block-3">3</div>\n</div>',
        requirements: [
          ".container: размер 600×300px, фон #e5e7eb",
          ".container: display: flex, flex-direction: row, justify-content: space-between, align-items: center",
          "Все блоки (.block): белый цвет текста (#ffffff), цифры отцентрированы по горизонтали и вертикали через Flexbox",
          ".block-1: размер 100×80px, фон #4676c9",
          ".block-2: размер 100×120px, фон #d69a42",
          ".block-3: размер 100×100px, фон #409c75"
        ],
        starterCss: ".container {\n  \n}\n\n.block {\n  \n}\n\n.block-1 {\n  \n}\n\n.block-2 {\n  \n}\n\n.block-3 {\n  \n}\n",
        spec: {
          container: {
            width: 600,
            height: 300,
            background: [229, 231, 235],
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center"
          },
          blocks: [
            { selector: ".block-1", text: "1", width: 100, height: 80, background: [70, 118, 201] },
            { selector: ".block-2", text: "2", width: 100, height: 120, background: [214, 154, 66] },
            { selector: ".block-3", text: "3", width: 100, height: 100, background: [64, 156, 117] }
          ]
        }
      },
      task5: {
        title: "Вёрстка страницы магазина «TECH STORE»",
        description: "Сверстайте страницу магазина по эталонному макету с использованием семантических тегов и Flexbox.",
        requirements: [
          "Семантическая структура: <header>, <nav>, <main>, <section>, <footer>",
          "Глобально: body { margin: 0 }, * { box-sizing: border-box }, фон страницы #eef1f5",
          "Шапка (<header>): фон #24364b, padding: 20px, Flexbox (justify-content: space-between, align-items: center); логотип/текст «TECH STORE» и <nav> (gap: 20px) со ссылками «Главная» (index.html) и «Каталог» (#catalog)",
          "Основная часть (<main>): padding: 30px; внутри <section> заголовок «Наши товары» и ряд из 3 карточек (display: flex, justify-content: center, gap: 20px)",
          "Карточка: width: 250px, фон белый (#ffffff), граница 1px solid #b9c0ca, padding: 15px; цветной блок сверху width: 100%, height: 120px",
          "Содержимое карточек: 1) Наушники | Беспроводные | 2500 ₽ | блок #7b9ac7 | ссылка «Купить» (buy.html); 2) Клавиатура | Механическая | 3500 ₽ | блок #84b49d | ссылка «Купить» (buy.html); 3) Мышь | Игровая | 1500 ₽ | блок #d6ae78 | ссылка «Купить» (buy.html)",
          "Нижняя строка карточки: вложенный Flexbox (justify-content: space-between, align-items: center) с ценой слева и ссылкой справа",
          "Кнопка-ссылка в карточке: фон #24364b, цвет текста белый, padding: 8px 12px, без подчёркивания (text-decoration: none)",
          "Подвал (<footer>): фон #24364b, padding: 20px, Flexbox (justify-content: space-between, align-items: center), текст «© 2026 TECH STORE» и ссылка «Контакты» (contacts.html)"
        ],
        starterHtml: "<!-- Напишите HTML-разметку страницы -->\n",
        starterCss: "/* Напишите CSS-стили страницы */\n",
        spec: {
          pageBg: [238, 241, 245],
          brandBg: [36, 54, 75],
          cardBorderColor: [185, 192, 202],
          headerTitle: "TECH STORE",
          navLinks: [
            { text: "Главная", href: "index.html" },
            { text: "Каталог", href: "#catalog" }
          ],
          sectionTitle: "Наши товары",
          footerText: "© 2026 TECH STORE",
          footerLink: { text: "Контакты", href: "contacts.html" },
          cards: [
            { title: "Наушники", desc: "Беспроводные", price: "2500 ₽", blockColor: [123, 154, 199], btnText: "Купить", btnHref: "buy.html" },
            { title: "Клавиатура", desc: "Механическая", price: "3500 ₽", blockColor: [132, 180, 157], btnText: "Купить", btnHref: "buy.html" },
            { title: "Мышь", desc: "Игровая", price: "1500 ₽", blockColor: [214, 174, 120], btnText: "Купить", btnHref: "buy.html" }
          ]
        }
      }
    },

    2: {
      name: "Вариант 2",
      quiz: [
        {
          id: "v2_q1",
          question: "Внутри какого обязательного тега HTML-документа размещается вся видимая пользователю часть страницы?",
          options: [
            "<body>",
            "<head>",
            "<title>",
            "<meta>"
          ],
          correctIndex: 0
        },
        {
          id: "v2_q2",
          question: "Какой элемент HTML используется в <head> для подключения таблицы стилей?",
          options: [
            "<link>",
            "<nav>",
            "<section>",
            "<p>"
          ],
          correctIndex: 0
        },
        {
          id: "v2_q3",
          question: "Какая из приведённых ссылок является абсолютной?",
          options: [
            '<a href="https://example.com/about">О нас</a>',
            '<a href="about.html">О нас</a>',
            '<a href="#about">О нас</a>',
            '<a href="pages/about.html">О нас</a>'
          ],
          correctIndex: 0
        },
        {
          id: "v2_q4",
          question: "Какой тег следует использовать для нумерованного списка шагов алгоритма?",
          options: [
            "<ol>",
            "<ul>",
            "<li>",
            "<div>"
          ],
          correctIndex: 0
        },
        {
          id: "v2_q5",
          question: "Какие семантические теги логичнее всего использовать для шапки сайта и блока навигации?",
          options: [
            "<header> и <nav>",
            "<footer> и <p>",
            "<main> и <div>",
            "<section> и <h3>"
          ],
          correctIndex: 0
        },
        {
          id: "v2_q6",
          question: "Для чего в HTML используется универсальный блочный контейнер <div>?",
          options: [
            "Для группировки элементов с целью их дальнейшей стилизации или размещения в макете",
            "Для создания гиперссылок между страницами сайта",
            "Для отображения главного заголовка первого уровня",
            "Для автоматической нумерации элементов списка"
          ],
          correctIndex: 0
        },
        {
          id: "v2_q7",
          question: "Какое CSS-свойство отвечает за внешний отступ за пределами рамки (border) элемента?",
          options: [
            "margin",
            "padding",
            "width",
            "border"
          ],
          correctIndex: 0
        },
        {
          id: "v2_q8",
          question: "Какое CSS-свойство задаёт цвет текста внутри элемента, а какое — цвет его фона?",
          options: [
            "color задаёт цвет текста, background — цвет фона",
            "background задаёт цвет текста, color — цвет фона",
            "text-color задаёт цвет текста, border — цвет фона",
            "font задаёт цвет текста, margin — цвет фона"
          ],
          correctIndex: 0
        },
        {
          id: "v2_q9",
          question: "Как в Flexbox выстроить дочерние элементы вертикально в столбец?",
          options: [
            "flex-direction: column",
            "flex-direction: row",
            "justify-content: column",
            "align-items: vertical"
          ],
          correctIndex: 0
        },
        {
          id: "v2_q10",
          question: "Какое свойство во Flexbox отвечает за выравнивание элементов по поперечной оси (при flex-direction: row — по вертикали)?",
          options: [
            "align-items",
            "justify-content",
            "flex-direction",
            "box-sizing"
          ],
          correctIndex: 0
        }
      ],
      task2: {
        title: "HTML-структура: «Школа программирования»",
        description: "Создайте HTML-фрагмент без использования CSS. Элементы должны идти строго в указанном порядке и с точным содержимым:",
        requirements: [
          "1. Заголовок первого уровня <h1> с текстом: «Школа программирования»",
          "2. Параграф <p> с текстом: «Научитесь создавать собственные сайты.»",
          "3. Заголовок второго уровня <h2> с текстом: «Этапы обучения»",
          "4. Нумерованный список <ol> из 3 пунктов <li>: «Изучение HTML», «Изучение CSS», «Создание сайта»",
          "5. Ссылка <a> с текстом «Записаться» и атрибутом href=\"courses.html\"",
          "6. В задании запрещено использовать CSS (<style>, <link>, атрибут style)"
        ],
        starterHtml: "<!-- Напишите HTML-фрагмент ниже -->\n",
        spec: {
          heading1: "Школа программирования",
          paragraph: "Научитесь создавать собственные сайты.",
          heading2: "Этапы обучения",
          listTag: "ol",
          listItems: ["Изучение HTML", "Изучение CSS", "Создание сайта"],
          linkText: "Записаться",
          linkHref: "courses.html"
        }
      },
      task3: {
        title: "Оформление карточки (Вариант 2)",
        description: "Задана готовая HTML-разметка карточки (редактировать HTML нельзя). Напишите CSS-код для класса .card, чтобы он точно соответствовал требованиям:",
        readonlyHtml: '<div class="card">\n  <h2>Название карточки</h2>\n  <p>Описание карточки</p>\n</div>',
        requirements: [
          "Ширина карточки (width): 280px",
          "Цвет фона (background): #dcfce7",
          "Цвет текста (color): #14532d",
          "Граница (border): 3px solid #15803d",
          "Внутренние отступы (padding): 15px",
          "Внешние отступы (margin): 20px",
          "Модель расчёта размеров (box-sizing): border-box"
        ],
        starterCss: ".card {\n  \n}\n",
        spec: {
          width: 280,
          background: [220, 252, 231],
          color: [20, 83, 45],
          borderWidth: 3,
          borderStyle: "solid",
          borderColor: [21, 128, 61],
          padding: 15,
          margin: 20,
          boxSizing: "border-box"
        }
      },
      task4: {
        title: "Flexbox-сетка (Вариант 2)",
        description: "Задана готовая разметка контейнера с тремя блоками. Напишите CSS-код для .container, .block и .block-1, .block-2, .block-3 согласно макету:",
        readonlyHtml: '<div class="container">\n  <div class="block block-1">1</div>\n  <div class="block block-2">2</div>\n  <div class="block block-3">3</div>\n</div>',
        requirements: [
          ".container: размер 600×300px, фон #e5e7eb",
          ".container: display: flex, flex-direction: column, justify-content: space-between, align-items: center",
          "Все блоки (.block): белый цвет текста (#ffffff), цифры отцентрированы по горизонтали и вертикали через Flexbox",
          ".block-1: размер 100×60px, фон #9673c7",
          ".block-2: размер 160×60px, фон #409c75",
          ".block-3: размер 130×60px, фон #d69a42"
        ],
        starterCss: ".container {\n  \n}\n\n.block {\n  \n}\n\n.block-1 {\n  \n}\n\n.block-2 {\n  \n}\n\n.block-3 {\n  \n}\n",
        spec: {
          container: {
            width: 600,
            height: 300,
            background: [229, 231, 235],
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center"
          },
          blocks: [
            { selector: ".block-1", text: "1", width: 100, height: 60, background: [150, 115, 199] },
            { selector: ".block-2", text: "2", width: 160, height: 60, background: [64, 156, 117] },
            { selector: ".block-3", text: "3", width: 130, height: 60, background: [214, 154, 66] }
          ]
        }
      },
      task5: {
        title: "Вёрстка страницы кофейни «COFFEE TIME»",
        description: "Сверстайте страницу кофейни по эталонному макету с использованием семантических тегов и Flexbox.",
        requirements: [
          "Семантическая структура: <header>, <nav>, <main>, <section>, <footer>",
          "Глобально: body { margin: 0 }, * { box-sizing: border-box }, фон страницы #f5eee5",
          "Шапка (<header>): фон #634535, padding: 20px, Flexbox (justify-content: space-between, align-items: center); логотип/текст «COFFEE TIME» и <nav> (gap: 20px) со ссылками «Главная» (index.html) и «Меню» (#catalog)",
          "Основная часть (<main>): padding: 30px; внутри <section> заголовок «Наше меню» и ряд из 3 карточек (display: flex, justify-content: center, gap: 20px)",
          "Карточка: width: 250px, фон белый (#ffffff), граница 1px solid #c8b9ab, padding: 15px; цветной блок сверху width: 100%, height: 120px",
          "Содержимое карточек: 1) Капучино | Кофе с молоком | 250 ₽ | блок #b18b70 | ссылка «Заказать» (order.html); 2) Круассан | Свежая выпечка | 180 ₽ | блок #d6b77d | ссылка «Заказать» (order.html); 3) Чизкейк | Нежный десерт | 320 ₽ | блок #c48b8b | ссылка «Заказать» (order.html)",
          "Нижняя строка карточки: вложенный Flexbox (justify-content: space-between, align-items: center) с ценой слева и ссылкой справа",
          "Кнопка-ссылка в карточке: фон #634535, цвет текста белый, padding: 8px 12px, без подчёркивания (text-decoration: none)",
          "Подвал (<footer>): фон #634535, padding: 20px, Flexbox (justify-content: space-between, align-items: center), текст «© 2026 COFFEE TIME» и ссылка «Контакты» (contacts.html)"
        ],
        starterHtml: "<!-- Напишите HTML-разметку страницы -->\n",
        starterCss: "/* Напишите CSS-стили страницы */\n",
        spec: {
          pageBg: [245, 238, 229],
          brandBg: [99, 69, 53],
          cardBorderColor: [200, 185, 171],
          headerTitle: "COFFEE TIME",
          navLinks: [
            { text: "Главная", href: "index.html" },
            { text: "Меню", href: "#catalog" }
          ],
          sectionTitle: "Наше меню",
          footerText: "© 2026 COFFEE TIME",
          footerLink: { text: "Контакты", href: "contacts.html" },
          cards: [
            { title: "Капучино", desc: "Кофе с молоком", price: "250 ₽", blockColor: [177, 139, 112], btnText: "Заказать", btnHref: "order.html" },
            { title: "Круассан", desc: "Свежая выпечка", price: "180 ₽", blockColor: [214, 183, 125], btnText: "Заказать", btnHref: "order.html" },
            { title: "Чизкейк", desc: "Нежный десерт", price: "320 ₽", blockColor: [196, 139, 139], btnText: "Заказать", btnHref: "order.html" }
          ]
        }
      }
    }
  }
};
