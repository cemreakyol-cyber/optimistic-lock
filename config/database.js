const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "optimistic_lock_db",
  "cemreakyol",
  null,
  {
    host: "localhost",
    dialect: "postgres",
    logging: false,
  }
);

module.exports = sequelize;