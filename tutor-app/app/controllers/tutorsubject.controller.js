const db = require("../models");
const TutorSubject = db.TutorSubject;
const TutorProfile = db.TutorProfile;
const Subject = db.Subject;

exports.create = (req, res) => {
  TutorSubject.create({
    tutor_id: req.body.tutor_id,
    subject_id: req.body.subject_id
  })
    .then((item) => res.status(201).json(item))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  TutorSubject.findAll({
    include: [
      { model: TutorProfile, attributes: ["id", "user_id", "hourly_rate"] },
      { model: Subject, attributes: ["id", "name"] }
    ]
  })
    .then((items) => res.json(items))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  TutorSubject.findByPk(req.params.id, {
    include: [
      { model: TutorProfile, attributes: ["id", "user_id", "hourly_rate"] },
      { model: Subject, attributes: ["id", "name"] }
    ]
  })
    .then((item) => {
      if (item) return res.json(item);
      return res.status(404).json({ message: "TutorSubject not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  TutorSubject.findByPk(req.params.id)
    .then((item) => {
      if (!item) return res.status(404).json({ message: "TutorSubject not found." });

      item.set({
        tutor_id: req.body.tutor_id !== undefined ? req.body.tutor_id : item.tutor_id,
        subject_id: req.body.subject_id !== undefined ? req.body.subject_id : item.subject_id
      });

      return item.save().then(() => res.json(item));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  TutorSubject.findByPk(req.params.id)
    .then((item) => {
      if (!item) return res.status(404).json({ message: "TutorSubject not found." });
      return item.destroy().then(() => res.json({ message: "TutorSubject deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  TutorSubject.destroy({ where: {} })
    .then(() => res.json({ message: "All tutor subjects deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};
