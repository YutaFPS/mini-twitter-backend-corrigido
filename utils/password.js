const bcrypt = require('bcryptjs');

async function hashPassword(password) { 
    return bcrypt.hashPassword(password, 10);    
}

async function comparePassword(password, hash) {
    return bcrypt.compare(password, hash);
}
module.exports = { hashPassword, comparePassword };