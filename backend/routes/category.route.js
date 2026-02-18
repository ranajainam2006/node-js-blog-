const { deleteCategory, createCategory, getCategories, updateCategory, } = require("../controller/category.controller")
const { verifyUser } = require("../middleware/verify")

const router = require("express").Router()

router.post("/", verifyUser, createCategory)
router.get("/", verifyUser, getCategories)
router.delete("/:id", verifyUser, deleteCategory)
router.put("/:id", verifyUser, updateCategory)


module.exports = router