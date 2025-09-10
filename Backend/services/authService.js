const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function hashPassword(password) {
    const hashedPassword = await bcrypt.hash(password,10);
    return hashedPassword;
}

async function comparePassword(password, storedPassword) {
    return await bcrypt.compare(password, storedPassword);
}

module.exports = {hashPassword,comparePassword};