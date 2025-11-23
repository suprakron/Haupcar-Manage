const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const dbFile = './haupcar.sqlite';

if (fs.existsSync(dbFile)) {
    fs.unlinkSync(dbFile);
    console.log('Old database removed.');
}

const db = new sqlite3.Database(dbFile, (err) => {
    if (err) return console.error(err.message);
    console.log('Connected to SQLite database: haupcar.sqlite');
});

db.run(`CREATE TABLE IF NOT EXISTS Carcontroller (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    carnum TEXT NOT NULL,
    carbrand TEXT,
    carmodel TEXT,
    note TEXT,
    Etc TEXT 
)`, (err) => {
    if (err) console.error('Error creating table:', err.message);
    else console.log('Table Carcontroller created.');
});

module.exports = db;
