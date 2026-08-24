import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "product-attribute-management",
    title: "Commerce CMS",
    category: "Внутренняя платформа для commerce-команд",
    year: "Недавно",
    image: "/images/commerce-cms-cover.jpg",
    description:
      "Как я спроектировал Commerce CMS вокруг правил каталога — чтобы команды управляли сложными данными через понятные сценарии.",
    role: "Product Designer",
    company: "Commerce-платформа",
    scope: [
      "Архитектура продукта",
      "Модуль атрибутов",
      "Логика категорий",
      "Составные товары",
    ],
    blocks: [
      {
        type: "full-width-media",
        image: {
          src: "/images/commerce-cms-cover.jpg",
          alt: "Обложка кейса Commerce CMS",
          caption: "Будущий hero frame из Figma: Commerce CMS в работе с каталогом.",
        },
      },
      {
        type: "context",
        body: "Commerce CMS появилась там, где каталог перестал быть набором карточек. Контент, категории, маркетинг и товарные данные начали зависеть друг от друга — команде нужен был общий продукт, а не ещё одна административная форма.",
      },
      {
        type: "product-map",
        title: "Commerce CMS",
        current: "Атрибуты",
        modules: ["Контент", "Атрибуты", "Маркетинг", "Каталог", "Заказы"],
        image: {
          src: "/images/commerce-cms-cover.jpg",
          alt: "Карта Commerce CMS и модуль Attribute Management",
          caption: "Будущий product map: место Attribute Management среди модулей платформы.",
        },
      },
      {
        type: "problem",
        body: "Я подробно показываю Attribute Management, потому что здесь сходятся правила каталога. От того, как определены характеристики и их значения, зависит форма товара, фильтры, карточка на витрине и работа контент-команды.",
      },
      {
        type: "flow-diagram",
        title: "Как данные доходят до витрины",
        items: [
          "Категория задаёт контекст товара.",
          "Атрибут определяет смысл и формат характеристики.",
          "Справочник ограничивает допустимые значения.",
          "Правила собирают форму и готовят данные для каталога и PDP.",
        ],
      },
      {
        type: "system-architecture",
        title: "Архитектура Attribute Management",
        items: [
          "Библиотека хранит определение характеристики один раз.",
          "Справочники дают общие, контролируемые значения.",
          "Категории подключают характеристики и уточняют правила.",
          "Товар хранит выбранные значения, а не копию структуры.",
        ],
      },
      {
        type: "full-width-media",
        image: {
          src: "/images/project-attributes-cover.jpg",
          alt: "Архитектура Attribute Management",
          caption: "Будущая схема: библиотека, справочники, правила категорий и значения товара.",
        },
      },
      {
        type: "context",
        body: "Attribute Library стала точкой, где команда описывает характеристику: её смысл, тип и доступность в каналах. Один атрибут можно использовать в разных направлениях, не создавая несколько версий «материала» или «цвета».",
      },
      {
        type: "full-width-media",
        image: {
          src: "/images/project-attributes-cover.jpg",
          alt: "Интерфейс библиотеки атрибутов",
          caption: "Будущие Figma frames: список и карточка атрибута.",
        },
      },
      {
        type: "context",
        body: "Dictionaries вынесли повторяющиеся значения из карточек товаров. Материалы, металлы, оттенки и страны стали общими источниками данных: их можно локализовать, связывать между собой и безопасно переиспользовать.",
      },
      {
        type: "full-width-media",
        image: {
          src: "/images/project-attributes-cover.jpg",
          alt: "Интерфейс справочников Commerce CMS",
          caption: "Будущие Figma frames: список справочников и работа со значениями.",
        },
      },
      {
        type: "context",
        body: "Для оттенков и размеров обычного списка недостаточно. Оттенку нужны визуальный образец и связь с цветом, а размер зависит от категории, пола и системы бренда. Поэтому для них появились отдельные сценарии и структуры данных.",
      },
      {
        type: "media-grid",
        images: [
          {
            src: "/images/project-attributes-cover.jpg",
            alt: "Управление оттенками",
            caption: "Будущий Figma frame: оттенки и swatches.",
          },
          {
            src: "/images/project-attributes-cover.jpg",
            alt: "Управление размерными сетками",
            caption: "Будущий Figma frame: размерная схема и конвертация.",
          },
        ],
      },
      {
        type: "context",
        body: "Category Rules связывают общую библиотеку с конкретным товаром. Категория подключает нужные характеристики, задаёт порядок и обязательность, а условия уточняют форму: например, показывают огранку только после выбора бриллианта.",
      },
      {
        type: "full-width-media",
        image: {
          src: "/images/project-attributes-cover.jpg",
          alt: "Правила категорий в Commerce CMS",
          caption: "Будущий Figma frame: назначение атрибутов и условия категории.",
        },
      },
      {
        type: "context",
        body: "Composite Products нужны там, где одной характеристикой не обойтись: состав ткани, несколько камней или параметры механизма. Я спроектировал их как повторяемые блоки с наследованием общих правил — форма остаётся понятной, даже когда товар становится сложнее.",
      },
      {
        type: "flow-diagram",
        title: "Принцип наследования",
        items: [
          "Общее правило приходит из категории.",
          "Составной блок наследует его настройки.",
          "Строки товара добавляют свои значения.",
          "Проверка сохраняет целостность всей группы.",
        ],
      },
      {
        type: "media-grid",
        images: [
          {
            src: "/images/project-attributes-cover.jpg",
            alt: "Схема составного товара",
            caption: "Будущая схема: наследование атрибутов в составном товаре.",
          },
          {
            src: "/images/project-attributes-cover.jpg",
            alt: "Интерфейс составного товара",
            caption: "Будущий Figma frame: повторяемые группы в карточке товара.",
          },
        ],
      },
      {
        type: "result",
        body: "В итоге получилась не коллекция экранов, а модель работы с каталогом: общие характеристики, управляемые значения, правила категорий и сложные товары живут в одной логике. На этой основе интерфейсы можно развивать без потери связей между данными.",
      },
      {
        type: "full-width-media",
        image: {
          src: "/images/commerce-cms-cover.jpg",
          alt: "Финальный коллаж Commerce CMS",
          caption: "Будущий финальный коллаж из ключевых Figma frames Commerce CMS.",
        },
      },
      {
        type: "related-project",
        project: "Commerce Design System",
        href: "/work/commerce-design-system",
        explanation:
          "Когда в CMS появилась общая логика, следующим шагом стала общая система интерфейсных решений для её модулей.",
        cta: "Смотреть Commerce Design System",
      },
    ],
    next: {
      title: "Commerce Design System",
      description:
        "Как сделать десятки интерфейсов частью одной системы?",
      href: "/work/commerce-design-system",
    },
  },
  {
    slug: "commerce-design-system",
    title: "Commerce Design System",
    category: "Дизайн-система для web, iOS и Android",
    year: "Недавно",
    image: "/images/project-design-system-cover.jpg",
    description:
      "Как я помог командам принимать меньше повторных решений и держать интерфейсы в одном ритме.",
    role: "Product Designer",
    company: "Commerce-платформа",
    scope: [
      "Дизайн-токены",
      "Библиотека компонентов",
      "Figma",
      "Работа с разработкой",
    ],
    blocks: [
      {
        type: "overview",
        body: "Commerce CMS росла: модулей, состояний и команд становилось больше. Я собрал общую основу, чтобы интерфейсы оставались узнаваемыми, а web, iOS и Android сохраняли свой нативный характер.",
      },
      {
        type: "context",
        body: "Система должна была работать и в Figma, и в коде. Иначе она стала бы ещё одним источником расхождений вместо инструмента, который помогает дизайнерам и инженерам договариваться.",
      },
      {
        type: "process",
        title: "Из чего собрал систему",
        items: [
          "Токены для повторяющихся визуальных решений.",
          "Компоненты с состояниями, правилами контента и ограничениями.",
          "Общие принципы с нативной реализацией на каждой платформе.",
          "Передача решений вместе с инженерами, а не через макеты в вакууме.",
        ],
      },
      {
        type: "full-width-media",
        image: {
          src: "/images/project-design-system-cover.jpg",
          alt: "Общая основа Commerce Design System",
        },
      },
      {
        type: "related-project",
        project: "Commerce CMS",
        href: "/work/product-attribute-management",
        explanation:
          "Дизайн-система выросла из задач Commerce CMS и стала общей опорой для её внутренних интерфейсов.",
        cta: "О Commerce CMS",
      },
      {
        type: "result",
        body: "Команды стали реже заново решать одни и те же задачи. В дизайне и разработке появилось общее основание, а у продукта — более последовательный опыт.",
      },
    ],
    next: {
      title: "Viled Commerce Experience",
      description:
        "Как этот подход работает в клиентском продукте?",
      href: "/work/viled-commerce-experience",
    },
  },
  {
    slug: "viled-commerce-experience",
    title: "Viled Commerce Experience",
    category: "Покупательский опыт в e-commerce",
    year: "Недавно",
    image: "/images/project-commerce-cover.jpg",
    description:
      "Как я связал листинг, карточку товара и мобильную покупку в один понятный сценарий.",
    role: "Product Designer",
    company: "Viled",
    scope: [
      "PLP и PDP",
      "Путь к покупке",
      "Mobile commerce",
      "Работа с разработкой",
    ],
    blocks: [
      {
        type: "overview",
        body: "Здесь я перенёс системный подход в клиентский продукт: связал листинг, карточку товара и мобильную покупку в один сценарий, а не набор отдельных экранов.",
      },
      {
        type: "problem",
        body: "Покупателю нужно быстро сравнить товары, понять главное и перейти к покупке без потери контекста. Неясность на листинге легко превращается в сомнение в карточке товара.",
      },
      {
        type: "flow-diagram",
        title: "Логика пути к покупке",
        items: [
          "Листинг помогает оценить и сравнить",
          "Карточка помогает выбрать и не сомневаться",
          "Покупка держит в фокусе доставку и главное действие",
        ],
      },
      {
        type: "key-decisions",
        title: "Что я сделал",
        items: [
          "Оставил в листинге только то, что помогает сравнить товары.",
          "Выстроил карточку товара как последовательность выбора.",
          "Спроектировал мобильный сценарий как основной, а не упрощённый.",
          "С инженерами описал адаптивные состояния и сложный контент.",
        ],
      },
      {
        type: "media-grid",
        images: [
          {
            src: "/images/project-commerce-cover.jpg",
            alt: "Viled Commerce Experience",
          },
          {
            src: "/images/project-commerce-cover.jpg",
            alt: "Мобильный commerce-сценарий Viled",
          },
        ],
      },
      {
        type: "result",
        body: "Путь к покупке стал цельнее: проще оценить товар в листинге, перейти к выбору в карточке и продолжить сценарий на мобильном. Решения можно развивать вместе с продуктом.",
      },
    ],
    next: {
      title: "Видение мобильного приложения",
      description: "Куда я бы развивал продукт дальше.",
      comingSoon: true,
    },
  },
];
