const db = require("../models");
const Order = db.Order;
const OrderItem = db.OrderItem;

exports.create = (req, res) => {
  Order.create({
    student_name: req.body.student_name,
    order_date: req.body.order_date || undefined,
    status: req.body.status || "active"
  })
    .then((order) => res.status(201).json(order))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  Order.findAll({ include: [{ model: OrderItem, attributes: ["id", "order_id", "tutor_id", "lesson_count", "price"] }] })
    .then((orders) => res.json(orders))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  Order.findByPk(req.params.id, {
    include: [{ model: OrderItem, attributes: ["id", "order_id", "tutor_id", "lesson_count", "price"] }]
  })
    .then((order) => {
      if (order) return res.json(order);
      return res.status(404).json({ message: "Order not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  Order.findByPk(req.params.id)
    .then((order) => {
      if (!order) return res.status(404).json({ message: "Order not found." });

      order.set({
        student_name: req.body.student_name !== undefined ? req.body.student_name : order.student_name,
        order_date: req.body.order_date !== undefined ? req.body.order_date : order.order_date,
        status: req.body.status !== undefined ? req.body.status : order.status
      });

      return order.save().then(() => res.json(order));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  Order.findByPk(req.params.id)
    .then((order) => {
      if (!order) return res.status(404).json({ message: "Order not found." });
      return order.destroy().then(() => res.json({ message: "Order deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  Order.destroy({ where: {} })
    .then(() => res.json({ message: "All orders deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.getSummary = (req, res) => {
  const { QueryTypes } = db.Sequelize;
  db.sequelize
    .query(
      "SELECT COUNT(*) AS items_count, COALESCE(SUM(oi.lesson_count), 0) AS lessons_total, " +
        "COALESCE(SUM(oi.lesson_count * oi.price), 0) AS total_price " +
        "FROM orderitems oi WHERE oi.order_id = :id",
      { replacements: { id: req.params.id }, type: QueryTypes.SELECT }
    )
    .then((result) => res.json(result[0]))
    .catch((err) => res.status(500).json({ message: err.message }));
};
