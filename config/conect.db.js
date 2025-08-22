const mysql = require('mysql2/promise.js');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    database: 'lopter_api'
})

module.exports = pool;