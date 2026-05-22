require('dotenv').config();
const mysql = require('mysql2/promise');

const connection = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'goagame',
    password: process.env.DB_PASSWORD || 'goagame',
    database: process.env.DB_DATABASE || 'goagame'
});

export default connection;