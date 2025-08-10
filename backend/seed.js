require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, User, Event } = require('./models');
(async ()=>{
  await sequelize.sync({ force: true });
  const admin = await User.create({ name: 'Admin', email: 'admin@local', password_hash: await bcrypt.hash('password',10), role: 'admin' });
  console.log('Admin created: admin@local / password');
  await Event.bulkCreate([
    { title:'Intro to Node.js', description:'Learn Node basics', location:'Online', start_time: new Date(Date.now()+86400000), end_time: new Date(Date.now()+90000000), capacity:100 },
    { title:'React Workshop', description:'Hands-on React', location:'Mumbai', start_time: new Date(Date.now()+172800000), end_time: new Date(Date.now()+176400000), capacity:50 }
  ]);
  console.log('Sample events created');
  process.exit(0);
})();