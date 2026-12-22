const db = require("../models");
const Subject = db.Subject;

exports.create = (req, res) => {
  Subject.create({
    name: req.body.name,
    parent_id: req.body.parent_id !== undefined ? req.body.parent_id : null
  })
    .then((subject) => res.status(201).json(subject))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  Subject.findAll({
    attributes: ["id", "name", "parent_id", "createdAt", "updatedAt"],
    include: [{ model: Subject, as: "children", attributes: ["id", "name", "parent_id"] }]
  })
    .then((subjects) => res.json(subjects))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  Subject.findByPk(req.params.id, {
    include: [{ model: Subject, as: "children", attributes: ["id", "name", "parent_id"] }]
  })
    .then((subject) => {
      if (subject) return res.json(subject);
      return res.status(404).json({ message: "Subject not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  Subject.findByPk(req.params.id)
    .then((subject) => {
      if (!subject) return res.status(404).json({ message: "Subject not found." });

      subject.set({
        name: req.body.name !== undefined ? req.body.name : subject.name,
        parent_id: req.body.parent_id !== undefined ? req.body.parent_id : subject.parent_id
      });

      return subject.save().then(() => res.json(subject));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  Subject.findByPk(req.params.id)
    .then((subject) => {
      if (!subject) return res.status(404).json({ message: "Subject not found." });
      return subject.destroy().then(() => res.json({ message: "Subject deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  Subject.destroy({ where: {}, cascade: true })
    .then(() => res.json({ message: "All subjects deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.getTutors = (req, res) => {
  const { QueryTypes } = db.Sequelize;
  db.sequelize
    .query("SELECT * FROM tutors WHERE subject_id = :subjectId", {
      replacements: { subjectId: req.params.id },
      type: QueryTypes.SELECT
    })
    .then((tutors) => res.json(tutors))
    .catch((err) => res.status(500).json({ message: err.message }));
};
