const sql = require('better-sqlite3');
const db = sql('meals.db');

  
db.prepare(`Delete from meals where id=8`).run()

