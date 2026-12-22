const db = require("../models");
const PriceList = db.PriceList;

exports.create = (req, res) => {
  PriceList.create({
    name: req.body.name,
    start_date: req.body.start_date || null,
    end_date: req.body.end_date || null
  })
    .then((priceList) => res.status(201).json(priceList))
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.findAll = (req, res) => {
  PriceList.findAll()
    .then((priceLists) => res.json(priceLists))
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.findOne = (req, res) => {
  PriceList.findByPk(req.params.id)
    .then((priceList) => {
      if (priceList) return res.json(priceList);
      return res.status(404).json({ message: "PriceList not found." });
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.update = (req, res) => {
  PriceList.findByPk(req.params.id)
    .then((priceList) => {
      if (!priceList) return res.status(404).json({ message: "PriceList not found." });

      priceList.set({
        name: req.body.name !== undefined ? req.body.name : priceList.name,
        start_date: req.body.start_date !== undefined ? req.body.start_date : priceList.start_date,
        end_date: req.body.end_date !== undefined ? req.body.end_date : priceList.end_date
      });

      return priceList.save().then(() => res.json(priceList));
    })
    .catch((err) => res.status(400).json({ message: err.message }));
};

exports.delete = (req, res) => {
  PriceList.findByPk(req.params.id)
    .then((priceList) => {
      if (!priceList) return res.status(404).json({ message: "PriceList not found." });
      return priceList.destroy().then(() => res.json({ message: "PriceList deleted." }));
    })
    .catch((err) => res.status(500).json({ message: err.message }));
};

exports.deleteAll = (req, res) => {
  PriceList.destroy({ where: {} })
    .then(() => res.json({ message: "All pricelists deleted." }))
    .catch((err) => res.status(500).json({ message: err.message }));
};
