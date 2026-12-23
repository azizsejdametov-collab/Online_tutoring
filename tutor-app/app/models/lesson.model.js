module.exports = (sequelize, Sequelize) => {
  const Lesson = sequelize.define("lesson", {
    slot_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    student_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    tutor_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    subject_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    status: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: "scheduled"
    },
    conference_link: {
      type: Sequelize.STRING(256)
    }
  });

  return Lesson;
};
