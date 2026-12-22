const db = require("../models");
const PriceListItem = db.PriceListItem;
const PriceList = db.PriceList;
const Tutor = db.Tutor;

exports.create = (req, res) => {
  PriceListItem.create({
    pricelist_id: req.body.pricelist_id,
    tutor_id: req.body.tutor_id,
    price: req.body.price
  })
    .then((item) => res.status(201).json(item))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  PriceListItem.findAll({
    include: [
      { model: PriceList, attributes: ["id", "name"] },
      { model: Tutor, attributes: ["id", "name"] }
    ]
  })
    .then((items) => res.json(items))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  PriceListItem.findByPk(req.params.id, {
    include: [
      { model: PriceList, attributes: ["id", "name"] },
      { model: Tutor, attributes: ["id", "name"] }
    ]
  })
    .then((item) => {
      if (item) return res.json(item);
      return res.status(404).json({ message: "PriceListItem not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  PriceListItem.findByPk(req.params.id)
    .then((item) => {
      if (!item) return res.status(404).json({ message: "PriceListItem not found." });

      item.set({
        pricelist_id: req.body.pricelist_id !== undefined ? req.body.pricelist_id : item.pricelist_id,
        tutor_id: req.body.tutor_id !== undefined ? req.body.tutor_id : item.tutor_id,
        price: req.body.price !== undefined ? req.body.price : item.price
      });

      return item.save().then(() => res.json(item));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  PriceListItem.findByPk(req.params.id)
    .then((item) => {
      if (!item) return res.status(404).json({ message: "PriceListItem not found." });
      return item.destroy().then(() => res.json({ message: "PriceListItem deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  PriceListItem.destroy({ where: {} })
    .then(() => res.json({ message: "All pricelist items deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};
