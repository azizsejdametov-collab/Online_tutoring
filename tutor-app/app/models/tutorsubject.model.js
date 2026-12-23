module.exports = (sequelize, Sequelize) => {
  const TutorSubject = sequelize.define("tutorsubject", {
    tutor_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    subject_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  });

  return TutorSubject;
};
