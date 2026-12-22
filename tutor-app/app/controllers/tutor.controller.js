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
