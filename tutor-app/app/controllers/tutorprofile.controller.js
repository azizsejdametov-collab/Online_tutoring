const db = require("../models");
const TutorProfile = db.TutorProfile;
const User = db.User;

exports.create = (req, res) => {
  TutorProfile.create({
    user_id: req.body.user_id,
    about: req.body.about,
    experience_years: req.body.experience_years,
    hourly_rate: req.body.hourly_rate,
    is_verified: req.body.is_verified !== undefined ? req.body.is_verified : false
  })
    .then((profile) => res.status(201).json(profile))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  TutorProfile.findAll({
    include: [
      { model: User, attributes: ["id", "full_name", "email", "phone", "role"] },
      { model: db.TutorSubject, attributes: ["id", "tutor_id", "subject_id"] }
    ]
  })
    .then((profiles) => res.json(profiles))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  TutorProfile.findByPk(req.params.id, {
    include: [
      { model: User, attributes: ["id", "full_name", "email", "phone", "role"] },
      { model: db.TutorSubject, attributes: ["id", "tutor_id", "subject_id"] }
    ]
  })
    .then((profile) => {
      if (profile) return res.json(profile);
      return res.status(404).json({ message: "TutorProfile not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  TutorProfile.findByPk(req.params.id)
    .then((profile) => {
      if (!profile) return res.status(404).json({ message: "TutorProfile not found." });

      profile.set({
        user_id: req.body.user_id !== undefined ? req.body.user_id : profile.user_id,
        about: req.body.about !== undefined ? req.body.about : profile.about,
        experience_years: req.body.experience_years !== undefined ? req.body.experience_years : profile.experience_years,
        hourly_rate: req.body.hourly_rate !== undefined ? req.body.hourly_rate : profile.hourly_rate,
        is_verified: req.body.is_verified !== undefined ? req.body.is_verified : profile.is_verified
      });

      return profile.save().then(() => res.json(profile));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  TutorProfile.findByPk(req.params.id)
    .then((profile) => {
      if (!profile) return res.status(404).json({ message: "TutorProfile not found." });
      return profile.destroy().then(() => res.json({ message: "TutorProfile deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  TutorProfile.destroy({ where: {} })
    .then(() => res.json({ message: "All tutor profiles deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};
