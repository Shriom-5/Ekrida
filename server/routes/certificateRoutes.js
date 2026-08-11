const express = require('express');
const router = express.Router();
const certificateController = require('../controllers/certificateController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', certificateController.getUserCertificates);
router.post('/generate', certificateController.generateCertificate);

module.exports = router;
