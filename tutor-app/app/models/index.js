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

db.Subject = require("./subject.model.js")(sequelize, Sequelize);
db.Tutor = require("./tutor.model.js")(sequelize, Sequelize);
db.PriceList = require("./pricelist.model.js")(sequelize, Sequelize);
db.PriceListItem = require("./pricelistitem.model.js")(sequelize, Sequelize);
db.Order = require("./order.model.js")(sequelize, Sequelize);
db.OrderItem = require("./orderitem.model.js")(sequelize, Sequelize);

require("./references.model.js")(db);

module.exports = db;
