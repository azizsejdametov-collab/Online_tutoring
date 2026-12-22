module.exports = (sequelize, Sequelize) => {
  const Tutor = sequelize.define("tutor", {
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    description: {
      type: Sequelize.STRING
    },
    subject_id: {
      type: Sequelize.INTEGER
    }
  });

  return Tutor;
};
