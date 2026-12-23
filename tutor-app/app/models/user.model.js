module.exports = (sequelize, Sequelize) => {
  const User = sequelize.define("user", {
    full_name: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    email: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    phone: {
      type: Sequelize.STRING(20),
      allowNull: false
    },
    role: {
      type: Sequelize.STRING(20),
      allowNull: false
    },
    registered_at: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.NOW
    }
  });

  return User;
};
