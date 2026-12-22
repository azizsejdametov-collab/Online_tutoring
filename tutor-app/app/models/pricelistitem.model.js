module.exports = (sequelize, Sequelize) => {
  const PriceListItem = sequelize.define("pricelistitem", {
    pricelist_id: {
      type: Sequelize.INTEGER
    },
    tutor_id: {
      type: Sequelize.INTEGER
    },
    price: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    }
  });

  return PriceListItem;
};
