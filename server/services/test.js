const db = require('../data/db.json');
const engine = require('./insightEngine');
console.log(JSON.stringify(engine.generateInsights(db.dailyData, db.profile), null, 2));
