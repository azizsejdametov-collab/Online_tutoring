module.exports = (sequelize, Sequelize) => {
  const Review = sequelize.define("review", {
    lesson_id: {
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
    rating: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    comment: {
      type: Sequelize.TEXT
    },
    created_at: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.NOW
    }
  }, {
    createdAt: false,
    updatedAt: false
  });

  return Review;
};
