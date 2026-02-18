const { registerUser, authenticateUser, verifyAuthentication } = require("../controller/user.controller")
const { verifyUser } = require("../middleware/verify")

const router = require("express").Router()

router.post("/signup", registerUser)
router.post("/login", authenticateUser)
router.get("/checkAuth", verifyUser, verifyAuthentication)


module.exports = router