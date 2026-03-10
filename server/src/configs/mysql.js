import mysql from 'mysql2'
const pool = mysql.createPool ({
    host: 'localhost',
    user: 'root',
    database: 'suppercar',
    password: ''
})

const connectMySQL = pool.promise();
export default connectMySQL