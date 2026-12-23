module.exports = (sequelize, Sequelize) => {
  const TutorProfile = sequelize.define("tutorprofile", {
    user_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      unique: true
    },
    about: {
      type: Sequelize.TEXT
    },
    experience_years: {
      type: Sequelize.INTEGER
    },
    hourly_rate: {
      type: Sequelize.DECIMAL(18, 2),
      allowNull: false
    },
    is_verified: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false
    }
  });

  return TutorProfile;
};
