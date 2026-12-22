const db = require("../models");
const OrderItem = db.OrderItem;
const Order = db.Order;
const Tutor = db.Tutor;

exports.create = (req, res) => {
  OrderItem.create({
    order_id: req.body.order_id,
    tutor_id: req.body.tutor_id,
    lesson_count: req.body.lesson_count,
    price: req.body.price
  })
    .then((item) => res.status(201).json(item))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  OrderItem.findAll({
    include: [
      { model: Order, attributes: ["id", "student_name", "order_date", "status"] },
      { model: Tutor, attributes: ["id", "name"] }
    ]
  })
    .then((items) => res.json(items))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  OrderItem.findByPk(req.params.id, {
    include: [
      { model: Order, attributes: ["id", "student_name", "order_date", "status"] },
      { model: Tutor, attributes: ["id", "name"] }
    ]
  })
    .then((item) => {
      if (item) return res.json(item);
      return res.status(404).json({ message: "OrderItem not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  OrderItem.findByPk(req.params.id)
    .then((item) => {
      if (!item) return res.status(404).json({ message: "OrderItem not found." });

      item.set({
        order_id: req.body.order_id !== undefined ? req.body.order_id : item.order_id,
        tutor_id: req.body.tutor_id !== undefined ? req.body.tutor_id : item.tutor_id,
        lesson_count: req.body.lesson_count !== undefined ? req.body.lesson_count : item.lesson_count,
        price: req.body.price !== undefined ? req.body.price : item.price
      });

      return item.save().then(() => res.json(item));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  OrderItem.findByPk(req.params.id)
    .then((item) => {
      if (!item) return res.status(404).json({ message: "OrderItem not found." });
      return item.destroy().then(() => res.json({ message: "OrderItem deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  OrderItem.destroy({ where: {} })
    .then(() => res.json({ message: "All order items deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};
