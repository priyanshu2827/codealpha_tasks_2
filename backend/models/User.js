const { DataTypes } = require('sequelize');
module.exports = (sequelize) => sequelize.define('User',{
  id:{ type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true },
  name: DataTypes.STRING,
  email: { type: DataTypes.STRING, unique:true },
  password_hash: DataTypes.STRING,
  role: { type: DataTypes.ENUM('user','admin'), defaultValue:'user' }
});
