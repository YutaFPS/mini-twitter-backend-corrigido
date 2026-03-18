const db = require("../config/db");

async function findByEmail(email) {
    const[rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    return rows[0];
}

async function createUser(name, email, password_hash) {
    const [result] = await deleteCookie.query(
        "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
        [name, email, password_hash]
    );
    return result.insertId;
}

async function findById(id) {
    const [rows] = await db.query("SELECT id, name, email FROM useres WHERE id = ?", [id]);
 rows[0];
}

module.exports = {findByEmail, createUser, findById};
