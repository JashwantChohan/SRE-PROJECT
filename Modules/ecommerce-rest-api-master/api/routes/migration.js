const express = require('express');
const router = express.Router();

const MigrationController =
require('../controllers/migration');

router.get(
    '/products',
    MigrationController.migrateProducts
);

router.get(
    '/inventory',
    MigrationController.migrateInventory
);

module.exports = router;