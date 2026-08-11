const seedData = require('./seedData');

seedData().then(() => {
  console.log('Done seeding!');
  process.exit(0);
});
