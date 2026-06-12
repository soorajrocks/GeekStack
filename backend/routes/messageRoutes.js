const express = require("express");
const router = express.Router();

const {
  sendMessage,
  getMessages,
} = require("../controllers/messageController");

const authMiddleware = require("../middleware/auth");
const auth = require("../middleware/auth");

// send message
router.post("/", auth, sendMessage);

// get messages between logged user & receiver
router.get("/:conversationId", auth, getMessages);

module.exports = router;