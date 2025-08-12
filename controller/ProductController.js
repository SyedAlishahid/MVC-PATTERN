const ProductData = require('../model/ProductModel');

const AllProducts = async (req, res) => {
    try {
        const Products = await ProductData.find();
        if (!Products || Products.length === 0) {
            res.json({
                message: 'There is no Product in DB!'
            })
        }

        res.status(200).json({
            success: true,
            message: Products
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Access Denied Due to Internal server Error!'
        })
    }
}


const AddProduct = async (req, res) => {
    try {
        const { id } = req.params
        const { name, price, description, category } = req.body;
        const NewProduct = new ProductData({
            name,
            price,
            description,
            category
        })
        const created = await NewProduct.save();
        if (!created) {
            res.status(500).json({
                success: false,
                message: 'Cant Create New product Due to internal server error!'
            })
        }

        res.status(200).json(created);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Access Denied Due data not found!'
        })
    }
}


const UpdateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, description, category } = req.body;
        const UpdatedProduct = await ProductData.findByIdAndUpdate(id, { name, price, description, category }, { new: true });

        if (!UpdatedProduct) {
          return res.status(404).json({
                success: false,
                message: 'Cant update!'
            })
        }
        res.status(200).json(UpdatedProduct);

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'product id not found!'
        })
    }
}

const DeleteProduct = async (req, res) => {
    try {
        const { id }= req.params;
        const del = await ProductData.findByIdAndDelete(id);

        if(!del){
          return res.status(404).json({
                success: false,
                message: 'Cant update!'
            })
        }
        res.status(200).json(del)

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Cant product id not found!'
        })
    }
}

module.exports = { AllProducts, AddProduct, UpdateProduct, DeleteProduct };
