const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  operatorsAliases: false,
  define: {
    underscored: true
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require("./user.model.js")(sequelize, Sequelize);
db.Subject = require("./subject.model.js")(sequelize, Sequelize);
db.TutorProfile = require("./tutorprofile.model.js")(sequelize, Sequelize);
db.TutorSubject = require("./tutorsubject.model.js")(sequelize, Sequelize);
db.Schedule = require("./schedule.model.js")(sequelize, Sequelize);
db.Lesson = require("./lesson.model.js")(sequelize, Sequelize);
db.Payment = require("./payment.model.js")(sequelize, Sequelize);
db.Review = require("./review.model.js")(sequelize, Sequelize);

require("./references.model.js")(db);

module.exports = db;
