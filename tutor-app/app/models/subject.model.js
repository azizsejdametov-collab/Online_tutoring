module.exports = (sequelize, Sequelize) => {
  const Subject = sequelize.define("subject", {
    name: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    description: {
      type: Sequelize.STRING(256)
    }
  });

  return Subject;
};
