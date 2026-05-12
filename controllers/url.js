const shortid = require('shortid');
const URL = require('../models/url');

async function createShortUrl(req, res) {
    const body = req.body;
    const shortID = shortid();

    if (!body.url) {
        return res.status(400).json({ error: 'URL is required' });
    }

    await URL.create({
        shortId: shortID,
        redirectUrl: body.url,
        visitHistory: [],
        userId: req.user._id
    });

    // return redirectToUrl('home');

    return res.render('home', {
        urls: await URL.find({userId: req.user._id})
    });
    
    // return res.status(201).json({ shortUrl: `${req.protocol}://${req.get('host')}/url/${shortID}` });
}

async function redirectToUrl(req, res) {
    const shortId = req.params.shortId;
    
    const url = await URL.findOneAndUpdate({
        shortId
    },{
        $push: {
            visitHistory: {
                timestamp: Date.now()
            },
        }
    }); 

    if (!url) {
        return res.status(404).json({ error: 'URL not found' });
    }

    return res.redirect(url.redirectUrl);
}

async function getAnalytics(req, res) {
    const shortId = req.params.shortId;

    const url = await URL.findOne({shortId});

    if (!url) {
        return res.status(404).json({error: 'URL not found'});
    }

    return res.status(200).json({
        totalClicks: url.visitHistory.length,
        visitHistory: url.visitHistory
    });
}

async function home(req, res) {
    const urls = await URL.find({userId: req.user._id});

    return res.render('home', {
        urls: urls
    });
}

module.exports = {
    createShortUrl,
    redirectToUrl,
    getAnalytics,
    home
}
