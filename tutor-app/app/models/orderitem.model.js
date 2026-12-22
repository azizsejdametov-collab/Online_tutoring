module.exports = (sequelize, Sequelize) => {
  const OrderItem = sequelize.define("orderitem", {
    order_id: {
      type: Sequelize.INTEGER
    },
    tutor_id: {
      type: Sequelize.INTEGER
    },
    lesson_count: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    price: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    }
  });

  return OrderItem;
};
