const db = require("../models");
const Tutor = db.Tutor;
const Subject = db.Subject;

exports.create = (req, res) => {
  Tutor.create({
    name: req.body.name,
    description: req.body.description,
    subject_id: req.body.subject_id
  })
    .then((tutor) => res.status(201).json(tutor))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  Tutor.findAll({ include: [{ model: Subject, attributes: ["id", "name"] }] })
    .then((tutors) => res.json(tutors))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  Tutor.findByPk(req.params.id, { include: [{ model: Subject, attributes: ["id", "name"] }] })
    .then((tutor) => {
      if (tutor) return res.json(tutor);
      return res.status(404).json({ message: "Tutor not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  Tutor.findByPk(req.params.id)
    .then((tutor) => {
      if (!tutor) return res.status(404).json({ message: "Tutor not found." });

      tutor.set({
        name: req.body.name !== undefined ? req.body.name : tutor.name,
        description: req.body.description !== undefined ? req.body.description : tutor.description,
        subject_id: req.body.subject_id !== undefined ? req.body.subject_id : tutor.subject_id
      });

      return tutor.save().then(() => res.json(tutor));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  Tutor.findByPk(req.params.id)
    .then((tutor) => {
      if (!tutor) return res.status(404).json({ message: "Tutor not found." });
      return tutor.destroy().then(() => res.json({ message: "Tutor deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  Tutor.destroy({ where: {} })
    .then(() => res.json({ message: "All tutors deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.getSubjectName = (req, res) => {
  const { QueryTypes } = db.Sequelize;
  db.sequelize
    .query(
      "SELECT s.name FROM subjects s LEFT JOIN tutors t ON s.id = t.subject_id WHERE t.id = :id",
      { replacements: { id: req.params.id }, type: QueryTypes.SELECT }
    )
    .then((result) => {
      if (!result.length) return res.status(404).json({ message: "Tutor not found." });
      return res.json(result[0]);
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.getSubject = (req, res) => {
  const { QueryTypes } = db.Sequelize;
  db.sequelize
    .query(
      "SELECT s.* FROM subjects s LEFT JOIN tutors t ON s.id = t.subject_id WHERE t.id = :id",
      {
        replacements: { id: req.params.id },
        type: QueryTypes.SELECT,
        model: Subject,
        mapToModel: true
      }
    )
    .then((result) => {
      if (!result.length) return res.status(404).json({ message: "Tutor not found." });
      return res.json(result[0]);
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.getOrders = (req, res) => {
  const { QueryTypes } = db.Sequelize;
  db.sequelize
    .query(
      "SELECT o.id, o.student_name, o.order_date, o.status, oi.lesson_count, oi.price " +
        "FROM orders o JOIN orderitems oi ON o.id = oi.order_id " +
        "WHERE oi.tutor_id = :id ORDER BY o.order_date DESC",
      { replacements: { id: req.params.id }, type: QueryTypes.SELECT }
    )
    .then((orders) => res.json(orders))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.getStatistics = (req, res) => {
  const { QueryTypes } = db.Sequelize;
  db.sequelize
    .query(
      "SELECT COUNT(DISTINCT oi.order_id) AS orders_count, " +
        "COALESCE(SUM(oi.lesson_count), 0) AS lessons_total, " +
        "COALESCE(SUM(oi.lesson_count * oi.price), 0) AS revenue " +
        "FROM orderitems oi WHERE oi.tutor_id = :id",
      { replacements: { id: req.params.id }, type: QueryTypes.SELECT }
    )
    .then((stats) => res.json(stats[0]))
    .catch((err) => res.status(500).json({ message: err.message }));
};
