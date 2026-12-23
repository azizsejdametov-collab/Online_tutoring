const db = require("../models");
const User = db.User;
const TutorProfile = db.TutorProfile;

exports.create = (req, res) => {
  User.create({
    full_name: req.body.full_name,
    email: req.body.email,
    phone: req.body.phone,
    role: req.body.role,
    registered_at: req.body.registered_at || undefined
  })
    .then((user) => res.status(201).json(user))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  User.findAll({ include: [{ model: TutorProfile, attributes: ["id", "user_id", "hourly_rate", "is_verified"] }] })
    .then((users) => res.json(users))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  User.findByPk(req.params.id, {
    include: [{ model: TutorProfile, attributes: ["id", "user_id", "about", "experience_years", "hourly_rate", "is_verified"] }]
  })
    .then((user) => {
      if (user) return res.json(user);
      return res.status(404).json({ message: "User not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  User.findByPk(req.params.id)
    .then((user) => {
      if (!user) return res.status(404).json({ message: "User not found." });

      user.set({
        full_name: req.body.full_name !== undefined ? req.body.full_name : user.full_name,
        email: req.body.email !== undefined ? req.body.email : user.email,
        phone: req.body.phone !== undefined ? req.body.phone : user.phone,
        role: req.body.role !== undefined ? req.body.role : user.role,
        registered_at: req.body.registered_at !== undefined ? req.body.registered_at : user.registered_at
      });

      return user.save().then(() => res.json(user));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  User.findByPk(req.params.id)
    .then((user) => {
      if (!user) return res.status(404).json({ message: "User not found." });
      return user.destroy().then(() => res.json({ message: "User deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  User.destroy({ where: {} })
    .then(() => res.json({ message: "All users deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};
