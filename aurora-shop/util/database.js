const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("aurora-shop", "root", "aurora", { dialect: "mysql", host: "localhost" });

module.exports = sequelize;
