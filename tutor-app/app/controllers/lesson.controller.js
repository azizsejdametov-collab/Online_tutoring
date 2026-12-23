const db = require("../models");
const Lesson = db.Lesson;
const Schedule = db.Schedule;
const User = db.User;
const TutorProfile = db.TutorProfile;
const Subject = db.Subject;
const Payment = db.Payment;
const Review = db.Review;

exports.create = (req, res) => {
  Lesson.create({
    slot_id: req.body.slot_id,
    student_id: req.body.student_id,
    tutor_id: req.body.tutor_id,
    subject_id: req.body.subject_id,
    status: req.body.status || "scheduled",
    conference_link: req.body.conference_link
  })
    .then((lesson) => res.status(201).json(lesson))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  Lesson.findAll({
    include: [
      { model: Schedule, attributes: ["id", "tutor_id", "subject_id", "start_time", "end_time", "is_booked"] },
      { model: User, as: "student", attributes: ["id", "full_name", "email", "phone"] },
      { model: TutorProfile, attributes: ["id", "user_id", "hourly_rate"] },
      { model: Subject, attributes: ["id", "name"] },
      { model: Payment, attributes: ["id", "amount", "status", "paid_at"] },
      { model: Review, attributes: ["id", "rating", "comment"] }
    ]
  })
    .then((lessons) => res.json(lessons))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  Lesson.findByPk(req.params.id, {
    include: [
      { model: Schedule, attributes: ["id", "tutor_id", "subject_id", "start_time", "end_time", "is_booked"] },
      { model: User, as: "student", attributes: ["id", "full_name", "email", "phone"] },
      { model: TutorProfile, attributes: ["id", "user_id", "hourly_rate"] },
      { model: Subject, attributes: ["id", "name"] },
      { model: Payment, attributes: ["id", "amount", "status", "paid_at"] },
      { model: Review, attributes: ["id", "rating", "comment"] }
    ]
  })
    .then((lesson) => {
      if (lesson) return res.json(lesson);
      return res.status(404).json({ message: "Lesson not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  Lesson.findByPk(req.params.id)
    .then((lesson) => {
      if (!lesson) return res.status(404).json({ message: "Lesson not found." });

      lesson.set({
        slot_id: req.body.slot_id !== undefined ? req.body.slot_id : lesson.slot_id,
        student_id: req.body.student_id !== undefined ? req.body.student_id : lesson.student_id,
        tutor_id: req.body.tutor_id !== undefined ? req.body.tutor_id : lesson.tutor_id,
        subject_id: req.body.subject_id !== undefined ? req.body.subject_id : lesson.subject_id,
        status: req.body.status !== undefined ? req.body.status : lesson.status,
        conference_link: req.body.conference_link !== undefined ? req.body.conference_link : lesson.conference_link
      });

      return lesson.save().then(() => res.json(lesson));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  Lesson.findByPk(req.params.id)
    .then((lesson) => {
      if (!lesson) return res.status(404).json({ message: "Lesson not found." });
      return lesson.destroy().then(() => res.json({ message: "Lesson deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  Lesson.destroy({ where: {} })
    .then(() => res.json({ message: "All lessons deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.getByStudent = (req, res) => {
  const { QueryTypes } = db.Sequelize;
  db.sequelize
    .query(
      "SELECT l.*, s.name AS subject_name, u.full_name AS tutor_name " +
        "FROM lessons l JOIN subjects s ON l.subject_id = s.id " +
        "JOIN tutorprofiles tp ON l.tutor_id = tp.id " +
        "JOIN users u ON tp.user_id = u.id " +
        "WHERE l.student_id = :studentId ORDER BY l.created_at DESC",
      { replacements: { studentId: req.params.studentId }, type: QueryTypes.SELECT }
    )
    .then((lessons) => res.json(lessons))
    .catch((err) => res.status(500).json({ message: err.message }));
};
