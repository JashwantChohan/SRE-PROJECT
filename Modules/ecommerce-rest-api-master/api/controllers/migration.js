const axios = require('axios');
const mongoose = require('mongoose');
const Product = require('../models/product');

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

        console.log("===== ERROR =====");
        console.log(err);
        console.log("=================");

        res.status(500).json({
            message: err.message,
            error: err
        });
    }
};