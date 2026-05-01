const express = require('express');
const Url = require('../models/Url');
const router = express.Router();

router.post('/shortURL', async (req, res) => {
    const { longUrl } = req.body;
    if (!longUrl) return res.status(400).json({ error: 'longUrl is required' });
    try {
        const newUrl = await Url.create({ longUrl });
        res.status(201).json(newUrl);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/:shortId', async (req, res) => {
    try {
        const urlEntry = await Url.findOneAndUpdate(
            { shortId: req.params.shortId },
            { $inc: { accessCount: 1 } },
            { new: true });
        if (urlEntry) {
            return res.redirect(urlEntry.longUrl);
        }
        res.status(404).json({ error: 'URL not found' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.patch('/:shortId', async (req, res) => {
    try {
        const updatedUrl = await Url.findOneAndUpdate(
            { shortId: req.params.shortId },
            req.body,
            { new: true, runValidators: true });
        if (!updatedUrl) return res.status(404).json({ error: 'URL not found' });
        res.json(updatedUrl);
    } catch (err) {
        res.status(500).json({ error: 'Update failed' });
    }
});

module.exports = router;