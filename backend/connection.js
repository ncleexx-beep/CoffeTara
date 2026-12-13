const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Nicole1102_",
    database: "coffetara_db",
    port: 3307
});

db.connect((err) => {
    if (err) {
        console.log("Connection Failed:", err.message);
    } else {
        console.log("MySQL Connected!");
    }
});

module.exports = db;