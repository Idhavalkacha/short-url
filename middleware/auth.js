const { getUserFromSession } = require("../service/auth");

async function checkAuthroization(req, res, next) {
    const token = req.cookies?.token;
    req.user = null;

    if (!token) {
        return next();
    }

    const user = getUserFromSession(token);

    req.user = user;
    next();
}

function restrictToAuthenticated(roles = []) {
    return function(req, res, next) {
        if (!req.user) {
            return res.redirect("/login");
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Forbidden" });
        }

        return next();
    };
}

/*async function authMiddleware(req, res, next) {
    const sessionId = req.cookies.uid;
    
    if (!sessionId) {
        return res.redirect("/login");
    }
    
    const user = getUserFromSession(sessionId);

    if (!user) {
        return res.redirect("/login");
    }

    req.user = user;
    next();
}

async function checkAuth(req, res, next) {
    const sessionId = req.cookies.uid;
    const user = getUserFromSession(sessionId);
    req.user = user;
    next();
}*/

module.exports = {
    checkAuthroization,
    restrictToAuthenticated,
};