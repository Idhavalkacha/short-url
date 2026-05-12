// const sessionIdToUserMap = new Map(); // state maintained in memory, not ideal for production but sufficient for demonstration purposes
const jwt = require('jsonwebtoken');
const secrtKey = 'Dhaval.k@!#'

function createSession(user) {
    // sessionIdToUserMap.set(id, user);
    return jwt.sign({
        id: user._id,
        email: user.email,  
        role: user.role
    }, secrtKey);
}

function getUserFromSession(token) { 
    if (!token) {
        return null;
    }
    try {
        return jwt.verify(token, secrtKey);
    } catch (err) {
        return null;
    }
}  

module.exports = {
    createSession,
    getUserFromSession
}