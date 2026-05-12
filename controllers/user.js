const { render } = require('ejs');
const URL = require('../models/url');
const User = require('../models/user');
const {v4: uuidv4} = require('uuid');
const {createSession, getUserFromSession} = require('../service/auth');

async function adminPage(req, res) {
    const urls = await URL.find({});

    return res.render('home', {
        urls: urls
    })
}

async function signUpPage(req, res) {
    return res.render("signup");
}

async function logInPage(req, res) {
    return res.render("login");
}

async function signUp(req, res) {
    const {name, email, password} = req.body;

    await User.create({
        name,
        email,
        password
    });

    return res.redirect("/");
}

async function logIn(req, res) {
    const {email, password} = req.body;
    
    const user = await User.findOne({email, password});

    if (!user) {
        return res.render('login', {message: "Invalid email or password"});
    }

    // const sessionId = uuidv4();
    const token = createSession(user);
    res.cookie("token", token);
    return res.redirect("/");
}

module.exports = {
    signUp,
    signUpPage,
    logIn,
    logInPage,
    adminPage
};