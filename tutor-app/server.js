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
      version: "1.0.0",
      description: "API сервиса онлайн-репетиторства: предметы, репетиторы, прайс-листы и заказы"
    },
    servers: [{ url: "/" }],
    components: {
      schemas: {
        SubjectInput: {
          type: "object",
          required: ["name"],
          properties: {
            name: { type: "string", example: "Математика" },
            parent_id: { type: "integer", nullable: true, example: 1 }
          }
        },
        TutorInput: {
          type: "object",
          required: ["name"],
          properties: {
            name: { type: "string", example: "Иванов Иван Иванович" },
            description: { type: "string", example: "Подготовка к ЕГЭ" },
            subject_id: { type: "integer", example: 2 }
          }
        },
        PriceListInput: {
          type: "object",
          required: ["name"],
          properties: {
            name: { type: "string", example: "Прайс-лист 2026" },
            start_date: { type: "string", format: "date-time", example: "2026-01-01T00:00:00.000Z" },
            end_date: { type: "string", format: "date-time", example: "2026-12-31T23:59:59.000Z" }
          }
        },
        PriceListItemInput: {
          type: "object",
          required: ["pricelist_id", "tutor_id", "price"],
          properties: {
            pricelist_id: { type: "integer", example: 1 },
            tutor_id: { type: "integer", example: 1 },
            price: { type: "number", example: 1500 }
          }
        },
        OrderInput: {
          type: "object",
          required: ["student_name"],
          properties: {
            student_name: { type: "string", example: "Петров Пётр" },
            order_date: { type: "string", format: "date-time", example: "2026-02-01T10:00:00.000Z" },
            status: { type: "string", example: "active" }
          }
        },
        OrderItemInput: {
          type: "object",
          required: ["order_id", "tutor_id", "lesson_count", "price"],
          properties: {
            order_id: { type: "integer", example: 1 },
            tutor_id: { type: "integer", example: 1 },
            lesson_count: { type: "integer", example: 8 },
            price: { type: "number", example: 1500 }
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

const subjectRoutes = require("./app/routes/subject.routes.js");
const tutorRoutes = require("./app/routes/tutor.routes.js");
const pricelistRoutes = require("./app/routes/pricelist.routes.js");
const pricelistitemRoutes = require("./app/routes/pricelistitem.routes.js");
const orderRoutes = require("./app/routes/order.routes.js");
const orderitemRoutes = require("./app/routes/orderitem.routes.js");

app.use("/api/subjects", subjectRoutes);
app.use("/api/tutors", tutorRoutes);
app.use("/api/pricelists", pricelistRoutes);
app.use("/api/pricelistitems", pricelistitemRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/orderitems", orderitemRoutes);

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
