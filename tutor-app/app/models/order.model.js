module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define("order", {
    student_name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    order_date: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.NOW
    },
    status: {
      type: Sequelize.STRING,
      defaultValue: "active"
    }
  });

  return Order;
};
