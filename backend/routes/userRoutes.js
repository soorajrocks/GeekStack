const express = require("express");
const router = express.Router();

const {registerUser,loginUser,updateProfile,getUsers} = require("../controllers/userController");

const validateRegister = require("../middleware/validateRegister");

const auth = require("../middleware/auth")

router.post("/register", registerUser);
router.post("/validate-register", validateRegister);
router.post("/login", loginUser);
router.put("/update-profile", auth, updateProfile);
router.get("/users", auth, getUsers);

module.exports = router;