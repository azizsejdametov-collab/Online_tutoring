require("dotenv").config();

const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();

const corsOptions = {
  origin: "*"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Online Tutoring API",
      version: "2.0.0",
      description: "API сервиса онлайн-репетиторства: пользователи, предметы, профили репетиторов, расписание, занятия, оплаты и отзывы"
    },
    servers: [{ url: "/" }],
    components: {
      schemas: {
        UserInput: {
          type: "object",
          required: ["full_name", "email", "phone", "role"],
          properties: {
            full_name: { type: "string", example: "Иванов Иван Иванович" },
            email: { type: "string", example: "ivanov@example.com" },
            phone: { type: "string", example: "+7 900 000-00-00" },
            role: { type: "string", example: "student" },
            registered_at: { type: "string", format: "date-time" }
          }
        },
        SubjectInput: {
          type: "object",
          required: ["name"],
          properties: {
            name: { type: "string", example: "Математика" },
            description: { type: "string", example: "Школьная программа и подготовка к ЕГЭ" }
          }
        },
        TutorProfileInput: {
          type: "object",
          required: ["user_id", "hourly_rate"],
          properties: {
            user_id: { type: "integer", example: 2 },
            about: { type: "string", example: "Подготовка к ЕГЭ, 10 лет опыта" },
            experience_years: { type: "integer", example: 10 },
            hourly_rate: { type: "number", example: 1800 },
            is_verified: { type: "boolean", example: true }
          }
        },
        TutorSubjectInput: {
          type: "object",
          required: ["tutor_id", "subject_id"],
          properties: {
            tutor_id: { type: "integer", example: 1 },
            subject_id: { type: "integer", example: 1 }
          }
        },
        ScheduleInput: {
          type: "object",
          required: ["tutor_id", "subject_id", "start_time", "end_time"],
          properties: {
            tutor_id: { type: "integer", example: 1 },
            subject_id: { type: "integer", example: 1 },
            start_time: { type: "string", format: "date-time", example: "2026-12-25T10:00:00.000Z" },
            end_time: { type: "string", format: "date-time", example: "2026-12-25T11:00:00.000Z" },
            is_booked: { type: "boolean", example: false }
          }
        },
        LessonInput: {
          type: "object",
          required: ["slot_id", "student_id", "tutor_id", "subject_id"],
          properties: {
            slot_id: { type: "integer", example: 1 },
            student_id: { type: "integer", example: 1 },
            tutor_id: { type: "integer", example: 1 },
            subject_id: { type: "integer", example: 1 },
            status: { type: "string", example: "scheduled" },
            conference_link: { type: "string", example: "https://meet.example.com/lesson-1" }
          }
        },
        PaymentInput: {
          type: "object",
          required: ["lesson_id", "student_id", "amount"],
          properties: {
            lesson_id: { type: "integer", example: 1 },
            student_id: { type: "integer", example: 1 },
            amount: { type: "number", example: 1800 },
            paid_at: { type: "string", format: "date-time" },
            status: { type: "string", example: "pending" }
          }
        },
        ReviewInput: {
          type: "object",
          required: ["lesson_id", "student_id", "tutor_id", "rating"],
          properties: {
            lesson_id: { type: "integer", example: 1 },
            student_id: { type: "integer", example: 1 },
            tutor_id: { type: "integer", example: 1 },
            rating: { type: "integer", example: 5 },
            comment: { type: "string", example: "Отличное объяснение материала" }
          }
        }
      }
    }
  },
  apis: ["./app/routes/*.js"]
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Online Tutoring application." });
});

const userRoutes = require("./app/routes/user.routes.js");
const subjectRoutes = require("./app/routes/subject.routes.js");
const tutorprofileRoutes = require("./app/routes/tutorprofile.routes.js");
const tutorsubjectRoutes = require("./app/routes/tutorsubject.routes.js");
const scheduleRoutes = require("./app/routes/schedule.routes.js");
const lessonRoutes = require("./app/routes/lesson.routes.js");
const paymentRoutes = require("./app/routes/payment.routes.js");
const reviewRoutes = require("./app/routes/review.routes.js");

app.use("/api/users", userRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/tutorprofiles", tutorprofileRoutes);
app.use("/api/tutorsubjects", tutorsubjectRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/reviews", reviewRoutes);

const db = require("./app/models");
db.sequelize
  .sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
