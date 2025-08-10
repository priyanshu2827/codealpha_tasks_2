const { DataTypes } = require('sequelize');
module.exports = (sequelize) => sequelize.define('Registration',{
  id:{ type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true },
  status: { type: DataTypes.ENUM('registered','cancelled','checked_in'), defaultValue:'registered' },
  notes: DataTypes.TEXT
});
