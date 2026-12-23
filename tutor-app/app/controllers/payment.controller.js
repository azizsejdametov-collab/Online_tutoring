const db = require("../models");
const Payment = db.Payment;
const Lesson = db.Lesson;
const User = db.User;

exports.create = (req, res) => {
  Payment.create({
    lesson_id: req.body.lesson_id,
    student_id: req.body.student_id,
    amount: req.body.amount,
    paid_at: req.body.paid_at,
    status: req.body.status || "pending"
  })
    .then((payment) => res.status(201).json(payment))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  Payment.findAll({
    include: [
      { model: Lesson, attributes: ["id", "slot_id", "student_id", "tutor_id", "subject_id", "status"] },
      { model: User, attributes: ["id", "full_name", "email"] }
    ]
  })
    .then((payments) => res.json(payments))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  Payment.findByPk(req.params.id, {
    include: [
      { model: Lesson, attributes: ["id", "slot_id", "student_id", "tutor_id", "subject_id", "status"] },
      { model: User, attributes: ["id", "full_name", "email"] }
    ]
  })
    .then((payment) => {
      if (payment) return res.json(payment);
      return res.status(404).json({ message: "Payment not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  Payment.findByPk(req.params.id)
    .then((payment) => {
      if (!payment) return res.status(404).json({ message: "Payment not found." });

      payment.set({
        lesson_id: req.body.lesson_id !== undefined ? req.body.lesson_id : payment.lesson_id,
        student_id: req.body.student_id !== undefined ? req.body.student_id : payment.student_id,
        amount: req.body.amount !== undefined ? req.body.amount : payment.amount,
        paid_at: req.body.paid_at !== undefined ? req.body.paid_at : payment.paid_at,
        status: req.body.status !== undefined ? req.body.status : payment.status
      });

      return payment.save().then(() => res.json(payment));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  Payment.findByPk(req.params.id)
    .then((payment) => {
      if (!payment) return res.status(404).json({ message: "Payment not found." });
      return payment.destroy().then(() => res.json({ message: "Payment deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  Payment.destroy({ where: {} })
    .then(() => res.json({ message: "All payments deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.getSummary = (req, res) => {
  const { QueryTypes } = db.Sequelize;
  db.sequelize
    .query(
      "SELECT COUNT(*)::int AS payments_count, COALESCE(SUM(amount), 0) AS total_amount, " +
        "COUNT(CASE WHEN status = 'paid' THEN 1 END)::int AS paid_count " +
        "FROM payments WHERE student_id = :studentId",
      { replacements: { studentId: req.params.studentId }, type: QueryTypes.SELECT }
    )
    .then((stats) => res.json(stats[0]))
    .catch((err) => res.status(500).json({ message: err.message }));
};
