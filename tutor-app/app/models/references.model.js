module.exports = (db) => {
  const { Subject, Tutor, PriceList, PriceListItem, Order, OrderItem } = db;

  Subject.hasMany(Subject, { as: "children", foreignKey: "parent_id", onDelete: "CASCADE" });
  Subject.belongsTo(Subject, { as: "parent", foreignKey: "parent_id" });

  Subject.hasMany(Tutor);
  Tutor.belongsTo(Subject);

  PriceList.hasMany(PriceListItem);
  PriceListItem.belongsTo(PriceList);

  Tutor.hasMany(PriceListItem);
  PriceListItem.belongsTo(Tutor);

  Order.hasMany(OrderItem);
  OrderItem.belongsTo(Order);

  Tutor.hasMany(OrderItem);
  OrderItem.belongsTo(Tutor);
};
