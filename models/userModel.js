const pool = require('../config/db')



// mysql> CREATE TABLE users (
//     ->     user_id INT PRIMARY KEY,
//     ->     username VARCHAR(45) NOT NULL UNIQUE,
//     ->     password VARCHAR(255) NOT NULL,
//     ->     create_at DATETIME DEFAULT CURRENT_TIMESTAMP
//     -> );


async function createUser(username,password) {
    const sql = 'insert into users (username,password) values (?,?)'
    const [result] = await pool.query(sql,[username,password]);
    return result.insertId;
}



async function findByUsername(username) {
    const sql = 'select * from users where username = ?'
    const [rows] = await pool.query(sql, [username]);
    return rows[0];
}

async function updateUsername(userId,username) {
    const sql = 'update users set username = ? where user_id = ?'
    const [result] = await pool.query(sql, [username,userId])
    return result.affectedRows;
}

async function updatePassword(userId,hash) {
    const sql = 'update users set password = ? where user_id = ?'
    const [result] = await pool.query(sql, [hash,userId])
    return result.affectedRows;
}



module.exports ={
    createUser,
    findByUsername,
    updateUsername,
    updatePassword
};



//일단 기본만



