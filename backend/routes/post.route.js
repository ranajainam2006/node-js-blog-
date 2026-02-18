const { createPost, getPosts, deletePost, updatePost } = require("../controller/post.controller")
const { verifyUser } = require("../middleware/verify")

const router = require("express").Router()

router.post("/", verifyUser, createPost)
router.get("/", verifyUser, getPosts)
router.delete("/:id", verifyUser, deletePost)
router.put("/:id", verifyUser, updatePost)


module.exports = router