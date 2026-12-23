module.exports = (sequelize, Sequelize) => {
  const Payment = sequelize.define("payment", {
    lesson_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    student_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    amount: {
      type: Sequelize.DECIMAL(18, 2),
      allowNull: false
    },
    paid_at: {
      type: Sequelize.DATE
    },
    status: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: "pending"
    }
  });

  return Payment;
};
