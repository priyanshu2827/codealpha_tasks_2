const { DataTypes } = require('sequelize');
module.exports = (sequelize) => sequelize.define('Event',{
  id:{ type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true },
  title: DataTypes.STRING,
  description: DataTypes.TEXT,
  location: DataTypes.STRING,
  start_time: DataTypes.DATE,
  end_time: DataTypes.DATE,
  capacity: DataTypes.INTEGER,
  is_active: { type: DataTypes.BOOLEAN, defaultValue:true }
});
