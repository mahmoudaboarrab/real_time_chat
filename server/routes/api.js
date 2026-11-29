const express = require('express');
const router = express.Router();

// Endpoint للتأكد إن السيرفر شغال
router.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'Server is healthy' });
});

module.exports = router;
