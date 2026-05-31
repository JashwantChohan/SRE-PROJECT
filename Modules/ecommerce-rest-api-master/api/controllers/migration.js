const axios = require('axios');
const mongoose = require('mongoose');
const Product = require('../models/product');
const Inventory = require('../models/inventory');

exports.migrateProducts = async (req, res) => {
    try {

        const response = await axios.get(
            'http://localhost/zeuscart-master/api/products.php'
        );

        const products = response.data;

        for (let item of products) {

            await Product.create({
                _id: new mongoose.Types.ObjectId(),
                name: item.title,
                price: Number(item.price)
            });

        }

        res.json({
            message: 'Migration Complete',
            count: products.length
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });
    }
};

exports.migrateInventory = async (req, res) => {
    try {

        const response = await axios.get(
            'http://127.0.0.1:8000/api/boxes/'
        );

        const boxes = response.data;

        for (let box of boxes) {

            await Inventory.create({
                _id: new mongoose.Types.ObjectId(),
                boxId: box.id,
                name: box.name,
                boxType: box.box_type,
                network: box.network
            });

        }

        res.json({
            message: 'Inventory Migration Complete',
            count: boxes.length
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });
    }
};