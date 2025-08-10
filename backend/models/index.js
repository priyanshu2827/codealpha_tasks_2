const sequelize = require('../config/db');
const User = require('./User')(sequelize);
const Event = require('./Event')(sequelize);
const Registration = require('./Registration')(sequelize);
User.hasMany(Registration, { foreignKey: 'userId' });
Registration.belongsTo(User, { as: 'user', foreignKey: 'userId' });
Event.hasMany(Registration, { foreignKey: 'eventId' });
Registration.belongsTo(Event, { as: 'event', foreignKey: 'eventId' });
module.exports = { sequelize, User, Event, Registration };
