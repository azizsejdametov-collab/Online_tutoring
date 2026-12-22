module.exports = (sequelize, Sequelize) => {
  const PriceList = sequelize.define("pricelist", {
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    start_date: {
      type: Sequelize.DATE
    },
    end_date: {
      type: Sequelize.DATE
    }
  });

  return PriceList;
};
