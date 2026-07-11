const express = require('express');
const shipmentRoutes = require('./routes/shipmentRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

app.use('/api/shipments', shipmentRoutes);

app.use(errorHandler);

module.exports = app;
