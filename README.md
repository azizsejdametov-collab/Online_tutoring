# Online Tutoring — сервис онлайн-репетиторства

Учебный проект, демонстрирующий взаимодействие веб-приложения на **Node.js (Express)** с базой данных **PostgreSQL** через ORM **Sequelize**. Проект посвящён теме «Онлайн-репетиторство» и содержит базу данных из 6 таблиц, REST API для всех сущностей, документацию Swagger и готовую Docker-среду.

## Содержание

- [О проекте](#о-проекте)
- [Схема базы данных](#схема-базы-данных)
- [Технологии](#технологии)
- [Установка](#установка)
- [Использование](#использование)
- [Структура проекта](#структура-проекта)
- [Документация](#документация)
- [Вклад](#вклад)
- [Лицензия](#лицензия)
- [Контакты](#контакты)
- [Благодарности](#благодарности)

## О проекте

**Online Tutoring** — учебный сервис для подбора репетиторов и оформления занятий. Проект реализован в рамках лабораторных работ 8–14 по дисциплине «Разработка веб-приложений».

Что умеет проект:

- хранит иерархию предметов (категорий) — от «Школьные предметы» до «Подготовка к ЕГЭ»;
- хранит карточки репетиторов, привязанных к предметам;
- ведёт прайс-листы с ценами на занятия каждого репетитора;
- оформляет заказы учеников с позициями (репетитор, количество занятий, цена);
- предоставляет REST API (CRUD) для всех сущностей;
- выполняет raw-запросы к БД с параметризацией и маппингом на модели;
- документирует API через Swagger UI;
- разворачивается одной командой Docker Compose (PostgreSQL + Node.js).

Автор: **Сейдаметов Азиз**.

## Схема базы данных

```mermaid
erDiagram
    SUBJECTS ||--o{ SUBJECTS : "parent_id"
    SUBJECTS ||--o{ TUTORS : "subject_id"
    PRICELISTS ||--o{ PRICELISTITEMS : "pricelist_id"
    TUTORS ||--o{ PRICELISTITEMS : "tutor_id"
    ORDERS ||--o{ ORDERITEMS : "order_id"
    TUTORS ||--o{ ORDERITEMS : "tutor_id"

    SUBJECTS {
        int id PK
        string name
        int parent_id FK
        timestamp created_at
        timestamp updated_at
    }
    TUTORS {
        int id PK
        string name
        string description
        int subject_id FK
        timestamp created_at
        timestamp updated_at
    }
    PRICELISTS {
        int id PK
        string name
        timestamp start_date
        timestamp end_date
        timestamp created_at
        timestamp updated_at
    }
    PRICELISTITEMS {
        int id PK
        int pricelist_id FK
        int tutor_id FK
        decimal price
        timestamp created_at
        timestamp updated_at
    }
    ORDERS {
        int id PK
        string student_name
        timestamp order_date
        string status
        timestamp created_at
        timestamp updated_at
    }
    ORDERITEMS {
        int id PK
        int order_id FK
        int tutor_id FK
        int lesson_count
        decimal price
        timestamp created_at
        timestamp updated_at
    }
```

Сущности и связи:

| Таблица | Назначение | Внешние ключи |
|---|---|---|
| `subjects` | Предметы (иерархические категории) | `parent_id` → `subjects.id` |
| `tutors` | Репетиторы | `subject_id` → `subjects.id` |
| `pricelists` | Прайс-листы | — |
| `pricelistitems` | Цены репетиторов в прайс-листе | `pricelist_id` → `pricelists.id`, `tutor_id` → `tutors.id` |
| `orders` | Заказы учеников | — |
| `orderitems` | Позиции заказа (занятия) | `order_id` → `orders.id`, `tutor_id` → `tutors.id` |

Связи «один ко многим» описаны в `tutor-app/app/models/references.model.js`:

```js
Subject.hasMany(Tutor);
Tutor.belongsTo(Subject);

PriceList.hasMany(PriceListItem);
PriceListItem.belongsTo(PriceList);

Order.hasMany(OrderItem);
OrderItem.belongsTo(Order);
```

## Технологии

- Node.js 18 (Alpine) + Express
- Sequelize ORM + PostgreSQL 15
- Docker / Docker Compose
- swagger-ui-express + swagger-jsdoc (OpenAPI 3.0)
- cors, dotenv

## Установка

Требования: установленные Git, Docker (Docker Desktop) и Node.js.

```bash
git clone https://github.com/azizsejdametov-collab/Online_tutoring.git
cd Online_tutoring
cp .env.sample .env
docker compose up -d --build
```

Параметры подключения к БД задаются в файле `.env`:

```dotenv
POSTGRESDB_USER=postgres
POSTGRESDB_ROOT_PASSWORD=changeme
POSTGRESDB_DATABASE=online_tutoring_db
POSTGRESDB_LOCAL_PORT=5433
POSTGRESDB_DOCKER_PORT=5432

NODE_LOCAL_PORT=6868
NODE_DOCKER_PORT=8080
```

Проверка, что контейнеры запущены:

```bash
docker compose ps
```

## Использование

После запуска приложение доступно по адресу `http://localhost:6868`.

- Корневой маршрут: `http://localhost:6868/` — `{ "message": "Welcome to Online Tutoring application." }`
- Документация Swagger UI: `http://localhost:6868/api-docs/`

Основные ресурсы API (полный список — в Swagger):

| Ресурс | Маршрут | Методы |
|---|---|---|
| Предметы | `/api/subjects` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id`, `GET/:id/tutors` |
| Репетиторы | `/api/tutors` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id`, `GET/:id/subjectname`, `GET/:id/subject`, `GET/:id/orders`, `GET/:id/statistics` |
| Прайс-листы | `/api/pricelists` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id`, `GET/:id/minprice`, `GET/:id/items` |
| Позиции прайс-листов | `/api/pricelistitems` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id` |
| Заказы | `/api/orders` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id`, `GET/:id/summary` |
| Позиции заказов | `/api/orderitems` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id` |

Пример создания предмета:

```bash
curl -X POST http://localhost:6868/api/subjects \
  -H "Content-Type: application/json" \
  -d '{"name":"Математика","parent_id":1}'
```

Пример raw-запроса — получение названия предмета репетитора:

```bash
curl http://localhost:6868/api/tutors/1/subjectname
# {"name":"Математика"}
```

Пример raw-запроса с маппингом на модель `Subject`:

```bash
curl http://localhost:6868/api/tutors/1/subject
```

## Структура проекта

```
Online_tutoring/
├── docker-compose.yml          # PostgreSQL + приложение Node.js
├── .env                        # переменные окружения (локально, не в git)
├── .env.sample                 # шаблон env-файла
├── tutor-app/
│   ├── Dockerfile              # образ приложения (node:18.18-alpine)
│   ├── package.json
│   ├── server.js               # точка входа: Express, Swagger, роуты, sync БД
│   └── app/
│       ├── config/
│       │   └── db.config.js    # подключение Sequelize к PostgreSQL
│       ├── models/
│       │   ├── index.js        # инициализация Sequelize, define.underscored
│       │   ├── subject.model.js
│       │   ├── tutor.model.js
│       │   ├── pricelist.model.js
│       │   ├── pricelistitem.model.js
│       │   ├── order.model.js
│       │   ├── orderitem.model.js
│       │   └── references.model.js  # связи между сущностями
│       ├── controllers/        # CRUD + raw-запросы
│       └── routes/             # маршруты + JSDoc-описания Swagger
├── docs/                       # дополнительные материалы
└── screenshots/                # скриншоты ключевых моментов
```

## Документация

- Swagger UI: `http://localhost:6868/api-docs/` (после запуска)
- Схема БД: раздел [Схема базы данных](#схема-базы-данных)
- Смежные ресурсы: [Документация Sequelize](https://sequelize.org/docs/v6/core-concepts/assocs/), [OpenAPI Specification](https://swagger.io/specification/)

## Вклад

1. Форкните репозиторий.
2. Создайте ветку: `git checkout -b feature/my-feature`.
3. Внесите изменения и закоммитьте: `git commit -am "my feature added"`.
4. Отправьте изменения: `git push origin feature/my-feature`.
5. Откройте Pull Request с описанием изменений.

## Лицензия

Проект распространяется под лицензией MIT.

## Контакты

Автор: Сейдаметов Азиз — [GitHub: azizsejdametov-collab](https://github.com/azizsejdametov-collab)

## Благодарности

- Фреймворк [Sequelize](https://sequelize.org/) и [Express](https://expressjs.com/)
- [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc) и [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express)
- Материалы лабораторных работ 8–14


---

## Скриншоты

![Swagger UI](screenshots/swagger-ui.jpeg)

![Таблицы и внешние ключи БД](screenshots/db-tables.png)

![Схема таблицы subjects](screenshots/db-schema-subjects.png)

![Проверка API в Postman](screenshots/postman-subjects-tutors.png)
