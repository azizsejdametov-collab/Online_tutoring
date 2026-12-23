module.exports = (db) => {
  const { User, Subject, TutorProfile, TutorSubject, Schedule, Lesson, Payment, Review } = db;

  // Профиль репетитора: один-к-одному с пользователем (роль tutor)
  User.hasOne(TutorProfile, { foreignKey: "user_id", onDelete: "CASCADE" });
  TutorProfile.belongsTo(User, { foreignKey: "user_id" });

  // Предметы репетитора (связь многие-ко-многим через tutorsubjects)
  TutorProfile.hasMany(TutorSubject, { foreignKey: "tutor_id", onDelete: "CASCADE" });
  TutorSubject.belongsTo(TutorProfile, { foreignKey: "tutor_id" });
  Subject.hasMany(TutorSubject, { foreignKey: "subject_id", onDelete: "CASCADE" });
  TutorSubject.belongsTo(Subject, { foreignKey: "subject_id" });

  // Слоты расписания: репетитор и предмет
  TutorProfile.hasMany(Schedule, { foreignKey: "tutor_id", onDelete: "CASCADE" });
  Schedule.belongsTo(TutorProfile, { foreignKey: "tutor_id" });
  Subject.hasMany(Schedule, { foreignKey: "subject_id" });
  Schedule.belongsTo(Subject, { foreignKey: "subject_id" });

  // Занятие: слот, ученик, репетитор, предмет
  Schedule.hasOne(Lesson, { foreignKey: "slot_id", onDelete: "CASCADE" });
  Lesson.belongsTo(Schedule, { foreignKey: "slot_id" });
  User.hasMany(Lesson, { as: "studentLessons", foreignKey: "student_id" });
  Lesson.belongsTo(User, { as: "student", foreignKey: "student_id" });
  TutorProfile.hasMany(Lesson, { foreignKey: "tutor_id" });
  Lesson.belongsTo(TutorProfile, { foreignKey: "tutor_id" });
  Subject.hasMany(Lesson, { foreignKey: "subject_id" });
  Lesson.belongsTo(Subject, { foreignKey: "subject_id" });

  // Оплата: занятие и ученик
  Lesson.hasOne(Payment, { foreignKey: "lesson_id", onDelete: "CASCADE" });
  Payment.belongsTo(Lesson, { foreignKey: "lesson_id" });
  User.hasMany(Payment, { foreignKey: "student_id" });
  Payment.belongsTo(User, { foreignKey: "student_id" });

  // Отзыв: занятие, ученик, репетитор
  Lesson.hasOne(Review, { foreignKey: "lesson_id", onDelete: "CASCADE" });
  Review.belongsTo(Lesson, { foreignKey: "lesson_id" });
  User.hasMany(Review, { as: "studentReviews", foreignKey: "student_id" });
  Review.belongsTo(User, { as: "student", foreignKey: "student_id" });
  TutorProfile.hasMany(Review, { foreignKey: "tutor_id" });
  Review.belongsTo(TutorProfile, { foreignKey: "tutor_id" });
};
