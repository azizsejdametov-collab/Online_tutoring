const db = require("../models");
const Review = db.Review;
const Lesson = db.Lesson;
const User = db.User;
const TutorProfile = db.TutorProfile;

exports.create = (req, res) => {
  Review.create({
    lesson_id: req.body.lesson_id,
    student_id: req.body.student_id,
    tutor_id: req.body.tutor_id,
    rating: req.body.rating,
    comment: req.body.comment
  })
    .then((review) => res.status(201).json(review))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  Review.findAll({
    include: [
      { model: Lesson, attributes: ["id", "student_id", "tutor_id", "subject_id", "status"] },
      { model: User, as: "student", attributes: ["id", "full_name"] },
      { model: TutorProfile, attributes: ["id", "user_id", "hourly_rate"] }
    ]
  })
    .then((reviews) => res.json(reviews))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  Review.findByPk(req.params.id, {
    include: [
      { model: Lesson, attributes: ["id", "student_id", "tutor_id", "subject_id", "status"] },
      { model: User, as: "student", attributes: ["id", "full_name"] },
      { model: TutorProfile, attributes: ["id", "user_id", "hourly_rate"] }
    ]
  })
    .then((review) => {
      if (review) return res.json(review);
      return res.status(404).json({ message: "Review not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  Review.findByPk(req.params.id)
    .then((review) => {
      if (!review) return res.status(404).json({ message: "Review not found." });

      review.set({
        lesson_id: req.body.lesson_id !== undefined ? req.body.lesson_id : review.lesson_id,
        student_id: req.body.student_id !== undefined ? req.body.student_id : review.student_id,
        tutor_id: req.body.tutor_id !== undefined ? req.body.tutor_id : review.tutor_id,
        rating: req.body.rating !== undefined ? req.body.rating : review.rating,
        comment: req.body.comment !== undefined ? req.body.comment : review.comment
      });

      return review.save().then(() => res.json(review));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  Review.findByPk(req.params.id)
    .then((review) => {
      if (!review) return res.status(404).json({ message: "Review not found." });
      return review.destroy().then(() => res.json({ message: "Review deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  Review.destroy({ where: {} })
    .then(() => res.json({ message: "All reviews deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.getTutorRating = (req, res) => {
  const { QueryTypes } = db.Sequelize;
  db.sequelize
    .query(
      "SELECT AVG(rating)::numeric(3,2) AS average_rating, COUNT(*)::int AS reviews_count " +
        "FROM reviews WHERE tutor_id = :tutorId",
      { replacements: { tutorId: req.params.tutorId }, type: QueryTypes.SELECT }
    )
    .then((result) => res.json(result[0]))
    .catch((err) => res.status(500).json({ message: err.message }));
};
