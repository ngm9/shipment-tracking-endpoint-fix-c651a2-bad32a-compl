const path = require('path');

const dataFilePath = path.join(__dirname, '..', 'data', 'shipments.json');

async function getShipmentById(req, res, next) {
}

module.exports = {
  getShipmentById,
};
