const express = require('express');
const router = express.Router();

const MigrationController =
require('../controllers/migration');

router.get(
    '/products',
    MigrationController.migrateProducts
);

module.exports = router;