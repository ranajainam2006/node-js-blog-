const Category = require("../model/category.model")

exports.createCategory = async (req, res) => {
    try {
        const { name } = req.body

        await Category.create({ name })

            .then(() => {
                res.json({
                    success: true,
                    message: "Category Created Successfully"
                })
            })
            .catch(() => {
                res.json({
                    success: false,
                    message: "Category Creation Failed"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Category Creation Failed"
        })

    }
}


exports.getCategories = async (req, res) => {
    try {

        await Category.find()

            .then((records) => {
                res.json({
                    success: true,
                    records
                })
            })
            .catch(() => {
                res.json({
                    success: false,
                    message: "Category not found"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Category not found"
        })

    }
}


exports.deleteCategory = async (req, res) => {
    try {

        const { id } = req.params
        await Category.findByIdAndDelete(id)

            .then(() => {
                res.json({
                    success: true,
                    message: "Category Deleted Successfully!"
                })
            })
            .catch(() => {
                res.json({
                    success: false,
                    message: "Category Deleted Failed!"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Category Deleted Failed!"
        })

    }
}

exports.updateCategory = async (req, res) => {
    try {

        const { id } = req.params
        const { name } = req.body
        await Category.findByIdAndUpdate(id, { name })

            .then(() => {
                res.json({
                    success: true,
                    message: "Category Updated Successfully"
                })
            })
            .catch(() => {
                res.json({
                    success: false,
                    message: "Category Updated Failed"
                })
            })
    } catch (error) {

        res.json({
            success: false,
            message: error.message || "Category Updated Failed"
        })

    }
}