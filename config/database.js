const sql = require('mssql');

const config = {
    user: "sa",
    password: "Rafael024!!qwerty",
    server: "localhost",
    database: "jms",
    port: 2019,
    options: {
        encrypt: false,
        trustServerCertificate: true,
    },
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 120000,
    },
};

let poolPromise = null;

async function connectToDatabase() {
    try {
        if (!poolPromise) {
            console.log('Creating new connection pool...');
            poolPromise = new sql.ConnectionPool(config).connect();
        }
        const pool = await poolPromise;
        console.log('Connected to MSSQL database');
        return pool;
    } 
    catch (err) {
        console.error('Database connection failed:', err);
        throw err;
    }
}

module.exports = { connectToDatabase, sql };