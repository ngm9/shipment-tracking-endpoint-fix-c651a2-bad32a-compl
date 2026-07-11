const express = require('express');
const shipmentController = require('../controllers/shipmentController');

const router = express.Router();

router.get('/:id', shipmentController.getShipmentById);

module.exports = router;
