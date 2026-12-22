require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

const corsOptions = {
  origin: "*"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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
