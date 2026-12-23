module.exports = (sequelize, Sequelize) => {
  const Schedule = sequelize.define("schedule", {
    tutor_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    subject_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    start_time: {
      type: Sequelize.DATE,
      allowNull: false
    },
    end_time: {
      type: Sequelize.DATE,
      allowNull: false
    },
    is_booked: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false
    }
  });

  return Schedule;
};
