const db = require("../models");
const Schedule = db.Schedule;
const TutorProfile = db.TutorProfile;
const Subject = db.Subject;
const Lesson = db.Lesson;

exports.create = (req, res) => {
  Schedule.create({
    tutor_id: req.body.tutor_id,
    subject_id: req.body.subject_id,
    start_time: req.body.start_time,
    end_time: req.body.end_time,
    is_booked: req.body.is_booked !== undefined ? req.body.is_booked : false
  })
    .then((slot) => res.status(201).json(slot))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  Schedule.findAll({
    include: [
      { model: TutorProfile, attributes: ["id", "user_id", "hourly_rate"] },
      { model: Subject, attributes: ["id", "name"] },
      { model: Lesson, attributes: ["id", "status"] }
    ]
  })
    .then((slots) => res.json(slots))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  Schedule.findByPk(req.params.id, {
    include: [
      { model: TutorProfile, attributes: ["id", "user_id", "hourly_rate"] },
      { model: Subject, attributes: ["id", "name"] },
      { model: Lesson, attributes: ["id", "status"] }
    ]
  })
    .then((slot) => {
      if (slot) return res.json(slot);
      return res.status(404).json({ message: "Schedule not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  Schedule.findByPk(req.params.id)
    .then((slot) => {
      if (!slot) return res.status(404).json({ message: "Schedule not found." });

      slot.set({
        tutor_id: req.body.tutor_id !== undefined ? req.body.tutor_id : slot.tutor_id,
        subject_id: req.body.subject_id !== undefined ? req.body.subject_id : slot.subject_id,
        start_time: req.body.start_time !== undefined ? req.body.start_time : slot.start_time,
        end_time: req.body.end_time !== undefined ? req.body.end_time : slot.end_time,
        is_booked: req.body.is_booked !== undefined ? req.body.is_booked : slot.is_booked
      });

      return slot.save().then(() => res.json(slot));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  Schedule.findByPk(req.params.id)
    .then((slot) => {
      if (!slot) return res.status(404).json({ message: "Schedule not found." });
      return slot.destroy().then(() => res.json({ message: "Schedule deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  Schedule.destroy({ where: {} })
    .then(() => res.json({ message: "All schedules deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.getFreeSlots = (req, res) => {
  const { QueryTypes } = db.Sequelize;
  db.sequelize
    .query(
      "SELECT * FROM schedules WHERE tutor_id = :tutorId AND is_booked = false ORDER BY start_time",
      { replacements: { tutorId: req.params.tutorId }, type: QueryTypes.SELECT }
    )
    .then((slots) => res.json(slots))
    .catch((err) => res.status(500).json({ message: err.message }));
};
