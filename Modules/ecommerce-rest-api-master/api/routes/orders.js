const express = require('express');
const router = express.Router();
const checkAuth = require('../middleware/check-auth');

const OrdersController = require('../controllers/orders');

router.get('/',  OrdersController.getAllOrders);

router.post('/', OrdersController.createOneOrder);

router.get('/:orderId', OrdersController.getOneOrder);

router.patch('/:orderId', OrdersController.updateOneOrder);

router.delete('/:orderId', OrdersController.deleteOneOrder);

module.exports = router;