# Online Tutoring — сервис онлайн-репетиторства

Учебный проект, демонстрирующий взаимодействие веб-приложения на **Node.js (Express)** с базой данных **PostgreSQL** через ORM **Sequelize**. Проект посвящён теме «Онлайн-репетиторство» и содержит базу данных из 8 таблиц (пользователи, предметы, профили репетиторов, предметы репетиторов, слоты расписания, занятия, оплаты, отзывы), REST API для всех сущностей, документацию Swagger и готовую Docker-среду.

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

**Online Tutoring** — учебный сервис для подбора репетиторов и бронирования занятий.

Что умеет проект:

- хранит пользователей (ученики и репетиторы) с ролями, контактами и датой регистрации;
- хранит профили репетиторов: описание, стаж, ставку в час, признак подтверждения;
- связывает репетиторов с предметами (многие-ко-многим через таблицу `tutorsubjects`);
- ведёт расписание репетитора: слоты с временем начала и окончания и признаком занятости;
- записывает учеников на занятия (занятие ссылается на слот, ученика, репетитора и предмет);
- фиксирует оплаты занятий и отзывы учеников с оценкой и комментарием;
- предоставляет REST API (CRUD) для всех сущностей;
- выполняет raw-запросы к БД с параметризацией;
- документирует API через Swagger UI;
- разворачивается одной командой Docker Compose (PostgreSQL + Node.js).

Автор: **Сейдаметов Азиз**.

## Схема базы данных

```mermaid
erDiagram
    USERS ||--o| TUTORPROFILES : "user_id"
    TUTORPROFILES ||--o{ TUTORSUBJECTS : "tutor_id"
    SUBJECTS ||--o{ TUTORSUBJECTS : "subject_id"
    TUTORPROFILES ||--o{ SCHEDULES : "tutor_id"
    SUBJECTS ||--o{ SCHEDULES : "subject_id"
    SCHEDULES ||--o| LESSONS : "slot_id"
    USERS ||--o{ LESSONS : "student_id"
    TUTORPROFILES ||--o{ LESSONS : "tutor_id"
    SUBJECTS ||--o{ LESSONS : "subject_id"
    LESSONS ||--o| PAYMENTS : "lesson_id"
    USERS ||--o{ PAYMENTS : "student_id"
    LESSONS ||--o| REVIEWS : "lesson_id"
    USERS ||--o{ REVIEWS : "student_id"
    TUTORPROFILES ||--o{ REVIEWS : "tutor_id"

    USERS {
        int id PK
        string full_name
        string email
        string phone
        string role
        timestamp registered_at
    }
    SUBJECTS {
        int id PK
        string name
        string description
    }
    TUTORPROFILES {
        int id PK
        int user_id FK
        text about
        int experience_years
        decimal hourly_rate
        boolean is_verified
    }
    TUTORSUBJECTS {
        int id PK
        int tutor_id FK
        int subject_id FK
    }
    SCHEDULES {
        int id PK
        int tutor_id FK
        int subject_id FK
        timestamp start_time
        timestamp end_time
        boolean is_booked
    }
    LESSONS {
        int id PK
        int slot_id FK
        int student_id FK
        int tutor_id FK
        int subject_id FK
        string status
        string conference_link
    }
    PAYMENTS {
        int id PK
        int lesson_id FK
        int student_id FK
        decimal amount
        timestamp paid_at
        string status
    }
    REVIEWS {
        int id PK
        int lesson_id FK
        int student_id FK
        int tutor_id FK
        int rating
        text comment
        timestamp created_at
    }
```

Сущности и связи:

| Таблица | Назначение | Внешние ключи |
|---|---|---|
| `users` | Пользователи (ученики и репетиторы) | — |
| `subjects` | Предметы | — |
| `tutorprofiles` | Профили репетиторов | `user_id` → `users.id` |
| `tutorsubjects` | Предметы репетитора (многие-ко-многим) | `tutor_id` → `tutorprofiles.id`, `subject_id` → `subjects.id` |
| `schedules` | Слоты расписания репетитора | `tutor_id` → `tutorprofiles.id`, `subject_id` → `subjects.id` |
| `lessons` | Занятия (запись ученика на слот) | `slot_id` → `schedules.id`, `student_id` → `users.id`, `tutor_id` → `tutorprofiles.id`, `subject_id` → `subjects.id` |
| `payments` | Оплаты занятий | `lesson_id` → `lessons.id`, `student_id` → `users.id` |
| `reviews` | Отзывы учеников о репетиторах | `lesson_id` → `lessons.id`, `student_id` → `users.id`, `tutor_id` → `tutorprofiles.id` |

Связи описаны в `tutor-app/app/models/references.model.js`:

```js
User.hasOne(TutorProfile, { foreignKey: "user_id", onDelete: "CASCADE" });
TutorProfile.belongsTo(User, { foreignKey: "user_id" });

TutorProfile.hasMany(TutorSubject, { foreignKey: "tutor_id", onDelete: "CASCADE" });
TutorSubject.belongsTo(TutorProfile, { foreignKey: "tutor_id" });
Subject.hasMany(TutorSubject, { foreignKey: "subject_id", onDelete: "CASCADE" });
TutorSubject.belongsTo(Subject, { foreignKey: "subject_id" });

TutorProfile.hasMany(Schedule, { foreignKey: "tutor_id", onDelete: "CASCADE" });
Schedule.belongsTo(TutorProfile, { foreignKey: "tutor_id" });
Subject.hasMany(Schedule, { foreignKey: "subject_id" });
Schedule.belongsTo(Subject, { foreignKey: "subject_id" });

Schedule.hasOne(Lesson, { foreignKey: "slot_id", onDelete: "CASCADE" });
Lesson.belongsTo(Schedule, { foreignKey: "slot_id" });
User.hasMany(Lesson, { as: "studentLessons", foreignKey: "student_id" });
Lesson.belongsTo(User, { as: "student", foreignKey: "student_id" });
TutorProfile.hasMany(Lesson, { foreignKey: "tutor_id" });
Lesson.belongsTo(TutorProfile, { foreignKey: "tutor_id" });
Subject.hasMany(Lesson, { foreignKey: "subject_id" });
Lesson.belongsTo(Subject, { foreignKey: "subject_id" });

Lesson.hasOne(Payment, { foreignKey: "lesson_id", onDelete: "CASCADE" });
Payment.belongsTo(Lesson, { foreignKey: "lesson_id" });
User.hasMany(Payment, { foreignKey: "student_id" });
Payment.belongsTo(User, { foreignKey: "student_id" });

Lesson.hasOne(Review, { foreignKey: "lesson_id", onDelete: "CASCADE" });
Review.belongsTo(Lesson, { foreignKey: "lesson_id" });
User.hasMany(Review, { as: "studentReviews", foreignKey: "student_id" });
Review.belongsTo(User, { as: "student", foreignKey: "student_id" });
TutorProfile.hasMany(Review, { foreignKey: "tutor_id" });
Review.belongsTo(TutorProfile, { foreignKey: "tutor_id" });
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

Если база данных была создана под старую версию схемы, пересоздайте её:

```bash
docker compose down -v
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
| Пользователи | `/api/users` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id` |
| Предметы | `/api/subjects` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id` |
| Профили репетиторов | `/api/tutorprofiles` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id` |
| Предметы репетиторов | `/api/tutorsubjects` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id` |
| Слоты расписания | `/api/schedules` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id`, `GET /tutor/:tutorId/free` |
| Занятия | `/api/lessons` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id`, `GET /student/:studentId` |
| Оплаты | `/api/payments` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id`, `GET /student/:studentId/summary` |
| Отзывы | `/api/reviews` | `GET`, `POST`, `DELETE`, `GET/:id`, `PUT/:id`, `DELETE/:id`, `GET /tutor/:tutorId/rating` |

Пример создания предмета:

```bash
curl -X POST http://localhost:6868/api/subjects \
  -H "Content-Type: application/json" \
  -d '{"name":"Математика","description":"Школьная программа"}'
```

Пример создания пользователя:

```bash
curl -X POST http://localhost:6868/api/users \
  -H "Content-Type: application/json" \
  -d '{"full_name":"Иванов Иван","email":"ivanov@example.com","phone":"+7 900 000-00-00","role":"student"}'
```

Пример raw-запроса — свободные слоты репетитора:

```bash
curl http://localhost:6868/api/schedules/tutor/1/free
```

Пример raw-запроса — средняя оценка репетитора:

```bash
curl http://localhost:6868/api/reviews/tutor/1/rating
# {"average_rating":"4.80","reviews_count":5}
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
│       │   ├── user.model.js
│       │   ├── subject.model.js
│       │   ├── tutorprofile.model.js
│       │   ├── tutorsubject.model.js
│       │   ├── schedule.model.js
│       │   ├── lesson.model.js
│       │   ├── payment.model.js
│       │   ├── review.model.js
│       │   └── references.model.js  # связи между сущностями
│       ├── controllers/        # CRUD + raw-запросы
│       └── routes/             # маршруты + JSDoc-описания Swagger
├── docs/                       # дополнительные материалы
└── screenshots/                # скриншоты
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
